import { html } from 'htm/preact';

export function view(v, f) {
  return html`<div class="frame" style="left: ${f.x}px; top: ${f.y}px; transform: scale(${f.k}); --k: ${f.k}; --pad-top: ${f.radius ? 40 : 10}px; --pad-bottom: ${f.radius ? 28 : 10}px${f.insets ? '' : '; --safe-top: 0px; --safe-bottom: 0px'}"><div data-root="1" onPointerDown=${v.onDown} onPointerMove=${v.onMove} onPointerUp=${v.onUp} onPointerCancel=${v.onCancel} style="position: relative; width: 412px; height: ${v.frameH}px; border-radius: ${v.frameRadius}px; overflow: hidden; touch-action: pan-y; background: ${v.rootBg}; font-family: Inter, system-ui, sans-serif; color: #F4F4F6; font-size: 14px; line-height: 1.35">

  ${v.isMain ? html`
  <div style="position: absolute; inset: 0; padding: calc(var(--safe-top) + var(--pad-top)) 10px calc(var(--safe-bottom) + var(--pad-bottom)); display: grid; grid-template-rows: auto minmax(0, 48fr) minmax(0, 15fr) minmax(0, 33fr); gap: 10px">
  
  <div style="display: flex; align-items: center; gap: 6px; padding: 6px 8px; border-radius: 22px; border: 1px solid rgba(255, 255, 255, 0.16); background: linear-gradient(160deg, rgba(255, 255, 255, 0.075), rgba(255, 255, 255, 0.012) 60%); box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.16), inset 0 0 28px rgba(255, 255, 255, 0.03), 0 10px 28px rgba(0, 0, 0, 0.28); backdrop-filter: blur(22px) saturate(150%); -webkit-backdrop-filter: blur(22px) saturate(150%)">
    <button type="button" onClick=${v.openSettings} aria-label="Settings" style="width: 40px; height: 40px; flex-shrink: 0; border-radius: 20px; border: none; background: rgba(255, 255, 255, 0.1); display: flex; align-items: center; justify-content: center">
      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"></path><circle cx="16" cy="6" r="2"></circle><circle cx="10" cy="12" r="2"></circle><circle cx="18" cy="18" r="2"></circle></svg>
    </button>
    <div style="flex-grow: 1; display: flex; align-items: center; justify-content: center; gap: 2px">
      <button type="button" onClick=${v.prevMonth} aria-label="Previous month" style="width: 36px; height: 40px; border: none; background: transparent; color: #9A9AA3; display: flex; align-items: center; justify-content: center">
        <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"></path></svg>
      </button>
      <h1 style="margin: 0"><button type="button" onClick=${v.openMenu} aria-label="Go to month, ${v.monthTitle}" style="min-width: 132px; height: 40px; padding: 0 8px; border: none; border-radius: 12px; background: transparent; text-align: center; font-size: 16px; font-weight: 700; letter-spacing: -0.01em">${v.monthTitle}</button></h1>
      <button type="button" onClick=${v.nextMonth} aria-label="Next month" style="width: 36px; height: 40px; border: none; background: transparent; color: #9A9AA3; display: flex; align-items: center; justify-content: center">
        <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"></path></svg>
      </button>
    </div>
    <button type="button" onClick=${v.openMonthPage} aria-label="Open month view" style="width: 40px; height: 40px; flex-shrink: 0; border-radius: 20px; border: none; background: rgba(255, 255, 255, 0.1); display: flex; align-items: center; justify-content: center">
      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="5" width="18" height="16" rx="3"></rect><path d="M3 10h18M8 3v4M16 3v4"></path></svg>
    </button>
  </div>

  
  <div style="display: grid; grid-template-columns: minmax(0, 1fr) 40px; gap: 6px; padding: 10px 8px 10px 6px; border-radius: 22px; border: 1px solid rgba(255, 255, 255, 0.16); background: linear-gradient(160deg, rgba(255, 255, 255, 0.075), rgba(255, 255, 255, 0.012) 60%); box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.16), inset 0 0 28px rgba(255, 255, 255, 0.03), 0 10px 28px rgba(0, 0, 0, 0.28); backdrop-filter: blur(22px) saturate(150%); -webkit-backdrop-filter: blur(22px) saturate(150%); min-height: 0">
    <div style="display: flex; flex-direction: column; min-height: 0">
      <div style="display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); text-align: center; border-bottom: 1px solid rgba(255, 255, 255, 0.08); margin-bottom: 4px">
        ${v.dows.map((dw) => html`
          <span style=${dw.style}>${dw.label}</span>
        `)}
      </div>
      <div style="flex-grow: 1; display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); grid-auto-rows: minmax(0, 1fr); row-gap: 3px; min-height: 0">
        ${v.days.map((d) => html`
          <button type="button" onClick=${d.pick} aria-label=${d.aria} style=${d.style}>
            <span style=${d.nStyle}>${d.n}</span>
            <span style="display: flex; flex-wrap: wrap; justify-content: center; gap: 2px; width: 24px; min-height: 5px">
              ${d.dots.map((dot) => html`
                <span style=${dot.style}></span>
              `)}
            </span>
          </button>
        `)}
      </div>
    </div>
    <div style="display: flex; flex-direction: column; border-radius: 20px; border: 1px solid rgba(255, 255, 255, 0.12); background: rgba(255, 255, 255, 0.03); box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.1); padding: 4px; min-height: 0">
      <span style="font-size: 10px; font-weight: 600; color: #9A9AA3; text-align: center; padding: 4px 0 6px">Week</span>
      <div style="flex-grow: 1; display: grid; grid-auto-rows: minmax(0, 1fr); row-gap: 3px; min-height: 0">
        ${v.weeks.map((w) => html`
          <button type="button" onClick=${w.pick} aria-label=${w.aria} aria-pressed=${w.on} style=${w.style}>
            <span>${w.no}</span>
            <span style=${w.dotStyle}></span>
          </button>
        `)}
      </div>
    </div>
  </div>

  
  <button type="button" onClick=${v.openGoals} aria-label="Open weekly goals" style="display: flex; flex-direction: column; text-align: left; padding: 0; border-radius: 22px; border: 1px solid rgba(255, 255, 255, 0.16); background: linear-gradient(160deg, rgba(255, 255, 255, 0.075), rgba(255, 255, 255, 0.012) 60%); box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.16), inset 0 0 28px rgba(255, 255, 255, 0.03), 0 10px 28px rgba(0, 0, 0, 0.28); backdrop-filter: blur(22px) saturate(150%); -webkit-backdrop-filter: blur(22px) saturate(150%); overflow: hidden; min-height: 0">
    <span style="display: flex; align-items: center; gap: 7px; width: 100%; padding: 11px 13px 4px; font-size: 13px; font-weight: 700">
      <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"></circle><circle cx="12" cy="12" r="5"></circle><circle cx="12" cy="12" r="1.5"></circle></svg>
      <span style="white-space: nowrap">${v.goalsTitle}</span>
      <span style="margin-left: auto; white-space: nowrap; font-size: 11px; font-weight: 500; color: #9A9AA3">${v.weekRange}</span>
    </span>
    <span style=${v.goalsStyle}>${v.goalsText}</span>
  </button>

  
  <div style="display: grid; grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.4fr); gap: 10px; min-height: 0">
    <button type="button" onClick=${v.openNotes} aria-label="Open this week's notes" style="display: flex; flex-direction: column; text-align: left; padding: 0; border-radius: 22px; border: 1px solid rgba(255, 255, 255, 0.16); background: linear-gradient(160deg, rgba(255, 255, 255, 0.075), rgba(255, 255, 255, 0.012) 60%); box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.16), inset 0 0 28px rgba(255, 255, 255, 0.03), 0 10px 28px rgba(0, 0, 0, 0.28); backdrop-filter: blur(22px) saturate(150%); -webkit-backdrop-filter: blur(22px) saturate(150%); overflow: hidden; min-height: 0">
      <span style="display: flex; align-items: center; gap: 7px; width: 100%; padding: 11px 13px 4px; font-size: 13px; font-weight: 700">
        <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3z"></path><path d="M9 3v15M15 6v15"></path></svg>
        <span style="white-space: nowrap; overflow: hidden; text-overflow: ellipsis">${v.notesTitle}</span>
      </span>
      <span style=${v.notesStyle}>${v.notesText}</span>
    </button>
    <div style="display: flex; flex-direction: column; border-radius: 22px; border: 1px solid rgba(255, 255, 255, 0.16); background: linear-gradient(160deg, rgba(255, 255, 255, 0.075), rgba(255, 255, 255, 0.012) 60%); box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.16), inset 0 0 28px rgba(255, 255, 255, 0.03), 0 10px 28px rgba(0, 0, 0, 0.28); backdrop-filter: blur(22px) saturate(150%); -webkit-backdrop-filter: blur(22px) saturate(150%); overflow: hidden; min-height: 0">
      <div style="display: flex; align-items: center; flex-shrink: 0">
      <button type="button" onClick=${v.openDay} style="display: flex; align-items: center; gap: 7px; flex-grow: 1; padding: 11px 6px 4px 13px; border: none; background: transparent; text-align: left; font-size: 13px; font-weight: 700">
        <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M9 6h12M9 12h12M9 18h12"></path><circle cx="4" cy="6" r="1"></circle><circle cx="4" cy="12" r="1"></circle><circle cx="4" cy="18" r="1"></circle></svg>
        <span style="white-space: nowrap">${v.listTitle}</span>
        <span style="margin-left: auto; white-space: nowrap; font-size: 11px; font-weight: 500; color: #9A9AA3">${v.listCount}</span>
      </button>
      <button type="button" onClick=${v.openAdd} aria-label="Add task for ${v.listTitleDay}" style="width: 28px; height: 28px; flex-shrink: 0; margin: 7px 9px 0 0; padding: 0; border-radius: 14px; border: 1px solid rgba(255, 255, 255, 0.16); background: rgba(255, 255, 255, 0.1); display: flex; align-items: center; justify-content: center">
        <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"><path d="M12 5v14M5 12h14"></path></svg>
      </button>
      </div>
      <div style="flex-grow: 1; overflow: hidden; padding: 2px 8px 0; -webkit-mask: linear-gradient(#000 80%, transparent); mask: linear-gradient(#000 80%, transparent)">
        ${v.tasks.map((t) => html`
          <div onPointerDown=${t.hold} onContextMenu=${v.noMenu} style=${t.rowStyle}>
            <button type="button" onClick=${t.cycle} aria-label=${t.boxAria} style="width: 26px; height: 26px; flex-shrink: 0; margin-top: -4px; border: none; background: transparent; display: flex; align-items: center; justify-content: center; padding: 0">
              <span style=${t.boxStyle}>
                ${t.isDone ? html`<svg aria-hidden="true" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5 9-10"></path></svg>` : null}
                ${t.isCancel ? html`<svg aria-hidden="true" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"><path d="M6 12h12"></path></svg>` : null}
              </span>
            </button>
            <button type="button" onClick=${t.open} style=${t.textStyle}>${t.title}<span style=${t.miniMetaStyle}>${t.metaLabel}</span></button>
          </div>
        `)}
        ${v.noTasks ? html`
          <button type="button" onClick=${v.openAdd} style="border: none; background: transparent; padding: 4px; text-align: left; font-size: 12.5px; color: #8A8A93">Nothing planned. Tap to add a task.</button>
        ` : null}
      </div>
    </div>
  </div>

  </div>
  ` : null}

  
  ${v.isMonth ? html`
  <div style="position: absolute; inset: 0; padding: calc(var(--safe-top) + var(--pad-top)) 10px calc(var(--safe-bottom) + var(--pad-bottom)); display: flex; flex-direction: column; gap: 10px">
    <div style="flex-shrink: 0; display: flex; align-items: center; gap: 6px; padding: 6px 8px; border-radius: 22px; border: 1px solid rgba(255, 255, 255, 0.16); background: linear-gradient(160deg, rgba(255, 255, 255, 0.075), rgba(255, 255, 255, 0.012) 60%); box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.16), inset 0 0 28px rgba(255, 255, 255, 0.03), 0 10px 28px rgba(0, 0, 0, 0.28); backdrop-filter: blur(22px) saturate(150%); -webkit-backdrop-filter: blur(22px) saturate(150%)">
      <button type="button" onClick=${v.openMainPage} aria-label="Back to dashboard" style="width: 40px; height: 40px; flex-shrink: 0; border-radius: 20px; border: none; background: rgba(255, 255, 255, 0.1); display: flex; align-items: center; justify-content: center">
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="3" y="3" width="7" height="9" rx="2"></rect><rect x="14" y="3" width="7" height="5" rx="2"></rect><rect x="14" y="12" width="7" height="9" rx="2"></rect><rect x="3" y="16" width="7" height="5" rx="2"></rect></svg>
      </button>
      <div style="flex-grow: 1; display: flex; align-items: center; justify-content: center; gap: 2px">
        <button type="button" onClick=${v.prevMonth} aria-label="Previous month" style="width: 36px; height: 40px; border: none; background: transparent; color: #9A9AA3; display: flex; align-items: center; justify-content: center">
          <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"></path></svg>
        </button>
        <h1 style="margin: 0"><button type="button" onClick=${v.openMenu} aria-label="Go to month, ${v.monthTitle}" style="min-width: 132px; height: 40px; padding: 0 8px; border: none; border-radius: 12px; background: transparent; text-align: center; font-size: 16px; font-weight: 700; letter-spacing: -0.01em">${v.monthTitle}</button></h1>
        <button type="button" onClick=${v.nextMonth} aria-label="Next month" style="width: 36px; height: 40px; border: none; background: transparent; color: #9A9AA3; display: flex; align-items: center; justify-content: center">
          <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"></path></svg>
        </button>
      </div>
      <button type="button" onClick=${v.openSettings} aria-label="Settings" style="width: 40px; height: 40px; flex-shrink: 0; border-radius: 20px; border: none; background: rgba(255, 255, 255, 0.1); display: flex; align-items: center; justify-content: center">
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"></path><circle cx="16" cy="6" r="2"></circle><circle cx="10" cy="12" r="2"></circle><circle cx="18" cy="18" r="2"></circle></svg>
      </button>
    </div>
    <div style="flex-grow: 1; display: flex; flex-direction: column; padding: 8px 6px 6px; min-height: 0; border-radius: 22px; border: 1px solid rgba(255, 255, 255, 0.16); background: linear-gradient(160deg, rgba(255, 255, 255, 0.075), rgba(255, 255, 255, 0.012) 60%); box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.16), inset 0 0 28px rgba(255, 255, 255, 0.03), 0 10px 28px rgba(0, 0, 0, 0.28); backdrop-filter: blur(22px) saturate(150%); -webkit-backdrop-filter: blur(22px) saturate(150%)">
      <div style="display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); text-align: center; margin-bottom: 4px">
        ${v.dows.map((dw) => html`
          <span style=${dw.style}>${dw.label}</span>
        `)}
      </div>
      <div style=${v.mGridStyle}>
        ${v.mdays.map((c) => html`
          <button type="button" onClick=${c.pick} aria-label=${c.aria} style=${c.style}>
            <span style=${c.nStyle}>${c.n}</span>
            ${c.chips.map((ch) => html`
              <span style=${ch.style}>${ch.title}</span>
            `)}
            <span style="font-size: 9.5px; font-weight: 600; color: #9A9AA3; padding-left: 2px">${c.moreLabel}</span>
          </button>
        `)}
      </div>
    </div>
  </div>
  ` : null}

  
  ${v.holdOn ? html`
    <div role="menu" aria-label="Task actions" style="position: absolute; inset: 0; z-index: 30; pointer-events: none">
      <span style=${v.holdRingStyle}></span>
      ${v.holdItems.map((hi) => html`
        <div role="menuitem" aria-label=${hi.label} style=${hi.style}>
          ${hi.isDone ? html`<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5 9-10"></path></svg>` : null}
          ${hi.isRes ? html`<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="3"></rect><path d="M3 10h18M8 3v4M16 3v4M10 15h5M13 13l2 2-2 2"></path></svg>` : null}
          ${hi.isDel ? html`<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"></path></svg>` : null}
        </div>
      `)}
      <span style=${v.holdTipStyle}>${v.holdTip}</span>
    </div>
  ` : null}

  
  ${v.sheetOpen ? html`
    <div style="position: absolute; inset: 0; z-index: 9; display: flex; flex-direction: column; justify-content: flex-end; border-radius: ${v.frameRadius ? 35 : 0}px; overflow: hidden">
      <button type="button" onClick=${v.closeSheet} aria-label="Close" style="position: absolute; inset: 0; border: none; background: rgba(0, 0, 0, 0.5); padding: 0"></button>
      <div role="dialog" aria-modal="true" aria-label=${v.sheetTitle} style="position: relative; max-height: 82%; overflow-y: auto; overflow-x: hidden; scrollbar-width: none; padding: 18px 16px calc(var(--safe-bottom) + var(--pad-bottom) + 8px); border-radius: 30px 30px 0 0; border: 1px solid rgba(255, 255, 255, 0.08); border-bottom: none; background: ${v.sheetBg}">
        <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 14px">
          <h2 style="margin: 0; flex-grow: 1; font-size: 19px; font-weight: 700; letter-spacing: -0.01em">${v.sheetTitle}</h2>
          <button type="button" onClick=${v.closeSheet} aria-label="Close" style="width: 36px; height: 36px; flex-shrink: 0; border-radius: 18px; border: none; background: rgba(255, 255, 255, 0.12); display: flex; align-items: center; justify-content: center">
            <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"></path></svg>
          </button>
        </div>

        
        ${v.isDay ? html`
          <div style="display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 12px">
            <div style="display: flex; flex-direction: column; gap: 4px">
              <span style="font-size: 12.5px; color: #9A9AA3">Done</span>
              <span style="font-size: 24px; font-weight: 800; letter-spacing: -0.02em">${v.doneCount} <span style="font-size: 13px; font-weight: 500; color: #9A9AA3">of</span> ${v.liveCount} <span style="font-size: 13px; font-weight: 500; color: #9A9AA3">tasks</span></span>
            </div>
            <div style="display: flex; flex-direction: column; gap: 4px; text-align: right">
              <span style="font-size: 12.5px; color: #9A9AA3">${v.selWeekday}</span>
              <span style="font-size: 18px; font-weight: 800">${v.selShort}</span>
            </div>
          </div>
          ${v.hasStages ? html`
            <h3 style="margin: 10px 0 8px; font-size: 14px; font-weight: 700">By type</h3>
            <div style="display: flex; flex-direction: column; gap: 10px">
              ${v.stages.map((st) => html`
                <div style="display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 5px 8px; font-size: 13px">
                  <span style="color: #A9A9B2">${st.name}</span>
                  <span style="font-weight: 700">${st.label}</span>
                  <span style="grid-column: 1 / -1; height: 8px; border-radius: 4px; background: rgba(255, 255, 255, 0.07); overflow: hidden; display: block"><span style=${st.barStyle}></span></span>
                </div>
              `)}
            </div>
          ` : null}
          <h3 style="margin: 14px 0 6px; font-size: 14px; font-weight: 700">Tasks</h3>
          ${v.tasks.map((t) => html`
            <div onPointerDown=${t.hold} onContextMenu=${v.noMenu} style=${t.bigRowStyle}>
              <button type="button" onClick=${t.cycle} aria-label=${t.boxAria} style="width: 30px; height: 30px; flex-shrink: 0; margin-top: -4px; border: none; background: transparent; display: flex; align-items: center; justify-content: center; padding: 0">
                <span style=${t.boxStyle}>
                  ${t.isDone ? html`<svg aria-hidden="true" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5 9-10"></path></svg>` : null}
                  ${t.isCancel ? html`<svg aria-hidden="true" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"><path d="M6 12h12"></path></svg>` : null}
                </span>
              </button>
              <button type="button" onClick=${t.open} style=${t.bigTextStyle}>${t.title}<span style=${t.metaStyle}>${t.metaLabel}</span></button>
            </div>
          `)}
          ${v.noTasks ? html`
            <p style="margin: 4px 0; font-size: 13px; color: #8A8A93">Nothing planned yet.</p>
          ` : null}
          ${v.hasOverdue ? html`
            <h3 style="margin: 16px 0 2px; font-size: 14px; font-weight: 700; color: #A9A9B2">Not finished earlier</h3>
            <p style="margin: 0 0 6px; font-size: 11px; color: #8A8A93">Unfinished tasks from the last 14 days. Tap to reschedule, or hold for quick actions.</p>
            ${v.overdue.map((t) => html`
            <div onPointerDown=${t.hold} onContextMenu=${v.noMenu} style=${t.bigRowStyle}>
              <button type="button" onClick=${t.cycle} aria-label=${t.boxAria} style="width: 30px; height: 30px; flex-shrink: 0; margin-top: -4px; border: none; background: transparent; display: flex; align-items: center; justify-content: center; padding: 0">
                <span style=${t.boxStyle}>
                  ${t.isDone ? html`<svg aria-hidden="true" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5 9-10"></path></svg>` : null}
                </span>
              </button>
              <button type="button" onClick=${t.open} style=${t.bigTextStyle}>${t.title}<span style=${t.metaStyle}>${t.metaLabel}</span></button>
            </div>
            `)}
          ` : null}
          <button type="button" onClick=${v.openAdd} style="display: flex; align-items: center; justify-content: center; gap: 8px; width: 100%; height: 44px; margin-top: 12px; border-radius: 13px; border: none; background: rgba(255, 255, 255, 0.1); font-size: 13.5px; font-weight: 600">
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"><path d="M12 5v14M5 12h14"></path></svg>
            Add task
          </button>
          <p style="margin: 12px 0 0; font-size: 11px; color: #8A8A93">Tap a box to tick off, again to cancel, again to reopen. Tap a task to edit or reschedule it, or hold it for quick actions.</p>
        ` : null}

        
        ${v.isText ? html`
          <p style="margin: 0 0 10px; font-size: 12.5px; color: #9A9AA3">${v.textFor}</p>
          ${v.isNotes ? html`
            <div style="margin: 0 0 10px; padding: 10px 12px; border-radius: 16px; border: 1px solid rgba(255, 255, 255, 0.1); background: rgba(255, 255, 255, 0.04)">
              <span style="display: block; margin: 0 0 4px; font-size: 11px; font-weight: 600; letter-spacing: 0.02em; color: #9A9AA3">Goals this week</span>
              <span style=${v.notesGoalsStyle}>${v.notesGoals}</span>
            </div>
          ` : null}
          <label for="pl-text" style="position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0)">${v.sheetTitle}</label>
          <textarea id="pl-text" value=${v.draft} onInput=${v.onDraft} placeholder=${v.textPh} style=${v.textBoxStyle}></textarea>
          <p style="margin: 10px 0 0; font-size: 11px; color: #8A8A93">Saved as you type.</p>
        ` : null}

        
        ${v.isForm ? html`
          <label for="pl-title" style="display: block; margin: 0 0 6px; font-size: 12px; color: #9A9AA3">Task for ${v.selShort}</label>
          <input id="pl-title" type="text" autocomplete="off" value=${v.fTitle} onInput=${v.onTitle} style="width: 100%; height: 44px; padding: 0 12px; border-radius: 12px; border: 1px solid rgba(255, 255, 255, 0.1); background: rgba(0, 0, 0, 0.25); font-size: 14px" />
          <span style="display: block; margin: 14px 0 6px; font-size: 12px; color: #9A9AA3">Type</span>
          <div style="display: flex; flex-wrap: wrap; gap: 8px">
            ${v.cats.map((c) => html`
              <button type="button" onClick=${c.pick} aria-pressed=${c.on} style=${c.style}><span style=${c.dotStyle}></span>${c.name}</button>
            `)}
          </div>
          <span style="display: block; margin: 14px 0 6px; font-size: 12px; color: #9A9AA3">Kind</span>
          <div style="display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 6px">
            ${v.kinds.map((kd) => html`
              <button type="button" onClick=${kd.pick} aria-pressed=${kd.on} style=${kd.style}>
                ${kd.isTask ? html`<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12l5 5L20 6"></path></svg>` : null}
                ${kd.isEvent ? html`<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h16v14H4zM4 10h16M9 3v4M15 3v4"></path></svg>` : null}
                ${kd.isDeadline ? html`<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 21V4M5 4h11l-2 4 2 4H5"></path></svg>` : null}
                ${kd.isReminder ? html`<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 21h4"></path></svg>` : null}
                <span>${kd.name}</span>
              </button>
            `)}
          </div>
          ${v.needTime ? html`
            <label for="pl-time" style="display: block; margin: 14px 0 6px; font-size: 12px; color: #9A9AA3">${v.timeLabel}</label>
            <input id="pl-time" type="time" value=${v.fTime} onChange=${v.onTime} style="width: 100%; height: 44px; padding: 0 10px; border-radius: 12px; border: 1px solid rgba(255, 255, 255, 0.1); background: rgba(0, 0, 0, 0.25); font-size: 14px; color-scheme: dark" />
          ` : null}
          ${v.isAdd ? html`
            <label for="pl-rep" style="display: block; margin: 14px 0 6px; font-size: 12px; color: #9A9AA3">Repeat</label>
            <select id="pl-rep" value=${v.fRep} onChange=${v.onRep} style="width: 100%; height: 44px; padding: 0 12px; border-radius: 12px; border: 1px solid rgba(255, 255, 255, 0.1); background: #26262B; font-size: 14px">
              ${v.repeats.map((r) => html`<option value=${r.v}>${r.label}</option>`)}
            </select>
            <div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; margin-top: 16px">
              <button type="button" onClick=${v.closeSheet} style="height: 44px; border-radius: 13px; border: none; background: rgba(255, 255, 255, 0.1); font-size: 13.5px; font-weight: 600">Back</button>
              <button type="button" onClick=${v.submitAdd} style="height: 44px; border-radius: 13px; border: none; background: ${v.primaryBg}; color: ${v.primaryInk}; font-size: 13.5px; font-weight: 600">Add task</button>
            </div>
          ` : null}
          ${v.isEdit ? html`
            <div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; margin-top: 16px">
              <button type="button" onClick=${v.toggleDone} style="height: 44px; border-radius: 13px; border: none; background: rgba(255, 255, 255, 0.1); font-size: 13.5px; font-weight: 600">${v.doneLabel}</button>
              <button type="button" onClick=${v.toggleCancel} style="height: 44px; border-radius: 13px; border: none; background: rgba(255, 255, 255, 0.1); font-size: 13.5px; font-weight: 600">${v.cancelLabel}</button>
            </div>
            <span style="display: block; margin: 16px 0 6px; font-size: 12px; color: #9A9AA3">Reschedule</span>
            <div style=${v.quickGrid}>
              ${v.quick.map((q) => html`
                <button type="button" onClick=${q.pick} aria-pressed=${q.on} style=${q.style}><span style="font-size: 12px; font-weight: 700">${q.label}</span><span style="font-size: 10.5px; opacity: 0.8">${q.date}</span></button>
              `)}
            </div>
            <label for=${v.dateId} style="display: block; margin: 10px 0 6px; font-size: 12px; color: #9A9AA3">Or pick a date</label>
            <input id=${v.dateId} type="date" value=${v.fDate} onChange=${v.onDate} style="width: 100%; height: 44px; padding: 0 10px; border-radius: 12px; border: 1px solid rgba(255, 255, 255, 0.1); background: rgba(0, 0, 0, 0.25); font-size: 14px; color-scheme: dark" />
            <button type="button" onClick=${v.doResched} disabled=${v.reschedOff} style=${v.reschedBtnStyle}>${v.reschedLabel}</button>
            <div style="display: flex; flex-direction: column; gap: 8px; margin-top: 16px">
              <button type="button" onClick=${v.deleteTask} style="height: 44px; border-radius: 13px; border: none; background: rgba(255, 255, 255, 0.1); color: #FF8A78; font-size: 13.5px; font-weight: 600">${v.deleteLabel}</button>
              ${v.isRepeat ? html`
                <button type="button" onClick=${v.stopRepeat} style="width: 100%; height: 44px; border-radius: 13px; border: none; background: rgba(255, 255, 255, 0.1); color: #FF8A78; font-size: 13.5px; font-weight: 600">Stop repeating from this day</button>
              ` : null}
              <div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px">
                <button type="button" onClick=${v.closeSheet} style="height: 44px; border-radius: 13px; border: none; background: rgba(255, 255, 255, 0.1); font-size: 13.5px; font-weight: 600">Back</button>
                <button type="button" onClick=${v.saveEdit} style="height: 44px; border-radius: 13px; border: none; background: ${v.primaryBg}; color: ${v.primaryInk}; font-size: 13.5px; font-weight: 600">Save</button>
              </div>
            </div>
          ` : null}
        ` : null}

        
        ${v.isResched ? html`
          <p style="margin: 0; font-size: 14px; font-weight: 600">${v.reschedTitle}</p>
          <p style="margin: 2px 0 0; font-size: 12px; color: #9A9AA3">Now on ${v.reschedFrom}</p>
          <span style="display: block; margin: 16px 0 6px; font-size: 12px; color: #9A9AA3">Reschedule</span>
          <div style=${v.quickGrid}>
            ${v.quick.map((q) => html`
              <button type="button" onClick=${q.pick} aria-pressed=${q.on} style=${q.style}><span style="font-size: 12px; font-weight: 700">${q.label}</span><span style="font-size: 10.5px; opacity: 0.8">${q.date}</span></button>
            `)}
          </div>
          <label for=${v.dateId} style="display: block; margin: 10px 0 6px; font-size: 12px; color: #9A9AA3">Or pick a date</label>
          <input id=${v.dateId} type="date" value=${v.fDate} onChange=${v.onDate} style="width: 100%; height: 44px; padding: 0 10px; border-radius: 12px; border: 1px solid rgba(255, 255, 255, 0.1); background: rgba(0, 0, 0, 0.25); font-size: 14px; color-scheme: dark" />
          <button type="button" onClick=${v.doResched} disabled=${v.reschedOff} style=${v.reschedBtnStyle}>${v.reschedLabel}</button>
          <button type="button" onClick=${v.closeSheet} style="width: 100%; height: 44px; margin-top: 8px; border-radius: 13px; border: none; background: rgba(255, 255, 255, 0.1); font-size: 13.5px; font-weight: 600">Back</button>
        ` : null}

        
        ${v.isSettings ? html`
          <h3 style="margin: 0 0 8px; font-size: 14px; font-weight: 700">Theme</h3>
          <div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px">
            ${v.themeCards.map((tc) => html`
              <button type="button" onClick=${tc.pick} aria-label=${tc.aria} aria-pressed=${tc.pressed} style=${tc.style}>
                <span style="display: flex; align-items: center; gap: 5px">
                  ${tc.dots.map((dd) => html`<span style=${dd.style}></span>`)}
                  ${tc.on ? html`<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" style="margin-left: auto"><path d="M5 12l5 5 9-10"></path></svg>` : null}
                </span>
                <span style=${tc.barStyle}></span>
                <span style="font-size: 14px; font-weight: 700; color: #F4F4F6">${tc.name}</span>
                <span style="font-size: 12px; color: #9A9AA3">${tc.sub}</span>
              </button>
            `)}
          </div>
          <h3 style="margin: 18px 0 6px; font-size: 14px; font-weight: 700">Task types</h3>
          <p style="margin: 0 0 12px; font-size: 12.5px; color: #9A9AA3">Name your task types and pick a colour for each. Changes save straight away.</p>
          <div style="display: flex; flex-direction: column; gap: 12px">
            ${v.typeRows.map((ty) => html`
              <div style="display: flex; flex-direction: column; gap: 8px; padding: 10px; border-radius: 16px; background: rgba(0, 0, 0, 0.22); border: 1px solid rgba(255, 255, 255, 0.06)">
                <div style="display: flex; align-items: center; gap: 8px">
                  <span style=${ty.dotStyle}></span>
                  <input type="text" aria-label=${ty.aria} value=${ty.name} onInput=${ty.rename} style="flex-grow: 1; height: 40px; padding: 0 10px; border-radius: 10px; border: 1px solid rgba(255, 255, 255, 0.1); background: rgba(0, 0, 0, 0.25); font-size: 14px" />
                  <button type="button" onClick=${ty.remove} aria-label=${ty.removeAria} style="width: 40px; height: 40px; flex-shrink: 0; border-radius: 10px; border: none; background: rgba(255, 255, 255, 0.08); color: #FF8A78; display: flex; align-items: center; justify-content: center">
                    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"></path></svg>
                  </button>
                </div>
                <div style="display: grid; grid-template-columns: repeat(10, minmax(0, 1fr)); gap: 4px">
                  ${ty.swatches.map((sw) => html`
                    <button type="button" onClick=${sw.pick} aria-label=${sw.aria} aria-pressed=${sw.on} style=${sw.style}></button>
                  `)}
                </div>
              </div>
            `)}
          </div>
          <button type="button" onClick=${v.addType} style="display: flex; align-items: center; justify-content: center; gap: 8px; width: 100%; height: 44px; margin-top: 12px; border-radius: 13px; border: none; background: rgba(255, 255, 255, 0.1); font-size: 13.5px; font-weight: 600">
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"><path d="M12 5v14M5 12h14"></path></svg>
            Add type
          </button>
        ` : null}

        
        ${v.isMenu ? html`
          <label for="pl-mon" style="display: block; margin: 0 0 6px; font-size: 12px; color: #9A9AA3">Month</label>
          <select id="pl-mon" value=${v.mSel} onChange=${v.onMon} style="width: 100%; height: 44px; padding: 0 12px; border-radius: 12px; border: 1px solid rgba(255, 255, 255, 0.1); background: #26262B; font-size: 14px">
            ${v.monthOpts.map((m) => html`<option value=${m.v}>${m.label}</option>`)}
          </select>
          <label for="pl-yr" style="display: block; margin: 14px 0 6px; font-size: 12px; color: #9A9AA3">Year</label>
          <select id="pl-yr" value=${v.ySel} onChange=${v.onYr} style="width: 100%; height: 44px; padding: 0 12px; border-radius: 12px; border: 1px solid rgba(255, 255, 255, 0.1); background: #26262B; font-size: 14px">
            ${v.yearOpts.map((y) => html`<option value=${y.v}>${y.v}</option>`)}
          </select>
          <div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; margin-top: 16px">
            <button type="button" onClick=${v.goTodayClose} style="height: 44px; border-radius: 13px; border: none; background: rgba(255, 255, 255, 0.1); font-size: 13.5px; font-weight: 600">Go to today</button>
            <button type="button" onClick=${v.showMonth} style="height: 44px; border-radius: 13px; border: none; background: ${v.primaryBg}; color: ${v.primaryInk}; font-size: 13.5px; font-weight: 600">Show month</button>
          </div>
        ` : null}
      </div>
    </div>
  ` : null}
</div></div>`;
}
