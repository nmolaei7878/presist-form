import { columns } from '../../../constant/columns';

export function TableHeader() {
  return (
    <thead>
      <tr className="text-left">
        {columns.map((col) => (
          <th key={col} className="px-2 py-1 font-medium text-black capitalize">
            {col}
          </th>
        ))}
        <th />
      </tr>
    </thead>
  );
}
