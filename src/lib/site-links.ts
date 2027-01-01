/**
 * Google Play listing. Both Play Store buttons on the website read this.
 * Leave it empty until you have the real link — those buttons will not open anything.
 * Paste a full https URL, for example:
 * "https://play.google.com/store/apps/details?id=com.example.campuslyt"
 */
export const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=in.campuslyt.app";

export function playStoreHref(): string | null {
  const url = PLAY_STORE_URL.trim();
  if (!url.startsWith("https://")) return null;
  return url;
}
