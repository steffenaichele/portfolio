import type { StaticImageData } from "next/image";
import placeholder1 from "@/images/placeholder1.jpg";
import placeholder2 from "@/images/placeholder2.jpg";
import placeholder4 from "@/images/placeholder4.png";
import poster from "@/images/cleanup-route-poster.jpg";
import easHabits from "@/images/eas-habits.jpg";
import easCalendar from "@/images/eas-calendar.jpg";
import upnextBookings from "@/images/upnext-bookings.png";
import upnextEvent from "@/images/upnext-event.png";

export type Demo = "community" | "events" | "habit";

type ImageMedia = {
	kind: "image";
	src: StaticImageData;
	label: string;
	/** Phone shots with transparent edges, never crop them. */
	contain?: boolean;
};

export type Media =
	| ImageMedia
	| { kind: "video"; src: string; poster: StaticImageData; label: string }
	| { kind: "demo"; demo: Demo; label: string };

export type Project = {
	slug: string;
	title: string;
	context: string;
	year: string;
	role: string;
	team: string;
	/** Minutes. */
	readingTime: number;
	summary: string;
	/** The first item is also the work card's image, which flies into the modal. */
	media: [ImageMedia, ...Media[]];
};

// Placeholder copy, facts, images, clip and demos until the real content exists.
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
		media: [
			{ kind: "image", src: placeholder1, label: "Group overview with upcoming clean-ups" },
			{ kind: "demo", demo: "community", label: "Group feed" },
			{ kind: "video", src: "/cleanup-route.mp4", poster, label: "Planning a clean-up route" },
			{ kind: "image", src: placeholder4, label: "Mobile feed of a local group" },
			{ kind: "image", src: placeholder2, label: "Organizer dashboard" },
		],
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
		media: [
			{ kind: "image", src: placeholder2, label: "Event dashboard with ticket sales" },
			{ kind: "demo", demo: "events", label: "Seat reservation" },
			{ kind: "image", src: upnextEvent, label: "Event page with documents", contain: true },
			{ kind: "image", src: upnextBookings, label: "Booked events", contain: true },
		],
	},
	{
		slug: "habit-app",
		title: "Habit App",
		context: "sauberle",
		year: "2023",
		role: "Design & development",
		team: "Solo",
		readingTime: 4,
		summary:
			"A habit tracker that forgives missed days. Streaks bend instead of breaking, which kept test users going for weeks instead of days.",
		media: [
			{ kind: "image", src: placeholder4, label: "Launch poster" },
			{ kind: "demo", demo: "habit", label: "Forgiving streak" },
			{ kind: "image", src: easHabits, label: "Today screen with active habits" },
			{ kind: "image", src: easCalendar, label: "Week view with reminders" },
		],
	},
];
