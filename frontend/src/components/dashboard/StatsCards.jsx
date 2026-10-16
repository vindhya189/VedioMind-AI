import { motion } from "framer-motion";
import {
  Video,
  FileText,
  Brain,
  Trophy,
  TrendingUp,
  Clock,
} from "lucide-react";

const stats = [
  {
    title: "Videos Analyzed",
    value: "248",
    icon: Video,
    color: "from-indigo-500 to-purple-600",
    change: "+18%",
  },
  {
    title: "Notes Generated",
    value: "1,245",
    icon: FileText,
    color: "from-cyan-500 to-blue-600",
    change: "+25%",
  },
  {
    title: "AI Questions",
    value: "5,430",
    icon: Brain,
    color: "from-pink-500 to-rose-600",
    change: "+42%",
  },
  {
    title: "Study Hours",
    value: "184h",
    icon: Clock,
    color: "from-emerald-500 to-green-600",
    change: "+12%",
  },
];

export default function StatsCards() {
  return (
    <div className="grid gap-6 mt-8 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((card, index) => {
        const Icon = card.icon;

        return (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: index * 0.15,
              duration: 0.5,
            }}
            whileHover={{
              y: -8,
              scale: 1.03,
            }}
            className="relative overflow-hidden rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-xl"
          >
            <div
              className={`absolute inset-0 opacity-10 bg-gradient-to-br ${card.color}`}
            />

            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm">
                  {card.title}
                </p>

                <h2 className="mt-3 text-4xl font-bold text-white">
                  {card.value}
                </h2>

                <div className="mt-5 flex items-center gap-2">
                  <TrendingUp
                    size={18}
                    className="text-green-400"
                  />

                  <span className="text-green-400 font-semibold">
                    {card.change}
                  </span>

                  <span className="text-slate-500 text-sm">
                    this month
                  </span>
                </div>
              </div>

              <div
                className={`h-16 w-16 rounded-2xl bg-gradient-to-br ${card.color} flex items-center justify-center`}
              >
                <Icon size={30} className="text-white" />
              </div>
            </div>

            <div className="mt-6">
              <div className="h-2 rounded-full bg-slate-800">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: "82%" }}
                  transition={{
                    duration: 1.5,
                  }}
                  className={`h-2 rounded-full bg-gradient-to-r ${card.color}`}
                />
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}