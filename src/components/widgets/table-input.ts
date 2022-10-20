
export enum TableColumnFilter {
  TextIncludes = 'TextIncludes',
}

export interface TableColumn {
  key: string;
  displayName: string;
  sortable: boolean;
  filter?: TableColumnFilter;
}

export interface TableInput {
  columns: TableColumn[];
  rows: Record<string, unknown>[];
}
