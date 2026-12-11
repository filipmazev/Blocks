/** Physical edges that can carry a configured border. */
export type BorderSide = 'top' | 'right' | 'bottom' | 'left';

/**
 * Every ordered subset of the remaining edges, with no repetitions.
 * @typeParam Remaining - Edges still available for selection; defaults to all physical edges.
 */
export type UniqueBorderSides<Remaining extends BorderSide = BorderSide> = [Remaining] extends [never]
  ? readonly []
  : | readonly []
    | {
        [Side in Remaining]: readonly [Side, ...UniqueBorderSides<Exclude<Remaining, Side>>];
      }[Remaining];

/** All edges, or any ordered subset containing each physical edge at most once. */
export type BorderSides = 'all' | UniqueBorderSides;
