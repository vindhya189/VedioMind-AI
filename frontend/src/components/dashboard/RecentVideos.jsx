import { motion } from "framer-motion";
import {
  PlayCircle,
  FileText,
  Brain,
  MessageSquare,
  Download,
  Clock,
} from "lucide-react";

const videos = [
  {
    id: 1,
    title: "React JS Crash Course 2026",
    duration: "42 min",
    thumbnail: "https://picsum.photos/400/220?random=1",
    status: "Completed",
  },
  {
    id: 2,
    title: "AI & Machine Learning Basics",
    duration: "58 min",
    thumbnail: "https://picsum.photos/400/220?random=2",
    status: "Completed",
  },
  {
    id: 3,
    title: "Java Full Stack Roadmap",
    duration: "1 hr 20 min",
    thumbnail: "https://picsum.photos/400/220?random=3",
    status: "Processing",
  },
];

export default function RecentVideos() {
  return (
    <section className="mt-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-3xl font-bold text-white">
          Recent Videos
        </h2>

        <button className="rounded-xl bg-indigo-600 px-5 py-2 text-white hover:bg-indigo-500 transition">
          View All
        </button>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {videos.map((video, index) => (
          <motion.div
            key={video.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.15 }}
            whileHover={{ y: -8, scale: 1.02 }}
            className="overflow-hidden rounded-3xl border border-slate-800 bg-slate-900 shadow-xl"
          >
            <div className="relative">
              <img
                src={video.thumbnail}
                alt={video.title}
                className="h-52 w-full object-cover"
              />

              <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 hover:opacity-100 transition">
                <PlayCircle size={60} className="text-white" />
              </div>

              <span className="absolute top-4 right-4 rounded-full bg-indigo-600 px-3 py-1 text-xs font-semibold text-white">
                {video.status}
              </span>
            </div>

            <div className="p-5">
              <h3 className="text-xl font-semibold text-white">
                {video.title}
              </h3>

              <div className="mt-3 flex items-center gap-2 text-slate-400">
                <Clock size={16} />
                <span>{video.duration}</span>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3">
                <button className="flex items-center justify-center gap-2 rounded-xl bg-slate-800 p-3 hover:bg-indigo-600 transition">
                  <FileText size={18} />
                  Notes
                </button>

                <button className="flex items-center justify-center gap-2 rounded-xl bg-slate-800 p-3 hover:bg-indigo-600 transition">
                  <Brain size={18} />
                  Quiz
                </button>

                <button className="flex items-center justify-center gap-2 rounded-xl bg-slate-800 p-3 hover:bg-indigo-600 transition">
                  <MessageSquare size={18} />
                  AI Chat
                </button>

                <button className="flex items-center justify-center gap-2 rounded-xl bg-slate-800 p-3 hover:bg-indigo-600 transition">
                  <Download size={18} />
                  Export
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}