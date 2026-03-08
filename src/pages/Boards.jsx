import { useEffect, useState } from "react"
import { getBoards, createBoard } from "../services/api"
import BoardDetail from "./BoardDetail"

function Boards({ token }) {
  const [boards, setBoards] = useState([])
  const [name, setName] = useState("")
  const [selectedBoard, setSelectedBoard] = useState(null)

  async function loadBoards() {
    try {
      const data = await getBoards(token)
      setBoards(data)
    } catch (error) {
      console.error(error)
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
      alert("Could not create board")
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
    <div>
      <h2>Your Boards</h2>

      <input
        placeholder="Board name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <button onClick={handleCreateBoard}>
        Create Board
      </button>

      <ul>
        {boards.map((board) => (
          <li key={board.id}>
            <button onClick={() => setSelectedBoard(board)}>
              {board.name}
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Boards