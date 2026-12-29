"use client";

import { Toggle as TogglePrimitive } from "@base-ui/react/toggle";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

const toggleVariants = cva(
	[
		"relative inline-flex cursor-pointer items-center justify-center gap-1.5 text-sm leading-none font-medium whitespace-nowrap text-muted-foreground select-none",
		"transition-[color,background-color,scale] active:scale-97",
		"focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
		"disabled:scale-100 disabled:cursor-not-allowed disabled:bg-disabled disabled:text-disabled-foreground",
		"[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
	],
	{
		variants: {
			variant: {
				default: "hover:bg-accent hover:text-accent-foreground data-pressed:not-disabled:text-foreground disabled:bg-transparent",
				secondary:
					"bg-secondary hover:bg-secondary-hover data-pressed:not-disabled:bg-primary data-pressed:not-disabled:text-primary-foreground data-pressed:not-disabled:hover:bg-primary-hover",
			},
			size: {
				default: "h-7 rounded-md px-2",
				icon: "size-7 rounded-md after:absolute after:-inset-1.5",
				circle: "aspect-square w-full rounded-full", // as wide as its grid cell
			},
		},
		defaultVariants: { variant: "default", size: "default" },
	},
);

export function Toggle({ className, variant, size, ...props }: TogglePrimitive.Props & VariantProps<typeof toggleVariants>) {
	return <TogglePrimitive data-slot="toggle" className={cn(toggleVariants({ variant, size }), className)} {...props} />;
}
