import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import EmptyState from "../EmptyState";

const LineChartComponent = ({ data = [] }) => {
  if (!data.length) {
    return <EmptyState title="No balance history yet" subtitle="Your balance trend will appear here over time." />;
  }

  return (
    <ResponsiveContainer width="100%" height={280}>
      <LineChart data={data} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
        <XAxis dataKey="month" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
        <YAxis tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
        <Tooltip
          formatter={(value) => [`$${value}`, "Balance"]}
          contentStyle={{ borderRadius: 12, border: "none", boxShadow: "0 4px 24px rgba(15,23,42,0.12)" }}
        />
        <Line type="monotone" dataKey="balance" stroke="#6366F1" strokeWidth={3} dot={{ r: 3 }} activeDot={{ r: 6 }} />
      </LineChart>
    </ResponsiveContainer>
  );
};

export default LineChartComponent;
