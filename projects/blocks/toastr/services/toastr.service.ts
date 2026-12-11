import { ComponentType } from '@angular/cdk/portal';
import { DOCUMENT } from '@angular/common';
import { ApplicationRef, ComponentRef, createComponent, EnvironmentInjector, inject, Injectable, Injector } from '@angular/core';

import { Subscription, take, takeUntil } from 'rxjs';

import { ToastRef } from '@toastr/classes/toast-ref';
import { ToastCore } from '@toastr/components/toast-core/toast-core';
import { SimpleToast } from '@toastr/components/views/simple-toast/simple-toast';
import { IQueueSimpleToastRequest } from '@toastr/interfaces/iqueue-simple-toast-request.interface';
import { ISimpleToastData } from '@toastr/interfaces/isimple-toast-data.interface';
import { IToast } from '@toastr/interfaces/itoast.interface';
import { IToastConfig } from '@toastr/interfaces/itoast-config.interface';
import { TOAST_DATA } from '@toastr/tokens/toast-data.token';
import { ToastPosition } from '@toastr/types/toastr.types';

import { ToastrGlobalSettingsService } from './toastr-global-settings.service';

@Injectable({
  providedIn: 'root'
})
export class ToastrService {
  private readonly injector = inject(Injector);
  private readonly applicationRef = inject(ApplicationRef);
  private readonly environmentInjector = inject(EnvironmentInjector);
  private readonly document = inject(DOCUMENT);
  private readonly toastrGlobalSettingsService = inject(ToastrGlobalSettingsService);

  private readonly toastQueue: Array<() => void> = [];
  private readonly activeToasts: Set<object> = new Set<object>();
  private readonly containers: WeakMap<HTMLElement, Map<ToastPosition, HTMLElement>> = new WeakMap();

  private activePauses: number = 0;
  private isProcessingQueue: boolean = false;

  /**
   * Displays a toast notification with the specified component and configuration.
   *
   * @param componentType - Angular toast component implementing the typed data/result contract.
   * @param config - Optional content data, placement, owning modal, lifetime, dismissal, and appearance overrides.
   * @typeParam D - Application data supplied to the dynamically created overlay content.
   * @typeParam R - Application result returned when the overlay content closes.
   * @typeParam C - Angular content component implementing the corresponding data and result contract.
   * @returns A toast reference. If the supplied modal has already closed, the reference is closed immediately.
   */
  public queueToast<D, R, C extends IToast<D, R>>(componentType: ComponentType<C>, config?: IToastConfig<D>): ToastRef<D, R> {
    const resolvedConfig = this.resolveConfig(config);
    const toastRef = new ToastRef<D, R>(resolvedConfig);
    const modal = resolvedConfig.modal;
    const host = modal ? modal.modalContainerElement : this.document.body;
    const queuedSubscription = new Subscription();

    if (!host) {
      toastRef.completeClose();

      return toastRef;
    }

    const build = (): void => {
      queuedSubscription.unsubscribe();

      if (toastRef.state() === 'closed') return;

      if (modal && modal.modalContainerElement !== host) {
        toastRef.completeClose();

        return;
      }

      this.buildAndAttachToast(componentType, toastRef, host);
    };

    queuedSubscription.add(
      toastRef.afterClosed$.pipe(take(1)).subscribe(() => {
        const index = this.toastQueue.indexOf(build);

        if (index !== -1) this.toastQueue.splice(index, 1);

        this.processQueue();
      })
    );
    modal
      ?.afterClosed()
      .pipe(take(1), takeUntil(toastRef.afterClosed$))
      .subscribe(() => toastRef.completeClose());
    this.toastQueue.push(build);

    this.processQueue();

    return toastRef;
  }

  /**
   * Queues a simple success toast notification with the specified message and optional title, position, and duration.
   *
   * @param request - An object containing the message, optional title, optional position, and duration for the toast notification.
   * @returns A ToastRef instance representing the queued toast.
   */
  public queueSuccess(request: IQueueSimpleToastRequest): ToastRef<ISimpleToastData, undefined> {
    return this.queueToast<ISimpleToastData, undefined, SimpleToast>(SimpleToast, {
      position: request.position ?? this.toastrGlobalSettingsService.position(),
      modal: request.modal,
      data: {
        title: request.title,
        icon: request.icon,
        loading: request.loading,
        loadingLabel: request.loadingLabel,
        message: request.message,
        type: 'success'
      },
      closeButtonColor: 'text-success',
      progressBarColor: 'text-success',
      hasDefaultBackground: true,
      durationInMs: request.durationInMs ?? this.toastrGlobalSettingsService.durationInMs(),
      animate: request.animate ?? this.toastrGlobalSettingsService.animate(),
      showProgressBar: request.showProgessBar ?? this.toastrGlobalSettingsService.showProgressBar(),
      showCloseButton: request.showCloseButton ?? this.toastrGlobalSettingsService.showCloseButton()
    });
  }

