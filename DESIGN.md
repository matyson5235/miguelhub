---
name: Miguelhub
description: Concrete Garage SPL Rig — matte asphalt chassis, brushed gunmetal bays, and high-voltage chartreuse signal discipline for 360 playable Montagem, Neck Hurt Funk, and Phonk drops.
colors:
  signal-voltage: "#d8ff2a"
  signal-voltage-press: "#c1e622"
  signal-voltage-muted: "rgba(216, 255, 42, 0.14)"
  signal-clip: "#ff441a"
  signal-clip-muted: "rgba(255, 68, 26, 0.16)"
  bg-asphalt: "#0e1013"
  bg-chassis: "#15181e"
  bg-plate: "#1c2028"
  bg-plate-elevated: "#232833"
  line-structural: "#2d3442"
  line-subtle: "#202530"
  ink-primary: "#f2f0e9"
  ink-secondary: "#b7bcc6"
  ink-muted: "#8b93a3"
  ink-on-signal: "#0e1013"
typography:
  display:
    fontFamily: "'Barlow Condensed', 'Archivo', sans-serif"
    fontSize: "clamp(2.3rem, 5.4vw, 5.1rem)"
    fontWeight: 800
    lineHeight: 0.92
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "'Barlow Condensed', 'Archivo', sans-serif"
    fontSize: "clamp(2rem, 3.2vw, 2.75rem)"
    fontWeight: 800
    lineHeight: 0.96
    letterSpacing: "-0.02em"
  title:
    fontFamily: "'Barlow Condensed', 'Archivo', sans-serif"
    fontSize: "26px"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "0.01em"
  body:
    fontFamily: "'Archivo', system-ui, -apple-system, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "'Archivo', system-ui, -apple-system, sans-serif"
    fontSize: "13px"
    fontWeight: 600
    lineHeight: 1.35
  mono:
    fontFamily: "'JetBrains Mono', ui-monospace, monospace"
    fontSize: "13px"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "0.02em"
    fontFeature: "tnum"
rounded:
  outer: "4px"
  inner: "2px"
  tight: "0px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "24px"
  2xl: "28px"
components:
  button-primary:
    backgroundColor: "{colors.signal-voltage}"
    textColor: "{colors.ink-on-signal}"
    typography: "{typography.title}"
    rounded: "{rounded.inner}"
    padding: "13px 22px"
  button-primary-hover:
    backgroundColor: "{colors.signal-voltage-press}"
  button-secondary:
    backgroundColor: "{colors.bg-plate}"
    textColor: "{colors.ink-primary}"
    typography: "{typography.label}"
    rounded: "{rounded.inner}"
    padding: "8px 13px"
  button-secondary-hover:
    backgroundColor: "{colors.bg-plate-elevated}"
  button-secondary-armed:
    backgroundColor: "{colors.signal-voltage}"
    textColor: "{colors.ink-on-signal}"
  button-deck-play:
    backgroundColor: "{colors.bg-plate-elevated}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.inner}"
    width: "44px"
    height: "44px"
  button-deck-play-live:
    backgroundColor: "{colors.signal-voltage}"
    textColor: "{colors.ink-on-signal}"
  chip-toggle:
    backgroundColor: "{colors.bg-asphalt}"
    textColor: "{colors.ink-secondary}"
    typography: "{typography.label}"
    rounded: "{rounded.tight}"
    padding: "7px 11px"
  chip-toggle-active:
    backgroundColor: "{colors.signal-voltage-muted}"
    textColor: "{colors.signal-voltage}"
  subgenre-pill:
    backgroundColor: "{colors.bg-plate}"
    textColor: "{colors.ink-secondary}"
    typography: "{typography.label}"
    rounded: "{rounded.tight}"
    padding: "7px 12px"
  subgenre-pill-active:
    backgroundColor: "{colors.ink-primary}"
    textColor: "{colors.ink-on-signal}"
  preset-pad:
    backgroundColor: "{colors.bg-plate}"
    textColor: "{colors.ink-secondary}"
    typography: "{typography.label}"
    rounded: "{rounded.inner}"
    padding: "8px 9px"
  preset-pad-active:
    backgroundColor: "{colors.signal-voltage}"
    textColor: "{colors.ink-on-signal}"
  input-field:
    backgroundColor: "{colors.bg-asphalt}"
    textColor: "{colors.ink-primary}"
    typography: "{typography.body}"
    rounded: "{rounded.tight}"
    padding: "8px 12px"
    height: "42px"
  card-family:
    backgroundColor: "{colors.bg-chassis}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.inner}"
    padding: "14px"
  telemetry-cell:
    backgroundColor: "{colors.bg-chassis}"
    textColor: "{colors.ink-secondary}"
    typography: "{typography.mono}"
    rounded: "{rounded.inner}"
    padding: "7px 11px"
  telemetry-cell-hot:
    backgroundColor: "{colors.signal-clip-muted}"
    textColor: "{colors.ink-primary}"
  nav-header:
    backgroundColor: "{colors.bg-chassis}"
    textColor: "{colors.ink-primary}"
    padding: "10px 24px"
  view-switch:
    backgroundColor: "{colors.bg-chassis}"
    textColor: "{colors.ink-secondary}"
    rounded: "{rounded.outer}"
    padding: "4px"
  spectrum-monitor:
    backgroundColor: "{colors.bg-asphalt}"
    rounded: "{rounded.outer}"
    padding: "4px"
    height: "190px"
  fx-drawer:
    backgroundColor: "{colors.bg-chassis}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.inner}"
    padding: "16px"
    width: "460px"
  deck-dock:
    backgroundColor: "{colors.bg-chassis}"
    textColor: "{colors.ink-primary}"
    padding: "10px 24px"
