"use client";

import { useState } from "react";
import { Button } from "../components/ui/button";
import { Cell, Section } from "./layout-parts";
import Measured from "./Measured";

const PAIRS = [
	["duration-state with ease-ui: hover, color, press", "duration-(--duration-state)"],
	["duration-move with ease-ui: sliding pills", "duration-(--duration-move)"],
] as const;

function Tile({ name, duration }: { name: string; duration: string }) {
	const [moved, setMoved] = useState(false);
	return (
		<Cell name={name}>
			{/* Also moves with reduced motion: pressing is asking for it. */}
			<Measured read="transition">
				<span className={`block size-10 rounded-lg bg-primary transition-transform ease-ui ${duration} ${moved ? "translate-x-40" : ""}`} />
			</Measured>
			<Button variant="secondary" className="self-start" onClick={() => setMoved(!moved)}>
				Play
			</Button>
		</Cell>
	);
}

export default function MotionSection() {
	return (
		<Section id="motion" title="Motion">
			{PAIRS.map(([name, duration]) => (
				<Tile key={name} name={name} duration={duration} />
			))}
		</Section>
	);
}
