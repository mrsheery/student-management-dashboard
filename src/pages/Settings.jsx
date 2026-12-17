import { useState } from "react";
import { Bell, LockKeyhole, UserRound } from "lucide-react";
import Avatar from "../components/Avatar";

export default function Settings({ settings, setSettings, notify }) {
  const [form, setForm] = useState(settings);
  const [error, setError] = useState("");
  const update = (event) => {
    const { name, value, checked, type } = event.target;
    setForm((current) => ({ ...current, [name]: type === "checkbox" ? checked : value }));
  };
  const save = (event) => {
    event.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.institution.trim()) {
      setError("Name, email, and institution are required.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError("Enter a valid email address.");
      return;
    }
    setSettings({ ...form, name: form.name.trim(), email: form.email.trim(), institution: form.institution.trim() });
    setError("");
    notify("Your settings have been saved.");
  };
  const reset = () => setForm(settings);

  return (
    <div className="content-page settings-page">
      <div className="page-toolbar"><div className="toolbar-copy"><h2>Personal settings</h2><p>Update your details and choose how Classly keeps you in the loop.</p></div></div>
      <div className="settings-layout">
        <aside className="settings-nav"><a className="settings-nav-active" href="#profile"><UserRound size={17} /> Profile</a><a href="#preferences"><Bell size={17} /> Notifications</a><a href="#security"><LockKeyhole size={17} /> Security</a></aside>
        <form className="panel settings-form" onSubmit={save} noValidate>
          <section className="settings-section" id="profile"><div className="settings-section-title"><div><h2>Profile information</h2><p>This information is visible to your workspace team.</p></div></div>
            <div className="profile-edit-row"><Avatar name={form.name} color="blue" size="lg" /><div><strong>{form.name || "Your name"}</strong><small>Workspace administrator</small></div></div>
            <label>Full name<input name="name" value={form.name} onChange={update} placeholder="Your name" /></label>
            <label>Email address<input name="email" type="email" value={form.email} onChange={update} placeholder="you@mehr.edu.pk" /></label>
            <label>Institution name<input name="institution" value={form.institution} onChange={update} placeholder="Your school or institution" /></label>
          </section>
          <section className="settings-section" id="preferences"><div className="settings-section-title"><div><h2>Preferences</h2><p>Choose what updates you’d like to receive.</p></div></div>
            <label className="toggle-row"><span><strong>Product notifications</strong><small>Get important updates about your workspace.</small></span><input type="checkbox" name="notifications" checked={form.notifications} onChange={update} /></label>
            <label className="toggle-row"><span><strong>Weekly summary</strong><small>Receive a weekly email with your academy’s highlights.</small></span><input type="checkbox" name="weeklyReport" checked={form.weeklyReport} onChange={update} /></label>
          </section>
          <section className="settings-section security-section" id="security"><div className="settings-section-title"><div><h2>Security</h2><p>Keep your account safe and up to date.</p></div></div><div className="security-info"><span><LockKeyhole size={18} /></span><div><strong>Password</strong><small>Your password is managed securely by your account provider.</small></div><button type="button" onClick={() => notify("Password management is not connected in this demo.")}>Manage</button></div></section>
          {error && <p className="form-error settings-error" role="alert">{error}</p>}
          <footer className="settings-footer"><button type="button" className="button button-secondary" onClick={reset}>Cancel</button><button type="submit" className="button button-primary">Save changes</button></footer>
        </form>
      </div>
    </div>
  );
}