---

# Design System: Miguelhub

## Overview

**Creative North Star: "The Concrete Garage SPL Rig"**

Miguelhub treats the browser like an outdoor concrete sound-pressure competition meet and brushed-chassis car-audio test bench. Instead of mimicking streaming-app card galleries or glossy SaaS audio dashboards, the interface strips every surface down to dark asphalt concrete, gunmetal hardware bays, crisp 2px structural dividers, and high-voltage chartreuse indicators that light up strictly when signal is armed or running.

Density stays purposeful and unhurried across two connected modes: a kinetic flat-field opening showcase stage paired with an immediate live FFT spectrum monitor, flowing directly into a 360-variant catalog rack and persistent transport dock. Every control behaves like a mechanical detent switch—short 90ms press travel, instant visual polarity flips on armed presets, and calibrated tabular readouts that never drift horizontally while scrubbing tempo or sub-bass drive.

We reject generic dark-purple/cyan gradients, soft frosted-glass cards (`backdrop-blur`), neon glow shadows, emoji stand-ins for hardware icons, and marketing stat banners. All depth and hierarchy come from stepped matte slate surfaces, hairline vs. structural rule weight, compressed heavy-gauge typography, and disciplined CRT signal contrast.

**Key Characteristics:**
- Matte asphalt concrete canvas (`#0e1013`) stepped upward through gunmetal chassis (`#15181e`) and machined plate (`#1c2028` / `#232833`) layers without translucent blur.
- Voltage chartreuse (`#d8ff2a`) reserved strictly for armed transport, active edit pads, focus rings, and live FFT spectrum bars; clipping orange (`#ff441a`) reserved for redline peaks, hot live BPM state, favorites, and error banners.
- Tight machined corner triad (`0px` tight, `2px` inner, `4px` outer) enforced by concentric outer-minus-padding geometry.
- Three-voice industrial typography pairing condensed uppercase display titles (`Barlow Condensed`), utilitarian control copy (`Archivo`), and tabular numeric telemetry (`JetBrains Mono`).
- Calibrated canvas oscilloscope and 32-band FFT monitor with peak-hold memory trails and reduced-motion static fallback.

## Colors

A dark-room hardware palette built from four stepped charcoal-slate surfaces, three bone-and-slate inks, and two high-contrast signal accents.

