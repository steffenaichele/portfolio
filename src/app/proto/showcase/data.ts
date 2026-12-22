// Throwaway prototype data. Texts are placeholders, shaped like real case studies.
import type { StaticImageData } from "next/image";
import placeholder1 from "@/images/placeholder1.jpg";
import placeholder2 from "@/images/placeholder2.jpg";
import placeholder4 from "@/images/placeholder4.png";

export type Demo = "community" | "events" | "habit";

export interface Project {
	slug: string;
	title: string;
	context: string;
	year: string;
	role: string;
	team: string;
	readingTime: number;
	summary: string;
	cover: StaticImageData;
	gallery: { src: StaticImageData; alt: string }[];
	demo?: Demo;
}

export const projects: Project[] = [
	{
		slug: "sauberle-community",
		title: "Strengthen a community by revamping the platform",
		context: "sauberle",
		year: "2025",
		role: "Product design, front-end",
		team: "2 designers, 3 engineers",
		readingTime: 9,
		summary:
			"Volunteers kept dropping off after their first clean-up. We rebuilt the platform around local groups, so people see who else shows up and come back.",
		cover: placeholder1,
		gallery: [
			{ src: placeholder1, alt: "Group overview with upcoming clean-ups" },
			{ src: placeholder2, alt: "Organizer dashboard" },
			{ src: placeholder4, alt: "Mobile feed of a local group" },
		],
		demo: "community",
	},
	{
		slug: "eventmanagement",
		title: "Eventmanagement, oida",
		context: "sauberle",
		year: "2024",
		role: "UX research, UI design",
		team: "Solo, with one PM",
		readingTime: 6,
		summary:
			"Organizers managed sign-ups in three spreadsheets. One flow for creating events, capping seats and checking people in replaced all of them.",
		cover: placeholder2,
		gallery: [
			{ src: placeholder2, alt: "Event dashboard with ticket sales" },
			{ src: placeholder1, alt: "Seat capacity settings" },
		],
		demo: "events",
	},
	{
		slug: "habit-app",
		title: "Habit App",
		context: "Side project",
		year: "2023",
		role: "Design & development",
		team: "Solo",
		readingTime: 4,
		summary:
			"A habit tracker that forgives missed days. Streaks bend instead of breaking, which kept test users going for weeks instead of days.",
		cover: placeholder4,
		gallery: [
			{ src: placeholder4, alt: "Today screen with three habits" },
			{ src: placeholder1, alt: "Weekly streak overview" },
		],
		demo: "habit",
	},
	{
		// Worst case: long client name, no demo, single image.
		slug: "internal-tooling",
		title: "Redesigning the internal tooling suite for a regional public transport association",
		context: "Verkehrs- und Tarifverbund Stuttgart",
		year: "2022",
		role: "Interaction design",
		team: "4 designers",
		readingTime: 12,
		summary:
			"Dispatchers switched between eleven tools during an incident. We merged the five they used most into one screen with a shared timeline.",
		cover: placeholder2,
		gallery: [{ src: placeholder2, alt: "Incident timeline" }],
	},
	{
		slug: "booking-flow",
		title: "Cutting a booking flow from seven steps to three",
		context: "Freelance",
		year: "2022",
		role: "UX design",
		team: "1 designer, 2 engineers",
		readingTime: 5,
		summary:
			"Half of all bookings were abandoned at the address step. Moving it after payment and merging the date pickers lifted completions by a third.",
		cover: placeholder4,
		gallery: [{ src: placeholder4, alt: "Booking summary screen" }],
	},
	{
		slug: "design-system",
		title: "Design system",
		context: "sauberle",
		year: "2021",
		role: "Design systems",
		team: "Solo",
		readingTime: 7,
		summary:
			"Three products, three button styles. A shared token set and twelve components brought them back together without a rewrite.",
		cover: placeholder1,
		gallery: [
			{ src: placeholder1, alt: "Component overview" },
			{ src: placeholder2, alt: "Token documentation" },
		],
	},
];
