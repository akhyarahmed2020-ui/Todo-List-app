// Planner logic, ported from the v19 schematic (Main.dc.html).
import { Component } from 'preact';
import { view } from './view.js';
import { persist, STORE_KEY } from './storage.js';

var PL_CATS = [
  { id: 'sched', name: 'Routine', c: '#EF5B3F' },
  { id: 'work', name: 'Work', c: '#3E64F2' },
  { id: 'health', name: 'Health', c: '#3DDC84' },
  { id: 'personal', name: 'Personal', c: '#8A46FF' },
  { id: 'study', name: 'Study', c: '#82B1FF' }
];
var PL_MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
var PL_KINDS = [
  { id: 'task', name: 'Task', icon: 'M4 12l5 5L20 6', time: '' },
  { id: 'event', name: 'Event', icon: 'M4 6h16v14H4zM4 10h16M9 3v4M15 3v4', time: 'Starts at (optional)' },
  { id: 'deadline', name: 'Deadline', icon: 'M5 21V4M5 4h11l-2 4 2 4H5', time: 'Due by (optional)' },
  { id: 'reminder', name: 'Reminder', icon: 'M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 21h4', time: 'Remind at (optional)' }
];
function plKind(id) { for (var i = 0; i < PL_KINDS.length; i++) if (PL_KINDS[i].id === id) return PL_KINDS[i]; return PL_KINDS[0]; }
function plTime(t) { if (!t) return ''; var p = t.split(':'), h = +p[0]; return (h % 12 || 12) + ':' + p[1] + (h < 12 ? ' AM' : ' PM'); }
var PL_REPEATS = { none: 'Just this day', daily: 'Every day', weekdays: 'Every weekday', weekly: 'Every week', monthly: 'Every month' };
function plPad(n) { return String(n).padStart(2, '0'); }
function plKey(d) { return d.getFullYear() + '-' + plPad(d.getMonth() + 1) + '-' + plPad(d.getDate()); }
function plParse(k) { var p = k.split('-').map(Number); return new Date(p[0], p[1] - 1, p[2]); }
function plAdd(k, n) { var d = plParse(k); d.setDate(d.getDate() + n); return plKey(d); }
function plWeek(k) { var d = plParse(k); d.setDate(d.getDate() - d.getDay()); return plKey(d); }
function plShort(k) { var d = plParse(k); return d.getDate() + ' ' + PL_MONTHS[d.getMonth()].slice(0, 3); }
function plWeekNo(k) { var d = plParse(plAdd(k, 3)); var j = new Date(d.getFullYear(), 0, 1); return Math.floor((d - j) / 864e5 / 7) + 1; }
var PL_THEMES = [
  { id: 'twilight', name: 'Twilight', sub: 'Default', dots: ['#7B2FF7', '#A64BD8', '#F09A86'], stops: '#7B2FF7, #A64BD8 55%, #F09A86', bg: '#0A0A0C', accent: '#A77BFF', ink: '#FFFFFF' },
  { id: 'ember', name: 'Ember', sub: 'Multi-color', dots: ['#FF4F1F', '#FF9F0A', '#19C3FF'], stops: '#FF9F0A, #FF4F1F', bg: '#0C0908', accent: '#FF7A3D', ink: '#FFFFFF' },
  { id: 'neon', name: 'Neon Bloom', sub: 'Multi-color', dots: ['#FF3D8B', '#7A00FF', '#1A0B2E'], stops: '#FF3D8B, #B020E0 55%, #7A00FF', bg: '#0F0718', accent: '#C25BFF', ink: '#FFFFFF' },
  { id: 'tokyo', name: 'Tokyo Night', sub: 'Multi-color', dots: ['#FF7AE0', '#C930C0', '#5B2C8F'], stops: '#FF7AE0, #C930C0', bg: '#0E0B20', accent: '#E86BD9', ink: '#FFFFFF' },
  { id: 'violet', name: 'Violet Dusk', sub: 'Multi-color', dots: ['#8F7BEA', '#4F86F7', '#0B1630'], stops: '#4F86F7, #8F7BEA', bg: '#0A0F20', accent: '#8FA2F7', ink: '#FFFFFF' },
  { id: 'obsidian', name: 'Obsidian Chrome', sub: 'Multi-color', dots: ['#E6E6E8', '#56677A', '#0B0B0C'], stops: '#E6E6E8, #8C99A8', bg: '#0C0D10', accent: '#B9C3CE', ink: '#111216' },
  { id: 'glacier', name: 'Glacier', sub: 'Multi-color', dots: ['#B8D3E3', '#7A9CB4', '#3A5168'], stops: '#EAF4F8, #7A9CB4', bg: '#09131B', accent: '#9CC0D6', ink: '#0C1A24' },
  { id: 'rosewood', name: 'Rosewood', sub: 'Multi-color', dots: ['#F2A7C6', '#D9588F', '#7A2550'], stops: '#F2A7C6, #D9588F', bg: '#16080F', accent: '#E77FAA', ink: '#FFFFFF' },
  { id: 'blossom', name: 'Blossom', sub: 'Two colors', dots: ['#FF8CC6', '#FFD6EA'], stops: '#FFD6EA, #FF8CC6', bg: '#0A0A0C', accent: '#FF9FCF', ink: '#2A0E1C' },
  { id: 'ocean', name: 'Ocean', sub: 'Two colors', dots: ['#2E9BFF', '#7CF0E0'], stops: '#7CF0E0, #2E9BFF', bg: '#0A0A0C', accent: '#5CC4F2', ink: '#06202A' },
  { id: 'sunset', name: 'Sunset', sub: 'Two colors', dots: ['#FF6A3D', '#FFC24D'], stops: '#FFC24D, #FF6A3D', bg: '#0A0A0C', accent: '#FF9447', ink: '#2A1004' },
  { id: 'lime', name: 'Lime', sub: 'Two colors', dots: ['#3DDC84', '#D6FF5C'], stops: '#D6FF5C, #3DDC84', bg: '#0A0A0C', accent: '#8EEB6A', ink: '#0E2410' },
  { id: 'ice', name: 'Ice', sub: 'Two colors', dots: ['#7C88A6', '#E8EBF2'], stops: '#E8EBF2, #7C88A6', bg: '#0A0A0C', accent: '#B4BDD2', ink: '#151A26' }
];
// Press-and-hold arc: buttons open up and to the left of the thumb, for right-hand use.
var PL_ARC_R = 104, PL_ARC_BTN = 56, PL_ARC_HIT = 34;
function plArc(cx, cy) {
  var angs = [90, 135, 180], pts = angs.map(function (a) { var r = a * Math.PI / 180; return { x: cx + PL_ARC_R * Math.cos(r), y: cy - PL_ARC_R * Math.sin(r) }; });
  var m = PL_ARC_BTN / 2 + 8, dx = 0, dy = 0;
  pts.forEach(function (p) { dx = Math.max(dx, m - p.x); dy = Math.max(dy, m + 32 - p.y); });
  pts.forEach(function (p) { dx = Math.min(dx, 412 - m - p.x); });
  return pts.map(function (p) { return { x: p.x + dx, y: p.y + dy }; });
}
function plTheme(id) { for (var i = 0; i < PL_THEMES.length; i++) if (PL_THEMES[i].id === id) return PL_THEMES[i]; return PL_THEMES[0]; }
function plRgba(hex, a) { var h = hex.replace('#', ''); return 'rgba(' + parseInt(h.slice(0, 2), 16) + ',' + parseInt(h.slice(2, 4), 16) + ',' + parseInt(h.slice(4, 6), 16) + ',' + a + ')'; }
var PL_OTHER = { id: 'other', name: 'Other', c: '#8A8A93' };
var PL_SWATCHES = ['#EF5B3F', '#F2A93B', '#F5D547', '#3DDC84', '#2EC4B6', '#82B1FF', '#3E64F2', '#8A46FF', '#D65DB1', '#8A8A93'];
function plLive(t) { return t.state !== 'cancel' && t.state !== 'moved'; }
function plLong(k) { var d = plParse(k); return d.toLocaleDateString(undefined, { weekday: 'short' }) + ', ' + plShort(k); }
function plCat(id) { for (var i = 0; i < PL_CATS.length; i++) if (PL_CATS[i].id === id) return PL_CATS[i]; return PL_OTHER; }
function plUid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }

