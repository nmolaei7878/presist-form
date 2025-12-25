export function ReviewTable({ title, rows }: { title: string; rows: any[] }) {
  if (!rows.length) return null;

  const columns = Object.keys(rows[0]).filter((k) => k !== 'id');

  return (
    <section className="mb-6">
      <h2 className="mb-2 text-lg font-semibold text-blue-500 mt-4">{title}</h2>

      <div className="overflow-x-auto rounded-lg border">
        <table className="w-full border-collapse bg-white">
          <thead className="bg-gray-100">
            <tr>
              {columns.map((col) => (
                <th
                  key={col}
                  className="px-3 py-2 text-left text-sm font-medium text-gray-700 capitalize"
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {rows.map((row, i) => (
              <tr key={row.id ?? i} className="border-t">
                {columns.map((col) => (
                  <td key={col} className="px-3 py-2 text-sm text-gray-900">
                    {row[col] || '-'}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
