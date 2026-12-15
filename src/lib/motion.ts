// Easing em degraus: o movimento "anda" em quadros, como um sprite.
export const steps = (n: number) => (t: number) => Math.min(1, Math.ceil(t * n) / n);
export const STEP_EASE = steps(6);
export const colorVar = (c: string) => `var(--${c})`;
