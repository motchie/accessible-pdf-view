import { messagesFor, type Locale } from '../../lib/i18n';

/**
 * What the settings page is called, in the interface's language.
 *
 * `設定 — Accessible PDF View`: what this page is, then what it belongs to —
 * the order `readerTabTitle` uses, for the same reason.
 *
 * It is the options page that needs this (#68). Where there is no side panel
 * the settings are a tab of their own, and a tab title is read from outside
 * the page: cycling tabs with a screen reader, or looking along a strip of
 * them. The title in `index.html` is static, so it stays English however the
 * reader has set the interface language — and this page is where that language
 * is chosen, so it is the last page that should be read out in the wrong one.
 *
 * The side panel takes it too. Its title is not surfaced as a tab, so nothing
 * there depends on it; having one surface title itself and the other not would
 * be a difference to explain rather than a behaviour to rely on.
 */
export function settingsPageTitle(locale: Locale): string {
  const m = messagesFor(locale);
  return `${m.settings.title} — ${m.app.name}`;
}
