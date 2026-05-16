import Link from "next/link";
import type { ReactNode } from "react";

export interface Column<T> {
  key: string;
  header: string;
  render: (row: T) => ReactNode;
  width?: string;
}

interface DataTableProps<T> {
  rows: T[];
  columns: Column<T>[];
  getRowHref?: (row: T) => string;
  emptyMessage?: string;
}

export default function DataTable<T extends { id: string }>({
  rows,
  columns,
  getRowHref,
  emptyMessage = "No records yet.",
}: DataTableProps<T>) {
  if (rows.length === 0) {
    return (
      <div className="border border-dashed border-ink/15 bg-bone-deep/20 px-6 py-16 text-center">
        <p className="text-[11px] tracking-[0.25em] uppercase text-taupe">
          {emptyMessage}
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto border border-ink/10 bg-bone">
      <table className="w-full border-collapse text-left">
        <thead>
          <tr className="border-b border-ink/10 bg-bone-deep/30">
            {columns.map((c) => (
              <th
                key={c.key}
                className="px-5 py-3 text-[10px] tracking-[0.25em] uppercase text-taupe"
                style={c.width ? { width: c.width } : undefined}
              >
                {c.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => {
            const href = getRowHref?.(row);
            return (
              <tr
                key={row.id}
                className="group border-b border-ink/5 transition-colors duration-150 hover:bg-bone-deep/20"
              >
                {columns.map((c, idx) => (
                  <td
                    key={c.key}
                    className="px-5 py-4 align-top text-sm text-ink-soft"
                  >
                    {idx === 0 && href ? (
                      <Link
                        href={href}
                        className="block text-ink transition-colors group-hover:text-gold-deep"
                      >
                        {c.render(row)}
                      </Link>
                    ) : (
                      c.render(row)
                    )}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
