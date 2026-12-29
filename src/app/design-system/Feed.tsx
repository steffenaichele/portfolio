import styles from "./Feed.module.scss";

const LINES = [
	["the date under a project title", "muted-foreground", "surface-background"],
	["the one button people should press", "primary", "fill-primary"],
	["a thin line around a panel", "shadow-outline", "shadow-outline"],
	["how round a card should be", "rounded-2xl", "corners"],
	["a panel inside a card", "card-panel", "nested-cards"],
	["how fast a button reacts to the pointer", "duration-state", "duration-state"],
	["text people read, not scan", "text-base", "text-base"],
	["a play button on top of a photo", "standout", "fill-standout"],
	["something is on or off", "Toggle", "toggle-states"],
	["how many seats are taken", "Progress", "progress"],
	["the outline while using the keyboard", "ring", "line-ring"],
	["dim the page behind a dialog", "overlay", "fill-overlay"],
] as const;

const List = ({ tabIndex }: { tabIndex?: number }) => (
	<ul>
		{LINES.map(([need, token, id]) => (
			<li key={token} className="flex h-10 items-center justify-end gap-2 pr-1 whitespace-nowrap">
				<span className="text-muted-foreground">&gt; {need}</span>
				<span aria-hidden="true" className="text-muted-foreground">
					→
				</span>
				<a href={`#${id}`} tabIndex={tabIndex} className="hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
					{token}
				</a>
			</li>
		))}
	</ul>
);

export default function Feed() {
	return (
		<div className={`h-40 min-w-0 font-mono text-xs lg:h-80 lg:flex-1 ${styles.feed}`}>
			<div className={styles.track}>
				<List />
				{/* Not `inert`: the copies are on screen half of the time and have to be clickable. */}
				<div aria-hidden="true">
					<List tabIndex={-1} />
					<List tabIndex={-1} />
				</div>
			</div>
		</div>
	);
}
