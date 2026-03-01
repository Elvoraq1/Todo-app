import { useState, useEffect } from "react"

type Task = {
  text: string
  done: boolean
}

export default function App() {
  const [task, setTask] = useState("")
  const [tasks, setTasks] = useState<Task[]>([])
  const [filter, setFilter] = useState<"all" | "active" | "done">("all")
  const [search, setSearch] = useState("")

  // load from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("tasks")
    if (saved) setTasks(JSON.parse(saved))
  }, [])

  // save to localStorage
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks))
  }, [tasks])

  const addTask = () => {
    if (!task.trim()) return
    setTasks([...tasks, { text: task, done: false }])
    setTask("")
  }

  const deleteTask = (index: number) => {
    setTasks(tasks.filter((_, i) => i !== index))
  }

  const toggleTask = (index: number) => {
    const updated = [...tasks]
    updated[index].done = !updated[index].done
    setTasks(updated)
  }

  const filteredTasks = tasks
    .filter(t => {
      if (filter === "active") return !t.done
      if (filter === "done") return t.done
      return true
    })
    .filter(t => t.text.toLowerCase().includes(search.toLowerCase()))

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0f172a",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      color: "white",
      fontFamily: "Arial"
    }}>

      <div style={{
        background: "#111827",
        padding: "25px",
        borderRadius: "14px",
        width: "340px",
        boxShadow: "0 10px 30px rgba(0,0,0,0.4)"
      }}>

        <h2 style={{ textAlign: "center" }}>TC-Todo-app 🚀</h2>

        {/* Add task */}
        <div style={{ display: "flex", gap: "8px", marginTop: "10px" }}>
          <input
            value={task}
            onChange={(e) => setTask(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addTask()}
            placeholder="Add a task..."
            style={{ padding: "8px", flex: 1 }}
          />
          <button onClick={addTask} style={{ background: "#22c55e", color: "white", padding: "8px 12px", borderRadius: "6px" }}>Add</button>
        </div>

        {/* Search */}
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search tasks..."
          style={{ marginTop: "10px", padding: "8px", width: "100%" }}
        />

        {/* Filters */}
        <div style={{ display: "flex", gap: "6px", marginTop: "12px" }}>
          <button onClick={() => setFilter("all")} style={{ flex: 1 }}>ALL</button>
          <button onClick={() => setFilter("active")} style={{ flex: 1 }}>ACTIVE</button>
          <button onClick={() => setFilter("done")} style={{ flex: 1 }}>DONE</button>
        </div>

        {/* List */}
        <ul style={{ listStyle: "none", padding: 0, marginTop: "15px" }}>
          {filteredTasks.map((t, index) => (
            <li key={index} style={{
              background: "#1f2937",
              padding: "10px",
              borderRadius: "8px",
              marginBottom: "8px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center"
            }}>
              <div>
                <input type="checkbox" checked={t.done} onChange={() => toggleTask(index)} />
                <span style={{ marginLeft: "8px", textDecoration: t.done ? "line-through" : "none" }}>
                  {t.text}
                </span>
              </div>
              <button onClick={() => deleteTask(index)} style={{ color: "red" }}>✖</button>
            </li>
          ))}
        </ul>

      </div>
    </div>
  )
}



