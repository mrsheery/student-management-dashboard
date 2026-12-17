import { ArrowLeft, BookOpen, CalendarDays, CheckCircle2, Clock3, Mail, MapPin, Phone, UserRound, Users } from "lucide-react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Avatar from "../components/Avatar";
import { formatDate, getCourseName } from "../utils/helpers";

export default function StudentProfile({ students, courses, attendance }) {
  const { studentId } = useParams();
  const navigate = useNavigate();
  const student = students.find((item) => item.id === studentId);
  if (!student) return <div className="empty-state"><div className="empty-icon"><UserRound size={22} /></div><h3>Student not found</h3><p>This student may have been removed.</p><Link className="button button-primary" to="/students">Back to students</Link></div>;

  const course = courses.find((item) => item.id === student.courseId);
  const records = Object.entries(attendance).filter(([key]) => key.endsWith(`:${student.id}`));
  const marked = records.filter(([, status]) => status === "Present" || status === "Absent");
  const present = marked.filter(([, status]) => status === "Present").length;
  const rate = marked.length ? Math.round(present / marked.length * 100) : 0;

  return (
    <div className="content-page profile-page">
      <button className="back-link" type="button" onClick={() => navigate(-1)}><ArrowLeft size={16} /> Back to students</button>
      <section className="panel profile-hero"><div className="profile-hero-main"><Avatar name={student.name} color={student.avatarColor} size="xl" /><div><span className="student-id-tag">{student.id}</span><h2>{student.name}</h2><span className={`status-badge ${student.status === "Active" ? "status-active" : "status-inactive"}`}><i />{student.status}</span></div></div><button className="button button-secondary" type="button" onClick={() => window.print()}>Print profile</button></section>
      <div className="profile-detail-grid">
        <section className="panel profile-details"><div className="panel-heading"><div><h2>Student information</h2><p>Contact details and enrollment</p></div></div><div className="detail-list">
          <div className="detail-item"><span className="detail-icon"><Mail size={17} /></span><div><small>Email address</small><a href={`mailto:${student.email}`}>{student.email}</a></div></div>
          <div className="detail-item"><span className="detail-icon"><Phone size={17} /></span><div><small>Phone number</small><a href={`tel:${student.phone}`}>{student.phone}</a></div></div>
          <div className="detail-item"><span className="detail-icon"><MapPin size={17} /></span><div><small>City</small><strong>{student.city || "—"}, Pakistan</strong></div></div>
          <div className="detail-item"><span className="detail-icon"><Users size={17} /></span><div><small>Parent / guardian</small><strong>{student.guardianName || "Not provided"}</strong></div></div>
          {student.guardianPhone && <div className="detail-item"><span className="detail-icon"><Phone size={17} /></span><div><small>Guardian contact</small><a href={`tel:${student.guardianPhone}`}>{student.guardianPhone}</a></div></div>}
          <div className="detail-item"><span className="detail-icon"><BookOpen size={17} /></span><div><small>Enrolled course</small><strong>{getCourseName(student.courseId, courses)}</strong></div></div>
          <div className="detail-item"><span className="detail-icon"><CalendarDays size={17} /></span><div><small>Enrollment date</small><strong>{formatDate(student.enrolledAt)}</strong></div></div>
          <div className="detail-item"><span className="detail-icon"><CheckCircle2 size={17} /></span><div><small>Current term fee</small><span className={`fee-status ${student.feeStatus === "Paid" ? "fee-paid" : "fee-pending"}`}>{student.feeStatus} · Rs {Number(student.feeAmount || 0).toLocaleString("en-PK")}</span></div></div>
        </div></section>
        <section className="panel profile-course-panel"><div className="panel-heading"><div><h2>Programme overview</h2><p>Current learning path</p></div></div>{course ? <><div className={`profile-course-art art-${course.color}`}><BookOpen size={24} /></div><span className="course-card-id">{course.id}</span><h3>{course.name}</h3><p className="course-instructor">Faculty · {course.instructor}</p>{course.instructorEmail && <a className="faculty-email" href={`mailto:${course.instructorEmail}`}>{course.instructorEmail}</a>}<div className="course-card-details"><span><Clock3 size={15} />{course.duration}</span></div></> : <p>No course currently assigned.</p>}<div className="student-attendance-summary"><span>Attendance rate</span><strong>{rate}%</strong><div className="progress-track"><span className="progress-blue" style={{ width: `${rate}%` }} /></div><small>{present} of {marked.length} marked classes attended</small></div></section>
      </div>
    </div>
  );
}
