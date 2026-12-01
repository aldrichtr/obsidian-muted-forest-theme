## AGENTS.md - Muted Forest Theme for Obsidian

A guide for humans and AI collaborators working in this repository. Read this first, then look at the
specific files it points to.

## Project goal

Build a functional, science-backed, muted color theme for Obsidian.

Three words drive every decision:

- Functional: the theme is a tool for people who read and write on a screen for hours. Legibility and low
  eye strain come before decoration.
- Science-backed: color choices are justified by research on visual fatigue, not taste alone. The working
  principles (see "Design principles" below) come from studies on luminance contrast, saturation, color
  temperature, and surface consistency.
- Muted: low-saturation, mid-spectrum (forest) tones. Saturated colors are reserved for small accents, never
  large surfaces.

Theme identity: a sage-tan to olive neutral ramp, a pastel yellow-to-brown warm ramp, and a soft blue. Six
accent hues (red, orange, pink, purple, cyan, green) exist only as highlights.

## Design principles (the "science-backed" part)

These are constraints, not suggestions. When assigning colors, honor them.

1. Luminance contrast is the real driver of comfort, not hue. Target WCAG AA (4.5:1 for body text, 3:1 for
  large text and UI parts) as a floor. Aim for a comfort band of roughly 7:1 to 13:1 for primary text.
2. Avoid maximal contrast. Pure white on pure black (or near it, ~17:1+) is a known fatigue case. The
  palette has no pure white or black: the lightest step is --base025 and the darkest is --base975.
3. Keep surfaces close in luminance. Primary and secondary backgrounds should not jump far apart, so the eye
  does not constantly re-adapt between editor and sidebar. Adjacent surfaces are one ramp step apart.
4. Stay low-saturation on large areas. Muted tones reduce refocusing from chromatic aberration. Save
  saturation for accents.
5. Lean warm. Warmer tones and reduced large blue surfaces are easier in the evening; keep blues to small
  accents.
6. Ship both variants. Dark and light both exist so users can match their room; dark is not universally
  better.
7. Use perceptual lightness. All colors are oklch(). HSL lightness does not match perceived lightness (HSL
  yellow and blue at the same L look very different), so ramps built in HSL cannot line up.
8. Shared lightness columns. Every ramp uses the same lightness for the same step number (see "Palette"
  below), so a column looks equally light in every ramp and swapping one hue for another keeps contrast
  nearly the same. Only hue and chroma identify a ramp.

Any text/background pairing MUST be contrast-checked before it is committed. Report both the WCAG 2 ratio
(the compliance floor) and APCA Lc (a perceptual check; about Lc 75+ for body text).

### Research basis

- Dark mode text color: in an eye-tracking study of negative polarity text, yellow text produced the least
  visual fatigue of the colors tested and red the most; yellow and white gave the best cognitive
  performance. Fan et al. 2024, Sensors 24(11):3516, doi:10.3390/s24113516. Basis for yellow dark-mode text.
- Light mode background: a light green background reduced visual fatigue (larger pupil diameter), reduced
  negative emotion and improved first-language reading compared with white. Effects varied by gender and
  task, and the wider literature is mixed. Li et al. 2025, Front. Psychol. 16:1627013,
  doi:10.3389/fpsyg.2025.1627013. Basis for a tinted (sage-tan) light background instead of white.
- Halation: very high contrast light-on-dark text appears to bleed, especially for readers with astigmatism.
  This is practitioner consensus more than controlled research. Basis for principle 2.
- "Nature colors are calming" is mostly learned color association, not eye physiology. It informs the
  theme's identity, not its measurements.

## Palette

All literal colors live in src/styles/foundations/palette.css as oklch() values.

### Columns

A step number is a column, and each column has one lightness for every ramp:

```text
step  25   50   100  150  200  300  400  500  600  700  800  850  900  950  975
L     96%  93%  90%  86%  81%  72%  62%  54%  48%  36%  30%  27%  24%  21%  18%
```

Steps are closer together at both ends (surfaces, borders) and wider in the middle (text). A new ramp must
use these lightness values. A new step means a new column with a fixed lightness, not a one-off value in one
ramp.

### Ramps

