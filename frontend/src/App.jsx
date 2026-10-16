import { Routes, Route, Navigate } from "react-router-dom";

import Landing from "./pages/Landing";
import Analyze from "./pages/Analyze";
import Dashboard from "./pages/Dashboard";
import Videos from "./pages/Videos";
import History from "./pages/History";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/analyze" element={<Analyze />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/videos" element={<Videos />} />
      <Route path="/history" element={<History />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/settings" element={<Settings />} />

      {/* Unknown URLs redirect to home */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;