### Primary
- **Signal Voltage Chartreuse** (`#d8ff2a`): Primary live-signal accent used for the hero `Trigger Live Drop` button, active transport play/pause controls, armed `DJ FX Rack` and view-mode buttons, active edit preset pads, matrix variant selections, focus-visible outlines, range slider accents, loop progress fills, and standard live FFT spectrum bars.
- **Signal Voltage Pressed** (`#c1e622`): Hover and active-press detent tone for voltage-armed controls when hovered on pointer devices or pressed.
- **Signal Voltage Muted** (`rgba(216, 255, 42, 0.14)`): Low-opacity tint used strictly behind active filter toggle chips, currently playing flat-crate rows, and active drag-over file dropzones.

### Secondary
- **Clipping Orange** (`#ff441a`): Secondary overload and alert accent applied to live FFT bars exceeding 82% amplitude and their peak memory caps, the hot live BPM telemetry border, active favorite heart buttons, and validation/decode error banner borders.
- **Clipping Orange Muted** (`rgba(255, 68, 26, 0.16)`): Subtle translucent redline fill backing live hot BPM telemetry cells, favorited heart buttons, and audio decode error alerts.

### Neutral
- **Asphalt Black** (`#0e1013`): Root document canvas, browser `theme-color`, spectrum monitor screen recess, form input wells, filter toggle bases, and high-contrast dark foreground ink placed on voltage chartreuse or bone-white active fills.
- **Gunmetal Chassis** (`#15181e`): Primary bay surface used on the sticky top rig bar, SPL monitor column, vault filter panel, family matrix cards, flat crate table, floating FX rack drawer, and sticky bottom deck dock.
- **Concrete Plate** (`#1c2028`): Interactive resting plate for navigation buttons, quick edit pads, subgenre pills, matrix variant cells, and compact icon buttons.
- **Elevated Concrete Plate** (`#232833`): Hovered plate surface, resting transport play button base, and active quick-drop chip surface.
- **Structural Chassis Rule** (`#2d3442`): Primary `1px` and `2px` border rule separating major stage bays, header/footer boundaries, panels, cards, and resting buttons.
- **Hairline Divider** (`#202530`): Secondary `1px` internal divider used between flat crate rows, filter metadata bars, FX saved preset rows, and the footer seam.
- **Bone-White Ink** (`#f2f0e9`): High-contrast warm off-white ink for headlines, button text, active subgenre pills (inverted fill), live oscilloscope waveform traces, and peak-hold memory caps.
- **Steel-Ash Ink** (`#b7bcc6`): Secondary text ink for subtitles, track taglines, inactive filter chips, and pointer hover border shifts.
- **Muted Telemetry Slate** (`#8b93a3`): Low-priority ink for `// SPL-360` rig codes, track index numbers, standby `-INF dBFS` readouts, field placeholders, and footer key hints.
- **Signal Contrast Ink** (`#0e1013`): Foreground dark ink paired over `#d8ff2a` voltage chartreuse and `#f2f0e9` bone-white active fills to guarantee crisp legibility across high-luminance surfaces.

### Named Rules
**The Signal-Only Accent Rule.** Voltage chartreuse (`#d8ff2a`) is reserved exclusively for active drops, armed drawers, live spectrum bars, focus rings, and selected edit states—never decorative section fills or static eyebrows. Its scarcity ensures any active playback or armed control reads instantaneously across the rig.

**The Clipping Threshold Rule.** Clipping orange (`#ff441a`) enters only at redline thresholds—FFT peaks above 82% amplitude, active BPM hot state, favorite hearts, and audio decode errors—preserving hardware VU meter discipline.

## Typography

**Display Font:** `Barlow Condensed` (with `'Archivo', sans-serif` fallback)
**Body Font:** `Archivo` (with `system-ui, -apple-system, sans-serif` fallback)
**Label/Mono Font:** `JetBrains Mono` (with `ui-monospace, monospace` fallback and `tabular-nums`)

