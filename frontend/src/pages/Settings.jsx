import Sidebar from "../components/dashboard/Sidebar";
import Topbar from "../components/dashboard/Topbar";
import {
  Moon,
  Globe,
  Bell,
  Shield,
  User,
  Save,
} from "lucide-react";

export default function Settings() {
  return (
    <div className="flex min-h-screen bg-slate-900 text-white">
      <Sidebar />

      <div className="flex-1">
        <Topbar />

        <div className="p-8">

          <h1 className="text-4xl font-bold">
            Settings
          </h1>

          <p className="text-slate-400 mt-2">
            Customize your VideoMind AI experience.
          </p>

          {/* Appearance */}
          <div className="mt-8 bg-slate-800 rounded-3xl p-8 border border-slate-700">

            <div className="flex items-center gap-3 mb-6">
              <Moon className="text-indigo-400" />
              <h2 className="text-2xl font-semibold">
                Appearance
              </h2>
            </div>

            <label className="block mb-3 text-slate-300">
              Theme
            </label>

            <select className="w-full p-4 rounded-xl bg-slate-900 border border-slate-700">
              <option>Dark</option>
              <option>Light</option>
              <option>System Default</option>
            </select>

          </div>

          {/* Language */}
          <div className="mt-8 bg-slate-800 rounded-3xl p-8 border border-slate-700">

            <div className="flex items-center gap-3 mb-6">
              <Globe className="text-cyan-400" />
              <h2 className="text-2xl font-semibold">
                Default Language
              </h2>
            </div>

            <select className="w-full p-4 rounded-xl bg-slate-900 border border-slate-700">
              <option>English</option>
              <option>Telugu</option>
              <option>Hindi</option>
              <option>Tamil</option>
              <option>Kannada</option>
            </select>

          </div>

          {/* Notifications */}
          <div className="mt-8 bg-slate-800 rounded-3xl p-8 border border-slate-700">

            <div className="flex items-center gap-3 mb-6">
              <Bell className="text-yellow-400" />
              <h2 className="text-2xl font-semibold">
                Notifications
              </h2>
            </div>

            <div className="flex justify-between items-center py-3">
              <span>Email Notifications</span>
              <input type="checkbox" defaultChecked />
            </div>

            <div className="flex justify-between items-center py-3">
              <span>Analysis Completed</span>
              <input type="checkbox" defaultChecked />
            </div>

            <div className="flex justify-between items-center py-3">
              <span>Weekly Report</span>
              <input type="checkbox" />
            </div>

          </div>

          {/* Privacy */}
          <div className="mt-8 bg-slate-800 rounded-3xl p-8 border border-slate-700">

            <div className="flex items-center gap-3 mb-6">
              <Shield className="text-green-400" />
              <h2 className="text-2xl font-semibold">
                Privacy
              </h2>
            </div>

            <div className="flex justify-between items-center py-3">
              <span>Save Analysis History</span>
              <input type="checkbox" defaultChecked />
            </div>

            <div className="flex justify-between items-center py-3">
              <span>Remember Last Language</span>
              <input type="checkbox" defaultChecked />
            </div>

          </div>

          {/* Account */}
          <div className="mt-8 bg-slate-800 rounded-3xl p-8 border border-slate-700">

            <div className="flex items-center gap-3 mb-6">
              <User className="text-pink-400" />
              <h2 className="text-2xl font-semibold">
                Account
              </h2>
            </div>

            <button className="px-6 py-3 rounded-xl bg-red-600 hover:bg-red-700">
              Delete Account
            </button>

          </div>

          {/* Save */}
          <div className="mt-8">

            <button className="flex items-center gap-2 px-8 py-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 transition">

              <Save size={20} />

              Save Settings

            </button>

          </div>

        </div>
      </div>
    </div>
  );
}