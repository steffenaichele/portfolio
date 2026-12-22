/** For motion driven by JS, which the CSS media query cannot reach. */
export const prefersReduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
