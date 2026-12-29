import { Columns, Section, Specimen } from "./layout-parts";
import Play from "./Play";
import { describe } from "./tokens";

const DURATIONS = [
	["duration-state", "duration-(--duration-state)"],
	["duration-move", "duration-(--duration-move)"],
] as const;

export default function MotionSection() {
	return (
		<Section id="motion" title="Motion" description="Two durations with one easing. Only position and opacity move, never the layout.">
			<Columns>
				{DURATIONS.map(([name, duration]) => (
					<Specimen key={name} id={name} title={name} description={describe(`--${name}`)}>
						<Play duration={duration} />
					</Specimen>
				))}
			</Columns>
		</Section>
	);
}
