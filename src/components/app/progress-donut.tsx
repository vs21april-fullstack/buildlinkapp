"use client";

import { Cell, Pie, PieChart } from "recharts";

const COLORS = {
  completed: "#10b981",
  inProgress: "#2563eb",
  pending: "#94a3b8",
  overdue: "#f97316",
};

export function ProgressDonut({
  percent,
  completed,
  inProgress,
  pending,
  overdue,
}: {
  percent: number;
  completed: number;
  inProgress: number;
  pending: number;
  overdue: number;
}) {
  const data = [
    { name: "Completed", value: completed, color: COLORS.completed },
    { name: "In Progress", value: inProgress, color: COLORS.inProgress },
    { name: "Pending", value: pending, color: COLORS.pending },
    { name: "Overdue", value: overdue, color: COLORS.overdue },
  ].filter((d) => d.value > 0);

  return (
    <div>
      <div className="relative mx-auto h-44 w-44">
        <PieChart width={176} height={176}>
          <Pie
            data={data}
            dataKey="value"
            innerRadius={62}
            outerRadius={80}
            paddingAngle={3}
            cornerRadius={4}
            strokeWidth={0}
          >
            {data.map((entry) => (
              <Cell key={entry.name} fill={entry.color} />
            ))}
          </Pie>
        </PieChart>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-3xl font-extrabold tracking-tight">
            {percent}%
          </span>
          <span className="text-xs text-muted-foreground">Complete</span>
        </div>
      </div>
      <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2">
        {[
          { label: "Completed", value: completed, color: COLORS.completed },
          { label: "In Progress", value: inProgress, color: COLORS.inProgress },
          { label: "Pending", value: pending, color: COLORS.pending },
          { label: "Overdue", value: overdue, color: COLORS.overdue },
        ].map((item) => (
          <li key={item.label} className="flex items-center gap-2 text-sm">
            <span
              className="size-2.5 rounded-full"
              style={{ backgroundColor: item.color }}
            />
            <span className="text-muted-foreground">{item.label}</span>
            <span className="ml-auto font-semibold">{item.value}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
