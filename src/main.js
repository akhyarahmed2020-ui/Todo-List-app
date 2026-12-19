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
  // Scroll only the sheet the field sits in, never the page itself.
  var box = el.parentElement;
  while (box && box !== document.body) {
    var oy = getComputedStyle(box).overflowY;
    if ((oy === 'auto' || oy === 'scroll') && box.scrollHeight > box.clientHeight) break;
    box = box.parentElement;
  }
  if (!box || box === document.body) return;
  var b = box.getBoundingClientRect(), r = el.getBoundingClientRect();
  var vh = window.visualViewport ? window.visualViewport.height : window.innerHeight;
  var top = Math.max(b.top, 0) + 12, bottom = Math.min(b.bottom, vh) - 12;
  // A field that fits is centred; a tall one (notes) is lined up with the top.
  var delta = r.height <= bottom - top ? (r.top + r.bottom) / 2 - (top + bottom) / 2 : r.top - top;
  if (Math.abs(delta) > 4) box.scrollBy({ top: delta, behavior: 'smooth' });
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
