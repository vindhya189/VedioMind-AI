import Sidebar from "../components/dashboard/Sidebar";
import Topbar from "../components/dashboard/Topbar";
import StatsCards from "../components/dashboard/StatsCards";
import Analytics from "../components/dashboard/Analytics";
import RecentVideos from "../components/dashboard/RecentVideos";
import Activity from "../components/dashboard/Activity";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-[#030712] flex">

      <Sidebar />

      <main className="flex-1 p-8">
        <Topbar />
        <StatsCards />
        <Analytics />
        <RecentVideos />
        <Activity />
      </main>

    </div>
  );
}