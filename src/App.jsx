import { useState } from "react"
import Login from "./pages/Login"
import Boards from "./pages/Boards"

function App() {

  const [token, setToken] = useState(
    localStorage.getItem("token")
  )

  if (!token) {
    return <Login setToken={setToken} />
  }

  return (
    <Boards token={token} />
  )
}

export default App