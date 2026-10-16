import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import {
  Brain,
  Sparkles,
  ArrowRight,
  PlayCircle,
} from "lucide-react";

export default function Landing() {
  const navigate = useNavigate();
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#030712] text-white">

      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">

        <div className="absolute -top-40 left-20 h-96 w-96 rounded-full bg-violet-600/30 blur-[140px]" />

        <div className="absolute top-60 right-10 h-[450px] w-[450px] rounded-full bg-cyan-500/20 blur-[160px]" />

        <div className="absolute bottom-0 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-blue-600/20 blur-[140px]" />

        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.08) 1px, transparent 1px),linear-gradient(90deg, rgba(255,255,255,.08) 1px, transparent 1px)",
            backgroundSize: "45px 45px",
          }}
        />
      </div>

      {/* Navbar */}

      <header className="fixed top-0 left-0 z-50 w-full border-b border-white/10 bg-black/30 backdrop-blur-xl">

        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">

          <div className="flex items-center gap-3">

            <div className="rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 p-2">

              <Brain />

            </div>

            <h1 className="text-2xl font-bold tracking-wide">

              VideoMind
              <span className="text-cyan-400">
                {" "}AI
              </span>

            </h1>

          </div>

          <nav className="hidden items-center gap-8 md:flex">

            <a href="#" className="transition hover:text-cyan-400">
              Features
            </a>

            <a href="#" className="transition hover:text-cyan-400">
              Pricing
            </a>

            <a href="#" className="transition hover:text-cyan-400">
              FAQ
            </a>

            <a href="#" className="transition hover:text-cyan-400">
              Contact
            </a>

          </nav>

          <button className="rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 px-5 py-2 font-semibold transition hover:scale-105">

            Login

          </button>

        </div>

      </header>

      {/* Hero Section */}

      <section className="relative mx-auto flex min-h-screen max-w-7xl items-center px-6 pt-24">

        <div className="grid w-full items-center gap-16 lg:grid-cols-2">

          {/* Left Side */}

          <motion.div
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: .8 }}
          >

            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-5 py-2 text-sm">

              <Sparkles size={18} />

              AI Powered Video Intelligence

            </div>

            <h1 className="text-5xl font-extrabold leading-tight md:text-7xl">

              Understand

              <span className="bg-gradient-to-r from-violet-400 via-blue-400 to-cyan-300 bg-clip-text text-transparent">

                {" "}Any{" "}

              </span>

              YouTube Video
              <br />

              With AI

            </h1>

            <p className="mt-8 max-w-xl text-lg leading-8 text-slate-300">

              Upload any YouTube link and instantly generate
              AI summaries, notes, quizzes,
              interview questions,
              timelines,
              mind maps and complete video intelligence.

            </p>

            <div className="mt-10 flex flex-wrap gap-5">

              <motion.button
                onClick={() => navigate("/analyze")}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-3 rounded-2xl bg-gradient-to-r from-violet-600 to-cyan-500 px-8 py-4 font-bold"
              >
                Analyze Video
                <ArrowRight />
              </motion.button>

              <button className="flex items-center gap-3 rounded-2xl border border-white/20 bg-white/10 px-8 py-4 backdrop-blur-xl">

                <PlayCircle />

                Watch Demo

              </button>

            </div>
                        {/* Statistics */}

            <div className="mt-14 flex flex-wrap gap-10">

              <div>
                <h2 className="text-3xl font-bold">100K+</h2>
                <p className="text-slate-400">
                  Videos Analyzed
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-bold">25K+</h2>
                <p className="text-slate-400">
                  Active Users
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-bold">99%</h2>
                <p className="text-slate-400">
                  AI Accuracy
                </p>
              </div>

            </div>

          </motion.div>

          {/* Right Side */}

          <motion.div
            initial={{ opacity: 0, scale: .8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="relative flex items-center justify-center"
          >

            {/* Glow */}

            <div className="absolute h-[450px] w-[450px] rounded-full bg-cyan-500/20 blur-[140px]" />

            {/* Outer Ring */}

            <motion.div
              animate={{ rotate: 360 }}
              transition={{
                repeat: Infinity,
                duration: 18,
                ease: "linear",
              }}
              className="flex h-[340px] w-[340px] items-center justify-center rounded-full border border-cyan-500/30 bg-white/5 backdrop-blur-xl"
            >

              {/* Middle Ring */}

              <motion.div
                animate={{ rotate: -360 }}
                transition={{
                  repeat: Infinity,
                  duration: 12,
                  ease: "linear",
                }}
                className="flex h-[250px] w-[250px] items-center justify-center rounded-full border border-violet-500/30 bg-white/10"
              >

                {/* AI Core */}

                <div className="flex h-[170px] w-[170px] items-center justify-center rounded-full bg-gradient-to-r from-violet-600 via-blue-500 to-cyan-400 shadow-[0_0_100px_#4f46e5]">

                  <Brain size={70} />

                </div>

              </motion.div>

            </motion.div>

            {/* Floating Cards */}

            <motion.div
              animate={{ y: [-8, 8, -8] }}
              transition={{
                repeat: Infinity,
                duration: 4,
              }}
              className="absolute top-10 left-0 rounded-2xl border border-white/10 bg-white/10 px-5 py-3 backdrop-blur-xl"
            >
              📝 AI Notes
            </motion.div>

            <motion.div
              animate={{ y: [8, -8, 8] }}
              transition={{
                repeat: Infinity,
                duration: 5,
              }}
              className="absolute right-0 top-32 rounded-2xl border border-white/10 bg-white/10 px-5 py-3 backdrop-blur-xl"
            >
              🧠 Mind Map
            </motion.div>

            <motion.div
              animate={{ y: [-10, 10, -10] }}
              transition={{
                repeat: Infinity,
                duration: 6,
              }}
              className="absolute bottom-20 left-6 rounded-2xl border border-white/10 bg-white/10 px-5 py-3 backdrop-blur-xl"
            >
              🎯 Quiz
            </motion.div>

            <motion.div
              animate={{ y: [10, -10, 10] }}
              transition={{
                repeat: Infinity,
                duration: 4.5,
              }}
              className="absolute bottom-6 right-8 rounded-2xl border border-white/10 bg-white/10 px-5 py-3 backdrop-blur-xl"
            >
              💬 AI Chat
            </motion.div>

          </motion.div>

        </div>

      </section>
            {/* ================= FEATURES ================= */}

      <section
        id="features"
        className="relative mx-auto max-w-7xl px-6 py-24"
      >
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-5 py-2 text-sm text-cyan-300">
            FEATURES
          </span>

          <h2 className="mt-6 text-4xl font-bold md:text-5xl">
            Everything You Need
            <br />
            <span className="bg-gradient-to-r from-violet-400 via-cyan-300 to-blue-400 bg-clip-text text-transparent">
              In One Platform
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-slate-400">
            VideoMind AI converts any YouTube video into notes, quizzes,
            interview questions, timelines, mind maps and much more using
            advanced Artificial Intelligence.
          </p>
        </motion.div>

        <div className="mt-20 grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          <motion.div
            whileHover={{ y: -10 }}
            className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
          >
            <div className="mb-6 w-fit rounded-2xl bg-gradient-to-r from-violet-600 to-cyan-500 p-4">
              <Brain size={34} />
            </div>

            <h3 className="text-2xl font-bold">
              AI Video Analysis
            </h3>

            <p className="mt-4 text-slate-400 leading-7">
              Understand educational, interview, business and technical videos
              within seconds using powerful AI models.
            </p>
          </motion.div>

          <motion.div
            whileHover={{ y: -10 }}
            className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
          >
            <div className="mb-6 w-fit rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 p-4">
              <Sparkles size={34} />
            </div>

            <h3 className="text-2xl font-bold">
              Smart Notes
            </h3>

            <p className="mt-4 text-slate-400 leading-7">
              Automatically generate structured notes, summaries, important
              concepts and key takeaways.
            </p>
          </motion.div>

          <motion.div
            whileHover={{ y: -10 }}
            className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
          >
            <div className="mb-6 w-fit rounded-2xl bg-gradient-to-r from-pink-600 to-violet-600 p-4">
              <PlayCircle size={34} />
            </div>

            <h3 className="text-2xl font-bold">
              AI Quiz Generator
            </h3>

            <p className="mt-4 text-slate-400 leading-7">
              Generate MCQs, interview questions, descriptive questions and
              exam preparation material instantly.
            </p>
          </motion.div>

          <motion.div
            whileHover={{ y: -10 }}
            className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
          >
            <div className="mb-6 text-4xl">🧠</div>

            <h3 className="text-2xl font-bold">
              Mind Maps
            </h3>

            <p className="mt-4 text-slate-400 leading-7">
              Convert long videos into visual mind maps that make learning much
              faster and easier.
            </p>
          </motion.div>

          <motion.div
            whileHover={{ y: -10 }}
            className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
          >
            <div className="mb-6 text-4xl">💬</div>

            <h3 className="text-2xl font-bold">
              AI Chat
            </h3>

            <p className="mt-4 text-slate-400 leading-7">
              Ask anything about your analyzed video and receive instant AI
              answers with context.
            </p>
          </motion.div>

          <motion.div
            whileHover={{ y: -10 }}
            className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
          >
            <div className="mb-6 text-4xl">📊</div>

            <h3 className="text-2xl font-bold">
              Timeline & Insights
            </h3>

            <p className="mt-4 text-slate-400 leading-7">
              Discover timestamps, keywords, emotions, sentiment and complete
              AI-powered video insights.
            </p>
          </motion.div>

        </div>

      </section>
            {/* ================= AI CAPABILITIES ================= */}

      <section
        id="capabilities"
        className="relative mx-auto max-w-7xl px-6 py-24"
      >
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <span className="rounded-full border border-violet-500/30 bg-violet-500/10 px-5 py-2 text-sm text-violet-300">
            AI CAPABILITIES
          </span>

          <h2 className="mt-6 text-4xl font-bold md:text-5xl">
            Powered by Modern
            <br />
            <span className="bg-gradient-to-r from-violet-400 via-cyan-300 to-blue-400 bg-clip-text text-transparent">
              Artificial Intelligence
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-slate-400">
            VideoMind AI combines Large Language Models, Computer Vision,
            Speech Recognition and AI reasoning to understand videos like a
            human.
          </p>
        </motion.div>

        <div className="mt-20 grid gap-6 lg:grid-cols-4">

          {/* Large Card */}
          <motion.div
            whileHover={{ y: -8 }}
            className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl lg:col-span-2 lg:row-span-2"
          >
            <div className="mb-6 text-5xl">🤖</div>

            <h3 className="text-3xl font-bold">
              AI Video Intelligence
            </h3>

            <p className="mt-6 leading-8 text-slate-400">
              Understand complete videos with transcript analysis, computer
              vision, object detection, OCR, scene understanding and
              contextual AI reasoning.
            </p>

            <div className="mt-10 grid grid-cols-2 gap-4">

              <div className="rounded-2xl bg-white/5 p-5">
                <h4 className="text-2xl font-bold text-cyan-400">
                  95%
                </h4>

                <p className="mt-2 text-sm text-slate-400">
                  Transcript Accuracy
                </p>
              </div>

              <div className="rounded-2xl bg-white/5 p-5">
                <h4 className="text-2xl font-bold text-violet-400">
                  50+
                </h4>

                <p className="mt-2 text-sm text-slate-400">
                  AI Models
                </p>
              </div>

            </div>
          </motion.div>

          {/* Card */}
          <motion.div
            whileHover={{ scale: 1.03 }}
            className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl"
          >
            <div className="text-4xl">🎥</div>

            <h3 className="mt-4 text-xl font-bold">
              Scene Detection
            </h3>

            <p className="mt-3 text-sm leading-7 text-slate-400">
              Detect scenes, objects, faces, activities and transitions
              automatically.
            </p>
          </motion.div>

          {/* Card */}
          <motion.div
            whileHover={{ scale: 1.03 }}
            className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl"
          >
            <div className="text-4xl">🎙️</div>

            <h3 className="mt-4 text-xl font-bold">
              Speech Recognition
            </h3>

            <p className="mt-3 text-sm leading-7 text-slate-400">
              Convert speech into highly accurate transcripts using AI.
            </p>
          </motion.div>

          {/* Card */}
          <motion.div
            whileHover={{ scale: 1.03 }}
            className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl"
          >
            <div className="text-4xl">🧠</div>

            <h3 className="mt-4 text-xl font-bold">
              Smart Reasoning
            </h3>

            <p className="mt-3 text-sm leading-7 text-slate-400">
              AI understands the complete context instead of simply reading
              transcripts.
            </p>
          </motion.div>

          {/* Card */}
          <motion.div
            whileHover={{ scale: 1.03 }}
            className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl"
          >
            <div className="text-4xl">📈</div>

            <h3 className="mt-4 text-xl font-bold">
              Deep Analytics
            </h3>

            <p className="mt-3 text-sm leading-7 text-slate-400">
              Generate insights, keywords, timelines and knowledge graphs
              automatically.
            </p>
          </motion.div>

        </div>

      </section>
            {/* ================= TESTIMONIALS ================= */}

      <section
        id="testimonials"
        className="relative mx-auto max-w-7xl px-6 py-24"
      >
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-5 py-2 text-sm text-cyan-300">
            TESTIMONIALS
          </span>

          <h2 className="mt-6 text-4xl font-bold md:text-5xl">
            Loved by
            <span className="bg-gradient-to-r from-violet-400 via-cyan-300 to-blue-400 bg-clip-text text-transparent">
              {" "}Students & Developers
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-slate-400">
            Thousands of learners use VideoMind AI to understand videos faster,
            prepare for interviews, and save hours of study time.
          </p>
        </motion.div>

        {/* Stats */}

        <div className="mt-20 grid gap-6 md:grid-cols-4">

          <motion.div
            whileHover={{ y: -8 }}
            className="rounded-3xl border border-white/10 bg-white/5 p-8 text-center backdrop-blur-xl"
          >
            <h3 className="text-4xl font-bold text-cyan-400">
              100K+
            </h3>

            <p className="mt-3 text-slate-400">
              Videos Processed
            </p>
          </motion.div>

          <motion.div
            whileHover={{ y: -8 }}
            className="rounded-3xl border border-white/10 bg-white/5 p-8 text-center backdrop-blur-xl"
          >
            <h3 className="text-4xl font-bold text-violet-400">
              25K+
            </h3>

            <p className="mt-3 text-slate-400">
              Active Users
            </p>
          </motion.div>

          <motion.div
            whileHover={{ y: -8 }}
            className="rounded-3xl border border-white/10 bg-white/5 p-8 text-center backdrop-blur-xl"
          >
            <h3 className="text-4xl font-bold text-blue-400">
              99%
            </h3>

            <p className="mt-3 text-slate-400">
              AI Accuracy
            </p>
          </motion.div>

          <motion.div
            whileHover={{ y: -8 }}
            className="rounded-3xl border border-white/10 bg-white/5 p-8 text-center backdrop-blur-xl"
          >
            <h3 className="text-4xl font-bold text-green-400">
              4.9★
            </h3>

            <p className="mt-3 text-slate-400">
              User Rating
            </p>
          </motion.div>

        </div>

        {/* Reviews */}

        <div className="mt-20 grid gap-8 lg:grid-cols-3">

          <motion.div
            whileHover={{ y: -10 }}
            className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
          >
            <div className="mb-4 text-yellow-400 text-xl">
              ★★★★★
            </div>

            <p className="leading-8 text-slate-300">
              "This platform completely changed the way I study YouTube
              lectures. Notes and quizzes are incredibly accurate."
            </p>

            <div className="mt-8">
              <h4 className="font-semibold">
                Rahul Sharma
              </h4>

              <p className="text-sm text-slate-400">
                Computer Science Student
              </p>
            </div>
          </motion.div>

          <motion.div
            whileHover={{ y: -10 }}
            className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
          >
            <div className="mb-4 text-yellow-400 text-xl">
              ★★★★★
            </div>

            <p className="leading-8 text-slate-300">
              "Interview preparation became much easier. The AI questions are
              surprisingly relevant and detailed."
            </p>

            <div className="mt-8">
              <h4 className="font-semibold">
                Priya Reddy
              </h4>

              <p className="text-sm text-slate-400">
                Software Engineer
              </p>
            </div>
          </motion.div>

          <motion.div
            whileHover={{ y: -10 }}
            className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
          >
            <div className="mb-4 text-yellow-400 text-xl">
              ★★★★★
            </div>

            <p className="leading-8 text-slate-300">
              "The mind maps and AI summaries save hours every week. A must-have
              tool for students and professionals."
            </p>

            <div className="mt-8">
              <h4 className="font-semibold">
                Arjun Patel
              </h4>

              <p className="text-sm text-slate-400">
                Full Stack Developer
              </p>
            </div>
          </motion.div>

        </div>

      </section>
            {/* ================= PRICING ================= */}

      <section
        id="pricing"
        className="relative mx-auto max-w-7xl px-6 py-24"
      >
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <span className="rounded-full border border-violet-500/30 bg-violet-500/10 px-5 py-2 text-sm text-violet-300">
            PRICING
          </span>

          <h2 className="mt-6 text-4xl font-bold md:text-5xl">
            Choose the
            <span className="bg-gradient-to-r from-violet-400 via-cyan-300 to-blue-400 bg-clip-text text-transparent">
              {" "}Perfect Plan
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-slate-400">
            Start free and upgrade whenever you need advanced AI analysis,
            unlimited video processing, exports and premium features.
          </p>
        </motion.div>

        <div className="mt-20 grid gap-8 lg:grid-cols-3">

          {/* Free Plan */}
          <motion.div
            whileHover={{ y: -10 }}
            className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
          >
            <h3 className="text-2xl font-bold">Free</h3>

            <div className="mt-6">
              <span className="text-5xl font-bold">$0</span>
              <span className="text-slate-400"> /month</span>
            </div>

            <ul className="mt-8 space-y-4 text-slate-300">
              <li>✅ 5 Video Analyses / Month</li>
              <li>✅ AI Summary</li>
              <li>✅ Smart Notes</li>
              <li>✅ Basic Quiz</li>
              <li>✅ Community Support</li>
            </ul>

            <button className="mt-10 w-full rounded-2xl border border-white/10 py-3 font-semibold transition hover:bg-white/10">
              Get Started
            </button>
          </motion.div>

          {/* Pro Plan */}
          <motion.div
            whileHover={{ scale: 1.03 }}
            className="relative rounded-3xl border border-cyan-500/40 bg-gradient-to-b from-cyan-500/10 to-violet-500/10 p-8 shadow-2xl shadow-cyan-500/20 backdrop-blur-xl"
          >
            <div className="absolute right-6 top-6 rounded-full bg-cyan-500 px-3 py-1 text-xs font-bold text-black">
              MOST POPULAR
            </div>

            <h3 className="text-2xl font-bold">Pro</h3>

            <div className="mt-6">
              <span className="text-5xl font-bold">$19</span>
              <span className="text-slate-300"> /month</span>
            </div>

            <ul className="mt-8 space-y-4 text-slate-200">
              <li>✅ Unlimited Video Analysis</li>
              <li>✅ AI Chat</li>
              <li>✅ Mind Maps</li>
              <li>✅ Interview Questions</li>
              <li>✅ Exam Questions</li>
              <li>✅ Timeline & Keywords</li>
              <li>✅ PDF & DOCX Export</li>
              <li>✅ Priority AI Processing</li>
            </ul>

            <button className="mt-10 w-full rounded-2xl bg-gradient-to-r from-violet-600 to-cyan-500 py-3 font-bold transition hover:scale-105">
              Upgrade Now
            </button>
          </motion.div>

          {/* Enterprise */}
          <motion.div
            whileHover={{ y: -10 }}
            className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
          >
            <h3 className="text-2xl font-bold">Enterprise</h3>

            <div className="mt-6">
              <span className="text-5xl font-bold">Custom</span>
            </div>

            <ul className="mt-8 space-y-4 text-slate-300">
              <li>✅ Team Workspace</li>
              <li>✅ API Access</li>
              <li>✅ Dedicated AI Models</li>
              <li>✅ Custom Integrations</li>
              <li>✅ Admin Dashboard</li>
              <li>✅ Analytics</li>
              <li>✅ Premium Support</li>
            </ul>

            <button className="mt-10 w-full rounded-2xl border border-cyan-500 py-3 font-semibold transition hover:bg-cyan-500 hover:text-black">
              Contact Sales
            </button>
          </motion.div>

        </div>
      </section>
            {/* ================= FAQ ================= */}

      <section
        id="faq"
        className="relative mx-auto max-w-7xl px-6 py-24"
      >
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-5 py-2 text-sm text-cyan-300">
            FAQ
          </span>

          <h2 className="mt-6 text-4xl font-bold md:text-5xl">
            Frequently Asked Questions
          </h2>
        </motion.div>

        <div className="mx-auto mt-16 max-w-4xl space-y-6">

          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
            <h3 className="text-xl font-semibold">
              Is VideoMind AI free?
            </h3>

            <p className="mt-3 text-slate-400">
              Yes. You can analyze a limited number of videos every month with
              the free plan.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
            <h3 className="text-xl font-semibold">
              Which videos are supported?
            </h3>

            <p className="mt-3 text-slate-400">
              Educational, business, coding, interview, tutorial and most
              public YouTube videos.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
            <h3 className="text-xl font-semibold">
              Can I export notes?
            </h3>

            <p className="mt-3 text-slate-400">
              Yes. Pro users can export notes as PDF, DOCX and Markdown.
            </p>
          </div>

        </div>

      </section>

      {/* ================= CTA ================= */}

      <section className="mx-auto max-w-7xl px-6 pb-24">

        <div className="rounded-[40px] border border-cyan-500/20 bg-gradient-to-r from-violet-600/20 via-blue-600/20 to-cyan-500/20 p-12 text-center backdrop-blur-xl">

          <h2 className="text-4xl font-bold md:text-6xl">
            Ready to Analyze
            <br />
            Videos with AI?
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-300">
            Transform YouTube videos into smart notes, quizzes, interview
            questions, timelines and AI insights in seconds.
          </p>

         
          <Link
  to="/analyze"
  className="rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 px-8 py-4 font-semibold transition hover:scale-105"
>
  Get Started
          </Link>
        

        </div>

      </section>

      {/* ================= FOOTER ================= */}

      <footer className="border-t border-white/10">

        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 py-10 md:flex-row">

          <div>

            <h2 className="text-2xl font-bold">
              VideoMind
              <span className="text-cyan-400"> AI</span>
            </h2>

            <p className="mt-2 text-slate-400">
              AI Powered Video Intelligence Platform
            </p>

          </div>

          <div className="flex gap-8 text-slate-400">

            <a href="#">Home</a>
            <a href="#features">Features</a>
            <a href="#pricing">Pricing</a>
            <a href="#faq">FAQ</a>

          </div>

        </div>

        <div className="border-t border-white/10 py-6 text-center text-sm text-slate-500">
          © 2026 VideoMind AI. All rights reserved.
        </div>

      </footer>

    </div>
  );
}