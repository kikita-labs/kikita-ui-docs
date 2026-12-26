import { Component, signal } from '@angular/core';

import { KuiTree, type KuiTreeNode, KuiTreeNodeContent } from '@kikita-labs/ui';

interface FileInfo {
  readonly size: string;
}

const FILES: readonly KuiTreeNode<FileInfo>[] = [
  { id: 'main-ts', label: 'main.ts', data: { size: '2 KB' } },
  { id: 'styles-css', label: 'styles.css', data: { size: '14 KB' } },
  { id: 'readme', label: 'README.md', data: { size: '6 KB' } },
];

@Component({
  selector: 'app-tree-node-content-example',
  imports: [KuiTree, KuiTreeNodeContent],
  templateUrl: './tree-node-content-example.html',
  styleUrl: './tree-node-content-example.scss',
})
export class TreeNodeContentExample {
  protected readonly files = FILES;
  protected readonly selectedId = signal<string | null>('main-ts');
  protected readonly sizeOf = (node: KuiTreeNode): string => (node.data as FileInfo).size;
}
