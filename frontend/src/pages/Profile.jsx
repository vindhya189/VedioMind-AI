import Sidebar from "../components/dashboard/Sidebar";
import Topbar from "../components/dashboard/Topbar";
import {
  Mail,
  Phone,
  MapPin,
  GraduationCap,
  Calendar,
  Edit,
  Award,
  Video,
  Brain,
  FileText,
} from "lucide-react";

export default function Profile() {
  return (
    <div className="flex min-h-screen bg-slate-900 text-white">
      <Sidebar />

      <div className="flex-1">
        <Topbar />

        <div className="p-8">

          <h1 className="text-4xl font-bold">My Profile</h1>

          <p className="text-slate-400 mt-2">
            Manage your account information and statistics.
          </p>

          {/* Profile Card */}
          <div className="mt-8 bg-slate-800 rounded-3xl p-8 border border-slate-700">

            <div className="flex flex-col md:flex-row items-center gap-8">

              <img
                src="https://ui-avatars.com/api/?name=VideoMind+AI&background=6366f1&color=fff&size=200"
                alt="Profile"
                className="w-36 h-36 rounded-full border-4 border-indigo-500"
              />

              <div className="flex-1">

                <h2 className="text-3xl font-bold">
                  Your Name
                </h2>

                <p className="text-indigo-400 mt-2">
                  AI Learner • Web Developer
                </p>

                <div className="grid md:grid-cols-2 gap-4 mt-6">

                  <div className="flex items-center gap-3">
                    <Mail className="text-indigo-400" />
                    <span>your@email.com</span>
                  </div>

                  <div className="flex items-center gap-3">
                    <Phone className="text-indigo-400" />
                    <span>+91 XXXXXXXXXX</span>
                  </div>

                  <div className="flex items-center gap-3">
                    <MapPin className="text-indigo-400" />
                    <span>India</span>
                  </div>

                  <div className="flex items-center gap-3">
                    <GraduationCap className="text-indigo-400" />
                    <span>B.Tech AI</span>
                  </div>

                  <div className="flex items-center gap-3">
                    <Calendar className="text-indigo-400" />
                    <span>Joined July 2026</span>
                  </div>

                </div>

                <button className="mt-8 flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 transition">
                  <Edit size={18} />
                  Edit Profile
                </button>

              </div>

            </div>

          </div>

          {/* Statistics */}
          <div className="grid md:grid-cols-4 gap-6 mt-8">

            <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700">
              <Video className="text-indigo-400" size={34} />
              <h3 className="text-3xl font-bold mt-4">48</h3>
              <p className="text-slate-400 mt-2">
                Videos Analyzed
              </p>
            </div>

            <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700">
              <Brain className="text-cyan-400" size={34} />
              <h3 className="text-3xl font-bold mt-4">48</h3>
              <p className="text-slate-400 mt-2">
                AI Summaries
              </p>
            </div>

            <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700">
              <FileText className="text-green-400" size={34} />
              <h3 className="text-3xl font-bold mt-4">192</h3>
              <p className="text-slate-400 mt-2">
                Notes Generated
              </p>
            </div>

            <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700">
              <Award className="text-yellow-400" size={34} />
              <h3 className="text-3xl font-bold mt-4">12</h3>
              <p className="text-slate-400 mt-2">
                Certificates
              </p>
            </div>

          </div>

          {/* About */}
          <div className="mt-8 bg-slate-800 rounded-3xl p-8 border border-slate-700">

            <h2 className="text-2xl font-bold mb-4">
              About
            </h2>

            <p className="text-slate-400 leading-8">
              Passionate AI and Web Development student who enjoys building
              modern web applications using React, FastAPI, Tailwind CSS and
              Artificial Intelligence technologies. VideoMind AI helps convert
              YouTube videos into AI-powered notes, summaries, quizzes and
              interview questions.
            </p>

          </div>

        </div>
      </div>
    </div>
  );
}