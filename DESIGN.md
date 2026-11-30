---
name: Isobar
description: A drone machine drawn as a synoptic weather chart, where every sound is a pressure system and the loop is a forecast you edit.
colors:
  chart-paper: "#f1f4f1"
  panel-tint: "#e8eeea"
  field-white: "#ffffff"
  sea-ink: "#0f2230"
  sea-ink-soft: "#3c5262"
  sea-ink-hover: "#1d3a50"
  isobar-blue: "#2f6f8f"
  sea-tint: "#d3e2e5"
  signal-red: "#c8452f"
  hairline: "#b4c3c6"
  chart-grid: "#d3dcdb"
  key-label-ghost: "#9fb3bf"
typography:
  display:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "38px"
    fontWeight: 700
    lineHeight: 0.9
    letterSpacing: "0.01em"
  headline:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "20px"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "0.07em"
  title:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "17px"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "0.05em"
  body:
    fontFamily: "Barlow, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.4
    fontFeature: "tnum"
  label:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "14px"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "0.08em"
rounded:
  hairline: "2px"
  key: "3px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "24px"
  xl: "28px"
components:
  button-primary:
    backgroundColor: "{colors.sea-ink}"
    textColor: "{colors.chart-paper}"
    rounded: "{rounded.hairline}"
    height: "42px"
    padding: "0 18px"
  button-primary-hover:
    backgroundColor: "{colors.sea-ink-hover}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.sea-ink}"
    rounded: "{rounded.hairline}"
    height: "42px"
    padding: "0 18px"
  button-secondary-hover:
    backgroundColor: "{colors.sea-tint}"
  button-small:
    rounded: "{rounded.hairline}"
    height: "30px"
    padding: "0 12px"
  field-input:
    backgroundColor: "{colors.field-white}"
    textColor: "{colors.sea-ink}"
    rounded: "{rounded.hairline}"
    height: "42px"
    padding: "0 14px"
  step-cell:
    backgroundColor: "{colors.field-white}"
    rounded: "{rounded.hairline}"
    height: "30px"
  step-cell-active:
    backgroundColor: "{colors.signal-red}"
  step-cell-playhead:
    backgroundColor: "{colors.sea-tint}"
  legend-row-selected:
    backgroundColor: "{colors.sea-tint}"
    height: "29px"
  key-white:
    backgroundColor: "{colors.field-white}"
    rounded: "{rounded.key}"
  key-black:
    backgroundColor: "{colors.sea-ink}"
    textColor: "{colors.key-label-ghost}"
    rounded: "{rounded.key}"
---

# Design System: Isobar

## Overview

**Creative North Star: "The Synoptic Chart"**

The mix is a weather chart. Each sound is a pressure system drawn as a source dot inside concentric isobar rings; the rings show its reach, and the loop is a forecast you read and edit. The page is chart paper, deep sea-ink linework and type, one sea blue for the rings and the playhead column, and one signal red held back for sources and active steps. The system refuses the dark stage with glowing neon orbs: no dark ground, no glow, no shadows.

Density is that of a working instrument sheet: a thin top bar, a transport strip, a large chart field with a ruled legend column beside it, then the step grid and keyboard beneath. Everything is separated by hairline rules, not boxes or cards. Standard controls (buttons, select, number field, sliders, table) are restyled in ink and hairlines so they read as part of the chart, not as widgets laid over it.

This is a deliberate first-pass baseline that the author will critique and override. It records what was built, including its known gaps (see Do's and Don'ts).

**Key Characteristics:**
- Cool off-white chart ground, ink for all type and linework, no shadows or glow.
- Condensed uppercase grotesk for labels and headings, regular grotesk for body, tabular numerals everywhere.
- Hairline rules (1px) as the only structural device; 2px radii on controls.
- Red is rare and means one of two things: a source, or a written step.
- Sound state is drawn geometrically (ring radius, ring weight, dash) rather than by color intensity.

## Colors

A cool, desaturated chart palette: paper, ink, one blue, one red.

