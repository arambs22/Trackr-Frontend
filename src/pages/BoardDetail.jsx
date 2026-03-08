import { useEffect, useState } from "react"
import { getLists, createList, getTasks, createTask } from "../services/api"

function BoardDetail({ token, board, goBack }) {
  const [lists, setLists] = useState([])
  const [listName, setListName] = useState("")
  const [tasksByList, setTasksByList] = useState({})
  const [taskInputs, setTaskInputs] = useState({})

  async function loadLists() {
    try {
      const data = await getLists(token, board.id)
      setLists(data)

      const tasksMap = {}

      for (const list of data) {
        const tasks = await getTasks(token, board.id, list.id)
        tasksMap[list.id] = tasks
      }

      setTasksByList(tasksMap)
    } catch (error) {
      console.error(error)
      alert("Could not load lists")
    }
  }

  useEffect(() => {
    loadLists()
  }, [board.id])

  async function handleCreateList() {
    if (!listName.trim()) return

    try {
      await createList(token, board.id, listName, lists.length)
      setListName("")
      loadLists()
    } catch (error) {
      console.error(error)
      alert("Could not create list")
    }
  }

  async function handleCreateTask(listId) {
    const input = taskInputs[listId]

    if (!input || !input.title?.trim()) return

    try {
      const currentTasks = tasksByList[listId] || []

      await createTask(
        token,
        board.id,
        listId,
        input.title,
        input.description || "",
        currentTasks.length
      )

      setTaskInputs((prev) => ({
        ...prev,
        [listId]: { title: "", description: "" }
      }))

      loadLists()
    } catch (error) {
      console.error(error)
      alert("Could not create task")
    }
  }

  function handleTaskInputChange(listId, field, value) {
    setTaskInputs((prev) => ({
      ...prev,
      [listId]: {
        ...prev[listId],
        [field]: value
      }
    }))
  }

  return (
    <div style={{ padding: "20px" }}>
      <button onClick={goBack}>Back</button>

      <h2>{board.name}</h2>

      <div style={{ marginBottom: "20px" }}>
        <input
          placeholder="New list name"
          value={listName}
          onChange={(e) => setListName(e.target.value)}
        />
        <button onClick={handleCreateList}>Create List</button>
      </div>

      <div
        style={{
          display: "flex",
          gap: "16px",
          alignItems: "flex-start",
          overflowX: "auto"
        }}
      >
        {lists.map((list) => (
          <div
            key={list.id}
            style={{
              minWidth: "280px",
              background: "#f4f5f7",
              padding: "12px",
              borderRadius: "10px"
            }}
          >
            <h3>{list.name}</h3>

            <div style={{ marginBottom: "12px" }}>
              <input
                placeholder="Task title"
                value={taskInputs[list.id]?.title || ""}
                onChange={(e) =>
                  handleTaskInputChange(list.id, "title", e.target.value)
                }
                style={{ width: "100%", marginBottom: "8px" }}
              />

              <input
                placeholder="Task description"
                value={taskInputs[list.id]?.description || ""}
                onChange={(e) =>
                  handleTaskInputChange(list.id, "description", e.target.value)
                }
                style={{ width: "100%", marginBottom: "8px" }}
              />

              <button onClick={() => handleCreateTask(list.id)}>
                Add Task
              </button>
            </div>

            <div>
              {(tasksByList[list.id] || []).map((task) => (
                <div
                  key={task.id}
                  style={{
                    background: "white",
                    padding: "10px",
                    borderRadius: "8px",
                    marginBottom: "8px",
                    boxShadow: "0 1px 3px rgba(0,0,0,0.1)"
                  }}
                >
                  <strong>{task.title}</strong>
                  <p style={{ margin: "6px 0 0 0" }}>{task.description}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default BoardDetail