**Character:** Heavy-gauge compressed display caps evoke car-audio amplifier faceplates and race-spec telemetry stencils, while `Archivo` keeps dense filter rows clean and `JetBrains Mono` locks every BPM, speed multiplier, and dBFS counter onto a rigid grid.

### Hierarchy
- **Display** (`800`, `clamp(2.3rem, 5.4vw, 5.1rem)` desktop / `clamp(2rem, 8.6vw, 3.2rem)` mobile `<=720px`, line-height `0.92`, letter-spacing `-0.025em`, uppercase): Monumental active drop title on the opening showcase stage, balanced across lines.
- **Headline** (`800`, `clamp(2rem, 3.2vw, 2.75rem)`, line-height `0.96`, letter-spacing `-0.02em`, uppercase): Major section headers such as `360-Variant Sound Vault`.
- **Title** (`800`, `26px` family names / `27px` rig wordmark / `24px` drawer heading / `22px` primary drop button / `21px` deck track title, line-height `1`–`1.05`, letter-spacing `0.01em`–`0.03em`, uppercase): TrackFamily card headings, floating console titles, brand mark, and deck now-playing readout.
- **Body** (`400`, `16px` base & stage subtitle / `14px` vault descriptions & family taglines, line-height `1.45`–`1.5`, max measure `62ch`–`72ch`): Explanatory prose, track taglines, and drawer instructions set with pretty line wrapping.
- **Label** (`600`–`700`, `13px`–`14px` desktop / `11px`–`12px` mobile, line-height `1.35`): Navigation buttons, preset pads, filter toggles, subgenre pills, matrix variant cells, and monitor section heads.
- **Mono** (`700` / `500`, `13px` telemetry / `11px`–`12px` pad rates / `10px` canvas graticule, line-height `1.3`, `tabular-nums`): BPM counters, `0.72x` speed factors, `+8.5 dB` sub boosts, `-INF dBFS` peak readouts, `00:00 / 00:16` deck clocks, and `#01`–`360` catalog indices.

### Named Rules
**The Tabular Telemetry Rule.** Every numeric readout—BPM, speed multiplier, dB boost, dBFS peak, elapsed clock, and variant index—must render in `JetBrains Mono` with tabular numerals enabled so live slider scrubs and playback timers never cause horizontal layout jitter.

**The Compressed Chassis Voice Rule.** Uppercase `Barlow Condensed` weight `800` is reserved for structural titles, track headings, wordmarks, and the primary drop CTA; dense filter controls, search bars, and descriptive subtitles remain in natural-case `Archivo` for rapid scanning.

## Layout

Full-bleed structural bands constrain inner content to a `1440px` maximum width with `24px` horizontal gutters (`12px` at `<=720px`). Each major band spans edge-to-edge on its `2px` border rule so the top header, showcase stage, and bottom deck dock lock flush to the viewport edges like rack-mounted hardware.

The opening stage splits into an asymmetric 2-column chassis (`1.12fr / 0.88fr`) separated by a continuous `2px` `#2d3442` vertical divider (`1120px` and below stacks into a single column with a horizontal `2px` divider). The left primary bay aligns monumental drop typography, telemetry cells, primary transport actions, and a horizontal snap-scroll strip of featured drops; the right SPL monitor bay houses the `190px` oscilloscope/FFT canvas (`128px` mobile) and a `4`-column Quick Edit Switch pad matrix (`12` variants). Below the stage, the Sound Vault switches cleanly between a `30 x 12` Family Matrix (`6`-column variant grid per card on desktop, `4` columns `<=1120px`, `2` columns `<=720px`) and a Flat 360 Crate table batched in `48`-row increments (`6` columns collapsing to `3` below `1120px`).

Persistent fixed chrome keeps transport and FX tools reachable without page jumps: the sticky top rig bar sits at `z-index: 30`, the fixed bottom Master Deck dock sits at `z-index: 40` (buffered by `92px` body bottom padding on desktop and `118px` below `720px`), and the floating Live DJ FX Rack drawer sits at `z-index: 45` (`460px` max width on desktop, expanding full-width with `8px` side insets on mobile with `overscroll-behavior: contain`). Horizontal chip and subgenre carousels enforce `scroll-snap-type: x mandatory` and `scroll-snap-align: start` with hidden scrollbars.

