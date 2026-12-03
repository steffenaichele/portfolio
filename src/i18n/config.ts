// Launch ist EN-only. "de" kommt post-launch zurück — dann hier ergänzen und
// einen Sprachumschalter wieder einbauen.
const locales = ["en"] as const;
export type Locale = (typeof locales)[number];

export const DEFAULT_LOCALE: Locale = "en";

export function isLocale(value: string | undefined | null): value is Locale {
	return (locales as readonly string[]).includes(value ?? "");
}
