"use client";

import { Progress as ProgressPrimitive } from "@base-ui/react/progress";
import { cn } from "cn";

type Props = Omit<ProgressPrimitive.Root.Props, "value" | "children"> & { value: number; "aria-label": string };

export function Progress({ className, value, max = 100, ...props }: Props) {
	return (
		<ProgressPrimitive.Root data-slot="progress" value={value} max={max} className={cn("w-full", className)} {...props}>
			<ProgressPrimitive.Track className="h-1.5 overflow-hidden rounded-sm bg-muted">
				{/* Base UI sets the width. Scaling instead only needs the compositor. */}
				<ProgressPrimitive.Indicator
					className="origin-left bg-primary transition-transform duration-(--duration-move)"
					style={{ width: "100%", transform: `scaleX(${value / max})` }}
				/>
			</ProgressPrimitive.Track>
		</ProgressPrimitive.Root>
	);
}
