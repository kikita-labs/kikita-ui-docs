import { type ApiTableRow } from '@shared/docs-ui/api-table';

export const DROPDOWN_API_ROWS: readonly ApiTableRow[] = [
  {
    name: 'maxHeight',
    type: 'string | null | undefined',
    defaultValue: `'240px' (--kui-dropdown-max-height)`,
    description:
      'Preferred max height of the panel before it scrolls. Falls back to defaults.dropdown.maxHeight, then the --kui-dropdown-max-height token (240px). Always additionally clamped to the viewport so the panel can never render taller than the screen. null removes only the preferred cap, not the viewport clamp.',
  },
  {
    name: 'offset',
    type: 'number | undefined',
    defaultValue: '4',
    description:
      'Gap in px between the anchor and the panel edge. A static numeric attribute is coerced. Falls back to defaults.dropdown.offset.',
  },
  {
    name: 'closeOnSelect',
    type: 'boolean | undefined',
    defaultValue: 'true',
    description:
      'Closes the panel after an enabled option is selected with a pointer or Enter/Space. A plain input (it is no longer a two-way model). Falls back to defaults.dropdown.closeOnSelect.',
  },
  {
    name: 'open',
    type: 'ModelSignal<boolean>',
    defaultValue: 'false',
    description:
      'Controlled open state. Bind with [(open)] to keep parent state synchronized with Escape, outside-click, and off-screen-anchor dismissal. Imperative open(), close(), and toggle() remain available.',
  },
  {
    name: 'panelRole',
    type: `'listbox' | 'dialog' | 'grid' | null`,
    defaultValue: `'listbox'`,
    description:
      'ARIA role rendered on the panel. Set to dialog (or null to omit the role) for non-listbox projected content, e.g. kui-calendar.',
  },
  {
    name: 'panelWidth',
    type: `'anchor' | 'content' | 'auto' | undefined`,
    defaultValue: `'anchor'`,
    description:
      "Falls back to defaults.dropdown.panelWidth. anchor matches the trigger's width exactly (listboxes). content grows with the panel's own content but never below the trigger's width. auto ignores the trigger's width and sizes purely to content.",
  },
  {
    name: 'panelAlign',
    type: `'start' | 'end' | undefined`,
    defaultValue: `'start'`,
    description:
      'Edge of the anchor that the panel lines up with, in the text direction. Falls back to defaults.dropdown.panelAlign. A panel that does not fit on the screen at that edge uses the opposite one.',
  },
  {
    name: 'width',
    type: 'string | null',
    defaultValue: 'null',
    description:
      'Explicit panel width (any CSS width, e.g. 320px). Overrides panelWidth entirely when set.',
  },
  {
    name: 'isOpen',
    type: 'Signal<boolean>',
    defaultValue: '-',
    description: 'Current open state.',
  },
  {
    name: 'open()',
    type: 'method',
    defaultValue: '-',
    description: 'Shows the panel and attaches scroll/outside-click/Escape listeners.',
  },
  {
    name: 'close()',
    type: 'method',
    defaultValue: '-',
    description: 'Starts the close animation and detaches listeners.',
  },
  {
    name: 'toggle()',
    type: 'method',
    defaultValue: '-',
    description: 'Opens when closed or closing, closes when open.',
  },
  {
    name: 'setAnchor(el, ignoreEl?, focusReturn?)',
    type: 'method',
    defaultValue: '-',
    description:
      'Sets the anchor imperatively. ignoreEl is an element whose clicks do not count as outside clicks. focusReturn returns the element that receives focus when the panel closes after a selection or Escape. Called by kui-field and [kuiDropdownFor].',
  },
  {
    name: 'getPanel()',
    type: 'method',
    defaultValue: '-',
    description: 'Returns the rendered panel element, if attached.',
  },
  {
    name: 'getPanelId()',
    type: 'method',
    defaultValue: '-',
    description: 'Returns the stable panel id for ARIA wiring.',
  },
  {
    name: '[kuiDropdownFor]',
    type: 'KuiDropdown',
    defaultValue: '-',
    description:
      'Wires a standalone trigger to a dropdown instance and manages click toggling, aria-expanded, and aria-haspopup. Prefer a native button so keyboard behavior is already correct.',
  },
  {
    name: '[kuiOption] value',
    type: 'T',
    defaultValue: '-',
    description:
      'Required. The value an option renders and emits; its type is the type of the bound value. Set via the `value` input on `KuiOption`, e.g. `<div kuiOption value="edit">`.',
  },
  {
    name: '[kuiOption] disabled',
    type: 'boolean',
    defaultValue: 'false',
    description: 'Disables click and keyboard selection for this option.',
  },
  {
    name: 'kuiOptionSelect',
    type: 'output<T>',
    defaultValue: '-',
    description: 'Emits the option value on selection, typed as the bound value.',
  },
  {
    name: '[kuiOptionGroup] label',
    type: 'string',
    defaultValue: '-',
    description:
      'Required. Visible label of a group of options, also its accessible name. The label cannot be selected or focused.',
  },
  {
    name: '--kui-dropdown-bg',
    type: 'CSS custom property',
    defaultValue: 'var(--kui-color-surface-elevated)',
    description: 'Panel background.',
  },
  {
    name: '--kui-dropdown-border',
    type: 'CSS custom property',
    defaultValue: 'var(--kui-color-border)',
    description: 'Panel border color.',
  },
  {
    name: '--kui-dropdown-radius',
    type: 'CSS custom property',
    defaultValue: 'var(--kui-radius-md)',
    description: 'Panel corner radius.',
  },
  {
    name: '--kui-dropdown-shadow',
    type: 'CSS custom property',
    defaultValue: 'var(--kui-shadow-lg)',
    description: 'Panel drop shadow.',
  },
  {
    name: '--kui-dropdown-viewport-margin',
    type: 'CSS custom property',
    defaultValue: 'var(--kui-space-6, 32px)',
    description: 'Margin subtracted from the viewport height when clamping the panel max-height.',
  },
  {
    name: 'Known non-feature',
    type: '-',
    defaultValue: '-',
    description:
      'Dropdown does not own selection or value state itself. Select, Combobox, Menu, or another host component provides that context; a bare kui-dropdown only positions the panel and manages open/close.',
  },
  {
    name: 'KuiDropdownOptions',
    type: 'interface',
    defaultValue: '-',
    description:
      'Shape of defaults.dropdown: maxHeight, offset, closeOnSelect, panelWidth and panelAlign.',
  },
];
