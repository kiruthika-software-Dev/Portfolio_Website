# Design System

## World

Glacial glass editorial portfolio

## Palette

- Dark ground: `#0D0F1A`
- Light ground: `#F1EDF4`
- Dark surface: `#14182B`
- Light surface: `#FBF7F1`
- Ink: `#F5F2EB` / `#21263E`
- Dark iris: `#9B7BFF`
- Light iris: `#59459A`
- Dark amber: `#F6B978`
- Light copper: `#A34F2D`
- Light teal: `#237872`
- Focus: `#F6B978` in dark mode, `#59459A` in light mode

## Typography

- Interface: Manrope
- Mono: DM Mono
- Editorial partner: Newsreader
- Headings use a roman editorial voice rather than gradient text or emphasized italic

## Layout

- Asymmetric editorial hero
- Full-height arctic landscape with dark readability layer
- Glass 3D visual held in a restrained 20px radius plane
- Project pages use a readable case study layout with a clear model workflow
- Experience pages present roles, contributions, and technologies as one record
- Achievements are grouped into AWS learning and Google Cloud Skills Boost badges
- Mobile stacks route content in reading order and avoids compressed columns

## Materials

- Translucent glass
- Mountain and circuit photography as stand-ins
- Refractive 3D core
- Hairline borders and quiet neutral elevation

## Components

- Compact glass desktop navigation and an adaptive tablet/mobile bottom dock with a persistent active destination
- User-supplied KS logo artwork for dark and light appearance modes
- Rectangular primary actions with 10px radius
- Small 8-12px radius utility cards
- Circular project/contact actions only where that shape carries the action
- 12px minimum metadata text

## Motion

- One choreographed page entrance
- 500-800ms hero entrance
- 500ms in-view support motion
- Theme colors crossfade beneath a brief, one-second blur veil; the 3D core blends its theme palette and the segmented indicator uses a reduced-motion-aware, no-bounce slide
- The mobile dock gives the active destination a stronger surface, heavier label, and one small icon selection motion; reduced motion removes the icon movement
- The branded loading screen plays on every document load and holds on completion before its curtain reveal
- The persistent 3D core returns to its opening pose on non-home routes and follows scroll only on the home page
- No card-on-card stagger as default
- Reduced motion removes spatial movement

## Media

- Local arctic and circuit stand-in photography under `public/media/`
- 3D hero rendered by React Three Fiber
- Stand-in photographs must be replaced with verified personal or licensed imagery before public launch
