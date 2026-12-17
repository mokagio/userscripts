// ==UserScript==
// @name         Linear - Close tab after handing off to the app
// @namespace    https://github.com/mokagio/userscripts
// @description  Close the leftover "Link opened in the Linear app" tab once a link has opened in the desktop app
// @version      1.0.0
// @author       mokagio
// @license      MIT
// @match        https://linear.app/*
// @grant        window.close
// @run-at       document-idle
// @downloadURL  https://raw.githubusercontent.com/mokagio/userscripts/main/linear-close-app-handoff-tab.user.js
// @updateURL    https://raw.githubusercontent.com/mokagio/userscripts/main/linear-close-app-handoff-tab.user.js
// ==/UserScript==

const HANDOFF_TEXT = 'Link opened in the Linear app';
const STAY_BUTTON_TEXT = 'Open here instead';

const isHandoffPage = () =>
  document.body?.innerText.includes(HANDOFF_TEXT) &&
  [...document.querySelectorAll('button, a')].some(el => el.textContent.trim() === STAY_BUTTON_TEXT);

const closeIfHandoff = () => {
  if (!isHandoffPage()) return false;
  setTimeout(() => window.close(), 1500);
  return true;
};

if (new URLSearchParams(location.search).get('noRedirect') === '1' && !closeIfHandoff()) {
  const observer = new MutationObserver(() => {
    if (closeIfHandoff()) observer.disconnect();
  });
  observer.observe(document.body, { childList: true, subtree: true });
  setTimeout(() => observer.disconnect(), 10000);
}
