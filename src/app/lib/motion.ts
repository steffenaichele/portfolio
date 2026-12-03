// Geteilte Motion-Primitive für JS-getriebene Animationen. CSS liest Dauern/
// Easing aus den Tokens in styles/_tokens.scss; die wenigen JS-Pfade, die ohne
// CSS auskommen müssen (motion/react-Bezier, FLIP-Mathe), teilen sich hier eine
// einzige Quelle statt jeweils eigene Kopien.

// CSS @media (prefers-reduced-motion) erreicht keine Inline-Styles — JS-Pfade
// (Lightbox-FLIP) müssen die Systemeinstellung selbst abfragen.
export function prefersReducedMotion(): boolean {
	return (
		typeof window !== "undefined" &&
		window.matchMedia("(prefers-reduced-motion: reduce)").matches
	);
}

// Geometrie eines Elements (relativ zum Wrapper), für den FLIP-Übergang.
export type Bounds = { left: number; top: number; width: number; height: number };

// Inverse FLIP-Transform: lässt ein bereits an targetBounds platziertes Element
// visuell noch an previousBounds erscheinen. Anschließend auf Identität animieren
// ergibt das Gleiten (center-basiert, reiner Compositor-Pfad).
export function computeFlipTransform(
	previousBounds: Bounds,
	targetBounds: Bounds,
): string {
	const deltaX =
		previousBounds.left +
		previousBounds.width / 2 -
		(targetBounds.left + targetBounds.width / 2);
	const deltaY =
		previousBounds.top +
		previousBounds.height / 2 -
		(targetBounds.top + targetBounds.height / 2);
	const scaleX = targetBounds.width
		? previousBounds.width / targetBounds.width
		: 1;
	const scaleY = targetBounds.height
		? previousBounds.height / targetBounds.height
		: 1;
	return `translate(${deltaX}px, ${deltaY}px) scaleX(${scaleX}) scaleY(${scaleY})`;
}
