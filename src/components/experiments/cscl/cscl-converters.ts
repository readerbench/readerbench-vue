import { map } from 'lodash';
import { CsclResult } from "@/data-objects/cscl-result";
import { TableColumnFilter, TableInput } from '@/components/widgets/table-input';

export function convertToContributionsTable(result: CsclResult): TableInput {
  const input: TableInput = {
    columns: [
      {
        key: 'id',
        displayName: 'Identifier',
        sortable: true,
      },
      {
        key: 'text',
        displayName: 'Text',
        sortable: true,
        filter: TableColumnFilter.TextIncludes,
      },
      {
        key: 'importance',
        displayName: 'Importance',
        sortable: true,
      },
    ],
    rows: [],
  };
  input.rows = map(result.contributions, c => {
    return c as Record<string, unknown>;
  });
  return input;
}