### Named Rules
**The Zero-Bleed Grid Rule.** Grid tracks across split stages and card matrices must pair zero-minimum flexible tracks with zero minimum item width so long track names and horizontal snap strips scroll cleanly inside their bay without causing viewport-level horizontal overflow.

## Elevation & Depth

This system uses a **flat-by-default tonal chassis hierarchy with structural rule dividers**, reserving physical box-shadows strictly for persistent fixed-position overlays. In-flow surfaces step incrementally from `#0e1013` (asphalt recessed canvas) to `#15181e` (gunmetal bays/cards), `#1c2028` (resting control plates), and `#232833` (hovered/active plates), separated by `1px` (`#202530` / `#2d3442`) or `2px` (`#2d3442`) solid rules with zero backdrop blur and zero neon glow halos.

### Shadow Vocabulary
- **Elevated Console Shadow** (`box-shadow: 0 16px 36px rgba(0, 0, 0, 0.52)`): Applied solely to the floating Live DJ FX Rack drawer to separate it cleanly above the scrollable 360-variant vault.
- **Upward Dock Shadow** (`box-shadow: 0 -10px 28px rgba(0, 0, 0, 0.48)`): Applied solely to the fixed bottom Master Deck dock so scrolling vault rows tuck cleanly underneath the master transport rail.

### Named Rules
**The Flat-Chassis, Floating-Console Rule.** In-flow cards, filter panels, and stage bays carry zero box-shadows and zero `backdrop-filter` glassmorphism; directional neutral shadows exist exclusively on the floating FX Rack drawer and fixed bottom Master Deck dock.

## Shapes

Every surface follows a strict machined-metal corner hierarchy built from three exact tokens: `4px` (outer shell), `2px` (inner component), and `0px` (tight flush edge). Pill capsules (`9999px`) and soft consumer radii (`8px`–`24px`) are never used on UI surfaces.

Major structural frames—the top header, stage grid, filter panel, family cards, flat crate container, FX drawer, and primary buttons—pair sharp `0px` or `2px` corners with `2px solid #2d3442` outer boundaries, while internal dividers drop to `1px` rules (`#2d3442` or `#202530`) and the drag-and-drop local audio intake switches to `1px dashed #2d3442` to telegraph an upload drop target.

### Named Rules
**The Machined Corner Math Rule.** Nested containers obey `r_inner = max(0, r_outer - padding)` within the `4px / 2px / 0px` triad—`4px` spectrum monitor frames and view-switcher shells with `4px` padding enclose `0px` canvas and tab buttons inside, while `2px` mini dock meters with `2px` padding also resolve to `0px` inside.

## Components

Every component behaves like a physical rack switch or recessed meter: crisp borders, single-frame `90ms` downward tap travel (`1px` press detent), hover states strictly isolated inside `@media (hover: hover)`, and high-visibility `2px` chartreuse focus outlines.

### Buttons
- **Shape:** Tight `2px` inner radius on primary, secondary, and deck play buttons; sharp `0px` tight radius on compact row action icon buttons.
- **Primary (`Trigger Live Drop` / `Pause Signal`):** Voltage chartreuse (`#d8ff2a`) background and `2px` matching border, `#0e1013` ink, `13px 22px` padding (`10px 15px` mobile), `Barlow Condensed` `800` at `22px` (`19px` mobile), uppercase `0.03em` tracking.
- **Hover / Focus / Active:** Hover (pointer devices only) shifts armed/primary fills to `#c1e622` and secondary plate borders to `#b7bcc6` over `#232833`; active press snaps `1px` downward in `90ms ease`; keyboard focus draws a `2px solid #d8ff2a` ring at `2px` offset. All buttons enforce `touch-action: manipulation`.
- **Secondary / Armed / Transport:** Navigation buttons (`#1c2028` plate, `1px solid #2d3442`, `8px 13px` padding, `14px` weight `600`) and secondary stage buttons (`#15181e` chassis, `1px solid #2d3442`, `12px 16px` padding). Armed state flips fill and border to `#d8ff2a` with `#0e1013` ink. The deck play button measures `44px x 44px` (`36px x 36px` mobile) in `#232833`, flipping to `#d8ff2a` when live.

