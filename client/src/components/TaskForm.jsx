import { useEffect, useState } from "react";
import { X } from "lucide-react";

const blank = { title: "", description: "", status: "Pending", priority: "Medium", dueDate: "" };

export default function TaskForm({ initialTask, onClose, onSave }) {
  const [form, setForm] = useState(blank);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (initialTask) setForm({
      title: initialTask.title || "", description: initialTask.description || "",
      status: initialTask.status || "Pending", priority: initialTask.priority || "Medium",
      dueDate: initialTask.dueDate ? new Date(initialTask.dueDate).toISOString().slice(0, 10) : ""
    });
    else setForm(blank);
  }, [initialTask]);

  const change = (event) => setForm({ ...form, [event.target.name]: event.target.value });
  async function submit(event) {
    event.preventDefault();
    if (!form.title.trim()) return setError("Please enter a task title.");
    setError(""); setSaving(true);
    try { await onSave({ ...form, title: form.title.trim(), dueDate: form.dueDate || null }); onClose(); }
    catch (err) { setError(err.message); }
    finally { setSaving(false); }
  }

  return <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
    <form className="modal" onSubmit={submit}>
      <div className="modal-head"><div><span className="eyebrow">{initialTask ? "UPDATE TASK" : "NEW TASK"}</span><h2>{initialTask ? "Edit task" : "Create a task"}</h2></div><button type="button" className="icon-btn" onClick={onClose}><X size={19}/></button></div>
      <label>Task title<input name="title" value={form.title} onChange={change} maxLength="120" placeholder="e.g. Prepare project documentation" autoFocus required /></label>
      <label>Description<textarea name="description" value={form.description} onChange={change} maxLength="1000" rows="3" placeholder="Add a few details..." /></label>
      <div className="form-grid">
        <label>Status<select name="status" value={form.status} onChange={change}><option>Pending</option><option>In Progress</option><option>Completed</option></select></label>
        <label>Priority<select name="priority" value={form.priority} onChange={change}><option>Low</option><option>Medium</option><option>High</option></select></label>
      </div>
      <label>Due date<input type="date" name="dueDate" value={form.dueDate} onChange={change}/></label>
      {error && <p className="form-error">{error}</p>}
      <div className="modal-actions"><button type="button" className="btn btn-ghost" onClick={onClose}>Cancel</button><button className="btn btn-primary" disabled={saving}>{saving ? "Saving..." : initialTask ? "Save changes" : "Create task"}</button></div>
    </form>
  </div>;
}