export class Planner extends Component {
  constructor(props) {
    super(props);
    var t = plKey(new Date());
    this.D = { days: {}, weeks: {}, schedule: {} };
    try { var raw = window.localStorage.getItem(STORE_KEY); if (raw) { var o = JSON.parse(raw); this.D.days = o.days || {}; this.D.weeks = o.weeks || {}; this.D.schedule = o.schedule || {}; this.D.theme = o.theme || 'twilight'; if (o.cats && o.cats.length) PL_CATS = o.cats; } } catch (e) {}
    this.D.cats = PL_CATS;
    var n = new Date();
    this.state = { frame: frameFor(), v: 0, sel: t, vy: n.getFullYear(), vm: n.getMonth(), selWeek: plWeek(t), page: 'main', hold: null, taskDay: null, sheet: null, taskId: null, fTitle: '', fCat: 'personal', fKind: 'task', fTime: '', fRep: 'none', fDate: '', draft: '', mSel: n.getMonth(), ySel: n.getFullYear() };
  }
  save() { persist(JSON.stringify(this.D)); this.setState({ v: this.state.v + 1 }); }
  componentDidMount() {
    var self = this;
    this.onResize = function () { self.setState({ frame: frameFor() }); };
    window.addEventListener('resize', this.onResize);
    // a new day starts while the app stays open: refresh "today"
    this.onVisible = function () { if (!document.hidden) self.setState({ v: self.state.v + 1 }); };
    document.addEventListener('visibilitychange', this.onVisible);
  }
  componentWillUnmount() {
    window.removeEventListener('resize', this.onResize);
    document.removeEventListener('visibilitychange', this.onVisible);
  }
  // Android back button: close the hold menu, then the sheet, then the month page.
  back() {
    var S = this.state;
    if (S.hold) { clearTimeout(this.ht); this.hp = null; this.setState({ hold: null }); return true; }
    if (S.sheet) { this.setState({ sheet: null, taskId: null }); return true; }
    if (S.page === 'month') { this.setState({ page: 'main' }); return true; }
    return false;
  }
  render() {
    var f = this.state.frame, v = this.renderVals();
    v.frameH = f.h; v.frameRadius = f.radius;
    return view(v, f);
  }
  day(k) { if (!this.D.days[k]) this.D.days[k] = { notes: '', tasks: [], sched: {} }; if (!this.D.days[k].sched) this.D.days[k].sched = {}; return this.D.days[k]; }
  weekNotes(w) {
    var wk = this.D.weeks[w];
    if (wk && typeof wk.notes === 'string') return wk.notes;
    // older notes were saved per day: gather that week's day notes under their dates
    var out = [];
    for (var i = 0; i < 7; i++) { var k = plAdd(w, i), d = this.D.days[k]; if (d && d.notes) out.push(plLong(k) + ':\n' + d.notes); }
    return out.join('\n\n');
  }
  setWeek(w, field, v) {
    var wk = this.D.weeks[w] || {};
    wk[field] = v;
    if (field === 'notes') { for (var i = 0; i < 7; i++) { var k = plAdd(w, i); if (this.D.days[k] && this.D.days[k].notes) { this.D.days[k].notes = ''; this.tidy(k); } } }
    if (!wk.goals && !wk.notes) delete this.D.weeks[w]; else this.D.weeks[w] = wk;
  }
  tidy(k) { var d = this.D.days[k]; if (d && !d.notes && !d.tasks.length && !Object.keys(d.sched || {}).length) delete this.D.days[k]; }
  schedOn(s, k) {
    if (k < s.start || (s.end && k > s.end)) return false;
    var d = plParse(k), st = plParse(s.start), w = d.getDay();
    return s.repeat === 'daily' || (s.repeat === 'weekdays' && w > 0 && w < 6) || (s.repeat === 'weekly' && w === st.getDay()) || (s.repeat === 'monthly' && d.getDate() === st.getDate());
  }
  tasksFor(k) {
    var d = this.D.days[k] || { tasks: [], sched: {} }, out = [], self = this;
    Object.keys(this.D.schedule).forEach(function (id) {
      var s = self.D.schedule[id]; if (!self.schedOn(s, k)) return;
      var st = (d.sched || {})[id]; if (st === 'gone') return;
      out.push({ id: id, title: s.title, cat: s.cat, kind: s.kind || 'task', time: s.time || '', state: st || 'open', sid: id, repeat: s.repeat });
    });
    out = out.concat(d.tasks || []);
    out = out.map(function (t) { return Object.assign({}, t, { day: k }); });
    return out.map(function (t, i) { return [t, i]; }).sort(function (a, b) { var x = a[0].time || '99', y = b[0].time || '99'; return x < y ? -1 : x > y ? 1 : a[1] - b[1]; }).map(function (p) { return p[0]; });
  }
  find(id, day) { var ts = this.tasksFor(day || this.state.sel); for (var i = 0; i < ts.length; i++) if (ts[i].id === id) return ts[i]; return null; }
  setTaskState(t, st) {
    var k = t.day || this.state.sel, d = this.day(k);
    if (t.sid) { if (st === 'open') delete d.sched[t.sid]; else d.sched[t.sid] = st; }
    else { d.tasks.forEach(function (x) { if (x.id === t.id) x.state = st; }); }
    this.tidy(k); this.save();
  }
  removeTask(t, k) {
    var d = this.day(k);
    if (t.sid) d.sched[t.sid] = 'gone'; else d.tasks = d.tasks.filter(function (x) { return x.id !== t.id; });
    this.tidy(k);
  }
  moveTask(t, to) {
    var from = t.day || this.state.sel, d = this.day(from);
    if (t.sid) d.sched[t.sid] = 'gone';
    else d.tasks.forEach(function (x) { if (x.id === t.id) { x.state = 'moved'; x.movedTo = to; } });
    this.day(to).tasks.push({ id: plUid(), title: t.title, cat: t.cat, kind: t.kind || 'task', time: t.time || '', state: 'open', movedFrom: from });
    this.tidy(from); this.save();
  }
  overdueFor(k) {
    var out = [];
    for (var i = 14; i >= 1; i--) {
      var dk = plAdd(k, -i), d = this.D.days[dk]; if (!d) continue;
      (d.tasks || []).forEach(function (t) { if (t.state === 'open') out.push(Object.assign({}, t, { day: dk })); });
    }
    return out;
  }
  rootPt(e) { var h = this.hp; if (!h) return { x: 0, y: 0 }; return { x: (e.clientX - h.rx) / h.k, y: (e.clientY - h.ry) / h.k }; }
  holdStart(e, t) {
    if (t.state === 'moved' || t.state === 'cancel') return;
    var el = e.currentTarget && e.currentTarget.closest ? e.currentTarget.closest('[data-root]') : null;
    var rc = el ? el.getBoundingClientRect() : { left: 0, top: 0, width: 412 };
    this.hp = { rx: rc.left, ry: rc.top, k: (rc.width || 412) / 412, cx: e.clientX, cy: e.clientY, t: t };
    var self = this, p = this.rootPt(e);
    clearTimeout(this.ht);
    if (!this.noScroll) {
      this.noScroll = function (ev) { if (self.state.hold && ev.cancelable) ev.preventDefault(); };
      try { window.addEventListener('touchmove', this.noScroll, { passive: false }); } catch (err) {}
    }
    this.ht = setTimeout(function () {
      if (!self.hp) return;
      self.setState({ hold: { id: t.id, day: t.day, cx: p.x, cy: p.y, pts: plArc(p.x, p.y), hi: -1 } });
      try { if (navigator.vibrate) navigator.vibrate(12); } catch (err) {}
    }, 450);
  }
  holdMove(e) {
    var h = this.hp; if (!h) return;
    var hold = this.state.hold;
    if (!hold) { if (Math.abs(e.clientX - h.cx) > 16 * h.k || Math.abs(e.clientY - h.cy) > 16 * h.k) { clearTimeout(this.ht); this.hp = null; } return; }
    var p = this.rootPt(e), hi = -1;
    hold.pts.forEach(function (b, i) { if (Math.hypot(p.x - b.x, p.y - b.y) <= PL_ARC_HIT) hi = i; });
    if (hi !== hold.hi) this.setState({ hold: Object.assign({}, hold, { hi: hi }) });
  }
  holdEnd() {
    clearTimeout(this.ht); this.hp = null;
    var hold = this.state.hold; if (!hold) return false;
    this.holdEnded = Date.now();
    var t = this.find(hold.id, hold.day);
    this.setState({ hold: null });
    if (!t) return true;
    if (hold.hi === 0) this.setTaskState(t, 'done');
    else if (hold.hi === 1) this.setState({ sheet: 'resched', taskId: t.id, taskDay: t.day, fDate: t.day === this.state.sel ? plAdd(t.day, 1) : this.state.sel });
    else if (hold.hi === 2) { this.removeTask(t, t.day); this.save(); }
    return true;
  }
  justHeld() { return Date.now() - (this.holdEnded || 0) < 500; }
  select(k) { var d = plParse(k); this.setState({ sel: k, vy: d.getFullYear(), vm: d.getMonth(), selWeek: plWeek(k) }); }

