import { useCallback, useEffect, useMemo, useState } from "react";
import { Activity, CheckCircle2, CircleDashed, ClipboardList, ListTodo, Plus, Search, SlidersHorizontal, Sun, Moon, RefreshCw } from "lucide-react";
import TaskCard from "./components/TaskCard.jsx";
import TaskForm from "./components/TaskForm.jsx";
import { taskService } from "./services/taskService.js";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [priority, setPriority] = useState("All");
  const [modal, setModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [dark, setDark] = useState(() => localStorage.getItem("taskflow-theme") === "dark");

  const loadTasks = useCallback(async () => {
    setLoading(true); setError("");
    try { const data = await taskService.list({ search, status, priority }); setTasks(data.tasks); }
    catch (err) { setError(err.message); }
    finally { setLoading(false); }
  }, [search, status, priority]);

  useEffect(() => { const timer = setTimeout(loadTasks, 250); return () => clearTimeout(timer); }, [loadTasks]);
  useEffect(() => { document.documentElement.dataset.theme = dark ? "dark" : "light"; localStorage.setItem("taskflow-theme", dark ? "dark" : "light"); }, [dark]);

  const stats = useMemo(() => ({
    total: tasks.length,
    completed: tasks.filter(t => t.status === "Completed").length,
    progress: tasks.filter(t => t.status === "In Progress").length,
    pending: tasks.filter(t => t.status === "Pending").length
  }), [tasks]);

  async function saveTask(values) {
    if (editing) await taskService.update(editing._id, values);
    else await taskService.create(values);
    setEditing(null); setNotice(editing ? "Task updated successfully." : "Task created successfully.");
    await loadTasks();
  }
  async function deleteTask(task) {
    if (!window.confirm(`Delete "${task.title}"? This cannot be undone.`)) return;
    try { await taskService.remove(task._id); setNotice("Task deleted."); await loadTasks(); }
    catch (err) { setError(err.message); }
  }
  async function changeStatus(id, nextStatus) {
    try { await taskService.update(id, { status: nextStatus }); await loadTasks(); }
    catch (err) { setError(err.message); }
  }
  function openEdit(task) { setEditing(task); setModal(true); }
  function openCreate() { setEditing(null); setModal(true); }

  return <main className="app-shell">
    <aside className="sidebar"><div className="brand"><div className="brand-mark"><ListTodo size={22}/></div><span>taskflow</span></div><div className="side-label">WORKSPACE</div><div className="nav-item active"><ClipboardList size={18}/> My tasks</div><div className="sidebar-note"><div className="note-icon"><Activity size={17}/></div><strong>Stay on track</strong><p>Small steps every day lead to big results.</p></div><div className="sidebar-bottom">TaskFlow · MERN Assessment</div></aside>
    <section className="main-area">
      <header className="topbar"><div><span className="eyebrow">PERSONAL WORKSPACE</span><div className="welcome">Good work starts with a plan.</div></div><button className="theme-btn" onClick={() => setDark(!dark)} title="Toggle theme">{dark ? <Sun size={18}/> : <Moon size={18}/>}<span>{dark ? "Light mode" : "Dark mode"}</span></button></header>
      <div className="content">
        <div className="page-heading"><div><span className="eyebrow">OVERVIEW</span><h1>My tasks</h1><p>Organize your work and make progress one task at a time.</p></div><button className="btn btn-primary" onClick={openCreate}><Plus size={18}/> Add new task</button></div>
        <div className="stats-grid">
          <Stat icon={<ClipboardList/>} label="Total tasks" value={stats.total} tone="blue"/>
          <Stat icon={<CircleDashed/>} label="Pending" value={stats.pending} tone="amber"/>
          <Stat icon={<Activity/>} label="In progress" value={stats.progress} tone="violet"/>
          <Stat icon={<CheckCircle2/>} label="Completed" value={stats.completed} tone="green"/>
        </div>
        <section className="tasks-section">
          <div className="section-heading"><div><h2>Your task list</h2><p>Manage and track your tasks.</p></div><button className="refresh-btn" onClick={loadTasks}><RefreshCw size={15}/> Refresh</button></div>
          <div className="toolbar"><div className="search-box"><Search size={17}/><input placeholder="Search tasks..." value={search} onChange={e => setSearch(e.target.value)}/></div><div className="filter-control"><SlidersHorizontal size={16}/><select aria-label="Filter by status" value={status} onChange={e => setStatus(e.target.value)}><option>All</option><option>Pending</option><option>In Progress</option><option>Completed</option></select></div><div className="filter-control"><select aria-label="Filter by priority" value={priority} onChange={e => setPriority(e.target.value)}><option>All</option><option>Low</option><option>Medium</option><option>High</option></select></div></div>
          {notice && <div className="notice" onClick={() => setNotice("")}>{notice} <span>×</span></div>}
          {error && <div className="error-banner">{error}<button onClick={loadTasks}>Retry</button></div>}
          {loading ? <div className="empty-state">Loading tasks...</div> : tasks.length ? <div className="task-grid">{tasks.map(task => <TaskCard key={task._id} task={task} onEdit={openEdit} onDelete={deleteTask} onStatus={changeStatus}/>)}</div> : <div className="empty-state"><div className="empty-icon"><ListTodo size={25}/></div><h3>No tasks found</h3><p>{search || status !== "All" || priority !== "All" ? "Try changing your search or filters." : "Create your first task to get started."}</p>{!search && status === "All" && priority === "All" && <button className="btn btn-primary" onClick={openCreate}><Plus size={17}/> Create your first task</button>}</div>}
        </section>
        <footer className="footer">Built with React, Express, Node.js and MongoDB <span>·</span> TaskFlow</footer>
      </div>
    </section>
    {modal && <TaskForm initialTask={editing} onClose={() => {setModal(false);setEditing(null);}} onSave={saveTask}/>}
  </main>;
}

function Stat({ icon, label, value, tone }) {
  return <div className="stat-card"><div className={`stat-icon ${tone}`}>{icon}</div><div><span>{label}</span><strong>{value}</strong></div></div>;
}