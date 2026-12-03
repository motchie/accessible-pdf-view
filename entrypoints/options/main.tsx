import { StrictMode } from 'react';
import { rememberSettingsTab, returnToTab } from '../../lib/browser/side-panel';
import { createRoot } from '../../lib/reader/create-root';
// The same settings surface as the side panel: one panel, two ways to reach it.
import App from '../sidepanel/App';
import '../reader/reader.css';
import '../sidepanel/sidepanel.css';

// So the Reader's Settings button brings this tab back rather than opening
// another (#68). Best effort: without session storage, a new tab is opened.
// Nothing clears the record as the page goes — see `SETTINGS_TAB_KEY` for why
// the tab is checked at the moment of reuse instead.
void rememberSettingsTab().catch(() => {});

const root = document.getElementById('root');
if (root) {
  createRoot(root).render(
    <StrictMode>
      <App returnTo={returnToTab(location.search)} />
    </StrictMode>,
  );
}