- base (all 15 steps): the neutral ramp for both modes. Hue drifts from 104 (sage-tan) to 123 (olive).
  Chroma is U-shaped: tinted at both ends (about 0.018 to 0.022) and near neutral where text lives (0.012),
  so light-mode text reads as gray. --base950 matches the original --green70.
- yellow (50 to 200) and brown (300 to 900): one warm ramp under two names. Pastel chroma (about 0.040). Hue
  warms from 98 to 55 as it darkens, so the dark steps read brown instead of olive. --brown300 is the
  original brown10.
- blue (50 to 200, 400 to 600, 900): hue about 232, chroma 0.025 to 0.037. --blue400 and --blue500 are the
  original blue20 and blue30.
- Accents: red, orange, pink, purple, cyan and green at steps 50, 150, 200, 400, 500, 600 and 900. They
  share a higher chroma tier (about 0.06 to 0.09) so the hues stay distinguishable; orange (x1.25), green
  (x1.2) and pink and purple (x1.1) are raised to separate them from brown, the base, red and each other.
  Red (hue 28 to 35) leans brick or maroon. Cyan (hue 180) stays 52 degrees from blue. Green (hue 140) sits
  between the olive base and cyan. Every accent step is capped at 90% of the sRGB gamut limit for its
  lightness and hue.

Accent step roles: 150 dark-mode text, 200 dark-mode hover, 400 dark-mode icons and borders, 500 light-mode
icons and borders, 600 light-mode text, 50 and 900 callout and status surfaces. Step 400 is only about 3:1
on the light background; do not use it there.

### Role decisions locked so far

Dark mode (.theme-dark):

- Editor background --base975; code and alt surfaces --base950.
- Sidebar --base950; surfaces on the sidebar --base900.
- Body text --yellow150: 12.3:1 / Lc 78 on the editor, 11.6:1 on the sidebar.
- Muted text --yellow200: 10.4:1 / Lc 69. Faint text --base400: 5.2:1.
- Links --blue150: 12.4:1. Accent --green400: 5.3:1 as a UI color.

Light mode (.theme-light):

- Editor background --base050; code and alt surfaces --base025.
- Sidebar --base100; surfaces on the sidebar --base050.
- Body text --base700: 8.8:1 / Lc 82 on the editor, 8.1:1 on the sidebar.
- Muted text --base600: 5.3:1 / Lc 69 (4.8:1 on the sidebar).
- Faint text --base400: 3.0:1, placeholders and line numbers only.
- Links --blue600: 5.3:1. Accent --green600: 5.1:1.

Body text is matched across modes (Lc 78 dark, Lc 82 light) and muted text nearly so (Lc 69 and 69). The
full role map is in src/styles/foundations/colors.dark.css and src/styles/foundations/colors.light.css.

### Known gaps

- Light: --text-muted on --background-modifier-hover (base600 on base150) is 4.3:1, below AA.
- Both modes: --text-on-accent on --interactive-accent-hover (base25 on green500) is 4.3:1, below AA.
- --color-yellow and --color-blue come from the identity ramps (brown400/600, blue400/600), so they are
  lower in chroma than the other accent colors.
- Links are about as light as body text, so color alone does not mark them. Keep link underlines on.

## Tech stack

- Plain CSS compiled with PostCSS (postcss-cli). Everything that builds, lints or ships lives in .build/.
- Pipeline (.build/postcss.config.mjs), in order:
  1. postcss-import-ext-glob: expands each `@import-glob './<folder>/*.css'` in main.css into one plain
    @import per file, sorted by name.
  2. postcss-import: inlines every local @import into one tree. It skips a file it has already included, so
    the output is deduped.
  3. postcss-image-inliner: inlines local url() images (paths resolve from the project root, e.g.
    url('static/inline-title-background.jpg')) as data: URIs, so theme.css is self-contained.
  4. settings-inject (custom, .build/postcss/settings-inject.mjs): replaces the `/* @settings-inject */`
    marker (in main.css) with an Obsidian Style Settings comment built from .cache/settings.yaml. If the
    marker is missing it logs a message and carries on; it does not fail the build.
  5. inline-google-fonts (custom, .build/postcss/inline-google-fonts.mjs): removes every
    `@import url('https://fonts.googleapis.com/...')` and replaces the `/* @fonts-inject */` marker (in
    foundations/typography.css) with @font-face rules whose src is a base64 woff2 data: URI. Only the latin
    and latin-ext subsets are kept. Stylesheets and woff2 files are cached in .cache/fonts/ (git-ignored),
    so only the first build needs the network; delete that folder to pick up font updates. To add a font,
    add its Google Fonts @import to typography.css; no other step is needed. This plugin requires exactly
    one marker and fails the build otherwise.
