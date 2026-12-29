import type { ReactNode } from "react";

export const Section = ({ id, title, description, children }: { id: string; title: string; description: string; children: ReactNode }) => (
	<section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-10 border-t border-border py-10 lg:scroll-mt-0">
		<h2 id={`${id}-title`} className="text-xl">
			{title}
		</h2>
		<p className="mt-2 mb-8 text-base text-muted-foreground">{description}</p>
		{children}
	</section>
);

/** Two columns of specimens that fill up without gaps. A specimen outside of it takes the full width. */
export const Columns = ({ children }: { children: ReactNode }) => <div className="gap-5 md:columns-2">{children}</div>;

/** Not a `Card`: the cards, fills and shadows it shows would disappear on one. */
export const Specimen = ({ id, title, description, children }: { id: string; title: string; description: string; children: ReactNode }) => (
	// The gap is padding: a margin is dropped at the end of a column.
	<div id={id} className="scroll-mt-20 break-inside-avoid pb-5 lg:scroll-mt-6">
		<article className="flex flex-col rounded-2xl shadow-outline">
			<div className="flex flex-col gap-1 px-5 pt-5">
				<h3 className="text-base">{title}</h3>
				<p className="text-sm text-pretty text-muted-foreground">{description}</p>
			</div>
			<div className="flex flex-col items-center gap-5 px-5 py-8">{children}</div>
		</article>
	</div>
);
