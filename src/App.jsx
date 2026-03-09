import { useState } from "react"
import Login from "./pages/Login"
import Boards from "./pages/Boards"

function App() {
  const [token, setToken] = useState(localStorage.getItem("token"))

  function handleLogout() {
    localStorage.removeItem("token")
    setToken(null)
  }

  if (!token) {
    return <Login setToken={setToken} />
  }

  return <Boards token={token} onLogout={handleLogout} />
}

export default App