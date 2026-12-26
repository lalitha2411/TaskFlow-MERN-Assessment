import { CalendarDays, Check, Pencil, Trash2 } from "lucide-react";

export default function TaskCard({ task, onEdit, onDelete, onStatus }) {
  const overdue = task.dueDate && new Date(task.dueDate) < new Date(new Date().toDateString()) && task.status !== "Completed";
  return <article className="task-card">
    <div className="task-top"><span className={`priority priority-${task.priority.toLowerCase()}`}>{task.priority} priority</span><div className="task-actions"><button className="icon-btn" title="Edit task" onClick={() => onEdit(task)}><Pencil size={16}/></button><button className="icon-btn danger-hover" title="Delete task" onClick={() => onDelete(task)}><Trash2 size={16}/></button></div></div>
    <h3>{task.title}</h3>
    {task.description && <p className="task-description">{task.description}</p>}
    <div className="task-bottom"><span className={`status status-${task.status.toLowerCase().replace(" ", "-")}`}>{task.status}</span>
      {task.dueDate && <span className={`due-date ${overdue ? "overdue" : ""}`}><CalendarDays size={14}/>{new Date(task.dueDate).toLocaleDateString()}</span>}
    </div>
    <div className="task-footer"><label className="status-select-label">Update status</label><select aria-label="Update task status" value={task.status} onChange={(e) => onStatus(task._id, e.target.value)}><option>Pending</option><option>In Progress</option><option>Completed</option></select>{task.status !== "Completed" && <button className="complete-btn" onClick={() => onStatus(task._id, "Completed")}><Check size={15}/> Complete</button>}</div>
  </article>;
}