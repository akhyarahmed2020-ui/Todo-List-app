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

restore().then(function () {
  var planner = null;
  render(h(Planner, { ref: function (r) { planner = r; } }), document.getElementById('app'));
  App.addListener('backButton', function () {
    if (!planner || !planner.back()) App.minimizeApp();
  }).catch(function () {});
});
