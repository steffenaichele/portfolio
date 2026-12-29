import { experience } from "../data/cv";
import { projects } from "../data/projects";
import { Cell, Section } from "./layout-parts";
import Measured from "./Measured";

const STYLES = [
	["text-3xl, tabs and the modal title", "max-w-md text-3xl", projects[0].title],
	["text-xl, item titles", "text-xl", "Hochschule für Gestaltung Schwäbisch Gmünd"],
	["text-base, body text", "text-base", projects[0].summary],
	["text-sm, buttons and facts", "text-sm", projects[0].team],
	["text-xs, footer", "text-xs", "© 2026 Steffen Aichele – All rights reserved."],
] as const;

export default function TypeSection() {
	return (
		<Section id="type" title="Type">
			{STYLES.map(([name, style, text]) => (
				<Cell key={name} name={name}>
					<Measured read="type">
						<p className={style}>{text}</p>
					</Measured>
				</Cell>
			))}
			<Cell name="font-mono, dates">
				<Measured read="type">
					<p className="font-mono text-sm">{experience[1].roles[0][0].date}</p>
				</Measured>
				<div className="flex flex-col gap-2 font-mono text-sm">
					{experience.flatMap(({ roles }) => roles.flat().map(({ date }) => <span key={date}>{date}</span>))}
				</div>
			</Cell>
		</Section>
	);
}
