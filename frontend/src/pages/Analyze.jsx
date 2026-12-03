import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import API_BASE_URL from "../api";

import {
  PlayCircle,
  Sparkles,
  ArrowRight,
  Loader2,
} from "lucide-react";

export default function Analyze() {

  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [language, setLanguage] = useState("English");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const handleAnalyze = async () => {

  if (!url.trim()) {
    setError("Please enter a valid YouTube URL");
    return;
  }

  try {
    setLoading(true);
    setError("");

    const response = await fetch(`${API_BASE_URL}/analyze`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        url,
        language,
      }),
    });

    if (!response.ok) {
  const errorText = await response.text();
  console.error("API Error:", response.status, errorText);

  throw new Error(
    `API Error ${response.status}: ${errorText}`
  );
}

    const data = await response.json();
    if (!data.success) {
      setError(data.error);
      setLoading(false);
      return;
    }
    setResult(data);
  } catch (err) {
    console.error(err);
    setError(err.message);
  } finally {
    setLoading(false);
  }
};

  return (

    <div className="min-h-screen overflow-x-hidden bg-[#030712] text-white">
    {/* ================= BACKGROUND ================= */}

    <div className="fixed inset-0 -z-10 overflow-hidden">



  <motion.div
    animate={{
      x: [0, 80, 0],
      y: [0, -50, 0],
      scale: [1, 1.2, 1],
    }}
    transition={{
      repeat: Infinity,
      duration: 10,
      ease: "easeInOut",
    }}
    className="absolute top-0 left-10 h-96 w-96 rounded-full bg-cyan-500/20 blur-[150px]"
  />

  {/* Aurora Glow 2 */}

  <motion.div
    animate={{
      x: [0, -70, 0],
      y: [0, 40, 0],
      scale: [1.2, 1, 1.2],
    }}
    transition={{
      repeat: Infinity,
      duration: 13,
      ease: "easeInOut",
    }}
    className="absolute bottom-0 right-0 h-[450px] w-[450px] rounded-full bg-violet-600/20 blur-[170px]"
  />

  {/* Floating Glow */}

  <motion.div
    animate={{
      y: [0, -80, 0],
      opacity: [0.3, 0.8, 0.3],
    }}
    transition={{
      repeat: Infinity,
      duration: 6,
    }}
    className="absolute left-1/2 top-40 h-52 w-52 rounded-full bg-blue-500/20 blur-[120px]"
  />

</div>

{/* ================= HEADER ================= */}

<header className="sticky top-0 z-50 border-b border-white/10 bg-black/30 backdrop-blur-xl">

  <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">

    <motion.h1
      whileHover={{ scale: 1.05 }}
      className="text-3xl font-black"
    >
      VideoMind
      <span className="text-cyan-400"> AI</span>
    </motion.h1>

    <motion.button
      onClick={() => navigate("/dashboard")}
      whileHover={{
      scale: 1.05,
      backgroundColor: "#06b6d4",
     }}
      whileTap={{ scale: 0.95 }}
      className="rounded-xl border border-cyan-500 px-6 py-3"
    >
      Dashboard
    </motion.button>

  </div>

</header>
{/* ================= HERO SECTION ================= */}

<section className="mx-auto max-w-6xl px-6 py-20">

  <motion.div
    initial={{ opacity: 0, y: 50 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8 }}
    className="text-center"
  >

    <motion.div
      animate={{
        rotate: [0, 5, -5, 0],
        scale: [1, 1.05, 1],
      }}
      transition={{
        repeat: Infinity,
        duration: 4,
      }}
      className="mx-auto mb-10 flex h-24 w-24 items-center justify-center rounded-full bg-cyan-500/20"
    >
      <PlayCircle
        size={52}
        className="text-red-500"
      />
    </motion.div>

    <h1 className="text-6xl font-black leading-tight">

      Analyze Any

      <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-500 bg-clip-text text-transparent">

        {" "}YouTube Video

      </span>

    </h1>

    <p className="mx-auto mt-8 max-w-3xl text-xl leading-9 text-slate-400">

      Instantly generate AI Summary,
      Smart Notes,
      Quiz,
      Interview Questions,
      Timeline,
      Mind Map,
      and AI Chat using Gemini.

    </p>

  </motion.div>

  {/* ================= URL INPUT ================= */}

  <motion.div
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.3 }}
    className="mx-auto mt-14 max-w-5xl rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-2xl shadow-2xl"
  >

    <div className="flex flex-col gap-5 md:flex-row">

      <motion.input
        whileFocus={{
          scale: 1.01,
        }}
        type="text"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        placeholder="Paste YouTube URL here..."
        className="flex-1 rounded-2xl border border-white/10 bg-[#111827] px-6 py-5 text-white outline-none transition focus:border-cyan-500"
      />

      <motion.button
        whileHover={{
          scale: 1.05,
          boxShadow: "0 0 30px rgba(6,182,212,.5)",
        }}
        whileTap={{
          scale: 0.95,
        }}
        disabled={loading}
        onClick={handleAnalyze}
        className="flex items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-cyan-500 via-blue-500 to-violet-600 px-10 py-5 font-bold"
      >

        {loading ? (
          <>
            <Loader2
              className="animate-spin"
              size={22}
            />
            Analyzing...
          </>
        ) : (
          <>
            <Sparkles size={22} />
            Analyze
            <ArrowRight size={22} />
          </>
        )}

      </motion.button>

    </div>

  </motion.div>
  {/* ================= LOADING ================= */}

