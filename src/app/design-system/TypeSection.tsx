import { experience } from "../data/cv";
import { projects } from "../data/projects";
import { Columns, Section, Specimen } from "./layout-parts";
import Measured from "./Measured";
import { describe } from "./tokens";

const STYLES = [
	["text-3xl", projects[0].title],
	["text-xl", "Hochschule für Gestaltung Schwäbisch Gmünd"],
	["text-base", projects[0].summary],
	["text-sm", projects[0].team],
	["text-xs", "© 2026 Steffen Aichele – All rights reserved."],
] as const;

const measured = "flex flex-col items-center gap-5 text-center";

export default function TypeSection() {
	return (
		<Section id="typography" title="Typography" description="Five sizes and one weight. Each size brings its line height and letter spacing.">
			<Columns>
				{STYLES.map(([style, text]) => (
					<Specimen key={style} id={style} title={style} description={describe(style)}>
						<Measured read="type" className={measured}>
							<p className={style}>{text}</p>
						</Measured>
					</Specimen>
				))}
				<Specimen id="font-mono" title="font-mono" description="Departure Mono, for dates. Every character is equally wide, so they line up.">
					<Measured read="type" className={measured}>
						<div className="flex flex-col gap-2 font-mono text-sm">
							{experience.flatMap(({ roles }) => roles.flat().map(({ date }) => <span key={date}>{date}</span>))}
						</div>
					</Measured>
				</Specimen>
			</Columns>
		</Section>
	);
}
