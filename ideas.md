# Prime Motor Driving School — Design Brainstorm

<response>
<text>
**Design Movement:** Neo-Brutalist Editorial

**Core Principles:**
- Raw, structural honesty: thick borders, exposed grid lines, no soft shadows
- Typography as architecture: massive display text that commands space
- High-contrast color blocking with hard-edge section dividers
- Information hierarchy through scale, not decoration

**Color Philosophy:**
Pastel Yellow (#FEFAE0) as the canvas evokes aged newsprint and premium editorial print. Dark Matte Red (#5C1616) is authoritative and trustworthy — the color of institutional permanence. Pastel Green (#CCD5AE) provides a calm, organic counterpoint for secondary content blocks. Together they feel like a curated Swiss design poster from the 1970s.

**Layout Paradigm:**
Asymmetric grid with deliberate tension — hero text bleeds edge-to-edge, pricing cards stack in a ruled ledger format, stats are displayed in a strict 2-column bento grid with thick borders. No centered hero blobs.

**Signature Elements:**
- Thick 2–4px borders on all cards and section dividers
- Large oversized numerals (50, 4.9, 1300+) used as decorative anchors
- Horizontal marquee ticker strip between sections

**Interaction Philosophy:**
Snappy, mechanical feel. Buttons have a hard press-down transform. Hover states shift background fill instantly (no slow fades). Scroll-triggered reveals use fast ease-out (200ms).

**Animation:**
- Framer Motion: `initial={{ opacity: 0, y: 24 }}` → `animate={{ opacity: 1, y: 0 }}` at 200ms ease-out
- Stagger children by 60ms
- Marquee runs at constant speed, pauses on hover
- CTA button: `scale(0.97)` on active, 140ms ease-out

**Typography System:**
- Display/Headline: Space Grotesk (700–800 weight) — authoritative, geometric
- Body/Labels: Space Grotesk (400–500) — consistent family, clean
- Accent numbers: Space Grotesk 800, oversized
</text>
<probability>0.07</probability>
</response>

<response>
<text>
**Design Movement:** Constructivist Modernism

**Core Principles:**
- Diagonal tension lines and angled section cuts
- Bold typographic hierarchy with ruled underlines
- Color as signal, not decoration
- Structural grid with intentional misalignment for dynamism

**Color Philosophy:**
Same palette but used more dramatically — yellow as full-bleed backgrounds, red as diagonal slashes and borders, green as isolated accent blocks. The visual language of road signs and safety infrastructure.

**Layout Paradigm:**
Diagonal section breaks using CSS clip-path. Hero has a split composition — left: massive headline, right: trust stats in a vertical stack. Pricing section uses a horizontal scroll ledger.

**Signature Elements:**
- Diagonal clip-path transitions between sections
- Ruled horizontal lines as decorative elements
- Bold number counters with unit labels

**Interaction Philosophy:**
Directional — hover states suggest motion (slight translateX). Scroll animations feel like pages turning.

**Animation:**
- Section entries: `x: -30` → `x: 0` for left content, `x: 30` → `x: 0` for right
- 180ms cubic-bezier(0.23, 1, 0.32, 1)

**Typography System:**
- Syne (800) for headlines
- Inter (400) for body
</text>
<probability>0.05</probability>
</response>

<response>
<text>
**Design Movement:** Swiss International Typographic Style meets Neo-Brutalism

**Core Principles:**
- Grid discipline with deliberate rule-breaking at key moments
- Typography does the heavy lifting — no decorative imagery
- Thick ruled borders define spatial zones
- Monochromatic sections punctuated by color blocks

**Color Philosophy:**
Yellow canvas with red as the primary structural color (borders, headings, buttons) and green as the "safe" zone for pricing and trust content. The palette mirrors traffic signaling — intuitive and authoritative.

**Layout Paradigm:**
Full-width sections with internal asymmetric columns. Hero: 70/30 split. Advantages: 3-column bento with one oversized cell. Pricing: editorial ledger rows. Footer: strict information matrix with ruled columns.

**Signature Elements:**
- Oversized section numbers (01, 02, 03) as navigational anchors
- Thick top/bottom border rules on every section
- Marquee strip as a visual "ticker tape" between major sections

**Interaction Philosophy:**
Precise and intentional. Every interactive element has a clear state change. No ambiguity.

**Animation:**
- Viewport-triggered reveals: `opacity: 0, y: 20` → `opacity: 1, y: 0` at 220ms
- Marquee: CSS animation, constant 30s loop
- Buttons: border-color shift on hover, scale(0.97) on press

**Typography System:**
- Space Grotesk (800) for display
- Space Grotesk (400/500) for body
- Tabular numbers for pricing
</text>
<probability>0.08</probability>
</response>

## Selected Approach: Swiss International Typographic Style meets Neo-Brutalism

Chosen for its disciplined grid structure, editorial authority, and perfect alignment with the brand's 50-year heritage and institutional trust. The oversized section numbers, thick ruled borders, and marquee ticker create visual interest without relying on photography.
