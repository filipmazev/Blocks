export const sampleInterval = 180;

export const liveInterval = 16;

export const rasterSize = 32;

/** Evenly spaced samples per edge for structural panels; four edges share the existing sixteen-slot budget. */
export const diffuseSamplesPerEdge = 4;

/** Maximum distance, in CSS pixels, from which structural panels receive diffuse light. */
export const diffuseReach = 160;

/** Bounded depth probes discover visible sources; source geometry determines continuous reception between probes. */
export const diffuseProbeDistances = [8, 40, 88, 152] as const;

/** Low-energy diffuse reception stays below the global light budget at close range. */
export const diffuseIntensity = 0.09;
