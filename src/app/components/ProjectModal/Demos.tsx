"use client";

import { useState } from "react";
import { RiHeart3Fill, RiHeart3Line, RiChat3Line, RiAddLine, RiSubtractLine } from "@remixicon/react";
import type { Demo } from "../../data/projects";
import s from "./demos.module.scss";

function CommunityDemo() {
	const [liked, setLiked] = useState(false);
	return (
		<div className={s.post}>
			<div className={s.postHead}>
				<span className={s.avatar} aria-hidden="true" />
				<div>
					<p className={s.strong}>Clean-up crew Gmünd</p>
					<p className={s.muted}>Saturday, 10:00 · Remsufer</p>
				</div>
			</div>
			<p className={s.body}>32 bags collected. Thanks to everyone who showed up in the rain!</p>
			<div className={s.actions}>
				<button
					type="button"
					className={s.iconBtn}
					aria-pressed={liked}
					onClick={() => setLiked(!liked)}>
					{liked ? <RiHeart3Fill size={16} /> : <RiHeart3Line size={16} />}
					<span className={s.num}>{liked ? 25 : 24}</span>
					<span className="sr-only">likes</span>
				</button>
				<span className={s.iconBtnStatic}>
					<RiChat3Line size={16} aria-hidden="true" />
					<span className={s.num}>7</span>
					<span className="sr-only">replies</span>
				</span>
			</div>
		</div>
	);
}

const CAPACITY = 120;
const SOLD = 96;

function EventsDemo() {
	const [qty, setQty] = useState(2);
	const [reserved, setReserved] = useState(false);
	const sold = SOLD + (reserved ? qty : 0);
	return (
		<div className={s.event}>
			<div>
				<p className={s.strong}>Summer clean-up</p>
				<p className={s.muted}>
					<span className={s.num}>{sold}</span> of {CAPACITY} seats taken
				</p>
			</div>
			<div className={s.bar} aria-hidden="true">
				<span className={s.barFill} style={{ transform: `scaleX(${sold / CAPACITY})` }} />
			</div>
			<div className={s.eventRow}>
				<div className={s.stepper}>
					<button
						type="button"
						className={s.stepBtn}
						aria-label="One ticket less"
						disabled={reserved || qty <= 1}
						onClick={() => setQty(qty - 1)}>
						<RiSubtractLine size={16} />
					</button>
					<span className={s.num} aria-live="polite">
						{qty}
					</span>
					<button
						type="button"
						className={s.stepBtn}
						aria-label="One ticket more"
						disabled={reserved || qty >= 6}
						onClick={() => setQty(qty + 1)}>
						<RiAddLine size={16} />
					</button>
				</div>
				<button type="button" className={s.primary} onClick={() => setReserved(!reserved)}>
					{reserved ? "Cancel reservation" : `Reserve ${qty} ${qty === 1 ? "seat" : "seats"}`}
				</button>
			</div>
		</div>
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
		<div className={s.habit}>
			<div>
				<p className={s.strong}>Read 10 pages</p>
				<p className={s.muted}>
					<span className={s.num}>{streak}</span>-day streak · one miss allowed
				</p>
			</div>
			<div className={s.days}>
				{DAYS.map((d, i) => (
					<button
						key={i}
						type="button"
						className={s.day}
						aria-pressed={done[i]}
						aria-label={`Day ${i + 1}`}
						onClick={() => setDone(done.map((v, j) => (j === i ? !v : v)))}>
						{d}
					</button>
				))}
			</div>
		</div>
	);
}

export default function DemoFor({ demo }: { demo: Demo }) {
	if (demo === "community") return <CommunityDemo />;
	if (demo === "events") return <EventsDemo />;
	return <HabitDemo />;
}
