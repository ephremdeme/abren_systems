// Hustle Street's store links: the one place to change them.
//
// A badge links to its store only when `live` is true AND `url` is set. Otherwise it shows greyed
// out with "Coming soon" and is not a link, and that store gets no QR code.
//
// To go live on a store: set its `live` to true (and, for the App Store, paste the URL first).
// The App Store ID for the `apple-itunes-app` banner is read from the URL's `id…` part.

export const GOOGLE_PLAY = {
  url: 'https://play.google.com/store/apps/details?id=com.abrensystems.hustlestreet',
  // Live: the listing ("Hustle Street: Board Game") answered 200 on 5 Dec 2026.
  live: true,
};

export const APP_STORE = {
  url: 'https://apps.apple.com/app/hustle-street/id6835446756',
  // Set live on 5 Dec 2026, ahead of Apple's release: until the app is published, this link
  // returns 404.
  live: true,
};

export type Store = 'app-store' | 'google-play';

export function storeUrl(store: Store): string | null {
  const s = store === 'app-store' ? APP_STORE : GOOGLE_PLAY;
  return s.live && s.url ? s.url : null;
}

/** The numeric App Store ID, once the App Store link is live; null before. */
export function appStoreId(): string | null {
  const url = storeUrl('app-store');
  return url?.match(/\/id(\d+)/)?.[1] ?? null;
}
