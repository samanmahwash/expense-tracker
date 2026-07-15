import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import EmptyState from "../EmptyState";

const BarChartComponent = ({ data = [] }) => {
  if (!data.length) {
    return <EmptyState title="No expense data yet" subtitle="Add some expenses to see your monthly trend." />;
  }

  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart data={data} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
        <XAxis dataKey="month" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
        <YAxis tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
        <Tooltip
          formatter={(value) => [`$${value}`, "Expense"]}
          contentStyle={{ borderRadius: 12, border: "none", boxShadow: "0 4px 24px rgba(15,23,42,0.12)" }}
        />
        <Bar dataKey="expense" fill="#EF4444" radius={[8, 8, 0, 0]} maxBarSize={40} />
      </BarChart>
    </ResponsiveContainer>
  );
};

export default BarChartComponent;
