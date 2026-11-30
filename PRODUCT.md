# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack
Single self-contained HTML file (inline CSS and JS, no build step, no external assets or APIs). Stack named by the user in the brief.

## Users
Someone at their desk who wants a repeating drone and ambient beat playing within seconds, with no account or setup. Also the author's portfolio audience: reviewers who open the page cold and decide in about two minutes whether it is well designed.

## Product Purpose
A drone machine. The user builds a looping drone and ambient beat by combining sustained synthesized drones, ambient textures (rain, wind, noise) and a short repeating pattern of notes and pulses, played with MIDI-style pads and keys and recorded into a loop that keeps repeating. A text prompt (e.g. "deep focus, rainy") sets up a starting loop. Success: a loop is playing within seconds of landing, and the user feels they shaped it by hand.

## Positioning
A drone machine you can read: the loop is a visible pattern, each sound is an orb whose position sets its volume, pan and tone, and the whole mix repeats as a cycle you can edit while it plays. It is a background-sound tool you can play, not a music-production app.

## Operating Context
One page that drops the user straight into the core experience. Browsers require a user gesture before audio starts, so the first tap or click starts sound and the loop. Used alongside other work, often for long stretches, so the loop must run steadily without drift or clicks.

## Capabilities and Constraints
- All audio synthesized with the Web Audio API: sustained drones, rain, wind, brown noise, pads, fire crackle, cafe murmur, soft pulses and notes. No audio files, no network.
- A shared tempo and loop length (a few bars). A step pattern of notes and pulses repeats on a precise clock, with a visible playhead.
- Drones are tuned to a chosen root note and scale so layers stay consonant.
- Draggable orbs control volume, pan and tone for each layer.
- MIDI-style controls: on-screen pads and keys to play notes, which can be recorded into the loop or placed on the step grid. Optional hardware MIDI input via Web MIDI where supported.
- A text prompt sets up a starting loop using a local keyword heuristic (no network, no live AI call).
- Tempo, root note and master volume controls, a stop-all control, and a volume ceiling.
- Built as the deliberate "AI first pass" baseline that the author will critique and override in later rounds; keep a clear record of what was generated.
- Later idea, not in the first pass: drop an audio file onto the stage to make a new orb.

## Brand Commitments
None established. The author is a designer; later rounds will replace decisions made here.

## Evidence on Hand
No existing content, brand, or assets. Sound names, prompts and sample loops are authored for the demo and are not claims.

## Product Principles
- A loop is playing within seconds, no setup screen.
- The interface is the instrument: one page, direct manipulation, no menus to find first.
- The loop is always visible: you can see where it is and what it will play next.
- Every automatic placement stays overridable by hand.
- Everything is synthesized locally.

## Accessibility & Inclusion
Keyboard operation for orbs, pads and the step grid, visible focus, a clear volume ceiling and a stop-all control so nothing is ever uncomfortably loud, and reduced-motion support (the playhead steps without animation).