{loading && (

  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    className="mt-12 flex flex-col items-center"
  >

    <motion.div
      animate={{
        rotate: 360,
      }}
      transition={{
        repeat: Infinity,
        duration: 1,
        ease: "linear",
      }}
      className="h-24 w-24 rounded-full border-[6px] border-cyan-400 border-t-transparent"
    />

    <h2 className="mt-8 text-3xl font-bold">
      Analyzing Video...
    </h2>

    <p className="mt-3 text-center text-slate-400">
      Fetching video...
      <br />
      Generating AI Summary...
      <br />
      Creating Smart Notes...
    </p>

  </motion.div>

)}

<div className="mt-4">
  <label className="block text-white mb-2">
    Output Language
  </label>

  <select
    value={language}
    onChange={(e) => setLanguage(e.target.value)}
    className="w-full p-3 rounded-lg bg-gray-800 text-white border border-gray-600"
  >
    <option value="English">English</option>
    <option value="Telugu">తెలుగు</option>
    <option value="Hindi">हिन्दी</option>
  </select>
</div>

{/* ================= ERROR ================= */}

{error && (

  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    className="mx-auto mt-10 max-w-4xl rounded-2xl border border-red-500 bg-red-500/10 p-5"
  >

    <p className="text-center text-red-400">
      {error}
    </p>

  </motion.div>

)}

{/* ================= RESULT PLACEHOLDER ================= */}

{result && (

  <div className="mt-20">

    {/* Part 2 lo Video Preview + Summary + Notes + Quiz ikkada add chestham */}
  <motion.div
  initial={{ opacity: 0, y: 50 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6 }}
  className="grid gap-8 lg:grid-cols-2"
>

  {/* Thumbnail */}

  <motion.div
    whileHover={{ scale: 1.02 }}
    className="overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl"
  >

    <img
      src={result.video.thumbnail}
      alt={result.video.title}
    />

  </motion.div>

  {/* Details */}

  <motion.div
    initial={{ opacity: 0, x: 50 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ delay: 0.2 }}
    className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
  >

    <h2 className="text-3xl font-bold">

      {result.video.title}

    </h2>

    <div className="mt-6 flex flex-wrap gap-4">

      <div className="rounded-xl bg-cyan-500/20 px-5 py-3">

        👁 Views

        <br />

        <span className="font-bold">

          {result.video.views}

        </span>

      </div>

      <div className="rounded-xl bg-violet-500/20 px-5 py-3">

        ⏱ Duration

        <br />

        <span className="font-bold">

          {result.video.duration}

        </span>

      </div>

      <div className="rounded-xl bg-green-500/20 px-5 py-3">

        📅 Published

        <br />

        <span className="font-bold">

          {result.video.publish_date}

        </span>

      </div>

    </div>

  </motion.div>

</motion.div>
<motion.div
  initial={{ opacity: 0, y: 50 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ delay: 0.3 }}
  className="mt-10 rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
>

  <h2 className="mb-6 flex items-center gap-3 text-3xl font-bold">

    ✨ AI Summary

  </h2>

  <div className="whitespace-pre-wrap leading-8 text-slate-300">

    {result.summary}

  </div>

</motion.div>
  </div>

)}

</section>
</div>

);

}