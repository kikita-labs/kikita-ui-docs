# Icon

> SVG icon renderer.

- Status: available
- Route: /components/icon
- Package: @kikita-labs/ui@2.2.0
- Import: KuiIcon from @kikita-labs/ui
- Source docs: https://github.com/kikita-labs/kikita-ui/blob/v2.2.0/docs/icon.md

## Install

```bash
pnpm add @kikita-labs/ui
ng add @kikita-labs/ui
```

## Usage

```html
<kui-icon name="check" label="Success" />
<kui-icon [source]="glyph" label="Gauge" />
<kui-icon src="/assets/logo.svg" label="Logo" />
<kui-icon name="check" />
```

Omit `label` for decorative icons. Decorative icons render with `aria-hidden="true"`.

`source` (direct glyph data or inline SVG markup) always takes precedence over `name`; its content
renders synchronously. A `name` that is found in a static registry also renders synchronously, on
the first pass, with no promise and no network request. Only names that need an async resolver
render when it settles.

### Typed icon names

`KuiIconName`, the type of every icon name input, is `string` until the application declares its names. Declare
them once, for example in `icons.d.ts`, and a misspelled name becomes a compile error:

```ts
import '@kikita-labs/ui';

declare module '@kikita-labs/ui' {
  interface KuiIconNames {
    bell: true;
    'chevron-down': true;
  }
}
```

## Examples

Rendered at /components/icon:

### basic-icon-example

#### basic-icon-example.html

```html
<div class="basic-icon-example">
  <span class="basic-icon-example__status">
    <kui-icon [source]="checkIcon" label="Success" size="18px" />
    Package verified
  </span>

  <button kuiIconButton type="button" shape="soft" aria-label="Run magic action">
    <kui-icon [source]="sparkIcon" />
  </button>
</div>
```

#### basic-icon-example.ts

```ts
import { Component } from '@angular/core';

import { KuiIcon, KuiIconButton } from '@kikita-labs/ui';

@Component({
  selector: 'app-basic-icon-example',
  imports: [KuiIconButton, KuiIcon],
  templateUrl: './basic-icon-example.html',
  styleUrl: './basic-icon-example.scss',
})
export class BasicIconExample {
  protected readonly checkIcon =
    '<svg viewBox="0 0 16 16" fill="none"><path d="M3 8l3 3 7-7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  protected readonly sparkIcon =
    '<svg viewBox="0 0 16 16" fill="none"><path d="M8 1.5l1.4 4 4.1 1.5-4.1 1.5-1.4 4-1.4-4L2.5 7l4.1-1.5L8 1.5z" stroke="currentColor" stroke-linejoin="round"/></svg>';
}
```

#### basic-icon-example.scss

```scss
.basic-icon-example {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--kui-space-3, 12px);
  flex-wrap: wrap;
}

.basic-icon-example__status {
  display: inline-flex;
  align-items: center;
  gap: var(--kui-space-2, 8px);
  color: var(--kui-color-text);
}
```

### icon-glyph-example

#### icon-glyph-example.html

```html
<div class="icon-glyph-example">
  <kui-icon [source]="gauge" label="Gauge" size="32px" />
  <kui-icon [source]="gauge" label="Gauge, thin stroke" size="32px" [strokeWidth]="1" />
  <kui-icon [source]="gauge" label="Gauge, heavy stroke" size="32px" [strokeWidth]="3" />
  <kui-icon [source]="gauge" label="Large gauge, constant stroke" size="64px" absoluteStrokeWidth />
</div>
```

#### icon-glyph-example.ts

```ts
import { Component } from '@angular/core';

import { KuiIcon, type KuiIconGlyph } from '@kikita-labs/ui';

@Component({
  selector: 'app-icon-glyph-example',
  imports: [KuiIcon],
  templateUrl: './icon-glyph-example.html',
  styleUrl: './icon-glyph-example.scss',
})
export class IconGlyphExample {
  /** Glyph data is plain data drawn through an allowlist, so it is safe from any source. */
  protected readonly gauge: KuiIconGlyph = {
    node: [
      ['path', { d: 'M12 14l4-4' }],
      ['path', { d: 'M3.34 19a10 10 0 1 1 17.32 0' }],
    ],
  };
}
```

#### icon-glyph-example.scss

```scss
.icon-glyph-example {
  display: flex;
  flex-wrap: wrap;
  gap: var(--kui-space-5, 20px);
  align-items: center;
  justify-content: center;
}
```

### swap-icon-set-example

#### swap-icon-set-example.html

```html
<div class="swap-icon-set-example">
  <div class="swap-icon-set-example__item">
    <kui-icon name="star" label="Lucide star" size="28px" />
    <span>Lucide (default)</span>
  </div>

  <div class="swap-icon-set-example__item">
    <app-material-icon-scope />
    <span>Material Symbols</span>
  </div>

  <div class="swap-icon-set-example__item">
    <app-custom-icon-scope />
    <span>Custom set</span>
  </div>
</div>
```

#### swap-icon-set-example.ts

