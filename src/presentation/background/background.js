import WindowTitler from '/src/WindowTitler.js';

const windowTitler = new WindowTitler();

// Needs to listen in case the user restores windows by clicking the restore button in the session
// manager window.
// http://kb.mozillazine.org/Browser.sessionstore.max_resumed_crashes
//
// There doesn't seem to be an appropriate event firing after the session is restored so resorting
// to this one instead.
browser.tabs.onCreated.addListener(() => {
  windowTitler.refreshPresentationForAllWindows();
});

browser.windows.onCreated.addListener(() => {
  windowTitler.refreshPresentationForAllWindows();
});

browser.windows.onFocusChanged.addListener(() => {
  windowTitler.refreshPresentationForAllWindows();
});

// Needs to run if the session is restored automatically, without the session manager window.
windowTitler.refreshPresentationForAllWindows();

// At startup this script can run before the session restore has put back the stored window
// titles, and no event follows when it has.
[2, 5, 10, 20, 40, 60].forEach((delaySeconds) => {
  setTimeout(() => windowTitler.refreshPresentationForAllWindows(), delaySeconds * 1000);
});
