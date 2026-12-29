"use client";

// Mini prototypes, on a panel so they read as "a piece of the product".
import { useState, type ReactNode } from "react";
import { RiHeart3Fill, RiHeart3Line, RiChat3Line, RiAddLine, RiSubtractLine } from "@remixicon/react";
import type { Demo } from "../../data/projects";
import { Button } from "../ui/button";
import { Progress } from "../ui/progress";
import { Toggle } from "../ui/toggle";

const Panel = ({ children }: { children: ReactNode }) => (
	<div className="flex w-full flex-col gap-4 rounded-2xl bg-card-panel p-4 text-sm shadow-sm">{children}</div>
);

function CommunityDemo() {
	const [liked, setLiked] = useState(false);
	return (
		<Panel>
			<div className="flex items-center gap-3">
				<span className="size-8 shrink-0 rounded-full bg-secondary-active" aria-hidden="true" />
				<div>
					<p>Clean-up crew Gmünd</p>
					<p className="text-muted-foreground">Saturday, 10:00 · Remsufer</p>
				</div>
			</div>
			<p>32 bags collected. Thanks to everyone who showed up in the rain!</p>
			<div className="flex gap-2">
				<Toggle pressed={liked} onPressedChange={setLiked}>
					{liked ? <RiHeart3Fill /> : <RiHeart3Line />}
					<span className="tabular-nums">{liked ? 25 : 24}</span>
					<span className="sr-only">likes</span>
				</Toggle>
				<span className="flex h-7 items-center gap-1.5 px-2 text-muted-foreground">
					<RiChat3Line size={16} aria-hidden="true" />
					<span className="tabular-nums">7</span>
					<span className="sr-only">replies</span>
				</span>
			</div>
		</Panel>
	);
}

const CAPACITY = 120;
const SOLD = 96;

function EventsDemo() {
	const [qty, setQty] = useState(2);
	const [reserved, setReserved] = useState(false);
	const sold = SOLD + (reserved ? qty : 0);
	return (
		<Panel>
			<div>
				<p>Summer clean-up</p>
				<p className="text-muted-foreground">
					<span className="tabular-nums">{sold}</span> of {CAPACITY} seats taken
				</p>
			</div>
			<Progress value={sold} max={CAPACITY} aria-label="Seats taken" />
			<div className="flex flex-wrap items-center justify-between gap-3">
				<div className="flex items-center gap-2">
					<Button
						variant="secondary"
						size="icon"
						aria-label="One ticket less"
						disabled={reserved || qty <= 1}
						onClick={() => setQty(qty - 1)}>
						<RiSubtractLine />
					</Button>
					<span className="tabular-nums" aria-live="polite">
						{qty}
					</span>
					<Button
						variant="secondary"
						size="icon"
						aria-label="One ticket more"
						disabled={reserved || qty >= 6}
						onClick={() => setQty(qty + 1)}>
						<RiAddLine />
					</Button>
				</div>
				<Button variant="secondary" onClick={() => setReserved(!reserved)}>
					{reserved ? "Cancel reservation" : `Reserve ${qty} ${qty === 1 ? "seat" : "seats"}`}
				</Button>
			</div>
		</Panel>
	);
}

const DAYS = ["M", "T", "W", "T", "F", "S", "S"];

function HabitDemo() {
	const [done, setDone] = useState([true, true, false, true, true, true, false]);
	// Forgiving streak: one missed day doesn't reset it, two in a row do.
	let streak = 0;
	let misses = 0;
	for (let i = done.length - 1; i >= 0; i--) {
		if (done[i]) {
			streak++;
			misses = 0;
		} else if (++misses === 2) break;
	}
	return (
		<Panel>
			<div>
				<p>Read 10 pages</p>
				<p className="text-muted-foreground">
					<span className="tabular-nums">{streak}</span>-day streak · one miss allowed
				</p>
			</div>
			<div className="grid grid-cols-7 gap-1.5">
				{DAYS.map((d, i) => (
					<Toggle
						key={i}
						variant="secondary"
						size="circle"
						pressed={done[i]}
						aria-label={`Day ${i + 1}`}
						onPressedChange={(pressed) => setDone(done.map((v, j) => (j === i ? pressed : v)))}>
						{d}
					</Toggle>
				))}
			</div>
		</Panel>
	);
}

export default function DemoFor({ demo }: { demo: Demo }) {
	if (demo === "community") return <CommunityDemo />;
	if (demo === "events") return <EventsDemo />;
	return <HabitDemo />;
}
