import { h, render } from 'preact';
import { App } from '@capacitor/app';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';
import '@fontsource/inter/800.css';
import './app.css';
import { Planner } from './planner.js';
import { restore } from './storage.js';

// Keep the field being typed in visible above the keyboard.
function revealFocused() {
  var el = document.activeElement;
  if (!el || !/^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName)) return;
  try { el.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e) { el.scrollIntoView(); }
}
var revealTimer = null;
function revealSoon() { clearTimeout(revealTimer); revealTimer = setTimeout(revealFocused, 250); }
document.addEventListener('focusin', revealSoon);
window.addEventListener('resize', revealSoon);
if (window.visualViewport) window.visualViewport.addEventListener('resize', revealSoon);
document.addEventListener('input', function (e) {
  if (e.target && e.target.tagName === 'TEXTAREA') revealSoon();
});

restore().then(function () {
  var planner = null;
  render(h(Planner, { ref: function (r) { planner = r; } }), document.getElementById('app'));
  App.addListener('backButton', function () {
    if (!planner || !planner.back()) App.minimizeApp();
  }).catch(function () {});
});
