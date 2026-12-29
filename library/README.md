# wave-ui-kit

Wave UI Kit: reusable Vue 3 components, design tokens and composables.
Everything in this package is shown live in the preview site, [`../preview`](../preview).

| Group | Components |
| --- | --- |
| buttons | `UiButton`, `UiIconButton`, `UiNavButton` |
| toggles | `UiCheckbox`, `UiRadio`, `UiSwitch` |
| inputs | `UiInput`, `UiSearchInput`, `UiSlider` |
| selects | `UiSelect`, `UiLanguageSelect` |
| tags | `UiChip` |
| icons | `UiIcon` |
| layout | `UiPanel` |
| overlays | `UiTooltip`, `UiMenu`, `UiModal` |
| feedback | `UiToast` |

## Build

```sh
npm run build   # dist/: wave-ui-kit.js (ES), wave-ui-kit.cjs, style.css, types/
npm pack        # wave-ui-kit-<version>.tgz
```

From the repository root the same commands are `npm run build:lib` and `npm run pack:lib`.

## Install

Link the folder or install the archive in another Vue 3 project:

```sh
npm install --save-exact vue@3.5.42 @lucide/vue@1.96.0 ../WaveUI/library
# Or install the archive
npm install --save-exact vue@3.5.42 @lucide/vue@1.96.0 ../wave-ui-kit-0.3.0.tgz
```

A linked folder serves its `dist/`, so build the library first. Through a linked folder the
host's production build can also pick up a second copy of Vue, the one installed for this
repository. Keep one:

```js
// vite.config.js of the host app
export default defineConfig({
  resolve: { dedupe: ['vue', '@lucide/vue'] },
})
```

The host app must use exactly `vue@3.5.42` and `@lucide/vue@1.96.0`.
Commit the app's lockfile and use `npm ci` for clean installs.

## Use

```vue
<script setup>
import { ref } from 'vue'
import { UiButton, UiInput, UiModal, UiSearchInput } from 'wave-ui-kit'

const open = ref(false)
</script>

<template>
  <UiSearchInput placeholder="Search projects" />
  <UiInput label="Project name" />
  <UiButton @click="open = true">Save</UiButton>
  <UiModal v-model="open" title="Done">Saved successfully.</UiModal>
</template>
```

Import the stylesheet once in the host app's entry point:

```js
import 'wave-ui-kit/style.css'
```

It supplies design tokens, base rules and all component CSS. Every component is a named
export; the authoritative public list is `src/components/index.js`. Props, events and slots
are documented in each component's own file.

## Actions

Use `@click` on `UiButton`, `UiIconButton` and `UiNavButton` to receive the original
`MouseEvent`. In a render function, pass the handler as `onClick`. The parent decides
whether to save data, open a dialog or show a notification.

```vue
<UiButton @click="save">Save</UiButton>
<UiModal v-model="open" title="Edit" @close="resetForm">
  <UiButton @click="open = false">Cancel</UiButton>
  <UiButton @click="save">Save</UiButton>
</UiModal>
```

Use `@close` for a dismissed dialog or an inline panel's close button. A modal's
`@click` also receives clicks that bubble from its contents. Bind specific actions
to their buttons. Use `@select` on a menu, `@remove` on a chip and `v-model` for form values.

## Font

The kit is designed for the Inter font but does not download it, so your app decides where
fonts come from. Add it once, for example in `index.html`:

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@100..900&display=swap" />
```

Without it the kit falls back to the system font.

## Source layout

```text
src/
  library.ts     package entry: styles and every public export
  components/    18 components grouped by kind, with types alongside them
  composables/   useClickOutside, useLatestValueThrottle
  styles/        tokens.css (design tokens) and base.css (base rules)
  utils/         helpers used by components
```

Component styles use only the tokens from `src/styles/tokens.css`; `npm run lint:css` checks it.
