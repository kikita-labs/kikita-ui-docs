import { type ApiTableRow } from '@shared/docs-ui/api-table';

export const TREE_API_ROWS: readonly ApiTableRow[] = [
  {
    name: 'mode',
    type: `'display' | 'checkable' | undefined`,
    defaultValue: 'undefined',
    description:
      'Selects navigation-style rows or checkbox rows with cascade. Falls back to defaults.tree.mode, then display.',
  },
  {
    name: 'size',
    type: `'xs' | 'sm' | 'md' | 'lg' | undefined`,
    defaultValue: 'undefined',
    description:
      'Controls row height and label scale; only sm, md and lg have dedicated styling. Falls back to defaults.tree.size, then the root size, then md.',
  },
  {
    name: 'data',
    type: 'readonly KuiTreeNode[]',
    defaultValue: '[]',
    description: 'Root nodes rendered by the tree.',
  },
  {
    name: 'ariaLabel',
    type: 'string | undefined',
    defaultValue: 'undefined',
    description:
      'Accessible name for the role="tree" container. Falls back to the tree.label message (Tree).',
  },
  {
    name: 'mobile',
    type: 'boolean',
    defaultValue: 'false',
    description: 'Increases toggle hit targets to support touch layouts.',
  },
  {
    name: '[(value)]',
    type: 'string | null',
    defaultValue: 'null',
    description: 'Controlled selected node id in display mode.',
  },
  {
    name: '[(selected)]',
    type: 'string | null',
    defaultValue: 'null',
    description:
      'Deprecated alias for value, kept in sync with it. Use value instead; planned for removal in 3.0.',
  },
  {
    name: '[(checkedIds)]',
    type: 'string[]',
    defaultValue: '[]',
    description: 'Controlled checked node ids in checkable mode.',
  },
  {
    name: '[(expandedIds)]',
    type: 'string[]',
    defaultValue: '[]',
    description: 'Controlled expanded node ids.',
  },
  {
    name: 'loadChildren',
    type: '(node: KuiTreeNode) => Promise<readonly KuiTreeNode[]>',
    defaultValue: '-',
    description:
      'Lazy child loader called the first time a node marked lazy is expanded. The result is cached until resetChildren(). When the promise is rejected the node stays collapsed, and expanding it again retries.',
  },
  {
    name: '(loadError)',
    type: 'KuiTreeLoadError',
    defaultValue: '-',
    description: 'Emits { node, error } when loadChildren is rejected.',
  },
  {
    name: 'resetChildren(id?)',
    type: '(id?: string) => void',
    defaultValue: '-',
    description:
      'Forgets the children loadChildren returned for a node and collapses it, so the next expand loads them again. Without an id every loaded node is reset. Call it on the component, for example through a template reference.',
  },
  {
    name: 'ng-template[kuiTreeNodeContent]',
    type: 'KuiTreeNodeContentContext',
    defaultValue: '-',
    description:
      'Draws the content of every row in place of the icon and label. Context: $implicit is the node, level its 1-based depth, expanded whether its children are shown. Class: KuiTreeNodeContent.',
  },
  {
    name: 'KuiTreeNode.icon',
    type: `'folder' | 'file'`,
    defaultValue: '-',
    description: 'Optional built-in glyph. Use kuiTreeNodeContent for other icons.',
  },
  {
    name: 'KuiTreeNode.disabled',
    type: 'boolean',
    defaultValue: 'false',
    description:
      'The node cannot be expanded, collapsed, selected or checked. It stays reachable by keyboard navigation.',
  },
  {
    name: 'KuiTreeNode.lazy',
    type: 'boolean',
    defaultValue: 'false',
    description: 'Marks the children of the node as loaded on demand through loadChildren.',
  },
  {
    name: 'KuiTreeNode.data',
    type: 'T',
    defaultValue: 'undefined',
    description: 'Your own payload of the node, for example for a kuiTreeNodeContent template.',
  },
  {
    name: 'KuiTreeOptions',
    type: 'interface',
    defaultValue: '-',
    description: 'Shape of defaults.tree: size, mode and disclosureIcon.',
  },
];
