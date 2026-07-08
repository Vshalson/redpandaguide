interface DataTableProps {
  headers: string[];
  rows: (string | React.ReactNode)[][];
  caption?: string;
}

export function DataTable({ headers, rows, caption }: DataTableProps) {
  return (
    <div className="overflow-x-auto my-8">
      <table className="w-full text-sm text-left border-collapse">
        {caption && (
          <caption className="caption-top text-left text-xs text-pale-ash mb-3">
            {caption}
          </caption>
        )}
        <thead>
          <tr className="border-b-2 border-charcoal/10">
            {headers.map((h, i) => (
              <th key={i} className="py-3 pr-4 font-medium text-charcoal">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, ri) => (
            <tr
              key={ri}
              className={`border-b border-stone ${ri % 2 === 1 ? "bg-cream/60" : ""}`}
            >
              {row.map((cell, ci) => (
                <td key={ci} className="py-3 pr-4 text-warm-gray">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
