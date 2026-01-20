import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const barData = [
  { day: "Mon", completed: 5 },
  { day: "Tue", completed: 8 },
  { day: "Wed", completed: 6 },
];

const pieData = [
  { name: "Completed", value: 78 },
  { name: "Pending", value: 42 },
];

export default function TaskCharts() {
  return (
    <div style={{ display: "flex", gap: 40 }}>
      <BarChart width={400} height={250} data={barData}>
        <XAxis dataKey="day" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="completed" fill="#6366f1" />
      </BarChart>

      <PieChart width={300} height={250}>
        <Pie data={pieData} dataKey="value" outerRadius={90} label>
          <Cell fill="#22c55e" />
          <Cell fill="#ef4444" />
        </Pie>
        <Tooltip />
      </PieChart>
    </div>
  );
}
