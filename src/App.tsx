import { useState, useEffect } from "react"

type Task = {
  text: string
  done: boolean
}

type Filter = "all" | "active" | "done"

function App() {
  const [task, setTask] = useState("")
  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem("tasks")
    return saved ? JSON.parse(saved) : []
  })

  const [filter, setFilter] = useState<Filter>("all")
  const [editingIndex, setEditingIndex] = useState<number | null>(null)
  const [editingText, setEditingText] = useState("")

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks))
  }, [tasks])

  const filteredTasks = tasks.filter(t => {
    if (filter === "active") return !t.done
    if (filter === "done") return t.done
    return true
  })

  const remaining = tasks.filter(t => !t.done).length

  const clearCompleted = () => {
    setTasks(tasks.filter(t => !t.done))
  }

  const addTask = () => {
    if (!task.trim()) return
    setTasks([...tasks, { text: task, done: false }])
    setTask("")
  }

  const toggleTask = (index: number) => {
    const updated = [...tasks]
    updated[index].done = !updated[index].done
    setTasks(updated)
  }

  const deleteTask = (index: number) => {
    setTasks(tasks.filter((_, i) => i !== index))
  }

  const startEditing = (index: number, text: string) => {
    setEditingIndex(index)
    setEditingText(text)
  }

  const saveEdit = (index: number) => {
    const updated = [...tasks]
    updated[index].text = editingText
    setTasks(updated)
    setEditingIndex(null)
  }

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0f172a",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "Arial"
    }}>
      <div style={{
        width: "380px",
        background: "#111827",
        padding: "25px",
        borderRadius: "16px",
        boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
        color: "white"
      }}>

        <h1 style={{ textAlign: "center", marginBottom: "20px" }}>
          My Tasks ✍️
        </h1>

        <div style={{ display: "flex", gap: "8px" }}>
          <input
            value={task}
            onChange={(e) => setTask(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addTask()}
            placeholder="Add a task..."
            style={{ flex: 1, padding: "10px", borderRadius: "8px", border: "none", outline: "none" }}
          />
          <button onClick={addTask} style={{ background: "#22c55e", border: "none", padding: "10px 14px", borderRadius: "8px", color: "white", cursor: "pointer" }}>
            Add
          </button>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", marginTop: "15px" }}>
          {["all","active","done"].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f as Filter)}
              style={{
                flex:1,
                margin:"2px",
                padding:"6px",
                borderRadius:"6px",
                border:"none",
                cursor:"pointer",
                background: filter===f ? "#22c55e" : "#374151",
                color:"white"
              }}
            >
              {f.toUpperCase()}
            </button>
          ))}
        </div>

        <ul style={{ listStyle: "none", padding: 0, marginTop: "20px" }}>
          {filteredTasks.map((t, index) => (
            <li key={index} style={{
              background: "#1f2937",
              padding: "10px",
              borderRadius: "10px",
              marginTop: "10px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between"
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <input type="checkbox" checked={t.done} onChange={() => toggleTask(index)} />

                {editingIndex === index ? (
                  <input value={editingText} onChange={(e) => setEditingText(e.target.value)} onBlur={() => saveEdit(index)} autoFocus style={{ padding: "4px", borderRadius: "6px", border: "none" }} />
                ) : (
                  <span onDoubleClick={() => startEditing(index, t.text)} style={{ textDecoration: t.done ? "line-through" : "none", cursor: "pointer" }}>
                    {t.text}
                  </span>
                )}
              </div>

              <button onClick={() => deleteTask(index)} style={{ background: "transparent", border: "none", color: "#ef4444", fontSize: "18px", cursor: "pointer" }}>
                ✕
              </button>
            </li>
          ))}
        </ul>

        <div style={{
          display:"flex",
          justifyContent:"space-between",
          alignItems:"center",
          marginTop:"15px",
          fontSize:"14px",
          color:"#9ca3af"
        }}>
          <span>{remaining} tasks left</span>
          <button
            onClick={clearCompleted}
            style={{
              background:"transparent",
              border:"none",
              color:"#f87171",
              cursor:"pointer"
            }}
          >
            Clear completed
          </button>
        </div>

      </div>
    </div>
  )
}

export default App