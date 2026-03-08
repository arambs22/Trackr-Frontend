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
    <div>

      <h2>Login</h2>

      <form onSubmit={handleLogin}>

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

        <button type="submit">
          Login
        </button>

      </form>

    </div>
  )
}

export default Login