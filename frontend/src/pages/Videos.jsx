import { useEffect, useState } from "react";
import Sidebar from "../components/dashboard/Sidebar";
import Topbar from "../components/dashboard/Topbar";
import API_BASE_URL from "../api";

import {
  Search,
  Eye,
  Download,
  Trash2,
  RefreshCw,
  Calendar,
  Globe,
} from "lucide-react";

export default function Videos() {
  const [videos, setVideos] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
  fetch(`${API_BASE_URL}/videos`)
    .then((res) => res.json())
    .then((data) => {
      console.log(data);   // <-- Add this
      setVideos(data);
    })
    .catch((err) => console.log(err));
}, []);

  const filteredVideos = videos.filter((video) =>
    video.title.toLowerCase().includes(search.toLowerCase())
  );

  const deleteVideo = async (id) => {
    try {
      await fetch(`${API_BASE_URL}/videos/${id}`, {
        method: "DELETE",
      });

      setVideos(videos.filter((video) => video.id !== id));
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="flex bg-slate-900 min-h-screen text-white">

      <Sidebar />

      <div className="flex-1">

        <Topbar />

        <div className="p-8">

          <h1 className="text-4xl font-bold">
            Videos Library
          </h1>

          <p className="text-slate-400 mt-2">
            All analyzed videos are available here.
          </p>

          {/* Search */}

          <div className="mt-8 relative">

            <Search
              className="absolute left-4 top-4 text-slate-400"
              size={20}
            />

            <input
              type="text"
              placeholder="Search videos..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded-xl py-4 pl-12 pr-4 outline-none focus:border-indigo-500"
            />

          </div>

          {/* Cards */}

          <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8 mt-8">

            {filteredVideos.length === 0 ? (
              <div className="col-span-full text-center py-20 text-slate-400">
                No videos found.
              </div>
            ) : (
              filteredVideos.map((video) => (
                <div
                  key={video.id}
                  className="bg-slate-800 rounded-3xl overflow-hidden border border-slate-700 hover:border-indigo-500 transition"
                >

                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    className="w-full h-52 object-cover"
                  />

                  <div className="p-6">

                    <h2 className="text-xl font-bold line-clamp-2">
                      {video.title}
                    </h2>

                    <div className="flex items-center gap-2 mt-4 text-slate-400">
                      <Globe size={18} />
                      {video.language}
                    </div>

                    <div className="flex items-center gap-2 mt-2 text-slate-400">
                      <Calendar size={18} />
                      {video.date}
                    </div>

                    <div className="grid grid-cols-2 gap-3 mt-6">

                      <button className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 rounded-xl py-3">

                        <Eye size={18} />

                        View

                      </button>

                      <button className="flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 rounded-xl py-3">

                        <Download size={18} />

                        PDF

                      </button>

                      <button className="flex items-center justify-center gap-2 bg-cyan-600 hover:bg-cyan-700 rounded-xl py-3">

                        <RefreshCw size={18} />

                        Retry

                      </button>

                      <button
                        onClick={() => deleteVideo(video.id)}
                        className="flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 rounded-xl py-3"
                      >

                        <Trash2 size={18} />

                        Delete

                      </button>

                    </div>

                  </div>

                </div>
              ))
            )}

          </div>

        </div>

      </div>

    </div>
  );
}