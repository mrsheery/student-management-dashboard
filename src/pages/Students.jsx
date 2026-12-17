import { useMemo, useState } from "react";
import { ArrowDown, ArrowUpDown, MoreHorizontal, Plus, Search, SlidersHorizontal, UserRoundX } from "lucide-react";
import { Link } from "react-router-dom";
import Avatar from "../components/Avatar";
import StudentForm from "../components/StudentForm";
import { formatDate, getCourseName } from "../utils/helpers";

export default function Students({ students, setStudents, courses, notify }) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All students");
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const filtered = useMemo(() => students.filter((student) => {
    const query = search.trim().toLowerCase();
    const matchesQuery = !query || [student.name, student.id, student.email, getCourseName(student.courseId, courses)].some((value) => value.toLowerCase().includes(query));
    const matchesStatus = statusFilter === "All students" || student.status === statusFilter;
    return matchesQuery && matchesStatus;
  }), [students, search, statusFilter, courses]);

  const saveStudent = (student) => {
    setStudents((current) => editing ? current.map((item) => item.id === student.id ? student : item) : [student, ...current]);
    notify(editing ? "Student details updated." : "Student added successfully.");
    setShowForm(false);
    setEditing(null);
  };
  const editStudent = (student) => { setEditing(student); setShowForm(true); };
  const deleteStudent = (student) => {
    if (!window.confirm(`Delete ${student.name}? This action cannot be undone.`)) return;
    setStudents((current) => current.filter((item) => item.id !== student.id));
    notify(`${student.name} was removed.`);
  };

  return (
    <div className="content-page">
      <div className="page-toolbar">
        <div className="toolbar-copy"><h2>All students <span className="count-chip">{students.length}</span></h2><p>A directory of everyone enrolled at your academy.</p></div>
        <button className="button button-primary" type="button" onClick={() => { setEditing(null); setShowForm(true); }}><Plus size={17} /> Add student</button>
      </div>
      <section className="panel table-panel">
        <div className="table-controls">
          <label className="table-search"><Search size={17} /><input data-global-search value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search students..." aria-label="Search students" /></label>
          <div className="table-control-right"><label className="filter-select"><SlidersHorizontal size={16} /><select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)} aria-label="Filter by status"><option>All students</option><option>Active</option><option>Inactive</option></select></label><button className="button button-secondary export-button" type="button" onClick={() => {
            const csv = ["ID,Name,Email,Phone,City,Guardian,Guardian phone,Course,Enrollment date,Status,Fee status,Fee amount (PKR)", ...filtered.map((student) => [student.id, student.name, student.email, student.phone, student.city, student.guardianName, student.guardianPhone, getCourseName(student.courseId, courses), student.enrolledAt, student.status, student.feeStatus, student.feeAmount].map((cell) => `"${String(cell ?? "").replace(/"/g, '""')}"`).join(","))].join("\n");
            const link = document.createElement("a");
            link.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
            link.download = "students.csv";
            link.click();
            URL.revokeObjectURL(link.href);
            notify("Student list exported.");
          }}><ArrowDown size={16} /> Export</button></div>
        </div>
        <div className="table-scroll"><table className="data-table">
          <thead><tr><th><span>Student <ArrowUpDown size={13} /></span></th><th>Student ID</th><th>City</th><th>Programme</th><th>Enrolled</th><th>Status</th><th>Fees</th><th aria-label="Actions" /></tr></thead>
          <tbody>{filtered.map((student) => (
            <tr key={student.id}>
              <td><Link to={`/students/${student.id}`} className="student-cell"><Avatar name={student.name} color={student.avatarColor} /><span><strong>{student.name}</strong><small>{student.email}</small></span></Link></td>
              <td><span className="mono-id">{student.id}</span></td><td>{student.city || "—"}</td><td>{getCourseName(student.courseId, courses)}</td><td>{formatDate(student.enrolledAt)}</td>
              <td><span className={`status-badge ${student.status === "Active" ? "status-active" : "status-inactive"}`}><i />{student.status}</span></td>
              <td><span className={`fee-status ${student.feeStatus === "Paid" ? "fee-paid" : "fee-pending"}`}>{student.feeStatus}</span></td>
              <td><div className="row-actions"><button className="icon-button" type="button" onClick={() => editStudent(student)} aria-label={`Edit ${student.name}`}><MoreHorizontal size={19} /></button><button className="icon-button delete-action" type="button" onClick={() => deleteStudent(student)} aria-label={`Delete ${student.name}`}><UserRoundX size={17} /></button></div></td>
            </tr>
          ))}</tbody>
        </table></div>
        {!filtered.length && <div className="empty-state table-empty"><div className="empty-icon"><Search size={22} /></div><h3>No students found</h3><p>Try changing your search or filters.</p></div>}
        <div className="table-footer"><span>Showing <strong>{filtered.length ? 1 : 0}–{filtered.length}</strong> of <strong>{students.length}</strong> students</span><span className="pagination"><button type="button" disabled aria-label="Previous page">‹</button><button className="page-current" type="button">1</button><button type="button" disabled aria-label="Next page">›</button></span></div>
      </section>
      {showForm && <StudentForm student={editing} courses={courses} students={students} onSave={saveStudent} onClose={() => { setShowForm(false); setEditing(null); }} />}
    </div>
  );
}
