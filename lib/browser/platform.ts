import { useEffect, useState } from 'react';
import { browser } from 'wxt/browser';

/**
 * Whether this is Firefox for Android (#70).
 *
 * Some of what the settings say is a fact about the desktop browser: that the
 * settings sync between devices, that the browser zooms with Ctrl and +, that
 * the extension has a toolbar button. Where the wording depends on it, the
 * Reader says what is true on the device it is running on.
 *
 * The first of those is the one with a source rather than an observation
 * behind it, and it is quoted no further than the source goes. MDN's
 * browser-compat data marks `storage.sync` on `firefox_android` as a partial
 * implementation, with two notes: "Data isn't synchronized with the user's
 * Mozilla account." and "Storage quota limits are not enforced."
 * (mdn/browser-compat-data, `webextensions/api/storage.json`, read
 * 2026-12-05; the article adds "See Firefox bug 1625257"). So it is *not*
 * synced there, which is what the settings panel says — and that is all that
 * is claimed. Note the second line in particular: the quota is unenforced,
 * which is not the same as the `local` area's rules. MDN does say that
 * `storage.sync` "behaves the same as the `local` storage area", but about
 * Safari, not about Firefox for Android.
 *
 * `runtime.getPlatformInfo()` is the extension's own answer and is what
 * decides. It is asynchronous, so the first render goes by the user agent,
 * which says "Android" on every Firefox for Android; the answer then confirms
 * or corrects it. Outside an extension there is no runtime, and the user agent
 * is all there is.
 */
export function guessAndroidFromUserAgent(userAgent = globalThis.navigator?.userAgent ?? ''): boolean {
  return /\bAndroid\b/.test(userAgent);
}

interface RuntimeApi {
  getPlatformInfo?(): Promise<{ os: string }>;
}

let answer: Promise<boolean> | null = null;

export function isAndroid(): Promise<boolean> {
  answer ??= (async () => {
    const runtime = (browser as unknown as { runtime?: RuntimeApi } | undefined)?.runtime;
    if (!runtime?.getPlatformInfo) return guessAndroidFromUserAgent();
    try {
      return (await runtime.getPlatformInfo()).os === 'android';
    } catch {
      return guessAndroidFromUserAgent();
    }
  })();
  return answer;
}

/** For tests, which hand over a different browser each time. */
export function forgetPlatform(): void {
  answer = null;
}

export function useIsAndroid(): boolean {
  const [android, setAndroid] = useState(guessAndroidFromUserAgent);
  useEffect(() => {
    let cancelled = false;
    void isAndroid().then((value) => {
      if (!cancelled) setAndroid(value);
    });
    return () => {
      cancelled = true;
    };
  }, []);
  return android;
}
