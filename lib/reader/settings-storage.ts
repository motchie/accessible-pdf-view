import { storage } from 'wxt/utils/storage';
import { DEFAULT_SETTINGS, type ReaderSettings } from './settings';

/**
 * Where the display settings are kept.
 *
 * Split from `settings.ts` deliberately: `defineItem` runs its migration check
 * eagerly, which touches `browser.runtime` the moment this module is imported.
 * Keeping that in its own file lets the pure mapping be imported anywhere —
 * a unit test, a future non-extension context — without needing a browser.
 *
 * One object rather than five keys, and `sync` rather than `local`: someone who
 * needs 150% text needs it on every machine they use, and setting it again on
 * each one is the friction this exists to remove. Nothing from any document is
 * stored here, which is what makes syncing it unobjectionable.
 *
 * **It does not buy that on every target.** On Firefox for Android the data is
 * not synchronised with the user's Mozilla account, so there `sync` saves
 * nobody the second setting-up — see `lib/browser/platform.ts` for the source,
 * and `settings.storageHintAndroid`, which is how the settings panel says so
 * rather than promising something that does not happen (#70). `sync` is still
 * the right area: it costs nothing where it does not sync, and changing it per
 * target would strand the settings already written under this key.
 */
export const readerSettings = storage.defineItem<ReaderSettings>('sync:apv-settings', {
  fallback: DEFAULT_SETTINGS,
  version: 1,
});
