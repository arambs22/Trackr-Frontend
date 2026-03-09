import { useEffect, useState } from "react"
import { getBoards, createBoard, deleteBoard } from "../services/api"
import BoardDetail from "./BoardDetail"

function Boards({ token, onLogout }) {
  const [boards, setBoards] = useState([])
  const [name, setName] = useState("")
  const [selectedBoard, setSelectedBoard] = useState(null)

  async function loadBoards() {
    try {
      const data = await getBoards(token)
      setBoards(data)
    } catch (error) {
      console.error(error)

      if (error.message === "Unauthorized") {
        alert("Session expired. Please login again.")
        onLogout()
        return
      }

      alert("Could not load boards")
    }
  }

  useEffect(() => {
    loadBoards()
  }, [])

  async function handleCreateBoard() {
    if (!name.trim()) return

    try {
      await createBoard(token, name)
      setName("")
      loadBoards()
    } catch (error) {
      console.error(error)

      if (error.message === "Unauthorized") {
        alert("Session expired. Please login again.")
        onLogout()
        return
      }

      alert("Could not create board")
    }
  }

  async function handleDeleteBoard(boardId) {
    try {
      await deleteBoard(token, boardId)
      loadBoards()
    } catch (error) {
      console.error(error)

      if (error.message === "Unauthorized") {
        alert("Session expired. Please login again.")
        onLogout()
        return
      }

      alert("Could not delete board")
    }
  }

  if (selectedBoard) {
    return (
      <BoardDetail
        token={token}
        board={selectedBoard}
        goBack={() => setSelectedBoard(null)}
      />
    )
  }

  return (
    <div className="page">
      <div className="header">
        <div>
          <h1 style={{ margin: 0 }}>Trackr</h1>
          <p style={{ margin: "6px 0 0 0" }}>Your boards</p>
        </div>

        <button className="muted-button" onClick={onLogout}>
          Logout
        </button>
      </div>

      <div className="card">
        <div className="row">
          <input
            placeholder="Board name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={{ flex: 1 }}
          />

          <button onClick={handleCreateBoard}>
            Create Board
          </button>
        </div>

        <ul className="board-list">
          {boards.map((board) => (
            <li key={board.id} className="board-item">
              <button
                onClick={() => setSelectedBoard(board)}
                className="muted-button"
              >
                {board.name}
              </button>

              <button
                onClick={() => handleDeleteBoard(board.id)}
                className="danger-button"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default Boards