### Chips & Edit Pads
- **Style:** Subgenre pills (`7px 12px`, `#1c2028`, `0px` radius) and filter toggles (`7px 11px`, `#0e1013`, `0px` radius) use `1px solid #2d3442` borders. Quick-drop chips (`8px 12px`, `#15181e`, `2px` radius) and Quick Edit Switch pads (`8px 9px`, `#1c2028`, `2px` radius) carry secondary mono sub-labels. Matrix variant cells (`8px 10px`, `#1c2028`, `0px` radius) pair preset short-labels with tabular BPM.
- **State:** Active subgenre pills invert to `#f2f0e9` bone-white fill with `#0e1013` ink; active filter toggles switch to `rgba(216, 255, 42, 0.14)` fill with `#d8ff2a` border and text; active quick-drop chips highlight `#232833` with a `#d8ff2a` border; active edit preset pads and matrix variant cells flip solid `#d8ff2a` with `#0e1013` ink.

### Cards / Containers
- **Corner Style:** `2px` inner radius on TrackFamily cards, filter panels, flat crate containers, and telemetry cells.
- **Background:** `#15181e` gunmetal chassis (resting variant cells inside sit on `#1c2028`).
- **Shadow Strategy:** Zero box-shadow at rest or hover (refer to Elevation & Depth).
- **Border:** `2px solid #2d3442` on family cards, filter panels, flat crate frames, and empty states; active playing family cards switch border to `2px solid #d8ff2a`. Telemetry cells use `1px solid #2d3442`, shifting to `#ff441a` border over `rgba(255, 68, 26, 0.16)` when the live BPM readout is hot.
- **Internal Padding:** `14px` on family cards and filter panels (`12px` grid gap); `10px 14px` on flat crate rows.

### Inputs / Fields
- **Style:** Text, search, numeric, and select controls sit on `#0e1013` asphalt wells with `1px solid #2d3442` borders, sharp `0px` radius, `42px` minimum height, `8px 12px` padding (`38px` left padding with leading icon), and mandatory `16px` font-size (`#d8ff2a` caret) to prevent iOS Safari auto-zoom. Numeric BPM inputs enforce `inputMode="numeric"` and numeric digit patterns. Selects strip native chrome and render an inline SVG chevron in `#b7bcc6`. DSP range sliders span `100%` width at `22px` height with `#d8ff2a` accent color and `touch-action: manipulation`.
- **Focus:** Inherits global `2px solid #d8ff2a` outline at `2px` offset on keyboard focus.

### Navigation
- **Top Sticky Rig Header:** Sticky top band (`z-index: 30`) on `#15181e` with `2px solid #2d3442` bottom divider. Hosts a `22px` `#d8ff2a` disc emblem, uppercase `MIGUELHUB` (`27px` desktop / `20px` mobile), mono `// SPL-360` code, variant count pill, and action triggers (`Browse Crate`, `Drop Audio`, `DJ FX Rack`). Mobile viewports `<=720px` hide secondary links so header actions stay single-row.
- **Vault View Switcher:** Segmented toggle shell (`#15181e`, `2px solid #2d3442`, `4px` outer radius, `4px` padding) containing `0px`-radius tabs that flip to `#d8ff2a` / `#0e1013` when active.
- **Master Deck Transport Dock:** Fixed bottom dock (`z-index: 40`) on `#15181e` with `2px solid #2d3442` top rule and upward dock shadow. Topped by a `3px` progress track (`#0e1013`) and `#d8ff2a` progress fill (`120ms linear`), housing a `92px x 36px` mini spectrum meter (hidden `<=720px`), `21px` uppercase track title, tabular BPM/speed/sub/clock metadata, 5-button transport cluster, and `FX Rack` / `Export .WAV` triggers (reflowing into a 2-column action row below `720px`).

