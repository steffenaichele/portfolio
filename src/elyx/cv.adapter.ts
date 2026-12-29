// Makes the values CvItem takes from plain props, so they can be edited in Elyx (see "elyx" in package.json).
import type { CvEntry, CvRole } from "../app/data/cv";
import logo from "../images/placeholder1.jpg";

export function organization({ name = "Future Forms" }: { name?: string } = {}): NonNullable<CvEntry["organization"]> {
	return { name, href: "https://example.com", logo };
}

export function roles({
	scenario = "one-role",
	title = "Interaction Design Intern",
	date = "03/23 → 08/23",
}: {
	/** Roles in one group follow each other, a divider separates groups. */
	scenario?: "one-role" | "two-roles" | "two-groups";
	/** Of the first role. */
	title?: string;
	/** Of the first role. */
	date?: string;
} = {}): CvRole[][] {
	const first = { title, date };
	const second = { title: "Digital Designer", date: "01/20 → 03/21" };
	if (scenario === "two-roles") return [[first, second]];
	if (scenario === "two-groups") return [[first], [second]];
	return [[first]];
}
