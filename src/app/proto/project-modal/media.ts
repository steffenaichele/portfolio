// Throwaway prototype data: what each project shows inside the modal.
// Covers and placeholders come from src/images, the phone shots from earlier commits,
// the clip is a generated stand-in (public/proto/cleanup-route.mp4).
import type { StaticImageData } from "next/image";
import type { Demo } from "../showcase/data";
import placeholder1 from "@/images/placeholder1.jpg";
import placeholder2 from "@/images/placeholder2.jpg";
import placeholder4 from "@/images/placeholder4.png";
import poster from "./images/cleanup-route-poster.jpg";
import easHabits from "./images/eas-habits.jpg";
import easCalendar from "./images/eas-calendar.jpg";
import upnextBookings from "./images/upnext-bookings.png";
import upnextEvent from "./images/upnext-event.png";

export type Media =
	// contain: phone shots with transparent edges, never crop them
	| { kind: "image"; src: StaticImageData; label: string; contain?: boolean }
	| { kind: "video"; src: string; poster: StaticImageData; label: string }
	| { kind: "demo"; demo: Demo; label: string };

/** Width / height. Demos size themselves. */
export const ratio = (m: Media) => {
	if (m.kind === "demo") return 1;
	const { width, height } = m.kind === "video" ? m.poster : m.src;
	return width / height;
};

const clip: Media = { kind: "video", src: "/proto/cleanup-route.mp4", poster, label: "Planning a clean-up route" };

export const content: Record<string, Media[]> = {
	"sauberle-community": [
		{ kind: "image", src: placeholder1, label: "Group overview with upcoming clean-ups" },
		{ kind: "demo", demo: "community", label: "Group feed" },
		clip,
		{ kind: "image", src: placeholder4, label: "Mobile feed of a local group" },
		{ kind: "image", src: placeholder2, label: "Organizer dashboard" },
	],
	eventmanagement: [
		{ kind: "image", src: placeholder2, label: "Event dashboard with ticket sales" },
		{ kind: "demo", demo: "events", label: "Seat reservation" },
		{ kind: "image", src: upnextEvent, label: "Event page with documents", contain: true },
		{ kind: "image", src: upnextBookings, label: "Booked events", contain: true },
	],
	"habit-app": [
		{ kind: "image", src: placeholder4, label: "Launch poster" },
		{ kind: "demo", demo: "habit", label: "Forgiving streak" },
		{ kind: "image", src: easHabits, label: "Today screen with active habits" },
		{ kind: "image", src: easCalendar, label: "Week view with reminders" },
	],
	// Worst case: 84-character title, long client name, a single image.
	"internal-tooling": [{ kind: "image", src: placeholder2, label: "Incident timeline" }],
	"booking-flow": [{ kind: "image", src: placeholder4, label: "Booking summary screen" }, clip],
	"design-system": [
		{ kind: "image", src: placeholder1, label: "Component overview" },
		{ kind: "image", src: placeholder2, label: "Token documentation" },
	],
};
