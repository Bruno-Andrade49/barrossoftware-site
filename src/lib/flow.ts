export type FlowStats = { x: number; y: number; agitation: number; fps: number };

export const flowBus = new EventTarget();
export const flowState = { count: 0 };