- Keep any new inject plugin after postcss-import: inject plugins work on the combined tree, so their
  markers can sit in any source file.
- Custom plugins live in .build/postcss/, one file per plugin, configured only through options passed in
  .build/postcss.config.mjs (no repo paths hard-coded in a plugin).
- Style Settings yaml is merged by .build/merge-settings.mjs with yq (mikefarah yq v4, must be on the PATH):
  src/styles/main.yaml first, then every <element>.yaml in the folders main.css imports, in the same order.
  Lists are appended (`*+`), and settings with a duplicate id are dropped (the first one wins, and a warning
  names it). The output is .cache/settings.yaml, a generated file; never edit it.
- Linting: stylelint (config in .build/stylelint.config.mjs) with stylelint-config-standard,
  stylelint-config-obsidianmd and stylelint-config-clean-order.
- Node ESM project ("type": "module"). Helper scripts are .mjs and resolve paths from the project root, so
  they work from any current directory.

Note on terminology: the build inlines `@import url(...)` via postcss-import. There is no `@include` /
postcss-include step despite how it is sometimes described in conversation.

## Commands

Run from the repo root. Every build task is an npm script; the VS Code tasks in
obsidian-muted-forest-theme.code-workspace only wrap them.

| npm run  | VS Code task          | What it does                                                   |
| -------- | --------------------- | -------------------------------------------------------------- |
| build    | Build theme (default) | clean, then settings, then css                                 |
| settings | Merge settings        | src/styles/**/*.yaml -> .cache/settings.yaml (yq)              |
| css      | (none)                | postcss src/styles/main.css -> theme.css                       |
| lint     | Lint styles           | stylelint src/styles/**/*.css                                  |
| deploy   | Deploy to test vault  | build, then copy theme.css + manifest.json into the test vault |
| clean    | Clean                 | remove theme.css                                               |

- Version bump: npm version <x.y.z> --no-git-tag-version (runs the "version" lifecycle script,
  .build/version-bump.mjs, which updates manifest.json and versions.json at the root).
- Scripts chain with `&&` instead of npm pre/post hooks, so each one reads top to bottom.
- Scripts are cross-platform: use node one-liners rather than shell commands like rm.

deploy (.build/install.mjs) clones `community-archive/theme-dev-vault` into `theme-test-vault/` (via gh) if
that folder is missing, then copies `manifest.json` and `theme.css` into
`theme-test-vault/.obsidian/themes/<ThemeName>/` where `<ThemeName>` is the "name" field in `manifest.json`.
Pass a vault path to install somewhere else: `node .build/install.mjs <vault>`.

Stylelint reads only `cache` from stylelint.config.mjs. cacheLocation and cacheStrategy are CLI/API options,
so they live on the lint command line.

CI: .github/workflows/lint.yml runs npm run lint. release.yml (on a tag) runs npm ci and npm run build, then
attaches manifest.json and theme.css to a draft release.

## Project structure

