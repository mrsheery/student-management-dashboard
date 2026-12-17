import { useState } from "react";
import { BookOpen, Clock3, MoreHorizontal, Plus, Users } from "lucide-react";
import { makeId } from "../utils/helpers";
import Modal from "../components/Modal";

const colors = ["blue", "violet", "amber", "rose", "green", "teal"];

function CourseForm({ course, onSave, onClose }) {
  const [form, setForm] = useState(course || { name: "", instructor: "", instructorEmail: "", duration: "" });
  const [error, setError] = useState("");
  const change = (event) => setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  const submit = (event) => {
    event.preventDefault();
    if (!form.name.trim() || !form.instructor.trim() || !form.instructorEmail.trim() || !form.duration.trim()) {
      setError("Please complete all fields.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.instructorEmail.trim())) {
      setError("Enter a valid faculty email address.");
      return;
    }
    onSave({ ...form, name: form.name.trim(), instructor: form.instructor.trim(), instructorEmail: form.instructorEmail.trim(), duration: form.duration.trim(), id: course?.id || makeId("CRS"), color: course?.color || colors[Math.floor(Math.random() * colors.length)] });
  };
  return <Modal title={course ? "Edit course" : "Create a course"} onClose={onClose}><form className="form-stack" onSubmit={submit} noValidate>
    <label>Course name <span className="required">*</span><input name="name" value={form.name} onChange={change} placeholder="e.g. UX Foundations" autoFocus /></label>
    <label>Faculty name <span className="required">*</span><input name="instructor" value={form.instructor} onChange={change} placeholder="e.g. Mahnoor Baloch" /></label>
    <label>Faculty email <span className="required">*</span><input name="instructorEmail" type="email" value={form.instructorEmail || ""} onChange={change} placeholder="name@gmail.com" /></label>
    <label>Duration <span className="required">*</span><input name="duration" value={form.duration} onChange={change} placeholder="e.g. 12 weeks" /></label>
    {error && <p className="form-error" role="alert">{error}</p>}
    <footer className="form-actions"><button className="button button-secondary" type="button" onClick={onClose}>Cancel</button><button className="button button-primary" type="submit">{course ? "Save changes" : "Create course"}</button></footer>
  </form></Modal>;
}

export default function Courses({ courses, setCourses, students, notify }) {
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const saveCourse = (course) => {
    setCourses((current) => editing ? current.map((item) => item.id === course.id ? course : item) : [...current, course]);
    notify(editing ? "Course details updated." : "Course created successfully.");
    setFormOpen(false);
    setEditing(null);
  };
  const deleteCourse = (course) => {
    const enrolled = students.filter((student) => student.courseId === course.id);
    if (enrolled.length) {
      window.alert(`This course has ${enrolled.length} enrolled student${enrolled.length === 1 ? "" : "s"}. Reassign them before deleting the course.`);
      return;
    }
    if (!window.confirm(`Delete ${course.name}? This action cannot be undone.`)) return;
    setCourses((current) => current.filter((item) => item.id !== course.id));
    notify(`${course.name} was deleted.`);
  };

  return (
    <div className="content-page">
      <div className="page-toolbar"><div className="toolbar-copy"><h2>Course library <span className="count-chip">{courses.length}</span></h2><p>Keep your courses organized and see who's learning what.</p></div><button className="button button-primary" type="button" onClick={() => { setEditing(null); setFormOpen(true); }}><Plus size={17} /> Create course</button></div>
      <div className="course-summary-row"><div className="mini-summary"><span className="mini-summary-icon"><BookOpen size={18} /></span><span><strong>{courses.length}</strong><small>Active courses</small></span></div><div className="mini-summary"><span className="mini-summary-icon purple-mini"><Users size={18} /></span><span><strong>{students.length}</strong><small>Enrolled students</small></span></div><div className="mini-summary"><span className="mini-summary-icon green-mini"><Clock3 size={18} /></span><span><strong>{courses.length ? Math.round(students.length / courses.length) : 0}</strong><small>Avg. students per course</small></span></div></div>
      <div className="course-grid">{courses.map((course) => {
        const enrolled = students.filter((student) => student.courseId === course.id);
        const percentage = students.length ? Math.min(100, Math.round((enrolled.length / students.length) * 100)) : 0;
        return <article className="course-card" key={course.id}>
          <div className="course-card-top"><span className={`course-art art-${course.color}`}><BookOpen size={21} /></span><button className="icon-button" type="button" aria-label={`Edit ${course.name}`} onClick={() => { setEditing(course); setFormOpen(true); }}><MoreHorizontal size={20} /></button></div>
          <span className="course-card-id">{course.id}</span><h3>{course.name}</h3><p className="course-instructor">{course.instructor}</p>{course.instructorEmail && <a className="faculty-email" href={`mailto:${course.instructorEmail}`}>{course.instructorEmail}</a>}
          <div className="course-card-details"><span><Clock3 size={15} />{course.duration}</span><span><Users size={15} />{enrolled.length} enrolled</span></div>
          <div className="course-progress-label"><span>Enrollment</span><strong>{percentage}%</strong></div><div className="progress-track"><span className={`progress-${course.color}`} style={{ width: `${percentage}%` }} /></div>
          <div className="course-card-footer"><span>{enrolled.length ? `${enrolled.length} student${enrolled.length === 1 ? "" : "s"} enrolled` : "No students enrolled"}</span><button type="button" onClick={() => deleteCourse(course)}>Delete</button></div>
        </article>;
      })}</div>
      {!courses.length && <div className="empty-state"><div className="empty-icon"><BookOpen size={22} /></div><h3>No courses yet</h3><p>Create a course to start organizing your classes.</p></div>}
      {formOpen && <CourseForm course={editing} onSave={saveCourse} onClose={() => { setFormOpen(false); setEditing(null); }} />}
    </div>
  );
}
