"use client";

import { useState } from "react";
import { Button } from "../components/ui/button";
import Measured from "./Measured";

export default function Play({ duration }: { duration: string }) {
	const [moved, setMoved] = useState(false);
	return (
		<>
			{/* Also moves with reduced motion: pressing is asking for it. */}
			<Measured read="transition" className="flex w-50 flex-col gap-5 text-center">
				<span className={`block size-10 rounded-lg bg-primary transition-transform ease-ui ${duration} ${moved ? "translate-x-40" : ""}`} />
			</Measured>
			<Button variant="secondary" onClick={() => setMoved(!moved)}>
				Play
			</Button>
		</>
	);
}