```text
obsidian-muted-forest-theme/
+-- AGENTS.md                 <- this file
+-- README.md                 <- project readme
+-- manifest.json             <- Obsidian theme manifest (name: MutedForest)
+-- versions.json             <- theme version -> min Obsidian version map
+-- package.json              <- npm scripts + devDependencies
+-- obsidian-muted-forest-theme.code-workspace  <- VS Code settings + tasks (wrap the npm scripts)
+-- theme.css                 <- BUILD OUTPUT (generated; do not edit by hand)
+-- .build/                   <- everything that builds, lints or ships
|   +-- postcss.config.mjs
|   +-- stylelint.config.mjs
|   +-- merge-settings.mjs        (yaml -> .cache/settings.yaml, via yq)
|   +-- install.mjs               (deploy into a vault)
|   +-- version-bump.mjs
|   +-- postcss/                  (custom plugins: settings-inject, inline-google-fonts)
+-- .cache/                   <- git-ignored: fonts, lint cache, settings.yaml
+-- reference/                <- lookup only, never shipped
|   +-- obsidian-vars/            (Obsidian's own CSS: app.css and the variable catalogs)
|   +-- defaults/                 (Obsidian's default value for every variable, one file per area)
|   +-- palette/                  (palette.html + swatches.js: open in a browser to see the palette)
+-- static/                   <- images inlined into theme.css at build time
+-- theme-test-vault/         <- git-ignored local vault for visualizing/testing the build
+-- src/styles/               <- only what ships
    +-- main.css              <- ENTRY POINT and the outline of the theme (see below)
    +-- main.yaml             <- Style Settings header (name, id)
    +-- foundations/          <- palette, color roles, typography, icons, sizes
    +-- workspace/            <- the window frame: titlebar, ribbon, sidebars, status bar
    +-- tabs/                 <- tab headers, the leaf, the view header and breadcrumbs
    +-- note/                 <- the file view: inline title, properties, embeds
    +-- markdown/             <- individual elements: headings, blockquotes, callouts, code, lists...
    +-- controls/             <- buttons, inputs, toggles (cross-cutting)
    +-- overlays/             <- menus, modals, tooltips, notices (cross-cutting)
    +-- views/                <- canvas, graph, bases (cross-cutting)
```

A folder is only created when its first file is written; until then its line in main.css is commented out.

## CSS architecture

### The outline (main.css)

main.css is the only place order lives. It imports one folder per layer, outside-in: the window, then the
tab, then the note, then the markdown inside it, then the cross-cutting pieces:

```text
main.css
  -> banner comment, then the /* @settings-inject */ marker
  -> foundations/*.css   palette, colors.dark/.light, typography, icons, sizes
  -> workspace/*.css     (commented out until it has a file)
  -> tabs/*.css
  -> note/*.css
  -> markdown/*.css
  -> controls/, overlays/, views/   (commented out until they have a file)
```

- Adding a file to a folder includes it automatically (sorted by name). No numbers in filenames, no index
  files. Only add or uncomment a line in main.css when you create a new folder.
- Folders are one level deep (`./<folder>/*.css`). Do not write a `**/` glob in main.css: inside a
  commented-out line, `**/*.css` contains `*/`, which ends the comment and breaks the build.
- Order matters less than it looks. Custom properties are resolved late, and the mode selectors
  (.theme-dark, .theme-light) beat body on specificity, so most values do not depend on file order. The
  outline is mostly for finding things.

### One element, up to four files

Inside a folder, an element (headings, code, inline-title...) is up to four files side by side:

```text
markdown/
  headings.css        body          everything that is not a palette token: fonts, sizes, spacing,
                                    and references to Obsidian role variables like var(--text-muted)
  headings.dark.css   .theme-dark   palette tokens for dark mode:  --h1-color: var(--red500);
  headings.light.css  .theme-light  palette tokens for light mode: --h1-color: var(--red600);
  headings.yaml       (n/a)         Style Settings for the element (a `settings:` list)
```

Create only the files an element needs. Name sorting puts them in this order: .css, .dark.css, .light.css.

Selectors: palette.css uses :root (the tokens are ours, so nothing competes). Files that override Obsidian's
own variables use body, because Obsidian sets its variables on body and a :root value would lose. Mode files
use .theme-dark and .theme-light. Never use .body: Obsidian has no element with that class, so the rules
would match nothing.

### Two layers of color indirection

1. foundations/palette.css defines raw tokens as oklch() values in ramps: base, yellow, brown, blue, gray,
  and the red, orange, pink, purple, cyan and green accents. These are the only place literal colors live.
2. Mode files (`*.dark.css`, `*.light.css`) assign palette tokens with var(--<ramp><step>).
  foundations/colors.dark.css and colors.light.css map Obsidian's core roles (--background-primary,
  --text-normal, --color-green...); element mode files assign element slots (--h1-color, --code-string...).

