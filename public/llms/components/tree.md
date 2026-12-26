# Tree

> Hierarchical list.

- Status: available
- Route: /components/tree
- Package: @kikita-labs/ui@2.2.0
- Import: KuiTree from @kikita-labs/ui
- Source docs: https://github.com/kikita-labs/kikita-ui/blob/v2.2.0/docs/tree.md

## Install

```bash
pnpm add @kikita-labs/ui
ng add @kikita-labs/ui
```

## Usage

```html
<kui-tree ariaLabel="Project explorer" [data]="nodes" [(value)]="selectedId" />
```

```ts
protected readonly nodes: KuiTreeNode[] = [
  {
    id: 'src',
    label: 'src',
    icon: 'folder',
    children: [
      { id: 'main-ts', label: 'main.ts', icon: 'file' },
      { id: 'readme', label: 'README.md', icon: 'file' },
    ],
  },
];
protected readonly selectedId = signal<string | null>(null);
```

## Examples

Rendered at /components/tree:

### basic-tree-example

#### basic-tree-example.html

```html
<div class="basic-tree-example">
  <kui-tree
    ariaLabel="Project files"
    [data]="nodes"
    [(value)]="selectedId"
    [(expandedIds)]="expandedIds"
  />
</div>
```

#### basic-tree-example.ts

```ts
import { Component, signal } from '@angular/core';

import { KuiTree, type KuiTreeNode } from '@kikita-labs/ui';

const PROJECT_NODES: readonly KuiTreeNode[] = [
  {
    id: 'src',
    label: 'src',
    icon: 'folder',
    children: [
      { id: 'main-ts', label: 'main.ts', icon: 'file' },
      { id: 'styles', label: 'styles', icon: 'folder', children: [] },
    ],
  },
  {
    id: 'docs',
    label: 'docs',
    icon: 'folder',
    children: [{ id: 'readme', label: 'README.md', icon: 'file' }],
  },
];

@Component({
  selector: 'app-basic-tree-example',
  imports: [KuiTree],
  templateUrl: './basic-tree-example.html',
  styleUrl: './basic-tree-example.scss',
})
export class BasicTreeExample {
  protected readonly nodes = PROJECT_NODES;
  protected readonly selectedId = signal<string | null>('main-ts');
  protected readonly expandedIds = signal<string[]>(['src']);
}
```

#### basic-tree-example.scss

```scss
.basic-tree-example {
  display: grid;
  min-width: 0;
  max-width: 24rem;
}
```

## API

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| mode | 'display' \| 'checkable' \| undefined | undefined | Selects navigation-style rows or checkbox rows with cascade. Falls back to defaults.tree.mode, then display. |
| size | 'xs' \| 'sm' \| 'md' \| 'lg' \| undefined | undefined | Controls row height and label scale; only sm, md and lg have dedicated styling. Falls back to defaults.tree.size, then the root size, then md. |
| data | readonly KuiTreeNode[] | [] | Root nodes rendered by the tree. |
| ariaLabel | string \| undefined | undefined | Accessible name for the role="tree" container. Falls back to the tree.label message (Tree). |
| mobile | boolean | false | Increases toggle hit targets to support touch layouts. |
| [(value)] | string \| null | null | Controlled selected node id in display mode. |
| [(selected)] | string \| null | null | Deprecated alias for value, kept in sync with it. Use value instead; planned for removal in 3.0. |
| [(checkedIds)] | string[] | [] | Controlled checked node ids in checkable mode. |
| [(expandedIds)] | string[] | [] | Controlled expanded node ids. |
| loadChildren | (node: KuiTreeNode) => Promise<readonly KuiTreeNode[]> | - | Lazy child loader called the first time a node marked lazy is expanded. The result is cached until resetChildren(). When the promise is rejected the node stays collapsed, and expanding it again retries. |
| (loadError) | KuiTreeLoadError | - | Emits { node, error } when loadChildren is rejected. |
| resetChildren(id?) | (id?: string) => void | - | Forgets the children loadChildren returned for a node and collapses it, so the next expand loads them again. Without an id every loaded node is reset. Call it on the component, for example through a template reference. |
| KuiTreeNode.icon | 'folder' \| 'file' | - | Optional built-in glyph. Custom icon templates are not implemented. |
| KuiTreeNode.disabled | boolean | false | The node cannot be expanded, collapsed, selected or checked. It stays reachable by keyboard navigation. |
| KuiTreeNode.lazy | boolean | false | Marks the children of the node as loaded on demand through loadChildren. |
| KuiTreeOptions | interface | - | Shape of defaults.tree: size, mode and disclosureIcon. |

## Accessibility

`role="tree"` on the root, `role="treeitem"` on every node, `role="group"` on
nested children. `aria-expanded` on nodes with children, `aria-selected`
(`display` mode) or `aria-checked` (`checkable` mode, including `"mixed"`),
`aria-level`/`aria-setsize`/`aria-posinset` for depth and position, and
`aria-disabled="true"` on disabled nodes. Exactly one node is in the tab order
(`tabindex="0"`, roving tabindex); the rest are `tabindex="-1"`.

## Playground

Available at /components/tree/playground.
