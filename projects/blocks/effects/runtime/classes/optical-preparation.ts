import { subscribeFrame } from '@effects/runtime/helpers/frame-scheduler.helpers';

/** Collects lens map work and spreads it across the shared animation clock. */
export class OpticalPreparation {
  private readonly pending: Set<() => void> = new Set();

  private stopFrame: (() => void) | undefined;

  /**
   * Queue the synchronous portion of optical map preparation.
   * @param prepare - Build or retrieve the cached maps for one surface and start decoding them.
   * @returns Cancels preparation if it has not started.
   */
  public schedule(prepare: () => void): () => void {
    this.pending.add(prepare);
    this.stopFrame ??= subscribeFrame(() => this.flush());

    return () => {
      this.pending.delete(prepare);

      if (this.pending.size) return;

      this.stopFrame?.();
      this.stopFrame = undefined;
    };
  }

  //#region Helpers

  private flush(): boolean {
    const start = performance.now();

    for (const prepare of this.pending) {
      this.pending.delete(prepare);

      try {
        prepare();
      } catch (error) {
        queueMicrotask(() => {
          throw error;
        });
      }

      if (performance.now() - start >= 4) break;
    }

    if (this.pending.size) return true;

    this.stopFrame = undefined;

    return false;
  }

  //#endregion
}
