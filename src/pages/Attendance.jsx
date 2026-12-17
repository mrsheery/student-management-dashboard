import { useMemo, useState } from "react";
import { CalendarDays, Check, CheckCheck, CircleX, Search, Users } from "lucide-react";
import Avatar from "../components/Avatar";
import { formatDate } from "../utils/helpers";

export default function Attendance({ students, attendance, setAttendance, notify }) {
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [search, setSearch] = useState("");
  const visible = useMemo(() => students.filter((student) => student.name.toLowerCase().includes(search.toLowerCase()) || student.id.toLowerCase().includes(search.toLowerCase())), [students, search]);
  const todayKey = (id) => `${date}:${id}`;
  const present = students.filter((student) => attendance[todayKey(student.id)] === "Present").length;
  const absent = students.filter((student) => attendance[todayKey(student.id)] === "Absent").length;
  const unmarked = students.length - present - absent;
  const mark = (studentId, status) => setAttendance((current) => ({ ...current, [todayKey(studentId)]: status }));

  return (
    <div className="content-page">
      <div className="page-toolbar"><div className="toolbar-copy"><h2>Daily attendance</h2><p>Mark attendance and keep a reliable record of every class.</p></div><label className="date-picker"><CalendarDays size={17} /><input type="date" value={date} onChange={(event) => setDate(event.target.value)} aria-label="Attendance date" /></label></div>
      <div className="attendance-stats"><div className="attendance-stat"><span className="attendance-stat-icon is-present"><Check size={18} /></span><div><strong>{present}</strong><small>Present</small></div></div><div className="attendance-stat"><span className="attendance-stat-icon is-absent"><CircleX size={18} /></span><div><strong>{absent}</strong><small>Absent</small></div></div><div className="attendance-stat"><span className="attendance-stat-icon is-unmarked"><Users size={18} /></span><div><strong>{unmarked}</strong><small>Not marked</small></div></div><div className="attendance-stat attendance-rate-stat"><span className="attendance-stat-icon is-rate"><CheckCheck size={18} /></span><div><strong>{present + absent ? Math.round(present / (present + absent) * 100) : 0}%</strong><small>Attendance rate</small></div></div></div>
      <section className="panel attendance-table-panel">
        <div className="attendance-panel-head"><div><h2>Student register</h2><p>{formatDate(date)} <span>·</span> {students.length} students</p></div><label className="table-search attendance-search"><Search size={17} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Find a student..." aria-label="Find a student" /></label></div>
        <div className="table-scroll"><table className="data-table attendance-table"><thead><tr><th>Student</th><th>Student ID</th><th>Current status</th><th className="attendance-actions-head">Mark attendance</th></tr></thead><tbody>
          {visible.map((student) => {
            const status = attendance[todayKey(student.id)];
            return <tr key={student.id}><td><span className="student-cell"><Avatar name={student.name} color={student.avatarColor} /><span><strong>{student.name}</strong><small>{student.email}</small></span></span></td><td><span className="mono-id">{student.id}</span></td><td>{status ? <span className={`attendance-status ${status === "Present" ? "att-status-present" : "att-status-absent"}`}><i />{status}</span> : <span className="not-marked">Not marked</span>}</td><td className="attendance-actions"><button className={`mark-button mark-present ${status === "Present" ? "mark-selected" : ""}`} type="button" onClick={() => mark(student.id, "Present")}><Check size={15} /> Present</button><button className={`mark-button mark-absent ${status === "Absent" ? "mark-selected" : ""}`} type="button" onClick={() => mark(student.id, "Absent")}><CircleX size={15} /> Absent</button></td></tr>;
          })}
        </tbody></table></div>
        {!visible.length && <div className="empty-inline attendance-empty">No students match your search.</div>}
        <div className="attendance-table-footer"><span>{present + absent} of {students.length} marked</span><button className="button button-secondary" type="button" onClick={() => {
          if (!students.length) return;
          setAttendance((current) => students.reduce((next, student) => ({ ...next, [todayKey(student.id)]: current[todayKey(student.id)] || "Present" }), current));
          notify("Remaining students marked present.");
        }}>Mark remaining present</button></div>
      </section>
    </div>
  );
}