  renderVals() {
    var self = this, S = this.state, now = plKey(new Date());
    var TH = plTheme(this.D.theme), TG = 'linear-gradient(180deg, ' + TH.stops + ')', TL = TH.dots[TH.dots.length > 2 ? 1 : TH.dots.length - 1];
    var tasks = this.tasksFor(S.sel);
    var live = tasks.filter(function (t) { return plLive(t); });
    var done = live.filter(function (t) { return t.state === 'done'; }).length;
    var pct = live.length ? Math.round(done / live.length * 100) : 0;

    // calendar
    var first = new Date(S.vy, S.vm, 1), start = new Date(S.vy, S.vm, 1 - first.getDay());
    var rows = Math.ceil((first.getDay() + new Date(S.vy, S.vm + 1, 0).getDate()) / 7);
    // keep the goals week inside the month on screen
    var gridWeeks = []; for (var r = 0; r < rows; r++) gridWeeks.push(plAdd(plKey(start), r * 7));
    var monthKey = S.vy + '-' + plPad(S.vm + 1);
    var selWeek = gridWeeks.indexOf(S.selWeek) >= 0 ? S.selWeek
      : S.sel.slice(0, 7) === monthKey ? plWeek(S.sel)
      : now.slice(0, 7) === monthKey ? plWeek(now)
      : plWeek(monthKey + '-04');
    var days = [], weeks = [];
    for (var i = 0; i < rows * 7; i++) {
      var dt = new Date(start); dt.setDate(start.getDate() + i);
      var k = plKey(dt), out = dt.getMonth() !== S.vm, inw = plWeek(k) === selWeek, col = i % 7;
      var dts = this.tasksFor(k).filter(function (t) { return plLive(t); }).slice(0, 8);
      var radius = inw ? (col === 0 ? '14px 0 0 14px' : col === 6 ? '0 14px 14px 0' : '0') : '14px';
      var isT = k === now, isS = k === S.sel;
      days.push({
        n: dt.getDate(),
        aria: dt.toDateString() + ', ' + dts.length + ' tasks',
        pick: (function (kk) { return function () { self.select(kk); }; })(k),
        style: 'display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 3px; border: none; padding: 0; border-radius: ' + radius + '; background: ' + (inw ? 'rgba(255,255,255,0.045)' : 'transparent') + '; color: ' + (out ? '#7E7E88' : '#E6E6EA') + '; font-size: ' + (out ? '13px' : '14px') + '; font-weight: 500; font-variant-numeric: tabular-nums',
        nStyle: 'width: 30px; height: 26px; display: flex; align-items: center; justify-content: center; border-radius: 10px; line-height: 1;' + (isT ? ' background: ' + TG + '; color: ' + TH.ink + '; font-weight: 800;' : isS ? ' background: #34343A; color: #FFFFFF; font-weight: 700; box-shadow: inset 0 0 0 1px rgba(255,255,255,0.12);' : ''),
        dots: dts.map(function (t) { return { style: 'width: 5px; height: 5px; border-radius: 3px; background: ' + plCat(t.cat).c + '; opacity: ' + (t.state === 'done' ? '0.3' : '1') }; })
      });
      if (col === 0) {
        var on = k === selWeek, has = !!(this.D.weeks[k] && this.D.weeks[k].goals);
        weeks.push({
          no: plWeekNo(k), on: on ? 'true' : 'false',
          aria: 'Show goals for week ' + plWeekNo(k) + ', starting ' + plShort(k),
          pick: (function (kk) { return function () { self.setState({ selWeek: kk }); }; })(k),
          style: 'display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 3px; border: none; padding: 0; border-radius: 16px; font-size: 11px; font-weight: 700; font-variant-numeric: tabular-nums;' + (on ? ' background: ' + TG + '; color: ' + TH.ink + '; box-shadow: 0 4px 14px ' + plRgba(TH.dots[0], 0.4) + ';' : ' background: transparent; color: #9A9AA3;'),
          dotStyle: 'width: 5px; height: 5px; border-radius: 3px; background: ' + (has ? (on ? TH.ink : TH.accent) : 'transparent')
        });
      }
    }
    var mdays = [], maxChips = rows >= 6 ? 3 : 4;
    for (var j = 0; j < rows * 7; j++) {
      var md = new Date(start); md.setDate(start.getDate() + j);
      var mk = plKey(md), mout = md.getMonth() !== S.vm;
      var mts = this.tasksFor(mk).filter(function (t) { return plLive(t); });
      var ring = mk === now ? 'inset 0 0 0 1.5px rgba(196,166,255,0.6)' : mk === S.sel ? 'inset 0 0 0 1.5px rgba(255,255,255,0.55)' : 'none';
      mdays.push({
        n: md.getDate(),
        aria: md.toDateString() + ', ' + mts.length + ' entries',
        pick: (function (kk) { return function () { self.select(kk); self.setState({ page: 'main' }); }; })(mk),
        style: 'display: flex; flex-direction: column; align-items: stretch; justify-content: flex-start; gap: 2px; padding: 5px 3px 3px; border: none; border-radius: 10px; overflow: hidden; text-align: left; background: transparent; box-shadow: ' + (ring !== 'none' ? ring : mout ? 'none' : 'inset 0 0 0 1px rgba(255,255,255,0.16)') + '; opacity: ' + (mout ? '0.6' : '1'),
        nStyle: 'align-self: flex-start; min-width: 20px; height: 18px; display: flex; align-items: center; justify-content: center; margin-bottom: 2px; padding: 0 4px; border-radius: 7px; font-size: 12px; font-weight: ' + (mk === now ? '800' : '700') + '; color: ' + (mk === now ? TH.ink : mout ? '#D7D7DC' : '#F4F4F6') + ';' + (mk === now ? ' background: ' + TG + ';' : ''),
        chips: mts.slice(0, maxChips).map(function (t) { var cc = plCat(t.cat).c, dn = t.state === 'done'; return { title: t.title, style: 'display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; flex-shrink: 0; padding: 2px 4px; border-radius: 5px; font-size: 9.5px; font-weight: 600; line-height: 1.25; overflow: hidden; overflow-wrap: anywhere; color: #F0F0F4; background: ' + cc + (dn ? '22' : '4D') + ';' + (dn ? ' text-decoration: line-through; color: #8A8A93;' : '') }; }),
        moreLabel: mts.length > maxChips ? '+' + (mts.length - maxChips) : ''
      });
    }
    var dows = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(function (l, i) { return { label: l, style: 'font-size: 10px; font-weight: 600; padding: 2px 0 6px; color: ' + (i % 6 ? '#A9A9B2' : '#8C8C96') }; });

    // cards
    var goals = (this.D.weeks[selWeek] && this.D.weeks[selWeek].goals) || '';
    var notes = this.weekNotes(selWeek);
    var prevStyle = function (has) { return 'display: block; flex-grow: 1; width: 100%; padding: 2px 13px 10px; font-size: 12.5px; line-height: 1.4; white-space: pre-wrap; overflow: hidden; color: ' + (has ? '#D7D7DC' : '#7A7A84') + '; -webkit-mask: linear-gradient(#000 70%, transparent); mask: linear-gradient(#000 70%, transparent)'; };
    var thisWeek = selWeek === plWeek(now);

    var mkVal = function (t, grey) {
      var c = plCat(t.cat).c, isD = t.state === 'done', isC = t.state === 'cancel', isM = t.state === 'moved';
      var held = S.hold && S.hold.id === t.id && S.hold.day === t.day;
      var txt = 'flex-grow: 1; border: none; background: transparent; padding: 1px 0; text-align: left; line-height: 1.3; color: ' + (isD || isC || isM || grey ? '#7A7A84' : '#E9E9EE') + ';' + (isC ? ' text-decoration: line-through;' : '');
      var meta = isM ? 'Moved to ' + plLong(t.movedTo) : [grey ? plLong(t.day) : '', t.kind && t.kind !== 'task' ? plKind(t.kind).name : '', plTime(t.time), t.sid ? PL_REPEATS[t.repeat] : '', t.movedFrom ? 'Moved from ' + plShort(t.movedFrom) : ''].filter(Boolean).join(' · ');
      var row = 'display: flex; align-items: flex-start; border-radius: 10px; -webkit-user-select: none; user-select: none; -webkit-touch-callout: none; touch-action: pan-y; transition: background 0.15s; background: ' + (held ? 'rgba(255,255,255,0.1)' : 'transparent') + '; opacity: ' + (isM ? '0.75' : grey ? '0.8' : '1') + ';';
      return {
        title: t.title, isDone: isD, isCancel: isC,
        metaLabel: meta,
        metaStyle: 'display: block; font-size: 11px; color: ' + (t.kind === 'deadline' && !isD && !isM ? '#FF8A78' : '#8A8A93'),
        miniMetaStyle: 'display: block; font-size: 10.5px; color: ' + (t.kind === 'deadline' && !isD && !isM ? '#FF8A78' : '#8A8A93'),
        boxAria: isM ? t.title + ', moved to ' + plLong(t.movedTo) : 'Change status of ' + t.title + ', now ' + (isD ? 'done' : isC ? 'cancelled' : 'open'),
        boxStyle: 'width: 16px; height: 16px; border-radius: 5px; border: 2px ' + (isM ? 'dashed ' : 'solid ') + (isD ? 'transparent' : c) + '; display: flex; align-items: center; justify-content: center; color: ' + (isD ? TH.ink : c) + '; background: ' + (isD ? TG + ' border-box' : 'transparent'),
        textStyle: txt + ' font-size: 12.5px',
        bigTextStyle: txt + ' font-size: 14px',
        rowStyle: row + ' gap: 4px; padding: 2px 0',
        bigRowStyle: row + ' gap: 6px; padding: 4px 0',
        hold: function (e) { self.holdStart(e, t); },
        cycle: function () { if (self.justHeld() || isM) return; self.setTaskState(t, grey ? 'done' : { open: 'done', done: 'cancel', cancel: 'open' }[t.state]); },
        open: function () {
          if (self.justHeld()) return;
          if (isM) { self.select(t.movedTo); self.setState({ sheet: null, taskId: null }); return; }
          var fd = t.day === S.sel ? plAdd(t.day, 1) : S.sel;
          if (grey) self.setState({ sheet: 'resched', taskId: t.id, taskDay: t.day, fDate: fd });
          else self.setState({ sheet: 'task', taskId: t.id, taskDay: t.day, fTitle: t.title, fCat: t.cat, fKind: t.kind || 'task', fTime: t.time || '', fDate: fd });
        }
      };
    };
    var taskVals = tasks.map(function (t) { return mkVal(t, false); });
    var overdueRaw = this.overdueFor(S.sel);
    var overdueVals = overdueRaw.map(function (t) { return mkVal(t, true); });

    var stages = PL_CATS.map(function (c) {
      var a = tasks.filter(function (t) { return t.cat === c.id && plLive(t); }); if (!a.length) return null;
      var d = a.filter(function (t) { return t.state === 'done'; }).length;
      return { name: c.name, label: d + '/' + a.length, barStyle: 'display: block; height: 100%; border-radius: 4px; background: ' + c.c + '; width: ' + Math.max(4, d / a.length * 100) + '%' };
    }).filter(Boolean);

    var cur = S.taskId ? this.find(S.taskId, S.taskDay) : null;
    var sheet = S.sheet, selD = plParse(S.sel);
    var titles = { day: S.sel === now ? "Today's to-do" : selD.toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long' }), goals: thisWeek ? "This week's goals" : 'Week goals', notes: thisWeek ? "This week's notes" : 'Week ' + plWeekNo(selWeek) + ' notes', add: 'New task', task: 'Task', menu: 'Go to month', settings: 'Settings', resched: 'Reschedule' };
    var yo = []; for (var y = new Date().getFullYear() - 5; y <= new Date().getFullYear() + 10; y++) yo.push({ v: String(y) });

    return {
      monthTitle: PL_MONTHS[S.vm] + ' ' + S.vy,
      pct: pct, ringOffset: String(125.7 * (1 - pct / 100)),
      ringLabel: pct + '% of tasks done on ' + plShort(S.sel) + '. Go to today',
      dows: dows, days: days, weeks: weeks,
      goalsTitle: thisWeek ? "This week's goals" : 'Week ' + plWeekNo(selWeek) + ' goals',
      weekRange: plShort(selWeek) + ' to ' + plShort(plAdd(selWeek, 6)),
      goalsText: goals || 'Tap to set goals for this week', goalsStyle: prevStyle(!!goals),
      notesTitle: 'Week notes',
      notesText: notes || 'Tap to track how this week is going', notesStyle: prevStyle(!!notes),
      isNotes: sheet === 'notes', notesGoals: goals || 'No goals set for this week yet',
      notesGoalsStyle: 'display: block; max-height: 92px; overflow-y: auto; scrollbar-width: none; font-size: 13px; line-height: 1.45; white-space: pre-wrap; color: ' + (goals ? '#D7D7DC' : '#7A7A84'),
      textBoxStyle: 'width: 100%; min-height: ' + (sheet === 'notes' ? 250 : 340) + 'px;' + ' display: block; resize: none; padding: 12px; border-radius: 18px; border: 1px solid rgba(255, 255, 255, 0.1); background: rgba(0, 0, 0, 0.25); font-size: 14px; line-height: 1.5',
      listTitleDay: plShort(S.sel),
      listTitle: S.sel === now ? "Today's to-do" : plShort(S.sel) + ' to-do',
      listCount: [tasks.length ? done + '/' + live.length : '', overdueRaw.length ? '+' + overdueRaw.length + ' overdue' : ''].filter(Boolean).join(' · '),
      tasks: taskVals, noTasks: tasks.length === 0, overdue: overdueVals, hasOverdue: overdueRaw.length > 0,
      // sheet
      sheetOpen: !!sheet, sheetTitle: titles[sheet] || '',
      isDay: sheet === 'day', isText: sheet === 'goals' || sheet === 'notes', isForm: sheet === 'add' || (sheet === 'task' && !!cur), isAdd: sheet === 'add', isEdit: sheet === 'task' && !!cur, isResched: sheet === 'resched' && !!cur, isMenu: sheet === 'menu', isSettings: sheet === 'settings', isMain: S.page !== 'month', isMonth: S.page === 'month',
      doneCount: done, liveCount: live.length, selWeekday: selD.toLocaleDateString(undefined, { weekday: 'short' }), selShort: plShort(S.sel),
      stages: stages, hasStages: stages.length > 0,
      textFor: 'Week ' + plWeekNo(selWeek) + ', ' + plShort(selWeek) + ' to ' + plShort(plAdd(selWeek, 6)),
      textPh: sheet === 'goals' ? "This week's goals are..." : 'Progress, wins, blockers, what to change...',
      draft: S.draft,
      kinds: PL_KINDS.map(function (k) { var on = k.id === S.fKind; return { name: k.name, isTask: k.id === 'task', isEvent: k.id === 'event', isDeadline: k.id === 'deadline', isReminder: k.id === 'reminder', on: on ? 'true' : 'false', pick: function () { self.setState({ fKind: k.id, fTime: k.id === 'task' ? '' : S.fTime }); }, style: 'display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; height: 56px; border-radius: 14px; border: none; font-size: 12px; font-weight: ' + (on ? '700' : '500') + '; color: ' + (on ? TH.ink : '#C9C9D0') + '; background: ' + (on ? TG : 'rgba(255,255,255,0.07)') }; }),
      needTime: S.fKind !== 'task', timeLabel: plKind(S.fKind).time, fTime: S.fTime,
      onTime: function (e) { self.setState({ fTime: e.target.value }); },
      cats: PL_CATS.map(function (c) { var on = c.id === S.fCat; return { name: c.name, on: on ? 'true' : 'false', pick: function () { self.setState({ fCat: c.id }); }, style: 'display: flex; align-items: center; gap: 6px; height: 34px; padding: 0 11px; border-radius: 17px; border: none; font-size: 12.5px; font-weight: ' + (on ? '700' : '500') + '; background: ' + (on ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.07)') + '; box-shadow: ' + (on ? 'inset 0 0 0 1px rgba(255,255,255,0.35)' : 'none'), dotStyle: 'width: 10px; height: 10px; border-radius: 3px; background: ' + c.c }; }),
      repeats: Object.keys(PL_REPEATS).map(function (k) { return { v: k, label: PL_REPEATS[k] }; }),
      fTitle: S.fTitle, fRep: S.fRep, fDate: S.fDate,
      isRepeat: !!(cur && cur.sid),
      doneLabel: cur && cur.state === 'done' ? 'Reopen' : 'Tick off',
      cancelLabel: cur && cur.state === 'cancel' ? 'Reopen' : 'Cancel task',
      deleteLabel: cur && cur.sid ? 'Delete from this day' : 'Delete task',
      monthOpts: PL_MONTHS.map(function (m, i) { return { v: String(i), label: m }; }),
      yearOpts: yo, mSel: String(S.mSel), ySel: String(S.ySel),
      // handlers
      rootBg: 'radial-gradient(340px 300px at 0% 10%, ' + plRgba(TH.dots[0], 0.34) + ', transparent 70%), radial-gradient(300px 260px at 100% 55%, ' + plRgba(TL, 0.16) + ', transparent 70%), radial-gradient(320px 280px at 90% 100%, ' + plRgba(TL, 0.26) + ', transparent 70%), ' + TH.bg,
      sheetBg: 'radial-gradient(220px 200px at 0% 0%, ' + plRgba(TL, 0.16) + ', transparent 70%), linear-gradient(165deg, #3A3A40, #1E1E22)',
      primaryBg: TG.replace('180deg', '90deg'), primaryInk: TH.ink,
      themeCards: PL_THEMES.map(function (t) {
        var on = t.id === (self.D.theme || 'twilight'), multi = t.sub !== 'Two colors';
        return {
          name: t.name, sub: t.sub, on: on, pressed: on ? 'true' : 'false', aria: t.name + ' theme' + (on ? ', selected' : ''),
          dots: t.dots.map(function (d) { return { style: 'width: 16px; height: 16px; border-radius: 8px; background: ' + d }; }),
          barStyle: 'display: block; height: 6px; border-radius: 3px; margin: 10px 0 8px; background: linear-gradient(90deg, ' + t.stops + ')',
          pick: function () { self.D.theme = t.id; self.save(); },
          style: 'display: flex; flex-direction: column; align-items: stretch; text-align: left; padding: 12px; border-radius: 18px; background: ' + (multi ? 'linear-gradient(165deg, ' + plRgba(t.dots[0], 0.16) + ', ' + t.bg + ')' : '#16161A') + '; border: ' + (on ? '1.5px solid ' + t.accent : '1px solid rgba(255,255,255,0.08)') + '; box-shadow: ' + (on ? '0 0 16px ' + plRgba(t.accent, 0.45) : 'none')
        };
      }),
      quick: (function () {
        if (!cur) return [];
        var td = plKey(new Date()), q = [];
        if (cur.day !== S.sel) q.push({ label: 'This day', k: S.sel });
        q.push({ label: 'Tomorrow', k: plAdd(td, 1) });
        var nm = plParse(td); nm.setDate(nm.getDate() + ((8 - nm.getDay()) % 7 || 7)); q.push({ label: 'Next Monday', k: plKey(nm) });
        q.push({ label: '+1 week', k: plAdd(cur.day, 7) });
        return q.map(function (o) { var on = o.k === S.fDate; return { label: o.label, date: plLong(o.k), on: on ? 'true' : 'false', pick: function () { self.setState({ fDate: o.k }); }, style: 'display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 1px; height: 50px; border-radius: 12px; border: none; padding: 0 4px; color: ' + (on ? TH.ink : '#E6E6EA') + '; background: ' + (on ? TG : 'rgba(255,255,255,0.08)') }; });
      })(),
      quickGrid: 'display: grid; grid-template-columns: repeat(' + (cur && cur.day !== S.sel ? 4 : 3) + ', minmax(0, 1fr)); gap: 6px',
      dateId: sheet === 'resched' ? 'pl-rdate' : 'pl-date',
      reschedOff: !cur || !S.fDate || S.fDate === cur.day,
      reschedLabel: cur && S.fDate && S.fDate !== cur.day ? 'Reschedule to ' + plLong(S.fDate) : 'Pick a new date',
      reschedBtnStyle: 'width: 100%; height: 46px; margin-top: 10px; border-radius: 13px; border: none; font-size: 13.5px; font-weight: 700; ' + (cur && S.fDate && S.fDate !== cur.day ? 'background: ' + TG.replace('180deg', '90deg') + '; color: ' + TH.ink : 'background: rgba(255,255,255,0.08); color: #8A8A93'),
      reschedTitle: cur ? cur.title : '', reschedFrom: cur ? plLong(cur.day) : '',
      doResched: function () { if (!cur || !S.fDate || S.fDate === cur.day) return; self.moveTask(cur, S.fDate); self.setState({ sheet: null, taskId: null }); },
      holdOn: !!S.hold,
      holdRingStyle: S.hold ? 'position: absolute; left: ' + (S.hold.cx - 30) + 'px; top: ' + (S.hold.cy - 30) + 'px; width: 60px; height: 60px; border-radius: 30px; border: 2px solid rgba(255,255,255,0.55); background: rgba(255,255,255,0.08); box-shadow: 0 0 0 6px rgba(255,255,255,0.06), 0 10px 30px rgba(0,0,0,0.45)' : '',
      holdItems: S.hold ? ['Finished', 'Reschedule', 'Delete'].map(function (l, i) { var on = S.hold.hi === i, b = S.hold.pts[i], sz = on ? 64 : PL_ARC_BTN; return { label: l, isDone: i === 0, isRes: i === 1, isDel: i === 2, style: 'position: absolute; left: ' + (b.x - sz / 2) + 'px; top: ' + (b.y - sz / 2) + 'px; width: ' + sz + 'px; height: ' + sz + 'px; border-radius: 50%; display: flex; align-items: center; justify-content: center; transition: all 0.12s; border: 1px solid rgba(255,255,255,' + (on ? '0' : '0.2') + '); color: ' + (on ? (i === 2 ? '#FFFFFF' : TH.ink) : (i === 2 ? '#FF8A78' : '#F4F4F6')) + '; background: ' + (on ? (i === 2 ? '#E5484D' : TG) : 'rgba(40,40,46,0.78)') + '; box-shadow: inset 0 1px 0 rgba(255,255,255,0.18), 0 10px 26px rgba(0,0,0,0.5); backdrop-filter: blur(22px) saturate(150%); -webkit-backdrop-filter: blur(22px) saturate(150%)' }; }) : [],
      holdTip: S.hold ? (S.hold.hi >= 0 ? ['Finished', 'Reschedule', 'Delete'][S.hold.hi] : 'Slide to choose') : '',
      holdTipStyle: S.hold ? 'position: absolute; left: ' + Math.max(8, Math.min(412 - 128, S.hold.pts[1].x - 60)) + 'px; top: ' + Math.max(8, Math.min(S.hold.pts[0].y, S.hold.pts[1].y, S.hold.pts[2].y) - 66) + 'px; width: 120px; text-align: center; padding: 5px 0; border-radius: 12px; font-size: 12px; font-weight: 700; color: #F4F4F6; background: rgba(20,20,24,0.8); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px)' : '',
      noMenu: function (e) { e.preventDefault(); },
      onMove: function (e) { self.holdMove(e); },
      onCancel: function () { clearTimeout(self.ht); self.hp = null; if (S.hold) self.setState({ hold: null }); },
      mGridStyle: 'flex-grow: 1; display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); grid-template-rows: repeat(' + rows + ', minmax(0, 1fr)); gap: 4px; min-height: 0',
      mdays: mdays,
      typeRows: PL_CATS.map(function (c) {
        return {
          name: c.name, aria: 'Name of ' + c.name + ' type', removeAria: 'Remove ' + c.name + ' type',
          dotStyle: 'width: 14px; height: 14px; flex-shrink: 0; border-radius: 4px; background: ' + c.c,
          rename: function (e) { c.name = e.target.value; self.save(); },
          remove: function () { if (PL_CATS.length <= 1) return; PL_CATS = PL_CATS.filter(function (x) { return x !== c; }); self.D.cats = PL_CATS; self.save(); },
          swatches: PL_SWATCHES.map(function (hex) { var on = hex.toLowerCase() === String(c.c).toLowerCase(); return { on: on ? 'true' : 'false', aria: 'Colour ' + hex + ' for ' + c.name, pick: function () { c.c = hex; self.save(); }, style: 'height: 28px; border-radius: 8px; border: none; padding: 0; background: ' + hex + '; box-shadow: ' + (on ? '0 0 0 2px #1E1E22, 0 0 0 4px #FFFFFF' : 'none') }; })
        };
      }),
      addType: function () { var used = PL_CATS.map(function (x) { return x.c; }); var free = PL_SWATCHES.filter(function (h) { return used.indexOf(h) < 0; }); PL_CATS.push({ id: plUid(), name: 'New type', c: free[0] || '#8A8A93' }); self.D.cats = PL_CATS; self.save(); },
      openSettings: function () { self.setState({ sheet: 'settings' }); },
      openMonthPage: function () { self.setState({ page: 'month' }); },
      openMainPage: function () { self.setState({ page: 'main' }); },
      onDown: function (e) { self.px = e.clientX; self.py = e.clientY; },
      onUp: function (e) {
        if (self.hp || self.state.hold) { self.px = null; self.holdEnd(); return; }
        if (self.justHeld() || self.px == null || S.sheet) { self.px = null; return; }
        var dx = e.clientX - self.px, dy = e.clientY - self.py; self.px = null;
        if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) self.setState({ page: S.page === 'month' ? 'main' : 'month' });
      },
      openMenu: function () { self.setState({ sheet: 'menu', mSel: S.vm, ySel: S.vy }); },
      onMon: function (e) { self.setState({ mSel: +e.target.value }); },
      onYr: function (e) { self.setState({ ySel: +e.target.value }); },
      showMonth: function () { self.setState({ vm: S.mSel, vy: S.ySel, sheet: null }); },
      goTodayClose: function () { self.select(plKey(new Date())); self.setState({ sheet: null }); },
      prevMonth: function () { var m = S.vm - 1, y = S.vy; if (m < 0) { m = 11; y--; } self.setState({ vm: m, vy: y }); },
      nextMonth: function () { var m = S.vm + 1, y = S.vy; if (m > 11) { m = 0; y++; } self.setState({ vm: m, vy: y }); },
      goToday: function () { self.select(plKey(new Date())); },
      openGoals: function () { self.setState({ sheet: 'goals', draft: goals }); },
      openNotes: function () { self.setState({ sheet: 'notes', draft: notes }); },
      openDay: function () { self.setState({ sheet: 'day', taskId: null }); },
      openAdd: function () { self.setState({ sheet: 'add', fTitle: '', fCat: 'personal', fKind: 'task', fTime: '', fRep: 'none' }); },
      closeSheet: function () { self.setState({ sheet: null, taskId: null }); },
      onDraft: function (e) {
        var v = e.target.value;
        self.setWeek(selWeek, S.sheet === 'goals' ? 'goals' : 'notes', v);
        self.setState({ draft: v }); self.save();
      },
      onTitle: function (e) { self.setState({ fTitle: e.target.value }); },
      onRep: function (e) { self.setState({ fRep: e.target.value }); },
      onDate: function (e) { self.setState({ fDate: e.target.value }); },
      submitAdd: function () {
        var v = (S.fTitle || '').trim(); if (!v) return;
        var tm = S.fKind === 'task' ? '' : (S.fTime || '');
        if (S.fRep === 'none') self.day(S.sel).tasks.push({ id: plUid(), title: v, cat: S.fCat, kind: S.fKind, time: tm, state: 'open' });
        else self.D.schedule[plUid()] = { title: v, cat: S.fCat, kind: S.fKind, time: tm, repeat: S.fRep, start: S.sel };
        self.setState({ sheet: null, taskId: null }); self.save();
      },
      toggleDone: function () { if (cur) { self.setTaskState(cur, cur.state === 'done' ? 'open' : 'done'); self.setState({ sheet: null, taskId: null }); } },
      toggleCancel: function () { if (cur) { self.setTaskState(cur, cur.state === 'cancel' ? 'open' : 'cancel'); self.setState({ sheet: null, taskId: null }); } },
      deleteTask: function () { if (cur) { self.removeTask(cur, cur.day); self.setState({ sheet: null, taskId: null }); self.save(); } },
      stopRepeat: function () {
        if (!cur || !cur.sid) return; var s = self.D.schedule[cur.sid];
        if (S.sel <= s.start) delete self.D.schedule[cur.sid]; else s.end = plAdd(S.sel, -1);
        self.setState({ sheet: null, taskId: null }); self.save();
      },
      saveEdit: function () {
        if (!cur) return; var v = (S.fTitle || '').trim() || cur.title;
        var tm = S.fKind === 'task' ? '' : (S.fTime || '');
        if (cur.sid) { var s = self.D.schedule[cur.sid]; s.title = v; s.cat = S.fCat; s.kind = S.fKind; s.time = tm; }
        else self.day(cur.day).tasks.forEach(function (x) { if (x.id === cur.id) { x.title = v; x.cat = S.fCat; x.kind = S.fKind; x.time = tm; } });
        self.setState({ sheet: null, taskId: null }); self.save();
      }
    };
  }
}

// Lay the 412-wide design out at the screen's width. On a phone the frame fills
// the whole screen; on wide screens it becomes a centred 412 x 915 phone shape.
export function frameFor() {
  var vw = window.innerWidth || 412, vh = window.innerHeight || 915;
  // If the view is already shorter than the screen, Android has placed it
  // between the status and navigation bars, so safe-area insets would be
  // counted twice. Only use them when the view really runs under the bars.
  var sh = (window.screen && window.screen.height) || vh;
  var insets = sh - vh < 20;
  if (vw / vh < 0.62) { var k = vw / 412; return { k: k, h: vh / k, radius: 0, x: 0, y: 0, insets: insets }; }
  var kk = Math.min(vw / 412, (vh - 24) / 915);
  return { k: kk, h: 915, radius: 40, x: (vw - 412 * kk) / 2, y: (vh - 915 * kk) / 2, insets: insets };
}
