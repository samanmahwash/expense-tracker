import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from "recharts";
import EmptyState from "../EmptyState";

const COLORS = { Income: "#10B981", Expense: "#EF4444" };

const PieChartComponent = ({ data = [] }) => {
  const total = data.reduce((sum, d) => sum + d.value, 0);
  if (!total) {
    return <EmptyState title="No transactions yet" subtitle="Add income or expenses to see the breakdown." />;
  }

  return (
    <ResponsiveContainer width="100%" height={280}>
      <PieChart>
        <Pie data={data} dataKey="value" nameKey="name" innerRadius={60} outerRadius={95} paddingAngle={3}>
          {data.map((entry) => (
            <Cell key={entry.name} fill={COLORS[entry.name] || "#6366F1"} />
          ))}
        </Pie>
        <Tooltip
          formatter={(value) => [`$${value}`, ""]}
          contentStyle={{ borderRadius: 12, border: "none", boxShadow: "0 4px 24px rgba(15,23,42,0.12)" }}
        />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  );
};

export default PieChartComponent;
