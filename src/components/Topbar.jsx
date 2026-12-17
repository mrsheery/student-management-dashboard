import { useCallback, useEffect } from "react";
import { Bell, ChevronDown, Menu, Search } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import Avatar from "./Avatar";

export default function Topbar({ title, subtitle, settings, onMenuClick }) {
  const navigate = useNavigate();
  const location = useLocation();
  const focusStudentSearch = useCallback(() => {
    if (location.pathname === "/students") {
      document.querySelector("[data-global-search]")?.focus();
    } else {
      navigate("/students", { state: { focusStudentSearch: true } });
    }
  }, [location.pathname, navigate]);

  useEffect(() => {
    if (location.pathname === "/students" && location.state?.focusStudentSearch) {
      document.querySelector("[data-global-search]")?.focus();
      navigate("/students", { replace: true, state: null });
    }
  }, [location, navigate]);

  useEffect(() => {
    const handleShortcut = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        focusStudentSearch();
      }
    };
    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, [focusStudentSearch]);

  return (
    <header className="topbar">
      <button className="mobile-menu icon-button" type="button" onClick={onMenuClick} aria-label="Open navigation"><Menu size={21} /></button>
      <div className="page-heading"><h1>{title}</h1>{subtitle && <p>{subtitle}</p>}</div>
      <div className="topbar-tools">
        <button className="search-shortcut" type="button" onClick={focusStudentSearch} aria-label="Search students"><Search size={16} /><span>Search anything...</span><kbd>⌘ K</kbd></button>
        <button className="notification-button icon-button" type="button" aria-label="Notifications" onClick={() => window.alert("You're all caught up!")}>
          <Bell size={19} /><span className="notification-dot" />
        </button>
        <div className="topbar-divider" />
        <div className="profile-menu"><Avatar name={settings.name} color="blue" /><span className="profile-name">{settings.name}</span><ChevronDown size={15} /></div>
      </div>
    </header>
  );
}
