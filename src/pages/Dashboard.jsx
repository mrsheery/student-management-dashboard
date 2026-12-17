import { ArrowRight, BookOpen, CalendarCheck2, CircleDollarSign, GraduationCap, Plus, Users } from "lucide-react";
import { Link } from "react-router-dom";
import Avatar from "../components/Avatar";
import { formatDate, getCourseName } from "../utils/helpers";

const toDateKey = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

export default function Dashboard({ students, courses, attendance }) {
  const today = new Date();
  const currentDate = new Intl.DateTimeFormat("en-PK", { weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(today);
  const weeklyBars = Array.from({ length: 7 }, (_, index) => {
    const date = new Date(today);
    date.setDate(today.getDate() - 6 + index);
    const dateKey = toDateKey(date);
    const marked = students
      .map((student) => attendance[`${dateKey}:${student.id}`])
      .filter((status) => status === "Present" || status === "Absent");
    const present = marked.filter((status) => status === "Present").length;
    return {
      day: new Intl.DateTimeFormat("en", { weekday: "short" }).format(date),
      value: marked.length ? Math.round((present / marked.length) * 100) : 0,
    };
  });
  const activeCount = students.filter((student) => student.status === "Active").length;
  const pendingStudents = students.filter((student) => student.feeStatus === "Pending");
  const pendingAmount = pendingStudents.reduce((total, student) => total + (Number(student.feeAmount) || 0), 0);
  const todayKey = toDateKey(today);
  const todayRecords = students.map((student) => attendance[`${todayKey}:${student.id}`]);
  const presentCount = todayRecords.filter((status) => status === "Present").length;
  const absentCount = todayRecords.filter((status) => status === "Absent").length;
  const attendanceTotal = presentCount + absentCount;
  const attendanceRate = attendanceTotal ? Math.round((presentCount / attendanceTotal) * 100) : 0;
  const weekValues = weeklyBars.filter((bar) => bar.value > 0).map((bar) => bar.value);
  const weeklyAverage = weekValues.length ? Math.round(weekValues.reduce((sum, value) => sum + value, 0) / weekValues.length) : 0;
  const registrations = [...students].sort((a, b) => b.enrolledAt.localeCompare(a.enrolledAt)).slice(0, 5);
  const stats = [
    { label: "Enrolled students", value: students.length, icon: Users, note: "Across all programmes" },
    { label: "Active students", value: activeCount, icon: GraduationCap, note: "Currently attending" },
    { label: "Programmes", value: courses.length, icon: BookOpen, note: "Open for enrollment" },
    { label: "Fees outstanding", value: `Rs ${pendingAmount.toLocaleString("en-PK")}`, icon: CircleDollarSign, note: `${pendingStudents.length} student accounts` },
  ];

  return (
    <div className="dashboard-page">
      <section className="welcome-strip">
        <div className="welcome-copy">
          <span className="welcome-eyebrow">MEHR INSTITUTE <i /> LAHORE CAMPUS</span>
          <h2>Academic overview</h2>
          <p>Enrollment, attendance, and fee activity across your programmes.</p>
        </div>
        <div className="welcome-actions"><span className="welcome-date">{currentDate}</span><Link className="button button-primary" to="/students"><Plus size={16} /> Student directory</Link></div>
      </section>

      <section className="stats-grid" aria-label="Academy statistics">
        {stats.map(({ label, value, icon: Icon, note }) => (
          <article className="stat-card" key={label}>
            <div className="stat-card-top"><p>{label}</p><span className="stat-icon"><Icon size={18} /></span></div>
            <strong>{value}</strong><small>{note}</small>
          </article>
        ))}
      </section>

      <section className="dashboard-grid">
        <article className="panel activity-panel">
          <div className="panel-heading"><div><h2>Attendance by day</h2><p>Present students as a share of those marked</p></div><span className="period-label">LAST 7 DAYS</span></div>
          <div className="activity-summary"><strong>{weeklyAverage}%</strong><span>weekly average attendance</span></div>
          <div className="chart-area" aria-label="Weekly activity bar chart">
            <div className="chart-grid-lines"><span>100%</span><span>75%</span><span>50%</span><span>25%</span><span>0%</span></div>
            <div className="bar-chart">{weeklyBars.map((bar, index) => <div className="bar-column" key={`${bar.day}-${index}`}><div className="bar-track"><span className={`bar-fill ${index === 6 ? "bar-highlight" : ""}`} style={{ height: `${bar.value}%` }} title={`${bar.day}: ${bar.value}%`} /></div><small>{bar.day}</small></div>)}</div>
          </div>
        </article>

        <article className="panel attendance-panel">
          <div className="panel-heading"><div><h2>Today’s attendance</h2><p>{attendanceTotal} of {students.length} students marked</p></div><span className="today-pill"><span /> Today</span></div>
          <div className="attendance-visual">
            <div className="attendance-ring" style={{ "--progress": `${attendanceRate}%` }}><div><strong>{attendanceRate}%</strong><small>attendance</small></div></div>
            <div className="attendance-legend"><div><span className="legend-dot present-dot" /><span>Present</span><strong>{presentCount}</strong></div><div><span className="legend-dot absent-dot" /><span>Absent</span><strong>{absentCount}</strong></div><Link to="/attendance">Open register <ArrowRight size={14} /></Link></div>
          </div>
          <Link className="attendance-foot" to="/attendance"><CalendarCheck2 size={16} /><span>Review today’s register</span><ArrowRight size={14} /></Link>
        </article>
      </section>

      <section className="dashboard-grid bottom-grid">
        <article className="panel registrations-panel">
          <div className="panel-heading"><div><h2>Recent registrations</h2><p>Your newest students, right here</p></div><Link className="text-link" to="/students">View all <ArrowRight size={15} /></Link></div>
          <div className="registration-list">
            {registrations.map((student) => (
              <Link className="registration-row" to={`/students/${student.id}`} key={student.id}>
                <Avatar name={student.name} color={student.avatarColor} />
                <span className="registration-info"><strong>{student.name}</strong><small>{getCourseName(student.courseId, courses)} · {student.city || "Pakistan"}</small></span>
                <span className="registration-date">{formatDate(student.enrolledAt)}</span>
                <span className={`status-badge ${student.status === "Active" ? "status-active" : "status-inactive"}`}>{student.status}</span>
              </Link>
            ))}
            {!registrations.length && <div className="empty-inline">No registrations yet.</div>}
          </div>
        </article>
        <article className="panel courses-panel">
          <div className="panel-heading"><div><h2>Popular courses</h2><p>Enrollment by course</p></div><Link className="text-link" to="/courses">All courses <ArrowRight size={15} /></Link></div>
          <div className="popular-course-list">
            {[...courses].sort((a, b) => students.filter((s) => s.courseId === b.id).length - students.filter((s) => s.courseId === a.id).length).slice(0, 4).map((course, index) => {
              const count = students.filter((student) => student.courseId === course.id).length;
              return <div className="popular-course" key={course.id}><span className={`course-index index-${index + 1}`}>0{index + 1}</span><span className="popular-course-info"><strong>{course.name}</strong><small>{course.instructor}</small></span><span className="course-enrollment"><strong>{count}</strong><small>students</small></span></div>;
            })}
            {!courses.length && <div className="empty-inline">Add your first course to get started.</div>}
          </div>
        </article>
      </section>
    </div>
  );
}
