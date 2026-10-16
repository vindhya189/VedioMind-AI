import { motion } from "framer-motion";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  AreaChart,
  Area,
} from "recharts";

const weeklyData = [
  { day: "Mon", videos: 4, notes: 12 },
  { day: "Tue", videos: 6, notes: 18 },
  { day: "Wed", videos: 8, notes: 22 },
  { day: "Thu", videos: 5, notes: 15 },
  { day: "Fri", videos: 9, notes: 30 },
  { day: "Sat", videos: 12, notes: 36 },
  { day: "Sun", videos: 10, notes: 28 },
];

export default function Analytics() {
  return (
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mt-8">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-slate-900 border border-slate-800 rounded-3xl p-6"
      >
        <h2 className="text-2xl font-bold text-white mb-6">
          Weekly Video Analysis
        </h2>

        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={weeklyData}>
            <CartesianGrid stroke="#334155" strokeDasharray="3 3" />
            <XAxis dataKey="day" stroke="#94a3b8" />
            <YAxis stroke="#94a3b8" />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="videos"
              stroke="#6366F1"
              strokeWidth={4}
            />
          </LineChart>
        </ResponsiveContainer>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-slate-900 border border-slate-800 rounded-3xl p-6"
      >
        <h2 className="text-2xl font-bold text-white mb-6">
          Notes Generated
        </h2>

        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={weeklyData}>
            <defs>
              <linearGradient id="notesGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#06B6D4" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#06B6D4" stopOpacity={0} />
              </linearGradient>
            </defs>

            <CartesianGrid stroke="#334155" strokeDasharray="3 3" />
            <XAxis dataKey="day" stroke="#94a3b8" />
            <YAxis stroke="#94a3b8" />
            <Tooltip />

            <Area
              type="monotone"
              dataKey="notes"
              stroke="#06B6D4"
              fill="url(#notesGradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </motion.div>
    </div>
  );
}