  /**
   * Queues a simple info toast notification with the specified message and optional title, position, and duration.
   *
   * @param request - An object containing the message, optional title, optional position, and duration for the toast notification.
   * @returns A ToastRef instance representing the queued toast.
   */
  public queueInfo(request: IQueueSimpleToastRequest): ToastRef<ISimpleToastData, undefined> {
    return this.queueToast<ISimpleToastData, undefined, SimpleToast>(SimpleToast, {
      position: request.position ?? this.toastrGlobalSettingsService.position(),
      modal: request.modal,
      data: {
        title: request.title,
        icon: request.icon,
        loading: request.loading,
        loadingLabel: request.loadingLabel,
        message: request.message,
        type: 'info'
      },
      closeButtonColor: 'text-info',
      progressBarColor: 'text-info',
      hasDefaultBackground: true,
      durationInMs: request.durationInMs ?? this.toastrGlobalSettingsService.durationInMs(),
      animate: request.animate ?? this.toastrGlobalSettingsService.animate(),
      showProgressBar: request.showProgessBar ?? this.toastrGlobalSettingsService.showProgressBar(),
      showCloseButton: request.showCloseButton ?? this.toastrGlobalSettingsService.showCloseButton()
    });
  }

  /**
   * Queues a simple warning toast notification with the specified message and optional title, position, and duration.
   *
   * @param request - An object containing the message, optional title, optional position, and duration for the toast notification.
   * @returns A ToastRef instance representing the queued toast.
   */
  public queueWarning(request: IQueueSimpleToastRequest): ToastRef<ISimpleToastData, undefined> {
    return this.queueToast<ISimpleToastData, undefined, SimpleToast>(SimpleToast, {
      position: request.position ?? this.toastrGlobalSettingsService.position(),
      modal: request.modal,
      data: {
        title: request.title,
        icon: request.icon,
        loading: request.loading,
        loadingLabel: request.loadingLabel,
        message: request.message,
        type: 'warn'
      },
      closeButtonColor: 'text-warn',
      progressBarColor: 'text-warn',
      hasDefaultBackground: true,
      durationInMs: request.durationInMs ?? this.toastrGlobalSettingsService.durationInMs(),
      animate: request.animate ?? this.toastrGlobalSettingsService.animate(),
      showProgressBar: request.showProgessBar ?? this.toastrGlobalSettingsService.showProgressBar(),
      showCloseButton: request.showCloseButton ?? this.toastrGlobalSettingsService.showCloseButton()
    });
  }

  /**
   * Queues a simple error toast notification with the specified message and optional title, position, and duration.
   *
   * @param request - An object containing the message, optional title, optional position, and duration for the toast notification.
   * @returns A ToastRef instance representing the queued toast.
   */
  public queueDanger(request: IQueueSimpleToastRequest): ToastRef<ISimpleToastData, undefined> {
    return this.queueToast<ISimpleToastData, undefined, SimpleToast>(SimpleToast, {
      position: request.position ?? this.toastrGlobalSettingsService.position(),
      modal: request.modal,
      data: {
        title: request.title,
        icon: request.icon,
        loading: request.loading,
        loadingLabel: request.loadingLabel,
        message: request.message,
        type: 'danger'
      },
      closeButtonColor: 'text-danger',
      progressBarColor: 'text-danger',
      hasDefaultBackground: true,
      durationInMs: request.durationInMs ?? this.toastrGlobalSettingsService.durationInMs(),
      animate: request.animate ?? this.toastrGlobalSettingsService.animate(),
      showProgressBar: request.showProgessBar ?? this.toastrGlobalSettingsService.showProgressBar(),
      showCloseButton: request.showCloseButton ?? this.toastrGlobalSettingsService.showCloseButton()
    });
  }

  //#region Helpers

  private processQueue(): void {
    if (this.isProcessingQueue || this.activePauses > 0) return;

    this.isProcessingQueue = true;

    try {
      while (this.activePauses === 0 && this.activeToasts.size < this.toastrGlobalSettingsService.maxOpened() && this.toastQueue.length > 0) {
        const buildNext = this.toastQueue.shift();

        buildNext?.();
      }
    } finally {
      this.isProcessingQueue = false;
    }
  }

