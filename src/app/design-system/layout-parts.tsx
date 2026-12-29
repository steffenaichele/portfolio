import type { ReactNode } from "react";

export const Section = ({ id, title, children }: { id: string; title: string; children: ReactNode }) => (
	<section id={id} aria-labelledby={`${id}-title`} className="flex scroll-mt-10 flex-col gap-8 pt-10">
		<h2 id={`${id}-title`} className="text-3xl">
			{title}
		</h2>
		{children}
	</section>
);

export const Cell = ({ name, children }: { name: string; children: ReactNode }) => (
	<div className="flex min-w-0 flex-col gap-5 border-t border-border pt-3">
		<h3 className="text-sm text-muted-foreground">{name}</h3>
		{children}
	</div>
);
