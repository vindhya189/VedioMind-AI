import { Eye, Download, Trash2, Calendar, Globe } from "lucide-react";

export default function HistoryCard({ item }) {
  return (
    <div className="bg-slate-800 rounded-2xl border border-slate-700 p-6 hover:border-indigo-500 transition">

      <div className="flex justify-between items-center">

        <div>

          <h2 className="text-2xl font-semibold text-white">
            {item.title}
          </h2>

          <div className="flex gap-5 mt-3 text-slate-400">

            <div className="flex items-center gap-2">
              <Globe size={18} />
              {item.language}
            </div>

            <div className="flex items-center gap-2">
              <Calendar size={18} />
              {item.date}
            </div>

          </div>

        </div>

        <div className="flex gap-3">

          <button className="flex items-center gap-2 px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700">
            <Eye size={18} />
            View
          </button>

          <button className="flex items-center gap-2 px-5 py-3 rounded-xl bg-green-600 hover:bg-green-700">
            <Download size={18} />
            PDF
          </button>

          <button className="flex items-center gap-2 px-5 py-3 rounded-xl bg-red-600 hover:bg-red-700">
            <Trash2 size={18} />
            Delete
          </button>

        </div>

      </div>

    </div>
  );
}