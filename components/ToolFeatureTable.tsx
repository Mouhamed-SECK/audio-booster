interface FeatureRow {
  feature: string;
  detail: string;
  benefit: string;
}

interface ToolFeatureTableProps {
  rows: FeatureRow[];
  className?: string;
}

export default function ToolFeatureTable({ rows, className = '' }: ToolFeatureTableProps) {
  return (
    <div className={`overflow-x-auto rounded-2xl border border-[rgba(15,15,15,0.08)] dark:border-white/10 ${className}`}>
      <table className="min-w-full text-left text-sm bg-white/90 dark:bg-white/5">
        <thead>
          <tr className="text-xs uppercase tracking-wider text-muted">
            <th className="py-3 px-4">Feature</th>
            <th className="py-3 px-4">What it controls</th>
            <th className="py-3 px-4">Why it matters</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr
              key={row.feature}
              className="border-t border-[rgba(15,15,15,0.08)] dark:border-white/10"
            >
              <td className="py-4 px-4 font-semibold text-softBlack dark:text-white">
                {row.feature}
              </td>
              <td className="py-4 px-4 text-muted">{row.detail}</td>
              <td className="py-4 px-4 text-muted">{row.benefit}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