Keep that separation: palette tokens appear only in mode files. A plain <element>.css never uses a palette
token; it uses Obsidian role variables (var(--text-muted), var(--background-secondary)), which already
change with the mode.

Reference material, never imported: reference/defaults/ holds Obsidian's default value for every variable
(one file per area, under a dummy selector) and reference/obsidian-vars/ holds Obsidian's own CSS and the
variable catalogs (grouped the way the Obsidian docs group them). Use them to look up which variables exist
and what they default to; the workspace settings also point VS Code's CSS-variable intellisense at
reference/defaults/.

### Obsidian color slots

- --color-base-00 to --color-base-100 follow the roles: 00 is the page-background end, 100 the text end. In
  dark mode 70 and 100 are --yellow200 and --yellow150, because Obsidian uses those slots for text.
- --accent-h, --accent-s and --accent-l hold the accent token as HSL numbers (Obsidian builds --color-accent
  from them; users can override it under Settings > Appearance). Keep them in step with --interactive-accent
  by hand.
- Do not set the -rgb or -hsl variables
  (--color-*-rgb, --mono-rgb-0/100, --interactive-accent-hsl, --color-accent-hsl, --background-modifier-*-rgb,
  --text-highlight-bg-rgb). They are deprecated as of Obsidian 1.13, which mixes colors in OKLCH. For
  transparency use color-mix(in oklch, var(--color-red) 20%, transparent).
- Do not change --mono-0 or --mono-100 (Obsidian's docs advise against it).

## Conventions for collaborators

- ASCII only. No em dashes, no curly quotes, no non-ASCII punctuation anywhere in the repo. Clean, boring
  ASCII that any tool can parse. For an icon-font glyph in CSS, use an escape (content: "\f101").
- Never hand-edit theme.css or .cache/settings.yaml. Both are generated. Edit sources under src/styles/ and
  rebuild.
- Literal colors live only in foundations/palette.css, as oklch(L% C Hdeg). Hue needs the deg unit (lint
  rule). Everywhere else references a token with var(--<ramp><step>), and only in a mode file.
- Token names are --<ramp><step> with no dash and a three-digit step: --base950, --yellow150, --red050. Use
  the shared column lightness for any new token (see "Palette").
- Contrast-check every text/background pairing against both the primary and the secondary background for
  that mode before committing it, with the WCAG ratio and APCA Lc.
- Empty var() placeholders in the colors files are intentional "to do" markers for slots not yet assigned;
  leave them unless you are filling them.
- Non-color slots are not colors: --cursor is default, --cursor-link is pointer.
- Mirror dark and light. If an element has a .dark.css, it should have a .light.css (and the reverse); the
  folder listing shows a missing one at a glance.
- Every setting in an <element>.yaml needs an id that is unique across the theme. The merge keeps the first
  and warns about the rest.
- Prefer small, reviewable changes and keep lint clean (npm run lint).

## Status

v0.2.0 is tagged: a snapshot of the original HSL palette. Since then the palette has been rebuilt in oklch,
and the core foundations roles (backgrounds, text, borders, interactive, status, accents, --color-base-*)
are assigned in both modes.

2026-12-01: the project was reorganized into the layout above (build tooling into .build/, reference
material into reference/, styles into outside-in folders with side-by-side mode files). The compiled output
was diffed against the pre-reorg build: values are unchanged apart from these bug fixes. Blockquote and
font-size values now apply (they were broken by syntax errors), non-color inline-title values now apply in
light mode too, and the unused metadata overrides were dropped (they were a copy of Obsidian's defaults on a
.body selector that matched nothing).

Element colors so far: headings and code are assigned in both modes, with the WCAG ratio and APCA Lc of each
slot noted next to it in markdown/headings.*.css and markdown/code.*.css. Two deliberate exceptions to the
accent step roles: light mode uses brown700 (H2, code property) so it stands apart from red600 and
orange600, and blue900 (code keyword, operator, tag) so it stands apart from blue600 (code value).
Light-mode code comments use gray500 (3.8:1), quieter on purpose. Heading sizes are Obsidian's defaults.

Next: the remaining elements (callouts, tags, lists, tables, links), each as files in markdown/.
