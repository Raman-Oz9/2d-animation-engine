# Free Cutout Puppet Studio

A standalone, browser-rendered 2D cutout animation prototype. It is deliberately isolated under `/cutout/` so the existing root animation study remains unchanged.

## Open the demo

After GitHub Pages deploys the repository root, visit:

`https://raman-oz9.github.io/2d-animation-engine/cutout/`

## What is implemented

- A hierarchical puppet made from independently transformable torso, head, upper/lower arms, hands, thighs, shins and feet.
- Procedural walk cycle with alternating limbs, knee bends, foot movement and body bounce.
- Idle and wave actions.
- A layered highland village environment: sky, clouds, distant mountains, hills, houses, road, trees and foreground grass.
- Camera modes: tracking, establishing and slow push-in.
- Depth illusion through different parallax rates for the environment layers.
- Responsive PixiJS canvas and simple touch-friendly controls.

## Stack and cost

- PixiJS 8 (open-source MIT library, loaded from jsDelivr CDN).
- Custom JavaScript rig and procedural animation; no paid assets, APIs or hosted rendering service.
- GitHub Pages can host the static demo. GitHub Actions is used for browser smoke tests and proof screenshots, subject to the repository's available Actions minutes.

## Controls

- **Walk**: alternating leg and arm cycle.
- **Idle**: relaxed standing motion.
- **Wave**: raises and animates the character's right arm.
- **Camera**: switches between tracking, establishing and slow push-in.

## Scope / honest limitations

This is a first proof of the cutout technique, not a complete production character editor. The puppet currently uses one front-facing design and procedural key motion. It does not yet include a timeline editor, automatic lip-sync, perspective turns, inverse-kinematics authoring UI, or an asset import/rigging interface. The parallax camera creates a 2.5D depth illusion; it is not a true 3D camera.

## Verification

The GitHub Actions workflow opens the page in Chromium, checks that PixiJS initialized and the canvas rendered, exercises the wave control, and uploads browser screenshots as an artifact.
