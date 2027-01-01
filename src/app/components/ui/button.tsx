import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

const variants = cva(
	[
		"relative inline-flex shrink-0 cursor-pointer items-center justify-center text-sm leading-none font-medium whitespace-nowrap select-none",
		"transition-[color,background-color,scale] active:scale-97",
		"focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
		"disabled:scale-100 disabled:cursor-not-allowed disabled:bg-disabled disabled:text-disabled-foreground",
		"[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
	],
	{
		variants: {
			variant: {
				default: "bg-primary text-primary-foreground hover:bg-primary-hover active:bg-primary-active",
				secondary: "bg-secondary text-secondary-foreground hover:bg-secondary-hover active:bg-secondary-active",
				ghost: "text-muted-foreground hover:bg-accent hover:text-accent-foreground active:bg-accent-active disabled:bg-transparent",
				// The fill is the pill that glides behind them, see SectionNav. In the mobile menu each has its own.
				nav: "text-muted-foreground hover:text-accent-foreground aria-[current]:text-primary max-lg:hover:bg-accent max-lg:active:bg-accent-active",
				standout: "bg-standout text-standout-foreground hover:bg-standout-hover",
			},
			// The icon sizes are square. `after` widens the small ones to a 40–44px hit area.
			size: {
				xs: "h-5 gap-1 rounded-sm px-1.5 [&_svg:not([class*='size-'])]:size-3",
				sm: "h-6 gap-1 rounded-md px-2",
				default: "h-7 gap-1.5 rounded-md px-2.5",
				lg: "h-8 gap-1.5 rounded-lg px-3",
				xl: "h-10 gap-2 rounded-lg px-4 [&_svg:not([class*='size-'])]:size-5",
				nav: "h-7 rounded-md px-2.5 max-lg:h-11 max-lg:w-full max-lg:justify-start max-lg:rounded-lg max-lg:px-2 max-lg:text-base",
				"icon-xs": "size-5 rounded-sm [&_svg:not([class*='size-'])]:size-3",
				"icon-sm": "size-6 rounded-md after:absolute after:-inset-2.5",
				icon: "size-7 rounded-md after:absolute after:-inset-1.5",
				"icon-lg": "size-8 rounded-lg after:absolute after:-inset-1.5",
				"icon-xl": "size-10 rounded-lg [&_svg:not([class*='size-'])]:size-5",
			},
		},
		defaultVariants: { variant: "default", size: "default" },
	},
);

/** For a link that looks like a button: `<Link className={buttonVariants({ size: "lg" })}>`. */
export const buttonVariants = (props?: Parameters<typeof variants>[0]) => cn(variants(props));

export function Button({ className, variant, size, ...props }: ButtonPrimitive.Props & VariantProps<typeof variants>) {
	return <ButtonPrimitive data-slot="button" className={cn(variants({ variant, size }), className)} {...props} />;
}
