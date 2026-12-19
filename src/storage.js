// On-device storage. Data lives in the WebView's localStorage (same key as the
// schematic) and is mirrored to Capacitor Preferences, which Android keeps in the
// app's private storage, so it survives WebView cache clears.
import { Preferences } from '@capacitor/preferences';

export const STORE_KEY = 'planner.v1';

export function persist(json) {
  try { window.localStorage.setItem(STORE_KEY, json); } catch (e) {}
  Preferences.set({ key: STORE_KEY, value: json }).catch(function () {});
}

// Before first render: restore from Preferences if localStorage was wiped,
// or seed Preferences from localStorage the first time the app runs.
export async function restore() {
  var local = null;
  try { local = window.localStorage.getItem(STORE_KEY); } catch (e) {}
  try {
    var r = await Preferences.get({ key: STORE_KEY });
    if (!local && r && r.value) window.localStorage.setItem(STORE_KEY, r.value);
    else if (local && (!r || !r.value)) await Preferences.set({ key: STORE_KEY, value: local });
  } catch (e) {}
}
