import { useState } from "react";
import { makeId } from "../utils/helpers";
import Modal from "./Modal";

const blankStudent = { name: "", email: "", phone: "", city: "", guardianName: "", guardianPhone: "", courseId: "", status: "Active", feeStatus: "Paid", feeAmount: 15000 };

export default function StudentForm({ student, courses, students, onSave, onClose }) {
  const [form, setForm] = useState(student || blankStudent);
  const [error, setError] = useState("");

  const update = (event) => setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  const submit = (event) => {
    event.preventDefault();
    const duplicateEmail = students.some((item) => item.email.toLowerCase() === form.email.trim().toLowerCase() && item.id !== student?.id);
    if (!form.name.trim() || !form.email.trim() || !form.phone.trim() || !form.courseId) {
      setError("Please complete all required fields.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError("Enter a valid email address.");
      return;
    }
    if (duplicateEmail) {
      setError("A student with this email address already exists.");
      return;
    }
    onSave({
      ...form,
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      city: form.city.trim(),
      guardianName: form.guardianName.trim(),
      guardianPhone: form.guardianPhone.trim(),
      feeAmount: Number(form.feeAmount) || 15000,
      id: student?.id || makeId("STU"),
      enrolledAt: student?.enrolledAt || new Date().toISOString().slice(0, 10),
      avatarColor: student?.avatarColor || "blue",
    });
  };

  return (
    <Modal title={student ? "Edit student" : "Add a student"} onClose={onClose}>
      <form className="form-stack" onSubmit={submit} noValidate>
        <label>Full name <span className="required">*</span><input name="name" value={form.name} onChange={update} placeholder="e.g. Ayesha Khan" autoFocus /></label>
        <label>Email address <span className="required">*</span><input name="email" type="email" value={form.email} onChange={update} placeholder="name@gmail.com" /></label>
        <div className="form-row">
          <label>Phone number <span className="required">*</span><input name="phone" type="tel" value={form.phone} onChange={update} placeholder="+92 300 1234567" /></label>
          <label>City<input name="city" value={form.city || ""} onChange={update} placeholder="City" /></label>
        </div>
        <label>Course <span className="required">*</span>
          <select name="courseId" value={form.courseId} onChange={update}>
            <option value="">Select a course</option>
            {courses.map((course) => <option key={course.id} value={course.id}>{course.name}</option>)}
          </select>
        </label>
        <div className="form-row">
          <label>Guardian name<input name="guardianName" value={form.guardianName || ""} onChange={update} placeholder="Parent or guardian" /></label>
          <label>Guardian phone<input name="guardianPhone" type="tel" value={form.guardianPhone || ""} onChange={update} placeholder="+92 300 1234567" /></label>
        </div>
        <div className="form-row">
          <label>Status<select name="status" value={form.status} onChange={update}><option>Active</option><option>Inactive</option></select></label>
          <label>Fee status<select name="feeStatus" value={form.feeStatus} onChange={update}><option>Paid</option><option>Pending</option></select></label>
        </div>
        {error && <p className="form-error" role="alert">{error}</p>}
        <footer className="form-actions"><button className="button button-secondary" type="button" onClick={onClose}>Cancel</button><button className="button button-primary" type="submit">{student ? "Save changes" : "Add student"}</button></footer>
      </form>
    </Modal>
  );
}
