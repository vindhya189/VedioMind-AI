import { motion } from "framer-motion";
import {
  Brain,
  FileText,
  Award,
  PlayCircle,
  Sparkles,
  ArrowRight,
} from "lucide-react";

const activities = [
  {
    title: "React Tutorial analyzed",
    time: "5 mins ago",
    icon: PlayCircle,
    color: "bg-indigo-500",
  },
  {
    title: "AI Notes generated",
    time: "18 mins ago",
    icon: FileText,
    color: "bg-cyan-500",
  },
  {
    title: "Interview Questions created",
    time: "35 mins ago",
    icon: Brain,
    color: "bg-pink-500",
  },
  {
    title: "Study Goal Completed",
    time: "Today",
    icon: Award,
    color: "bg-emerald-500",
  },
];

export default function Activity() {
  return (
    <div className="grid xl:grid-cols-3 gap-6 mt-8">

      {/* Activity Timeline */}

      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="xl:col-span-2 rounded-3xl bg-slate-900 border border-slate-800 p-6"
      >
        <h2 className="text-2xl font-bold text-white mb-6">
          Recent Activity
        </h2>

        <div className="space-y-5">

          {activities.map((item, index) => {

            const Icon = item.icon;

            return (
              <motion.div
                key={index}
                whileHover={{ x: 8 }}
                className="flex items-center gap-5 rounded-2xl bg-slate-800 p-5"
              >

                <div
                  className={`w-14 h-14 rounded-2xl ${item.color} flex items-center justify-center`}
                >
                  <Icon className="text-white" />
                </div>

                <div className="flex-1">

                  <h3 className="font-semibold text-white">
                    {item.title}
                  </h3>

                  <p className="text-slate-400 text-sm">
                    {item.time}
                  </p>

                </div>

              </motion.div>
            );

          })}

        </div>
      </motion.div>

      {/* Quick Actions */}

      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="rounded-3xl bg-gradient-to-br from-indigo-600 via-purple-600 to-cyan-500 p-6"
      >

        <Sparkles className="mb-4" size={40} />

        <h2 className="text-3xl font-bold">
          Quick Actions
        </h2>

        <p className="mt-3 text-white/80">
          Analyze a new video and instantly generate
          notes, quizzes, interview questions and AI summaries.
        </p>

        <button
          className="mt-8 flex items-center gap-3 bg-white text-slate-900 px-6 py-4 rounded-2xl font-semibold hover:scale-105 transition"
        >
          Analyze Video

          <ArrowRight />
        </button>

      </motion.div>

    </div>
  );
}