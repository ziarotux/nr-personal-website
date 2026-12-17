# NR. — Design System

## Design concept

**Technical Editorial + Swiss Modernism**

The site should feel like a considered personal publication: precise, calm, typographic, and quietly technical.

The design should be distinctive through hierarchy, rhythm, spacing, and content—not decoration.

## Visual principles

1. Typography carries the identity.
2. Grid and alignment create structure.
3. Whitespace is intentional.
4. Color is restrained.
5. Motion is functional and subtle.
6. Content is the visual material.
7. Mobile layouts are designed, not merely compressed.

## Color direction

Start with a dark-first palette. Treat these as initial tokens to test, not immutable final values.

```css
:root {
  color-scheme: dark;
  --color-bg: #171717;
  --color-surface: #202020;
  --color-surface-raised: #262626;
  --color-text: #F2F0EB;
  --color-text-muted: #AAA69F;
  --color-border: #3A3936;
  --color-accent: #7895A8;
}
```

The accent should be subtle and used sparingly for links, active navigation, focus states, and small details. Explore alternatives if the first palette feels generic or too cold.

Avoid pure black backgrounds and pure white text across large areas unless contrast testing shows a clear reason.

## Typography

Use a modern sans-serif family for the main interface and a restrained monospace family for metadata, technical labels, dates, and small identifiers.

Suggested starting point:
- Sans: Geist Sans or another well-supported modern sans-serif.
- Mono: Geist Mono or another legible monospace.

Do not use monospace for long paragraphs.

Typography hierarchy should include:
- Display / hero heading
- Section heading
- Subheading
- Body
- Supporting text
- Eyebrow / metadata
- Technical label

Use fluid sizing where appropriate, but keep line lengths readable. Avoid oversized hero type that overwhelms the actual message.

## Layout and grid

- Establish a consistent max-width content container.
- Use a deliberate column grid.
- Align section headings and content consistently.
- Use asymmetric composition only when it improves hierarchy.
- Keep paragraph measure comfortable.
- Use generous section spacing.
- Avoid placing every item in a card.

## Components

Build only what the content requires:
- Header / navigation
- Hero introduction
- Section heading
- Experience timeline or structured experience list
- Skills / expertise grouping
- Project preview
- Creative gallery and media viewer
- Contact block
- Footer

Use thin dividers and restrained surface changes for grouping.

## Interaction and motion

Use motion sparingly:
- Smooth but accessible anchor navigation.
- Small hover and focus transitions.
- Subtle entrance motion only if it does not delay access to content.
- Gallery interactions should be understandable and keyboard accessible.

Requirements:
- Respect `prefers-reduced-motion`.
- Avoid scroll-jacking.
- Avoid animated counters unless there is a meaningful, verified metric.
- Avoid parallax and constant background motion.
- Do not animate every element on scroll.

## Responsive behavior

Review at minimum:
- Small mobile
- Large mobile
- Tablet
- Laptop
- Wide desktop

On mobile:
- Navigation must remain easy to use.
- Headings must wrap naturally.
- Avoid horizontal overflow.
- Timeline and gallery must remain readable.
- Touch targets must be sufficiently large.
- Do not simply shrink desktop spacing and typography.

## Accessibility

- Semantic landmarks and heading order.
- Keyboard-accessible navigation and gallery.
- Visible focus indicators.
- Descriptive link names.
- Useful image alt text; decorative images use empty alt text.
- Sufficient contrast.
- Reduced-motion support.
- Do not communicate state by color alone.

## Avoid list

Do not use:
- Generic AI portfolio templates
- Giant gradient typography
- Neon glow effects
- Glassmorphism by default
- Floating technology badges
- Decorative code snippets that do not represent real content
- Stock images of anonymous developers at laptops
- Random 3D objects
- Unnecessary cards and pills
- Excessive border radii
- Fake dashboards or invented metrics
- Fake testimonials
- Over-animated scroll experiences

## Design review checklist

Before accepting a section, ask:
1. Is the hierarchy immediately clear?
2. Does the typography feel intentional?
3. Are alignment and spacing consistent?
4. Is every decorative element doing useful work?
5. Does the section communicate real information?
6. Does it look coherent with the rest of the site?
7. Does the mobile version feel deliberately designed?
8. Can the section be used with a keyboard?
9. Does motion respect reduced-motion preferences?
10. Would this design still work without decorative effects?