```ts
import { Component } from '@angular/core';

import { KUI_ICONS, KuiIcon, type KuiIconRegistry } from '@kikita-labs/ui';

const MATERIAL_SYMBOLS_ICON_SET: KuiIconRegistry = {
  star: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960" fill="currentColor"><path d="m323-245 157-94 157 95-42-178 138-120-182-16-71-168-71 167-182 16 138 120-42 178Zm-90 125 65-281L80-590l288-25 112-265 112 265 288 25-218 189 65 281-247-149-247 149Zm247-355Z"/></svg>',
};

const CUSTOM_ICON_SET: KuiIconRegistry = {
  'brand-mark':
    '<svg viewBox="0 0 16 16" fill="none"><path d="M3 2v12M3 8l7-6M3 8l7 6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
};

@Component({
  selector: 'app-material-icon-scope',
  imports: [KuiIcon],
  template: `<kui-icon name="star" label="Material Symbols star" size="28px" />`,
  providers: [{ provide: KUI_ICONS, multi: true, useValue: MATERIAL_SYMBOLS_ICON_SET }],
})
export class MaterialIconScope {}

@Component({
  selector: 'app-custom-icon-scope',
  imports: [KuiIcon],
  template: `<kui-icon name="brand-mark" label="Custom brand mark" size="28px" />`,
  providers: [{ provide: KUI_ICONS, multi: true, useValue: CUSTOM_ICON_SET }],
})
export class CustomIconScope {}

@Component({
  selector: 'app-swap-icon-set-example',
  imports: [KuiIcon, MaterialIconScope, CustomIconScope],
  templateUrl: './swap-icon-set-example.html',
  styleUrl: './swap-icon-set-example.scss',
})
export class SwapIconSetExample {}
```

#### swap-icon-set-example.scss

```scss
.swap-icon-set-example {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--kui-space-6, 24px);
  flex-wrap: wrap;
}

.swap-icon-set-example__item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--kui-space-2, 8px);
  color: var(--kui-color-text-secondary);
  font-size: var(--kui-text-sm-size, 13px);
}
```

## API

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| kui-icon | Component | - | Renders an icon from a registered name, trusted inline SVG source, or image URL. |
| name | string \| undefined | undefined | Icon name resolved from icons registered with provideKuiIcons(), falling back to the default pinned Lucide resolver unless disabled. A name in a static registry renders on the first pass; others render when the async resolver settles. |
| source | KuiIconContent \| undefined | undefined | Direct icon content: KuiIconGlyph data (safe from any source) or trusted static inline SVG markup. It takes precedence over name and renders synchronously. |
| src | string \| undefined | undefined | External image URL used when no source or registered name is provided. |
| label | string \| undefined | undefined | Accessible name for meaningful icons. Omit it for decorative icons. |
| size | '2xs' \| 'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| '2xl' \| string \| number | '1em' | Named presets map to Kikita icon-size tokens. Numeric values become pixels, and arbitrary CSS size strings pass through. |
| provideKuiIcons(icons) | EnvironmentProviders | - | Registers a static map of trusted SVG strings, or an async KuiIconResolver function, for name-based icon lookup. Later registrations take precedence for names both define. Route-level only; component providers cannot accept EnvironmentProviders. |
| KUI_ICONS | InjectionToken<readonly KuiIconRegistry[]> | - | The multi-provider token behind provideKuiIcons(). Provide it directly in a component's own providers ({ provide: KUI_ICONS, multi: true, useValue }) to scope an icon-set override to that subtree. |
| provideKikitaUi({ icons }) | 'lucide' \| false | 'lucide' | Registers kui-icon's default resolvers: Lucide (lazily fetched SVG markup from the jsDelivr CDN) and the built-in KUI_BRAND_ICONS set (currently just the 'kikita-brand' wordmark, resolved locally). Set to false to opt out of both. |
| strokeWidth | number \| string \| undefined | undefined | Stroke width in glyph-grid units (24 by 24 for Lucide). Sets --kui-icon-stroke-width on the host; unset keeps the icon weight or the token of an ancestor. |
| absoluteStrokeWidth | boolean | false | Keeps the stroke the same number of pixels at any icon size. Sets --kui-icon-vector-effect: non-scaling-stroke on the host. |
| KuiIconGlyph / KuiIconContent | types | - | Glyph data { node, viewBox? } drawn through an allowlist, and the union of glyph data and trusted SVG markup accepted by source and by registries. |
| KuiIconNames | interface | - | Empty interface to augment with the icon names of your application: declare module "@kikita-labs/ui" { interface KuiIconNames { bell: true } }. Then KuiIconName, the type icon registries and resolvers use, is limited to those names. Without any, a name is any string. |
| KUI_BRAND_ICONS | KuiIconRegistry | - | The built-in brand set, registered together with the Lucide default. |
| createKuiLucideResolver(options?) | (options?: KuiLucideResolverOptions) => KuiIconResolver | - | The safe Lucide resolver for another lucide-static version or for files you host (baseUrl, no trailing slash). Fetched text is converted to glyph data, never inserted as markup. |
| KUI_LUCIDE_STATIC_VERSION | string | '1.51.0' | The exact lucide-static version of the default resolver. It changes only with a library release. |
| --kui-icon-stroke-width / --kui-icon-vector-effect | CSS custom properties | - | Set by strokeWidth and absoluteStrokeWidth; set them on :root or a subtree to restyle every stroke-based icon, structural icons included. |

## Accessibility

Rendered documentation, interactive examples, and the playground live at the HTML route above.

## Playground

Available at /components/icon/playground.
