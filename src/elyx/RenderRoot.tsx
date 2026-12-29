// Wraps every component Elyx renders (see "elyx" in package.json). The app never imports it.
import type { ReactNode } from "react";
import { imageConfigDefault } from "next/dist/shared/lib/image-config";
import { ImageConfigContext } from "next/dist/shared/lib/image-config-context.shared-runtime";

// globals.css compiled by `pnpm elyx:css`: Elyx doesn't run Tailwind. elyx.json names the same file.
import "./tailwind.css";
import "./root.css";

// There is no server to resize images, so next/image has to use the files as they are.
const images = { ...imageConfigDefault, unoptimized: true };

// Dark mode needs nothing here, theme.css follows prefers-color-scheme.
export function RenderRoot({ children }: { children: ReactNode }) {
	return <ImageConfigContext.Provider value={images}>{children}</ImageConfigContext.Provider>;
}
