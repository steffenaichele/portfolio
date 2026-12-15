"use client";

import { AriaAttributes, ReactNode, Ref } from "react";
import Link from "next/link";
import { getExternalLinkProps, injectExternalSrOnly, Size, ContentType } from "../../lib/clickable";
import styles from "./Button.module.scss";

/**
 * Button — klickbares Element als <button> oder (mit href) <Link>.
 *
 * variant: "primary" (invertiert) | "secondary" (Fläche) | "transparent" (nur Hover-Fläche)
 * size:    "xs" 20px | "sm" 24px | "md" 28px | "lg" 32px | "xl" 40px (Schrift immer 13px)
 * content: "text" | "leadingIcon" | "trailingIcon" | "icon" (nur Icon, quadratisch)
 *
 * Kinder: ein textrahmendes Element (z.B. <span>) und/oder <Icon>; die Reihenfolge
 * der Kinder bestimmt die Position des Icons, content nur Padding/Quadratform.
 *
 * Props:
 *   children  (required)  — <span>Text</span> und/oder <Icon>
 *   variant   (optional)  — default "primary"
 *   size      (optional)  — default "md"
 *   content   (optional)  — default "text"
 *   onClick, external, disabled, type, ref, role, aria-* — wie gehabt
 *
 * Examples:
 *   <Button variant="secondary" content="leadingIcon"><Icon icon={RiAddLine} /><span>Neu</span></Button>
 *   <Button variant="transparent" content="icon" aria-label="Schließen"><Icon icon={RiCloseLine} /></Button>
 */

interface ButtonProps extends AriaAttributes {
	variant?: "primary" | "secondary" | "transparent";
	size?: Size;
	content?: ContentType;
	external?: boolean;
	children: ReactNode;
	href?: string;
	onClick?: () => void;
	disabled?: boolean;
	type?: "button" | "submit" | "reset";
	className?: string;
	ref?: Ref<HTMLAnchorElement | HTMLButtonElement>;
	role?: string;
}

const Button = ({
	variant = "primary",
	size = "md",
	content = "text",
	external = false,
	children,
	href,
	onClick,
	className: classNameProp,
	disabled,
	type = "button",
	ref,
	role,
	...ariaProps
}: ButtonProps) => {
	const className = [styles.base, styles[variant], styles[size], styles[content], classNameProp].filter(Boolean).join(" ");

	const body = external ? injectExternalSrOnly(children, styles.srOnly) : children;

	if (href) {
		return (
			<Link
				ref={ref as Ref<HTMLAnchorElement>}
				href={href}
				onClick={onClick}
				role={role}
				{...ariaProps}
				{...getExternalLinkProps(external)}
				className={className}>
				{body}
			</Link>
		);
	}

	return (
		<button
			ref={ref as Ref<HTMLButtonElement>}
			type={type}
			onClick={onClick}
			disabled={disabled}
			role={role}
			{...ariaProps}
			className={className}>
			{body}
		</button>
	);
};

export default Button;
