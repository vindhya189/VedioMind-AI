import { useEffect, useState } from "react";
import Sidebar from "../components/dashboard/Sidebar";
import Topbar from "../components/dashboard/Topbar";
import HistoryCard from "../components/history/HistoryCard";
import { Search } from "lucide-react";
import API_BASE_URL from "../api";

export default function History() {
  const [history, setHistory] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch(`${API_BASE_URL}/history`)
      .then((res) => res.json())
      .then((data) => {
        // Backend response array ayithe
        if (Array.isArray(data)) {
          setHistory(data);
        }
        // Backend {history:[...]} format lo unte
        else if (data.history) {
          setHistory(data.history);
        }
      })
      .catch((err) => console.error(err));
  }, []);

  const filteredHistory = history.filter((item) =>
    item.title?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex min-h-screen bg-slate-900 text-white">
      <Sidebar />

      <div className="flex-1">
        <Topbar />

        <div className="p-8">

          <h1 className="text-4xl font-bold">
            Analysis History
          </h1>

          <p className="text-slate-400 mt-2">
            View all your analyzed videos.
          </p>

          {/* Search */}

          <div className="relative mt-8">

            <Search
              size={20}
              className="absolute left-4 top-4 text-slate-400"
            />

            <input
              type="text"
              placeholder="Search history..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded-xl py-4 pl-12 pr-4 outline-none focus:border-indigo-500"
            />

          </div>

          {/* Cards */}

          <div className="grid gap-5 mt-8">

            {filteredHistory.length === 0 ? (

              <div className="text-center py-20 text-slate-400">
                No history found.
              </div>

            ) : (

              filteredHistory.map((item, index) => (
                <HistoryCard
                  key={item.id || index}
                  item={item}
                />
              ))

            )}

          </div>

        </div>
      </div>
    </div>
  );
}