  private buildAndAttachToast<D, R, C extends IToast<D, R>>(componentType: ComponentType<C>, toastRef: ToastRef<D, R>, host: HTMLElement): void {
    const dataInjector = Injector.create({
      providers: [
        { provide: TOAST_DATA, useValue: toastRef.config().data },
        { provide: ToastRef, useValue: toastRef }
      ],
      parent: this.injector
    });
    const wrapperRef = createComponent<ToastCore<D, R, C>>(ToastCore, {
      environmentInjector: this.environmentInjector,
      elementInjector: dataInjector
    });
    const contentRef = createComponent(componentType, {
      environmentInjector: this.environmentInjector,
      elementInjector: dataInjector
    });
    const subscriptions = new Subscription();

    let isThisToastPausing = toastRef.paused();

    wrapperRef.instance.componentRef = contentRef;

    if (toastRef.state() === 'closed') {
      wrapperRef.destroy();

      return;
    }

    this.activeToasts.add(wrapperRef);

    if (isThisToastPausing) this.activePauses++;

    subscriptions.add(
      toastRef.onPause$.subscribe(() => {
        if (!isThisToastPausing) {
          isThisToastPausing = true;
          this.activePauses++;
        }
      })
    );
    subscriptions.add(
      toastRef.onResume$.subscribe(() => {
        if (isThisToastPausing) {
          isThisToastPausing = false;
          this.activePauses = Math.max(0, this.activePauses - 1);

          if (this.activePauses === 0) this.processQueue();
        }
      })
    );
    subscriptions.add(
      toastRef.afterClosed$.pipe(take(1)).subscribe(() => {
        if (isThisToastPausing) {
          isThisToastPausing = false;
          this.activePauses = Math.max(0, this.activePauses - 1);
        }

        this.finalizeToast(wrapperRef);
      })
    );
    wrapperRef.onDestroy(() => {
      toastRef.completeClose();
      subscriptions.unsubscribe();
    });

    toastRef.attach((result) => wrapperRef.instance.closeToast(result));
    this.applicationRef.attachView(wrapperRef.hostView);
    this.getContainer(host, toastRef.config().position ?? 'top-right').appendChild(wrapperRef.location.nativeElement);
    contentRef.instance.onToastInit?.();
  }

  private finalizeToast<D, R, C extends IToast<D, R>>(wrapperRef: ComponentRef<ToastCore<D, R, C>>): void {
    if (!this.activeToasts.delete(wrapperRef)) return;

    this.applicationRef.detachView(wrapperRef.hostView);
    wrapperRef.location.nativeElement.remove();

    if (!wrapperRef.hostView.destroyed) wrapperRef.destroy();

    this.processQueue();
  }

  private getContainer(host: HTMLElement, position: ToastPosition): HTMLElement {
    const positions = this.containers.get(host) ?? new Map<ToastPosition, HTMLElement>();
    const existing = positions.get(position);

    if (existing) return existing;

    const container = this.document.createElement('div');

    container.classList.add('toast-container', `toast-container-${position}`);
    host.appendChild(container);

    positions.set(position, container);
    this.containers.set(host, positions);

    return container;
  }

  private resolveConfig<D>(config?: IToastConfig<D>): IToastConfig<D> {
    const requestedAnimation = config?.animate ?? this.toastrGlobalSettingsService.animate();

    return {
      ...config,
      position: config?.position ?? this.toastrGlobalSettingsService.position(),
      glassiness: config?.glassiness ?? this.toastrGlobalSettingsService.glassiness(),
      glassQuality: config?.glassQuality ?? this.toastrGlobalSettingsService.glassQuality(),
      animate: requestedAnimation,
      border: config?.border ? { ...config.border } : undefined,
      wrapperClass: config?.wrapperClass ?? this.toastrGlobalSettingsService.wrapperClass(),
      durationInMs: config?.durationInMs ?? this.toastrGlobalSettingsService.durationInMs(),
      swipeToDismiss: config?.swipeToDismiss ?? this.toastrGlobalSettingsService.swipeToDismiss(),
      showCloseButton: config?.showCloseButton ?? this.toastrGlobalSettingsService.showCloseButton(),
      closeLabel: config?.closeLabel ?? this.toastrGlobalSettingsService.closeLabel(),
      closeButtonColor: config?.closeButtonColor ?? this.toastrGlobalSettingsService.closeButtonColor(),
      showProgressBar: config?.showProgressBar ?? this.toastrGlobalSettingsService.showProgressBar(),
      progressBarColor: config?.progressBarColor ?? this.toastrGlobalSettingsService?.progressBarColor()
    };
  }

  //#endregion
}
