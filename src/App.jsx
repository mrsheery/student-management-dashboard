import { Link, Route, Routes } from "react-router-dom";
import { ToastProvider, useToast } from "./components/Toast";
import useLocalStorage from "./hooks/useLocalStorage";
import AppLayout from "./layout/AppLayout";
import Attendance from "./pages/Attendance";
import Courses from "./pages/Courses";
import Dashboard from "./pages/Dashboard";
import Settings from "./pages/Settings";
import StudentProfile from "./pages/StudentProfile";
import Students from "./pages/Students";
import {
  migrateAttendance,
  migrateCourses,
  migrateSettings,
  migrateStudents,
  seedAttendance,
  seedCourses,
  seedSettings,
  seedStudents,
} from "./data/seed";

function Workspace() {
  const [students, setStudents] = useLocalStorage("classly-students", seedStudents, migrateStudents);
  const [courses, setCourses] = useLocalStorage("classly-courses", seedCourses, migrateCourses);
  const [attendance, setAttendance] = useLocalStorage("classly-attendance", seedAttendance, migrateAttendance);
  const [settings, setSettings] = useLocalStorage("classly-settings", seedSettings, migrateSettings);
  const notify = useToast();
  const shared = { students, setStudents, courses, setCourses, attendance, setAttendance, notify };

  return (
    <AppLayout settings={settings} studentCount={students.length}>
      <Routes>
        <Route path="/" element={<Dashboard {...shared} />} />
        <Route path="/students" element={<Students {...shared} />} />
        <Route path="/students/:studentId" element={<StudentProfile {...shared} />} />
        <Route path="/courses" element={<Courses {...shared} />} />
        <Route path="/attendance" element={<Attendance {...shared} />} />
        <Route path="/settings" element={<Settings settings={settings} setSettings={setSettings} notify={notify} />} />
        <Route path="*" element={<div className="empty-state"><h2>Page not found</h2><p>The page you’re looking for doesn’t exist.</p><Link className="button button-primary" to="/">Back to dashboard</Link></div>} />
      </Routes>
    </AppLayout>
  );
}

export default function App() {
  return <ToastProvider><Workspace /></ToastProvider>;
}