### Primary
- **Isobar Blue** (#2f6f8f): The ring color of every source, the playhead column border, the active step number, the root-key bar and pressed black keys, and link-style "try" prompts. It is the only chromatic color besides red.
- **Signal Red** (#c8452f): Reserved for source dots on the chart and written (active) cells in the step grid. Also the text caret color. It never appears on chrome, buttons, or text.

### Neutral
- **Chart Paper** (#f1f4f1): Page, chart and side-panel ground; also text on ink buttons and halo behind chart labels.
- **Panel Tint** (#e8eeea): Declared as a token; not used by any rule in the build.
- **Field White** (#ffffff): Text input, select, number field, step cells and white keys: the places a user writes or plays.
- **Sea Ink** (#0f2230): All primary type, the 1px structural rules (top bar, chart edge, lower strip), control borders, filled primary and pressed buttons, slider tracks and thumbs, black keys, focus outline.
- **Sea Ink Soft** (#3c5262): Secondary text: field labels, table headers, axis labels, descriptions, readouts, chart value labels.
- **Sea Ink Hover** (#1d3a50): Hover state of the primary button only.
- **Sea Tint** (#d3e2e5): Hover fill on secondary buttons, selected legend row, playhead column cells, pressed white key, text selection.
- **Hairline** (#b4c3c6): Secondary rules, table row dividers, step-cell borders, muted and silent ring strokes, scrollbar thumb.
- **Chart Grid** (#d3dcdb): The pan and pressure gridlines inside the chart field only.
- **Key Label Ghost** (#9fb3bf): Letter labels on black keys.

### Named Rules
**The Two Reds Rule.** Signal red means a source or a written step, nothing else. If a new element needs emphasis, use ink weight or isobar blue; do not spend red.
**The One Ink Rule.** All type and all linework that matters is sea-ink. Soft ink is for secondary text only; never introduce a third text color.

## Typography

**Display Font:** Barlow Condensed (with Arial Narrow, sans-serif)
**Body Font:** Barlow (with system-ui, sans-serif)
**Label/Mono Font:** Barlow Condensed for labels; no monospace. Numerals are tabular via `font-variant-numeric` on the body.

**Character:** Pressure-chart lettering: tall, narrow, uppercase, tracked. Barlow regular carries running text and numeric readouts so values stay calm beside the loud labels. Both families are inlined as base64 in the shipped file (Barlow 400/600; Barlow Condensed 500/600/700).

### Hierarchy
- **Display** (700, 38px, 0.9, +0.01em, uppercase): The product name only.
- **Headline** (600, 20px, +0.07em, uppercase): Panel headings (Layers, selected-source name, Pattern, Keys). The "how this was placed" heading is the same family at 18px.
- **Title** (600, 17px, +0.05em, uppercase): Layer names in the legend and the chart's source names (700, 15px, +0.07em).
- **Body** (400, 15px, 1.4): Prompt text, field values, descriptions at 14px and 13px in soft ink. Sans medium and small sizes carry numeric readouts such as "1018 hPa . L 55".
- **Label** (600, 14px, +0.08em, uppercase): Field labels, table headers (13px), axis text (500, 12px, +0.06em), step-row labels (600, 15px), the loop caption (500, 15px, +0.06em).

### Named Rules
**The Chart Lettering Rule.** Anything that names or heads something is condensed, uppercase and tracked. Anything that states a value or a sentence is Barlow with tabular numerals.
**The Halo Rule.** Text drawn over the chart field gets a paper-colored stroke halo (5-6px, round joins, painted under the fill) instead of a background box.

## Layout

A single full-width page on a four-row grid: top bar, transport strip, main, lower. Page gutters are 28px (16px on phones). The main row is a two-column grid: the chart field takes all remaining width and a fixed 360px side column holds the layer legend and the selected-source inspector; its height clamps between 470px and 640px with the viewport. The lower row splits 1.65fr to 1fr between the 16-step pattern grid and the keyboard.

The chart's axes carry the mix: horizontal is pan (left 100 to right 100, centre in the middle), vertical is level mapped to pressure (1000 to 1040 hPa, quarter-step gridlines). Padding inside the chart is 62px left, 30px top, 52px right, 38px bottom. Ring radius grows with level; labels are placed by a collision-avoiding routine, trying eight offsets around the dot.

Spacing is a loose 4/8/12/24/28 rhythm, with 8px the most common gap and 12px the most common section padding. Step cells sit 3px apart with an extra 5px gap before each beat group of four.

Responsive: at 1100px and below the "how this was placed" block drops under the prompt, the main row stacks (chart fixed at 460px high, legend below), and the lower row stacks. At 700px and below the top bar becomes a column, 16px gutters, the step grid scrolls horizontally with 30px cells, and mute buttons grow to 34 by 28px.

## Elevation & Depth

Flat. There are no drop shadows, glows or blurs anywhere. Depth is conveyed by hairline rules, ink-on-paper contrast, and ring geometry. The only shadow-like declarations are two inset marks on keys and steps: a 4px sea-blue bar along the bottom of the root white key, and a 1px ink inset on a written step under the playhead. They are inline marks, not elevation.

### Named Rules
**The No Glow Rule.** Nothing glows, blurs or casts a shadow. Activity shows as ring radius breathing with each source's level, stepping to static under reduced motion.

## Shapes

Rectilinear and quiet. Controls use a 2px corner radius; piano keys round only their lower corners at 3px; slider thumbs are 8 by 20px bars with 1px radius. All borders are 1px hairlines (ink for controls, hairline-grey for secondary structure). Circles belong to the chart: source dots (6.5px radius), a 12px selection ring, a 26px invisible hit target, and four concentric isobar rings per source at 1.25px stroke (2px when selected).

Ring state grammar: solid blue ring is audible; dashed hairline-grey ring is muted; a silent source (level under 2%) keeps only its outer ring, dashed, with a paper-filled hollow dot outlined in soft ink.

## Components

### Buttons
- **Shape:** Square-cornered rectangle (2px radius), 1px ink border, Barlow 600 at 15px.
- **Primary (Start / Stop):** Solid sea-ink with paper text, 42px high, 18px side padding, 96px minimum width. Hover shifts to #1d3a50. Pressed state of the same button (Stop) stays ink.
- **Secondary (Place sounds):** Transparent with ink border; hover fills sea-tint.
- **Small (Record keys, Vary, Clear, Connect MIDI):** 30px high, 12px padding, 14px; Record keys inverts to solid ink when pressed.
- **Focus:** 2px ink outline offset 2px on every focusable element.

### Prompt Field
White fill, 1px ink border, 2px radius, 42px high, 16px text, soft-ink placeholder. Caret is signal red. The "Try" row beneath is plain text links in isobar blue, underlined with 3px offset, ink on hover.

### Selects and Number Field
Same white, ink-bordered, 34px-high box as the prompt. The select hides its native arrow and shows an ink chevron drawn inline. The number field hides its spinners and is 68px wide.

### Sliders
A 1px ink track with an 8 by 20px ink bar thumb. Master is 130px wide in the transport strip; Level, Pan and Tone fill a 52px label / flexible slider / 58px readout grid in the inspector.

### Layer Legend (table)
Hairline-ruled table: headers in condensed label type over a 1px ink rule, rows 29px high with hairline dividers, layer name as a full-width condensed uppercase button, kind in soft ink, right-aligned hPa readout, and a 30 by 22px "M" mute toggle that inverts to ink when pressed. The selected row fills sea-tint.

### Chart Source (signature)
A red dot with a selection ring, four concentric blue isobar rings scaling with level, a bold condensed name and a smaller value line ("1018 hPa . L 55") with a paper halo. Draggable: horizontal sets pan, vertical sets level. Keyboard: arrows move, shift enlarges the step, brackets change tone, M mutes. A "Press Start or Space" hint sits top right of the chart until audio runs.

### Step Grid
Five rows (four notes and a pulse) by 16 columns of 30px white cells with hairline borders, 2px radius. A written cell is solid signal red. The playhead is a sea-tint column with sea-blue borders and its step number turning blue; where the two meet, the red cell keeps an ink border. Hover darkens the border to ink.

### Keyboard
Two octaves of white keys (white fill, 1px ink border) with shorter ink-filled black keys, computer-key letters printed at the base. Pressed keys turn sea-tint (white) or isobar blue (black); the root note's white key carries the blue underline bar.

## Do's and Don'ts

### Do:
- **Do** keep the ground chart paper (#f1f4f1) and all linework and type in sea-ink (#0f2230); structure is hairlines, never boxes or shadows.
- **Do** reserve signal red (#c8452f) for source dots and written steps, and isobar blue (#2f6f8f) for rings and the playhead.
- **Do** express source state through ring geometry: radius for level, weight for selection, dashing for muted or silent.
- **Do** set labels and headings in Barlow Condensed uppercase with tracking, and values in Barlow with tabular numerals.
- **Do** restyle any new native control (button, select, slider, table) in ink and hairlines at a 2px radius.
- **Do** keep a visible 2px ink focus outline and honor reduced motion by stepping rather than animating rings and playhead.

### Don't:
- **Don't** use a dark stage, glowing orbs, blur, or soft shadows; the world rejects them.
- **Don't** spend signal red on chrome, buttons, links or text.
- **Don't** introduce rounded pills, cards, or filled panels in place of hairline-ruled sections.
- **Don't** place chart text without its paper halo.

### Known gaps in this first pass (recorded, not rules)
These are things the build does not do and that the author intends to revisit; do not treat their absence as a design principle.
- Tone is not encoded on the chart: each source's tone appears only in the inspector (Dark / Mid / Bright) and in the audio, never in ring or dot form.
- There are no high and low pressure marks (H / L) on the chart.
- Rings from different sources do not merge into shared contours; each source's rings are independent circles.
