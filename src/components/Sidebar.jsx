import { BookOpen, CalendarCheck2, CalendarDays, GraduationCap, LayoutDashboard, Settings2, Users, X } from "lucide-react";
import { NavLink } from "react-router-dom";

const navigation = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/students", label: "Students", icon: Users },
  { to: "/courses", label: "Courses", icon: BookOpen },
  { to: "/attendance", label: "Attendance", icon: CalendarCheck2 },
  { to: "/settings", label: "Settings", icon: Settings2 },
];

export default function Sidebar({ open, onClose, studentCount }) {
  return (
    <>
      {open && <button className="sidebar-scrim" aria-label="Close navigation" onClick={onClose} />}
      <aside className={`sidebar ${open ? "sidebar-open" : ""}`}>
        <div className="brand">
          <span className="brand-mark"><GraduationCap size={21} strokeWidth={2} /></span>
          <span>classly<span className="brand-period">.</span></span>
          <button className="sidebar-close icon-button" type="button" onClick={onClose} aria-label="Close menu"><X size={19} /></button>
        </div>
        <div className="workspace-switcher">
          <span className="workspace-logo">M</span><span className="workspace-copy"><strong>Mehr Institute</strong><small>Lahore · Pakistan</small></span>
        </div>
        <p className="nav-caption">CAMPUS</p>
        <nav className="main-nav" aria-label="Main navigation">
          {navigation.map(({ to, label, icon: Icon, end }) => (
            <NavLink key={to} to={to} end={end} onClick={onClose} className={({ isActive }) => `nav-link ${isActive ? "nav-link-active" : ""}`}>
              <Icon size={19} strokeWidth={1.9} /><span>{label}</span>
              {label === "Students" && <span className="nav-count">{String(studentCount).padStart(2, "0")}</span>}
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="term-card"><CalendarDays size={17} /><span><small>ACADEMIC YEAR</small><strong>2026–27</strong><em>Semester 2 · Lahore campus</em></span></div>
          <div className="sidebar-footnote"><span className="online-dot" /> Campus workspace</div>
        </div>
      </aside>
    </>
  );
}
