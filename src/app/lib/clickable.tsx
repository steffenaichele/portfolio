import { Children, cloneElement, isValidElement, ReactElement, ReactNode } from "react";
import Icon from "../components/Icon";

export type Size = "xs" | "sm" | "md" | "lg" | "xl";
export type ContentType = "text" | "leadingIcon" | "trailingIcon" | "icon";

// Appends the sr-only suffix inside the text child, so the children stay [text, Icon].
export const injectExternalSrOnly = (
	children: ReactNode,
): ReactNode =>
	Children.map(children, (child) => {
		// An <Icon> from a server component reaches the client as a plain <svg>.
		if (!isValidElement(child) || child.type === Icon || child.type === "svg") return child;
		const textChild = child as ReactElement<{ children?: ReactNode }>;
		return cloneElement(textChild, {
			children: (
				<>
					{textChild.props.children}
					<span className="sr-only"> (Opens in new window)</span>
				</>
			),
		});
	});

export const getExternalLinkProps = (external: boolean) => ({
	target: external ? "_blank" : undefined,
	rel: external ? "noopener noreferrer" : undefined,
});

