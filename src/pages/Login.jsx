import { useState } from "react"
import { login } from "../services/api"

function Login({ setToken }) {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  async function handleLogin(e) {
    e.preventDefault()

    try {
      const data = await login(email, password)
      localStorage.setItem("token", data.token)
      setToken(data.token)
    } catch {
      alert("Login failed")
    }
  }

  return (
    <div className="page" style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
      <div className="card" style={{ width: "100%", maxWidth: "420px" }}>
        <h1 style={{ marginTop: 0 }}>Trackr</h1>
        <p>Login to manage your boards, lists and tasks.</p>

        <form onSubmit={handleLogin} style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <input
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            placeholder="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit">Login</button>
        </form>
      </div>
    </div>
  )
}

export default Login