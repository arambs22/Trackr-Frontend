import { useEffect, useState } from "react"
import {
  getLists,
  createList,
  getTasks,
  createTask,
  deleteList,
  deleteTask
} from "../services/api"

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

  async function handleDeleteList(listId) {
    try {
      await deleteList(token, board.id, listId)
      loadLists()
    } catch (error) {
      console.error(error)
      alert("Could not delete list")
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

  async function handleDeleteTask(listId, taskId) {
    try {
      await deleteTask(token, board.id, listId, taskId)
      loadLists()
    } catch (error) {
      console.error(error)
      alert("Could not delete task")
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
    <div className="page">
      <div className="header">
        <div className="row">
          <button className="muted-button" onClick={goBack}>Back</button>
          <div>
            <h1 style={{ margin: 0 }}>{board.name}</h1>
            <p style={{ margin: "6px 0 0 0" }}>Board detail</p>
          </div>
        </div>
      </div>

      <div className="card" style={{ marginBottom: "20px" }}>
        <div className="row">
          <input
            placeholder="New list name"
            value={listName}
            onChange={(e) => setListName(e.target.value)}
            style={{ flex: 1 }}
          />
          <button onClick={handleCreateList}>Create List</button>
        </div>
      </div>

      <div className="columns">
        {lists.map((list) => (
          <div key={list.id} className="column-card">
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "12px"
              }}
            >
              <h3 style={{ margin: 0 }}>{list.name}</h3>
              <button
                className="danger-button"
                onClick={() => handleDeleteList(list.id)}
              >
                Delete
              </button>
            </div>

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
                <div key={task.id} className="task-card">
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center"
                    }}
                  >
                    <strong>{task.title}</strong>
                    <button
                      className="danger-button"
                      onClick={() => handleDeleteTask(list.id, task.id)}
                    >
                      X
                    </button>
                  </div>

                  <p style={{ margin: "8px 0 0 0" }}>{task.description}</p>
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