import type { StaticImageData } from "next/image";
import placeholder from "@/images/placeholder1.jpg";

export type CvRole = { title: string; date: string };

export type CvEntry = {
	id: string;
	organization?: { name: string; href: string; logo: StaticImageData };
	description?: string;
	/** Each group is separated by a divider. */
	roles: CvRole[][];
};

// Placeholder copy, links and logos until the real content exists.
const description =
	"lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.";
const organization = (name: string) => ({ name, href: "https://example.com", logo: placeholder });

export const experience: CvEntry[] = [
	{
		id: "freelance",
		description,
		roles: [[{ title: "Freelance Visual & Product Designer", date: "Since 03/25" }]],
	},
	{
		id: "future-forms",
		organization: organization("Future Forms"),
		description,
		roles: [
			[
				{ title: "Working Student UX Design & Engineering", date: "09/23 → 06/24" },
				{ title: "Interaction Design Intern", date: "03/23 → 08/23" },
			],
		],
	},
	{
		id: "halbautomaten",
		organization: organization("halbautomaten Communicationdesign"),
		description,
		roles: [[{ title: "Communicationdesigner", date: "03/22 → 02/23" }]],
	},
	{
		id: "amplify",
		organization: organization("amplify design"),
		description,
		roles: [
			[{ title: "Digital Designer (Working Student)", date: "06/21 → 09/21" }],
			[
				{ title: "Digital Designer", date: "01/20 → 03/21" },
				{
					title: "Apprenticeship as Media Designer for Digital and Print Media (Conception and Visualisation)",
					date: "10/18 → 01/20",
				},
			],
		],
	},
	{
		id: "paperdice",
		organization: organization("Paperdice Solutions"),
		description,
		roles: [
			[
				{
					title: "Apprenticeship as Media Designer for Digital and Print Media (Design and Technology)",
					date: "07/17 → 09/18",
				},
			],
		],
	},
];

export const education: CvEntry[] = [
	{
		id: "hfg",
		organization: organization("Hochschule für Gestaltung Schwäbisch Gmünd"),
		roles: [[{ title: "Interaction Design (BA)", date: "03/21 → 07/24" }]],
	},
	{
		id: "jgs",
		organization: organization("Johannes-Gutenberg-Schule Stuttgart"),
		roles: [[{ title: "Media Designer Digital & Print", date: "08/18 → 01/20" }]],
	},
	{
		id: "gs-gmuend",
		organization: organization("Gewerbliche Schule Schwäbisch Gmünd"),
		roles: [[{ title: "General Higher Education Entrance Qualification (Design and Media Technology)", date: "09/12 → 07/16" }]],
	},
];