### SPL Spectrum Monitor
Custom `<canvas>` visualizer framed inside a `4px`-radius recessed `#0e1013` bay with `2px solid #2d3442` border, `4px` padding, and `190px` height (`128px` mobile). Draws a `1px` `#1D222B` dBFS/Hz graticule (`0dB`, `-12`, `-24` and `60Hz`–`12kHz` in `10px` `JetBrains Mono` `#6A7282`), `32` FFT frequency bars (`#D8FF2A` voltage bars below `0.82`, `#FF441A` clipping bars above `0.82`, `#252B37` standby pattern driven by the armed track's kick/snare/cowbell steps), `2px` peak-hold memory caps (`#F2F0E9` / `#FF441A`), and a live `#F2F0E9` oscilloscope waveform overlay (`#656D7D` standby trace).

### Live DJ FX Rack Drawer
Fixed floating hardware drawer (`z-index: 45`, `#15181e`, `2px solid #2d3442`, `2px` inner radius, `16px` padding, `overscroll-behavior: contain`) with quick macro chips, 7 real-time DSP sliders (`Speed & Pitch`, `Sub-Bass Drive`, `Cathedral Reverb`, `Krush & Clipping Drive`, `8D Spatial Orbit`, `Chopped Stutter Gate`, `Cowbell Presence`), saved custom FX preset builder, `1px dashed #2d3442` (`0px` radius) drag-and-drop local audio intake for MP3/WAV/OGG files, and clipping-orange (`#ff441a` / `rgba(255, 68, 26, 0.16)`) decode error alerts.

## Do's and Don'ts

### Do:
- **Do** reserve `#d8ff2a` Signal Voltage Chartreuse exclusively for active drops, armed drawers/buttons, selected edit cells, focus outlines, and live FFT energy so active audio states pop immediately against `#0e1013` asphalt and `#15181e` chassis bays.
- **Do** enforce `font-size: 16px` (or larger), `touch-action: manipulation`, and `@media (hover: hover)` gating on all inputs, sliders, and interactive buttons so mobile users never suffer sticky hover states or iOS tap zoom.
- **Do** pair `JetBrains Mono` with tabular numerals on every BPM readout, speed multiplier, dBFS counter, elapsed clock, and catalog index.
- **Do** preserve the concentric `4px` / `2px` / `0px` corner math (`r_inner = max(0, r_outer - padding)`) and step container borders from `2px` (major chassis bays/cards) down to `1px` (nested buttons/inputs/row dividers).
- **Do** keep `overscroll-behavior: contain` on the floating FX Rack drawer and `scroll-snap-type: x mandatory` (`scroll-snap-align: start`) on horizontal chip/pill tracks.
- **Do** honor `prefers-reduced-motion: reduce` by disabling smooth scrolling, clamping transition durations to `0.01ms`, and halting the continuous `requestAnimationFrame` canvas loop.

### Don't:
- **Don't** introduce multi-stop purple/blue/orange gradients, gradient headline text (`background-clip: text`), or `backdrop-filter` frosted glassmorphism anywhere in the rig.
- **Don't** add zero-offset neon glow halos (`box-shadow: 0 0 ...`) around active chartreuse or clipping-orange controls—use flat fill inversion or `1px`–`2px` solid border flips instead.
- **Don't** use emojis as UI icons; use `lucide-react` strokes at consistent `2px` stroke width or inline SVG matching the hardware icon set.
- **Don't** replace condensed `Barlow Condensed` uppercase display titles with generic system sans or centered marketing stat banners (`360 Tracks | 12 Edits | 0ms Latency`).
- **Don't** give in-flow cards or filter panels box-shadows—keep all non-fixed bays flat and separated strictly by tonal contrast and `#2d3442` structural rules.
- **Don't** allow nested grids or horizontal snap strips to widen the viewport; always pair zero-minimum grid tracks with zero minimum child width.
