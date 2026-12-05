window.__ModuleLoader__.load({
  id: 'dsh-theme-bikini-bottom',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const { useEffect, useReducer, useRef, useState } = React

    const NS = 'bikini-bottom-theme'
    const ZERO = 0

    /** Simplified Chinese copy (key-set source of truth). */
    const ZH = {
      'buddy.label': '海绵宝宝',
      'buddy.hint': '点一下，听听海绵宝宝说什么',
      'buddy.aria': '让海绵宝宝说一句话',
      'toggle.label': '气泡',
      'toggle.on': '关闭气泡与小鱼',
      'toggle.off': '打开气泡与小鱼',
      'phrase.0': '我准备好了！我准备好了！',
      'phrase.1': '派大星怎么还不来？',
      'phrase.2': '今天也是冒泡泡的一天～',
      'phrase.3': '蟹老板是不是又在找我？',
      'phrase.4': '比奇堡的海底真舒服呀。',
      'phrase.5': '要不要来一份蟹黄堡？',
      'phrase.6': '章鱼哥今天又生气了……',
      'phrase.7': '珊迪说，今天适合冒险！',
    }

    /** English copy, checked against the Chinese key set. */
    const EN = {
      'buddy.label': 'SpongeBob',
      'buddy.hint': 'Click for a bubbly hello',
      'buddy.aria': 'Ask SpongeBob to say a line',
      'toggle.label': 'Bubbles',
      'toggle.on': 'Turn bubbles and fish off',
      'toggle.off': 'Turn bubbles and fish on',
      'phrase.0': "I'm ready! I'm ready!",
      'phrase.1': "Where's Patrick?",
      'phrase.2': 'Another bubbly day down here!',
      'phrase.3': 'Is Mr. Krabs looking for me?',
      'phrase.4': 'Bikini Bottom feels just right.',
      'phrase.5': 'Want a Krabby Patty?',
      'phrase.6': 'Squidward is grumpy again…',
      'phrase.7': 'Sandy says it is adventure day!',
    }

    const PHRASE_KEYS = ['phrase.0', 'phrase.1', 'phrase.2', 'phrase.3', 'phrase.4', 'phrase.5', 'phrase.6', 'phrase.7']

    /** Translate without the injected seat: follow the document language, then English. */
    function fallbackT(key) {
      const tag = typeof document === 'undefined' ? 'en' : String(document.documentElement.lang || 'en').toLowerCase()
      const dictionary = tag.startsWith('zh') ? ZH : EN
      return dictionary[key] || EN[key] || key
    }

    /**
     * Alias-token palette: Bikini Bottom daylight on the light scheme, deep-sea
     * night on the dark one. Both values are mandatory so a scheme switch never
     * leaves a token illegible.
     */
    const TOKENS = {
      '--dsw-alias-bg-base': { light: '#E8F5FC', dark: '#061826' },
      '--dsw-alias-bg-layer-1': { light: '#FFFFFF', dark: '#0B2333' },
      '--dsw-alias-bg-layer-2': { light: '#F4FBFF', dark: '#0F2C3F' },
      '--dsw-alias-bg-layer-3': { light: '#FBFEF4', dark: '#133447' },
      '--dsw-alias-bg-overlay': { light: '#FFFFFF', dark: '#0E2939' },
      '--dsw-alias-bg-module-platform': { light: '#DDF0F9', dark: '#0A2231' },
      '--dsw-alias-bg-multi-select': { light: '#E8F6FD', dark: '#123448' },
      '--dsw-alias-bg-skeleton': { light: 'rgba(9, 52, 78, 0.06)', dark: 'rgba(210, 240, 255, 0.08)' },
      '--dsw-specific-sidebar-fill': { light: '#CBEBF8', dark: '#081F2E' },
      '--dsw-specific-sidebar-nav-item-active': { light: '#B8E5F7', dark: '#15405A' },
      '--dsw-specific-sidebar-nav-item-active-accent': { light: '#5FB6D8', dark: '#2E7FA3' },
      '--dsw-alias-border-l1': { light: 'rgba(17, 79, 109, 0.08)', dark: 'rgba(150, 222, 255, 0.09)' },
      '--dsw-alias-border-l2': { light: 'rgba(17, 79, 109, 0.15)', dark: 'rgba(150, 222, 255, 0.15)' },
      '--dsw-alias-border-l3': { light: 'rgba(17, 79, 109, 0.22)', dark: 'rgba(150, 222, 255, 0.21)' },
      '--dsw-alias-border-l4': { light: 'rgba(17, 79, 109, 0.30)', dark: 'rgba(150, 222, 255, 0.28)' },
      '--dsw-alias-label-primary': { light: '#062E45', dark: '#E8F7FF' },
      '--dsw-alias-label-secondary': { light: '#2C5B74', dark: '#A6CDDF' },
      '--dsw-alias-label-tertiary': { light: '#35647B', dark: '#7EA9BC' },
      '--dsw-alias-label-caption': { light: '#3A6B82', dark: '#6E97A9' },
      '--dsw-alias-label-primary-bluish': { light: '#0A3E5C', dark: '#DCEEF8' },
      '--dsw-alias-label-dimmed': { light: '#7FA6BA', dark: '#5D8496' },
      '--dsw-alias-label-on-color': { light: '#FFFFFF', dark: '#FFFFFF' },
      '--dsw-alias-brand-primary': { light: '#0F6E9A', dark: '#8FD7EF' },
      '--dsw-alias-brand-text': { light: '#0A3E5C', dark: '#E8F7FF' },
      '--dsw-alias-button-primary-hover': { light: '#0B5578', dark: '#6EC7E4' },
      '--dsw-alias-button-primary-dimmed': { light: '#BAE0F0', dark: '#1A4356' },
      '--dsw-alias-button-elevated-fill': { light: '#FFFFFF', dark: '#123246' },
      '--dsw-alias-button-floating-fill': { light: '#FFFFFF', dark: '#123246' },
      '--dsw-alias-button-floating-hover': { light: '#E6F5FD', dark: '#1A4157' },
      '--dsw-alias-button-ghost-active-fill': { light: '#DBF2FC', dark: '#14405A' },
      '--dsw-alias-button-ghost-active-hover': { light: '#CDEDFA', dark: '#1A4A66' },
      '--dsw-alias-button-ghost-active-border': { light: '#6FB4D2', dark: '#3C7E9C' },
      '--dsw-alias-interactive-bg-hover': { light: 'rgba(11, 58, 90, 0.06)', dark: 'rgba(190, 236, 255, 0.07)' },
      '--dsw-alias-interactive-bg-active': { light: 'rgba(11, 58, 90, 0.11)', dark: 'rgba(190, 236, 255, 0.12)' },
      '--dsw-alias-interactive-bg-hover-accent': { light: 'rgba(11, 58, 90, 0.11)', dark: 'rgba(190, 236, 255, 0.14)' },
      '--dsw-alias-interactive-bg-hover-solid': { light: '#E2F4FC', dark: '#15405A' },
      '--dsw-alias-button-info-fill': { light: '#0F6E9A', dark: '#157FA8' },
      '--dsw-alias-button-info-hover': { light: '#0B5578', dark: '#1F96C2' },
      '--dsw-alias-link': { light: '#0A6F8C', dark: '#68D6F2' },
      '--dsw-alias-menu-icon': { light: '#0A3E5C', dark: '#C2E2F1' },
      '--dsw-alias-card-fill': { light: '#FFF9E4', dark: '#123A4E' },
      '--dsw-alias-card-fill-hover': { light: '#FFF2C6', dark: '#1A4A61' },
      '--dsw-alias-card-tile-fill': { light: 'rgba(255, 255, 255, 0.6)', dark: 'rgba(255, 214, 71, 0.08)' },
      '--dsw-alias-markdown-inline-code': { light: '#FFF1BE', dark: 'rgba(255, 214, 71, 0.18)' },
      '--dsw-alias-markdown-code-block': { light: '#F1FAFE', dark: '#0B2433' },
      '--dsw-alias-markdown-code-block-banner': { light: '#E2F3FB', dark: '#103044' },
      '--dsw-specific-bubble': { light: '#FFF4CE', dark: '#123A4E' },
      '--dsw-specific-bubble-highlight': { light: '#FFE59A', dark: '#1B4C64' },
      '--dsw-specific-input-major': { light: '#FFFFFF', dark: '#0C2637' },
      '--dsw-specific-selector': { light: '#DCF0FA', dark: '#123246' },
      '--dsw-specific-tip': { light: '#E8F6FD', dark: '#0F2E40' },
      '--dsw-specific-guide-hero': { light: '#DDEEF6', dark: '#0D2A3A' },
      '--dsw-alias-state-success-primary': { light: '#2C9A58', dark: '#42C97A' },
      '--dsw-alias-state-success-secondary': { light: '#37B369', dark: '#5CDE92' },
      '--dsw-alias-state-success-tertiary': { light: '#D9F5E4', dark: 'rgba(92, 222, 146, 0.18)' },
      '--dsw-alias-state-warn-primary': { light: '#D99A0B', dark: '#F0B23C' },
      '--dsw-alias-state-warn-secondary': { light: '#EFB53F', dark: '#F7C96A' },
      '--dsw-alias-state-warn-label': { light: '#A87A08', dark: '#F7C96A' },
      '--dsw-alias-state-error-primary': { light: '#CF4638', dark: '#E86A5B' },
      '--dsw-alias-state-error-secondary': { light: '#E0655A', dark: '#F79489' },
      '--dsw-alias-state-idle-primary': { light: '#9DBCCB', dark: '#5C8296' },
      '--dsw-alias-state-business-primary': { light: '#0A6B85', dark: '#5ACDEB' },
      '--dsw-alias-state-business-tertiary': { light: '#D6F0FA', dark: 'rgba(90, 205, 235, 0.16)' },
      '--dsw-alias-state-done-primary': { light: '#7C63CF', dark: '#A891F0' },
      '--dsw-alias-scrollbar-bg-l1': { light: '#C3E2EF', dark: '#1B465C' },
      '--dsw-alias-scrollbar-bg-l2': { light: '#CBE7F2', dark: '#1F4F68' },
      '--dsw-alias-scrollbar-hover-l1': { light: '#9CCBDD', dark: '#2A6A85' },
      '--dsw-alias-scrollbar-hover-l2': { light: '#A6D3E3', dark: '#2E748F' },
      '--dsw-alias-toast-bg': { light: '#08344D', dark: '#0A2B3C' },
      '--dsw-alias-toast-label': { light: '#ECFAFF', dark: '#E9F8FF' },
      '--dsw-alias-toast-action': { light: '#7FE1F7', dark: '#7FE1F7' },
      '--dsw-alias-tooltip-bg': { light: '#08344D', dark: '#0A2B3C' },
      '--dsw-alias-tooltip-label': { light: '#ECFAFF', dark: '#E9F8FF' },
      '--dsw-alias-hovercard-bg': { light: '#08344D', dark: '#0A2B3C' },
      '--dsw-alias-hovercard-label-primary': { light: '#ECFAFF', dark: '#ECFAFF' },
      '--dsw-alias-hovercard-label-secondary': { light: '#A9D7EA', dark: '#A9D7EA' },
    }

    /* ---------------------------------------------------------------- */
    /* Effect preferences: shared by the dock mascot and the overlay.    */
    /* ---------------------------------------------------------------- */

    const PREF_KEY = 'dsh.bikini-bottom.effects'
    const prefs = { bubbles: true }
    const prefListeners = new Set()
    let prefsLoaded = false

    function loadPrefs() {
      if (prefsLoaded) return
      prefsLoaded = true
      try {
        const raw = window.localStorage.getItem(PREF_KEY)
        if (raw === null) return
        const stored = JSON.parse(raw)
        if (stored !== null && typeof stored === 'object' && typeof stored.bubbles === 'boolean') {
          prefs.bubbles = stored.bubbles
        }
      } catch {
        // A blocked storage keeps the default; the session still works.
      }
    }

    function notifyPrefs() {
      for (const listener of [...prefListeners]) listener()
    }

    function setPrefs(patch) {
      Object.assign(prefs, patch)
      try {
        window.localStorage.setItem(PREF_KEY, JSON.stringify(prefs))
      } catch {
        // Persisting is best effort; the live preference still applies.
      }
      notifyPrefs()
    }

    /** Subscribe a component to the shared effect preference. */
    function usePrefs() {
      const [, bump] = useReducer((count) => count + 1, 0)
      useEffect(() => {
        prefListeners.add(bump)
        return () => { prefListeners.delete(bump) }
      }, [])
      return prefs
    }

    /** Composers currently showing the companion: zero on the blank home screen. */
    let buddyMounts = 0

    /** Mark this composer as carrying the companion, so the overlay drops its fallback toggle. */
    function useBuddyPresence() {
      useEffect(() => {
        buddyMounts += 1
        notifyPrefs()
        return () => {
          buddyMounts -= 1
          notifyPrefs()
        }
      }, [])
    }

    /** Reactive `prefers-reduced-motion` flag: the artwork follows a live OS change. */
    function useReducedMotion() {
      const [reduced, setReduced] = useState(() => (
        typeof window.matchMedia === 'function'
        && window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ))
      useEffect(() => {
        if (typeof window.matchMedia !== 'function') return undefined
        const query = window.matchMedia('(prefers-reduced-motion: reduce)')
        const onChange = (event) => setReduced(event.matches)
        if (typeof query.addEventListener === 'function') {
          query.addEventListener('change', onChange)
          return () => query.removeEventListener('change', onChange)
        }
        query.addListener(onChange)
        return () => query.removeListener(onChange)
      }, [])
      return reduced
    }

    /* ---------------------------------------------------------------- */
    /* Deterministic rising-bubble field.                                */
    /* ---------------------------------------------------------------- */

    function mulberry(seed) {
      let state = seed >>> 0
      return () => {
        state = (state + 0x6D2B79F5) >>> 0
        let t = state
        t = Math.imul(t ^ (t >>> 15), t | 1)
        t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296
      }
    }

    const BUBBLES = (() => {
      const list = []
      for (let index = 0; index < 26; index += 1) {
        const random = mulberry(index * 977 + 13)
        list.push({
          key: index,
          left: (random() * 100).toFixed(2),
          size: (5 + random() * 12).toFixed(1),
          delay: (-random() * 22).toFixed(2),
          duration: (10 + random() * 11).toFixed(2),
          drift: Math.round((random() - 0.5) * 90),
        })
      }
      return list
    })()

    const OVERLAY_CSS = `
.sbt-root{position:absolute;inset:0;overflow:hidden;pointer-events:none}
.sbt-bubbles,.sbt-bursts{position:absolute;inset:0}
.sbt-bubble{position:absolute;bottom:-48px;border-radius:50%;
  background:radial-gradient(circle at 32% 28%,rgba(255,255,255,.95),rgba(178,233,255,.42) 40%,rgba(96,194,240,.22) 72%,rgba(96,194,240,.05));
  border:1px solid rgba(255,255,255,.55);
  box-shadow:inset 0 0 6px rgba(255,255,255,.8),0 0 10px rgba(126,212,255,.22);
  animation-name:sbt-rise;animation-timing-function:linear;animation-iteration-count:infinite;
  will-change:transform,opacity}
@keyframes sbt-rise{
  0%{transform:translate3d(0,0,0) scale(.55);opacity:0}
  12%{opacity:.8}
  86%{opacity:.55}
  100%{transform:translate3d(var(--sbt-drift,0px),-108vh,0) scale(1.06);opacity:0}}
.sbt-burst{position:absolute;width:0;height:0}
.sbt-pop{position:absolute;border-radius:50%;
  background:radial-gradient(circle at 35% 30%,rgba(255,255,255,.95),rgba(150,222,250,.5) 60%,rgba(120,205,240,.18));
  border:1px solid rgba(255,255,255,.6);animation:sbt-pop .62s ease-out forwards}
@keyframes sbt-pop{
  0%{transform:translate3d(0,0,0) scale(.5);opacity:.95}
  100%{transform:translate3d(var(--sbt-dx,0px),var(--sbt-dy,0px),0) scale(0);opacity:0}}
.sbt-fish{position:absolute;left:0;top:0;display:block;overflow:visible;will-change:transform;
  opacity:.9;filter:drop-shadow(0 2px 5px rgba(9,52,78,.22))}
.sbt-fin{transform-box:fill-box;transform-origin:100% 50%;animation:sbt-flap 1.5s ease-in-out infinite}
@keyframes sbt-flap{0%,100%{transform:rotate(-9deg)}50%{transform:rotate(13deg)}}
.sbt-fish-bob{transform-box:fill-box;transform-origin:center;animation:sbt-swim 3.6s ease-in-out infinite}
@keyframes sbt-swim{0%,100%{transform:translateY(0)}50%{transform:translateY(-2.5px)}}
.sbt-chip{position:absolute;left:50%;bottom:18px;transform:translateX(-50%);display:inline-flex;
  align-items:center;height:28px;padding:0 12px;border-radius:999px;pointer-events:auto;cursor:pointer;
  border:1px solid var(--dsw-alias-border-l2,rgba(0,0,0,.12));
  background:var(--dsw-alias-bg-layer-1,#fff);color:var(--dsw-alias-label-secondary,#456);
  font:inherit;font-size:11px;line-height:18px;
  box-shadow:var(--dsw-elevation-panel,0 2px 10px rgba(6,46,69,.12));
  transition:background .15s ease,color .15s ease,border-color .15s ease}
.sbt-chip:hover{background:var(--dsw-alias-interactive-bg-hover-solid,#e6f5fd)}
.sbt-chip[aria-pressed="true"]{background:var(--dsw-alias-brand-primary,#0f6e9a);
  color:var(--dsw-alias-label-on-color,#fff);border-color:var(--dsw-alias-brand-primary,#0f6e9a)}
.sbt-chip:focus-visible{outline:2px solid var(--dsw-alias-state-business-primary,#0a6b85);outline-offset:2px}
@media (prefers-reduced-motion:reduce){
  .sbt-bubble,.sbt-fin,.sbt-fish-bob,.sbt-pop,.sbt-balloon{animation:none!important}
  .sbt-bubble{opacity:.28}
}
.sbt-balloon{position:absolute;max-width:min(300px,70vw);padding:6px 12px;border-radius:14px;
  transform:translate(-50%,calc(-100% - 12px));
  background:var(--dsw-alias-bg-overlay,#fff);color:var(--dsw-alias-label-primary,#122);
  border:1px solid var(--dsw-alias-border-l2,rgba(0,0,0,.12));
  box-shadow:var(--dsw-elevation-panel,0 2px 10px rgba(6,46,69,.12));
  font-size:12px;line-height:18px;white-space:normal;overflow-wrap:anywhere;
  pointer-events:none;animation:sbt-say-in .22s ease-out}
.sbt-balloon::after{content:'';position:absolute;left:50%;bottom:-6px;width:10px;height:10px;
  margin-left:-5px;background:inherit;
  border-right:1px solid var(--dsw-alias-border-l2,rgba(0,0,0,.12));
  border-bottom:1px solid var(--dsw-alias-border-l2,rgba(0,0,0,.12));
  border-bottom-right-radius:2px;transform:rotate(45deg)}
@keyframes sbt-say-in{from{opacity:0;translate:0 6px}to{opacity:1;translate:0 0}}
`

    const BUDDY_CSS = `
.sbt-buddy{position:relative;display:inline-flex;align-items:center;gap:8px;height:32px;min-width:0;pointer-events:auto}
.sbt-toggle{height:24px;padding:0 10px;border-radius:999px;
  border:1px solid var(--dsw-alias-border-l2,rgba(0,0,0,.12));background:transparent;
  color:var(--dsw-alias-label-secondary,#456);font:inherit;font-size:11px;line-height:18px;cursor:pointer;
  transition:background .15s ease,color .15s ease,border-color .15s ease}
.sbt-toggle:hover{background:var(--dsw-alias-interactive-bg-hover,rgba(0,0,0,.05))}
.sbt-toggle[aria-pressed="true"]{background:var(--dsw-alias-brand-primary,#0f6e9a);
  color:var(--dsw-alias-label-on-color,#fff);
  border-color:var(--dsw-alias-brand-primary,#0f6e9a)}
.sbt-toggle[aria-pressed="true"]:hover{background:var(--dsw-alias-button-primary-hover,#0b5578)}
.sbt-sponge{width:32px;height:32px;padding:0;border:0;background:none;cursor:pointer;display:block;
  transform-origin:50% 90%;transition:transform .16s ease}
.sbt-sponge:hover{transform:scale(1.08) rotate(-4deg)}
.sbt-sponge:active{transform:scale(.94)}
.sbt-sponge:focus-visible{outline:2px solid var(--dsw-alias-state-business-primary,#0a6b85);
  outline-offset:2px;border-radius:9px}
.sbt-sponge svg{display:block;width:32px;height:32px;overflow:visible;animation:sbt-bob 4.2s ease-in-out infinite}
@keyframes sbt-bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-2px)}}
@media (prefers-reduced-motion:reduce){.sbt-sponge svg{animation:none}}
`

    /* ---------------------------------------------------------------- */
    /* Artwork.                                                          */
    /* ---------------------------------------------------------------- */

    /** The companion's face; pupils follow the pointer through `gaze`. */
    function SpongeFace(props) {
      const dx = props.gaze.dx
      const dy = props.gaze.dy
      return h('svg', {
        viewBox: '0 0 64 64', width: 32, height: 32, 'aria-hidden': true, focusable: 'false',
      },
        h('rect', { x: 6, y: 3, width: 52, height: 44, rx: 12, fill: '#F7DE3F', stroke: '#C9A62A', strokeWidth: 2.4 }),
        h('circle', { cx: 15, cy: 15, r: 3.2, fill: '#E5C62F' }),
        h('circle', { cx: 50, cy: 13, r: 2.2, fill: '#E5C62F' }),
        h('circle', { cx: 52, cy: 32, r: 3, fill: '#E5C62F' }),
        h('circle', { cx: 12, cy: 34, r: 2.4, fill: '#E5C62F' }),
        h('circle', { cx: 46, cy: 44, r: 2, fill: '#E5C62F' }),
        h('circle', { cx: 17, cy: 42, r: 1.8, fill: '#E5C62F' }),
        h('ellipse', { cx: 24, cy: 23, rx: 8.5, ry: 9.4, fill: '#FFFFFF', stroke: '#D4BB3C', strokeWidth: 1.3 }),
        h('ellipse', { cx: 40, cy: 23, rx: 8.5, ry: 9.4, fill: '#FFFFFF', stroke: '#D4BB3C', strokeWidth: 1.3 }),
        h('circle', { cx: 24 + dx, cy: 24 + dy, r: 3.4, fill: '#2A6FD6' }),
        h('circle', { cx: 40 + dx, cy: 24 + dy, r: 3.4, fill: '#2A6FD6' }),
        h('circle', { cx: 25.2 + dx, cy: 22.8 + dy, r: 1.15, fill: '#FFFFFF', opacity: 0.92 }),
        h('circle', { cx: 41.2 + dx, cy: 22.8 + dy, r: 1.15, fill: '#FFFFFF', opacity: 0.92 }),
        h('path', { d: 'M32 29 q-2.4 6 0.6 6.4', fill: 'none', stroke: '#C9A62A', strokeWidth: 1.6, strokeLinecap: 'round' }),
        props.talking
          ? h('ellipse', { cx: 32, cy: 38.5, rx: 6.4, ry: 5, fill: '#7C2B24' })
          : h('path', { d: 'M23 37 q9 8 18 0', fill: 'none', stroke: '#B8871F', strokeWidth: 2.4, strokeLinecap: 'round' }),
        h('ellipse', { cx: 16.5, cy: 31.5, rx: 3.4, ry: 2.1, fill: '#F4A7A7', opacity: 0.55 }),
        h('ellipse', { cx: 47.5, cy: 31.5, rx: 3.4, ry: 2.1, fill: '#F4A7A7', opacity: 0.55 }),
        h('circle', { cx: 19, cy: 30, r: 0.7, fill: '#C9A62A' }),
        h('circle', { cx: 21, cy: 28.4, r: 0.7, fill: '#C9A62A' }),
        h('circle', { cx: 45, cy: 30, r: 0.7, fill: '#C9A62A' }),
        h('circle', { cx: 43, cy: 28.4, r: 0.7, fill: '#C9A62A' }),
        h('path', { d: 'M16 47 L32 53 L48 47 L48 51 L32 57 L16 51 Z', fill: '#FFFFFF', stroke: '#C9A62A', strokeWidth: 1.4 }),
        h('path', { d: 'M28 53 L36 53 L32 62 Z', fill: '#D9382F' }),
      )
    }

    /** One Bikini Bottom background fish; its tail fin flutters as it swims. */
    function BikiniFish(props) {
      const colors = props.colors
      return h('svg', props.svgProps,
        h('g', { className: 'sbt-fish-bob' },
          h('path', {
            className: 'sbt-fin',
            d: 'M16 25 L3 13 Q9 25 3 37 Z',
            fill: colors.fin, stroke: colors.outline, strokeWidth: 1.4, strokeLinejoin: 'round',
            style: { animationDelay: props.delay },
          }),
          h('path', { d: 'M23 14 Q31 4 41 12 Z', fill: colors.fin, stroke: colors.outline, strokeWidth: 1.4, strokeLinejoin: 'round' }),
          h('path', { d: 'M29 37 Q33 43 39 37 Z', fill: colors.fin, stroke: colors.outline, strokeWidth: 1.3, strokeLinejoin: 'round' }),
          h('ellipse', { cx: 34, cy: 25, rx: 19, ry: 12.5, fill: colors.body, stroke: colors.outline, strokeWidth: 1.6 }),
          h('circle', { cx: 24, cy: 21, r: 2.6, fill: colors.accent, opacity: 0.75 }),
          h('circle', { cx: 27, cy: 31, r: 2, fill: colors.accent, opacity: 0.6 }),
          h('circle', { cx: 29, cy: 17, r: 3.6, fill: '#FFFFFF', stroke: colors.outline, strokeWidth: 1 }),
          h('circle', { cx: 30, cy: 17.5, r: 1.7, fill: '#16323F' }),
          h('circle', { cx: 40, cy: 18, r: 5.2, fill: '#FFFFFF', stroke: colors.outline, strokeWidth: 1.2 }),
          h('circle', { cx: 41.4, cy: 18.6, r: 2.4, fill: '#16323F' }),
          h('circle', { cx: 42.2, cy: 17.6, r: 0.85, fill: '#FFFFFF' }),
          h('path', {
            d: 'M50 24 Q56 20 58.5 25 Q59.5 31 54 31 Q50 31 50 28 Q50 26 50 24 Z',
            fill: '#F27E7E', stroke: '#C95858', strokeWidth: 1.4, strokeLinejoin: 'round',
          }),
          h('circle', { cx: 47, cy: 33, r: 2.6, fill: '#F7B2B2', opacity: 0.55 }),
        ),
      )
    }

    /** The little school that follows the pointer: size, offset, easing, colours. */
    const FISH = [
      {
        key: 'coral', size: [48, 36], offset: [34, 30], ease: 0.055, delay: '0s',
        colors: { body: '#F2A05A', fin: '#E08B45', outline: '#C97A34', accent: '#FFD9A8' },
      },
      {
        key: 'teal', size: [34, 26], offset: [-46, 46], ease: 0.038, delay: '0.35s',
        colors: { body: '#5FC6D8', fin: '#4FB3C6', outline: '#3E93A3', accent: '#D6F5FB' },
      },
      {
        key: 'pink', size: [26, 20], offset: [8, 64], ease: 0.028, delay: '0.65s',
        colors: { body: '#F29BB8', fin: '#E687A8', outline: '#C96E8E', accent: '#FFE0EC' },
      },
    ]

    /* ---------------------------------------------------------------- */
    /* Frame-wide ambient layer (click-through except nothing).           */
    /* ---------------------------------------------------------------- */

    function BikiniOverlay(props) {
      const t = typeof props.t === 'function' ? props.t : fallbackT
      const preferences = usePrefs()
      const reducedMotion = useReducedMotion()
      const live = preferences.bubbles && !reducedMotion
      const showFallbackToggle = buddyMounts === ZERO && !reducedMotion
      const [bursts, setBursts] = useState([])
      const [balloon, setBalloon] = useState(null)
      const sequence = useRef(ZERO)
      const balloonSequence = useRef(ZERO)
      const timers = useRef(new Set())
      const balloonTimer = useRef(ZERO)
      const fishRefs = useRef([])
      // Stable per-fish ref callbacks: inline callbacks would detach and
      // reattach on every re-render of this layer.
      const fishCallbacks = useRef([])
      if (fishCallbacks.current.length !== FISH.length) {
        fishCallbacks.current = FISH.map((_, index) => (element) => { fishRefs.current[index] = element })
      }

      // The companion speaks from the composer dock; this layer draws the line.
      useEffect(() => {
        const onSay = (event) => {
          const detail = event.detail || {}
          const text = typeof detail.text === 'string' ? detail.text : ''
          if (text.length === 0) return
          balloonSequence.current += 1
          setBalloon({
            id: balloonSequence.current,
            text,
            x: Number(detail.x) || 0,
            y: Number(detail.y) || 0,
          })
          if (balloonTimer.current !== ZERO) clearTimeout(balloonTimer.current)
          balloonTimer.current = window.setTimeout(() => {
            balloonTimer.current = ZERO
            setBalloon(null)
          }, 4800)
        }
        window.addEventListener('dsh-bikini-bottom-say', onSay)
        return () => {
          window.removeEventListener('dsh-bikini-bottom-say', onSay)
          if (balloonTimer.current !== ZERO) clearTimeout(balloonTimer.current)
        }
      }, [])

      // Click anywhere: one ring of bubbles blooms at the pointer.
      useEffect(() => {
        if (!live) {
          setBursts([])
          return undefined
        }
        let mounted = true
        const spawn = (x, y) => {
          if (!Number.isFinite(x) || !Number.isFinite(y)) return
          sequence.current += 1
          const id = sequence.current
          const parts = []
          for (let index = 0; index < 9; index += 1) {
            const angle = (Math.PI * 2 * index) / 9 + Math.random() * 0.25
            const distance = 16 + Math.random() * 30
            parts.push({
              key: index,
              dx: Math.round(Math.cos(angle) * distance),
              dy: Math.round(Math.sin(angle) * distance - 5),
              r: (2 + Math.random() * 2.6).toFixed(1),
            })
          }
          setBursts((previous) => previous.concat([{ id, x, y, parts }]).slice(-12))
          const timer = setTimeout(() => {
            timers.current.delete(timer)
            if (mounted) setBursts((previous) => previous.filter((burst) => burst.id !== id))
          }, 720)
          timers.current.add(timer)
        }
        const onPointerDown = (event) => {
          if (event.button !== 0) return
          spawn(event.clientX, event.clientY)
        }
        window.addEventListener('pointerdown', onPointerDown, { passive: true })
        return () => {
          mounted = false
          window.removeEventListener('pointerdown', onPointerDown)
          for (const timer of timers.current) clearTimeout(timer)
          timers.current.clear()
        }
      }, [live])

      // A little school of Bikini Bottom fish trails the pointer, each with its
      // own offset and easing. The frame loop parks once everyone has settled
      // and restarts on the next move.
      useEffect(() => {
        if (!live) return undefined
        let frame = 0
        const pointer = { x: window.innerWidth * 0.78, y: window.innerHeight * 0.4 }
        const current = FISH.map((fish) => ({
          x: pointer.x + fish.offset[0],
          y: pointer.y + fish.offset[1],
        }))
        const tick = () => {
          frame = 0
          let moving = false
          FISH.forEach((fish, index) => {
            const state = current[index]
            const targetX = pointer.x + fish.offset[0]
            const targetY = pointer.y + fish.offset[1]
            state.x += (targetX - state.x) * fish.ease
            state.y += (targetY - state.y) * fish.ease
            const element = fishRefs.current[index]
            if (element !== null && element !== undefined) {
              element.style.transform = 'translate3d(' + (state.x - fish.size[0] / 2) + 'px,'
                + (state.y - fish.size[1] / 2) + 'px,0)'
            }
            if (Math.abs(targetX - state.x) + Math.abs(targetY - state.y) > 0.5) moving = true
          })
          if (moving) frame = window.requestAnimationFrame(tick)
        }
        const onMove = (event) => {
          pointer.x = event.clientX
          pointer.y = event.clientY
          if (frame === 0) frame = window.requestAnimationFrame(tick)
        }
        window.addEventListener('pointermove', onMove, { passive: true })
        frame = window.requestAnimationFrame(tick)
        return () => {
          window.cancelAnimationFrame(frame)
          window.removeEventListener('pointermove', onMove)
        }
      }, [live])

      return h('div', {
        className: 'sbt-root',
        'data-bikini-bottom-overlay': '',
        style: { pointerEvents: 'none' },
      },
        h('style', { key: 'css' }, OVERLAY_CSS),
        live
          ? h('div', { key: 'bubbles', className: 'sbt-bubbles', 'aria-hidden': true },
            BUBBLES.map((bubble) => h('span', {
              key: bubble.key,
              className: 'sbt-bubble',
              style: {
                left: bubble.left + '%',
                width: bubble.size + 'px',
                height: bubble.size + 'px',
                animationDelay: bubble.delay + 's',
                animationDuration: bubble.duration + 's',
                '--sbt-drift': bubble.drift + 'px',
              },
            })))
          : null,
        live
          ? h('div', { key: 'school', className: 'sbt-school', 'aria-hidden': true },
            FISH.map((fish, index) => h(BikiniFish, {
              key: fish.key,
              colors: fish.colors,
              delay: fish.delay,
              svgProps: {
                ref: fishCallbacks.current[index],
                className: 'sbt-fish',
                viewBox: '0 0 64 48',
                width: fish.size[0],
                height: fish.size[1],
                'aria-hidden': true,
                style: {
                  transform: 'translate3d('
                    + (window.innerWidth * 0.78 + fish.offset[0] - fish.size[0] / 2) + 'px,'
                    + (window.innerHeight * 0.4 + fish.offset[1] - fish.size[1] / 2) + 'px,0)',
                },
              },
            })))
          : null,
        balloon !== null
          ? h('div', {
            key: 'balloon-' + balloon.id,
            className: 'sbt-balloon',
            role: 'status',
            'aria-live': 'polite',
            style: { left: balloon.x + 'px', top: balloon.y + 'px' },
          }, balloon.text)
          : null,
        bursts.length > 0
          ? h('div', { key: 'bursts', className: 'sbt-bursts', 'aria-hidden': true },
            bursts.map((burst) => h('div', {
              key: burst.id,
              className: 'sbt-burst',
              style: { left: burst.x + 'px', top: burst.y + 'px' },
            },
            burst.parts.map((part) => h('span', {
              key: part.key,
              className: 'sbt-pop',
              style: {
                left: '-' + part.r + 'px',
                top: '-' + part.r + 'px',
                width: Number(part.r) * 2 + 'px',
                height: Number(part.r) * 2 + 'px',
                '--sbt-dx': part.dx + 'px',
                '--sbt-dy': part.dy + 'px',
                animationDelay: (part.key % 3) * 12 + 'ms',
              },
            })))))
          : null,
        showFallbackToggle
          ? h('button', {
            key: 'fallback-toggle',
            type: 'button',
            className: 'sbt-chip',
            'aria-pressed': preferences.bubbles,
            title: preferences.bubbles ? t('toggle.on') : t('toggle.off'),
            onClick: () => setPrefs({ bubbles: !preferences.bubbles }),
          }, t('toggle.label'))
          : null,
      )
    }

    /* ---------------------------------------------------------------- */
    /* Composer-dock companion.                                          */
    /* ---------------------------------------------------------------- */

    function SpongeBuddy(props) {
      const t = typeof props.t === 'function' ? props.t : fallbackT
      const preferences = usePrefs()
      const reducedMotion = useReducedMotion()
      useBuddyPresence()
      const [talking, setTalking] = useState(false)
      const [gaze, setGaze] = useState({ dx: 0, dy: 0 })
      const spongeRef = useRef(null)
      const sayTimer = useRef(ZERO)

      useEffect(() => () => {
        if (sayTimer.current !== ZERO) clearTimeout(sayTimer.current)
      }, [])

      // Pupils track the pointer; updates are throttled to render cadence.
      useEffect(() => {
        let frame = 0
        let last = 0
        let latest = null
        const apply = () => {
          frame = 0
          const element = spongeRef.current
          if (element === null || latest === null) return
          const rect = element.getBoundingClientRect()
          if (rect.width === 0) return
          const centerX = rect.left + rect.width / 2
          const centerY = rect.top + rect.height * 0.36
          const dx = Math.max(-4, Math.min(4, (latest.x - centerX) / 13))
          const dy = Math.max(-3.6, Math.min(3.6, (latest.y - centerY) / 13))
          setGaze((previous) => (
            Math.abs(previous.dx - dx) < 0.15 && Math.abs(previous.dy - dy) < 0.15
              ? previous
              : { dx, dy }
          ))
        }
        const onMove = (event) => {
          const now = Date.now()
          latest = { x: event.clientX, y: event.clientY }
          if (frame !== 0 || now - last < 50) return
          last = now
          frame = window.requestAnimationFrame(apply)
        }
        window.addEventListener('pointermove', onMove, { passive: true })
        return () => {
          window.removeEventListener('pointermove', onMove)
          if (frame !== 0) window.cancelAnimationFrame(frame)
        }
      }, [])

      const speak = () => {
        const key = PHRASE_KEYS[Math.floor(Math.random() * PHRASE_KEYS.length)]
        setTalking(true)
        if (sayTimer.current !== ZERO) clearTimeout(sayTimer.current)
        sayTimer.current = window.setTimeout(() => {
          sayTimer.current = ZERO
          setTalking(false)
        }, 4800)
        const element = spongeRef.current
        if (element !== null) {
          const rect = element.getBoundingClientRect()
          // The overlay owns the balloon: it floats above every column, so it
          // neither shifts the composer row nor clips behind the composer card.
          window.dispatchEvent(new CustomEvent('dsh-bikini-bottom-say', {
            detail: { text: t(key), x: rect.left + rect.width / 2, y: rect.top },
          }))
        }
      }

      return h('div', { className: 'sbt-buddy', 'data-bikini-bottom-buddy': '' },
        h('style', { key: 'css' }, BUDDY_CSS),
        h('button', {
          key: 'sponge',
          type: 'button',
          ref: spongeRef,
          className: 'sbt-sponge',
          'aria-label': t('buddy.aria'),
          title: t('buddy.hint'),
          onMouseDown: (event) => event.preventDefault(),
          onClick: speak,
        }, h(SpongeFace, { gaze, talking })),
        reducedMotion
          ? null
          : h('button', {
            key: 'toggle',
            type: 'button',
            className: 'sbt-toggle',
            'aria-pressed': preferences.bubbles,
            title: preferences.bubbles ? t('toggle.on') : t('toggle.off'),
            onMouseDown: (event) => event.preventDefault(),
            onClick: () => setPrefs({ bubbles: !preferences.bubbles }),
          }, t('toggle.label')),
      )
    }

    return {
      inject: ['slots', 'theme', 'locale'],
      apply(ctx) {
        loadPrefs()
        ctx.effect(() => ctx.locale.register(NS, { zh: ZH, en: EN }), 'bikini-bottom: locale')
        ctx.effect(() => ctx.theme.overrideTokens('dsh-theme-bikini-bottom', TOKENS), 'bikini-bottom: palette')
        ctx.slots.inject('conversation.composer.dock', () => ctx.slots.register({
          name: 'conversation.composer.dock',
          id: 'spongebob-buddy',
          order: 20,
          locale: NS,
        }, SpongeBuddy))
        ctx.slots.inject('shell.overlay', () => ctx.slots.register({
          name: 'shell.overlay',
          id: 'spongebob-overlay',
          order: 40,
          locale: NS,
        }, BikiniOverlay))
      },
    }
  },
})