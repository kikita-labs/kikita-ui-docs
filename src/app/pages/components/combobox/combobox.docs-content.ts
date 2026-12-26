import { KIKITA_UI_PACKAGE_VERSION } from '@core/package';
import { type CodeTab } from '@shared/docs-ui/code-tabs';

export const COMBOBOX_STATUS = `Stable - @kikita-labs/ui v${KIKITA_UI_PACKAGE_VERSION}`;

export const COMBOBOX_API_DESCRIPTION = `Inputs and outputs verified against @kikita-labs/ui v${KIKITA_UI_PACKAGE_VERSION} public typings.`;

export const COMBOBOX_RESTORE_TABS: readonly CodeTab[] = [
  {
    label: 'HTML',
    language: 'html',
    code: `<kui-field label="Assignee">
  <input kuiCombobox restoreOnBlur [(value)]="assignee" [(query)]="query" />
  <kui-dropdown>
    @for (name of names(); track name) {
      <button kuiOption [value]="name">{{ name }}</button>
    }
  </kui-dropdown>
</kui-field>`,
  },
];

export const COMBOBOX_IMPORT_TABS: readonly CodeTab[] = [
  {
    label: 'Import',
    filename: 'combobox.ts',
    language: 'ts',
    code: `import {
  KuiCombobox,
  KuiComboboxHighlightPipe,
  KuiDropdown,
  KuiField,
  KuiOption,
  KuiOptionGroup,
  provideKuiDefaults,
} from '@kikita-labs/ui';`,
  },
];
