import { useState } from "react";
import { useLocation } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";

const pageMeta = {
  "/": ["Dashboard", "Mehr Institute · Lahore campus"],
  "/students": ["Student records", "Enrollment, contact details, and academic status."],
  "/courses": ["Courses", "Programmes, faculty, and enrollment."],
  "/attendance": ["Attendance register", "Daily attendance across all programmes."],
  "/settings": ["Account settings", "Profile and workspace preferences."],
};

export default function AppLayout({ settings, studentCount, children }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const [title, subtitle] = pageMeta[pathname] || ["Student profile", "Enrollment and academic information."];

  return (
    <div className="app-shell">
      <Sidebar open={menuOpen} onClose={() => setMenuOpen(false)} studentCount={studentCount} />
      <main className="main-area">
        <Topbar title={title} subtitle={subtitle} settings={settings} onMenuClick={() => setMenuOpen(true)} />
        <div className="page-content">{children}</div>
      </main>
    </div>
  );
}
