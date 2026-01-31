import axios from "axios"
import { useState } from "react"
import { useNavigate } from "react-router-dom"

export default function Login() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const navigate = useNavigate()

  const handleLogin = async () => {
    const res = await axios.post("http://localhost:8000/auth/login", null, {
      params: { email, password },
    })
    localStorage.setItem("token", res.data.token)
    navigate("/dashboard")
  }

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="bg-white/5 p-8 rounded-xl w-96 border border-white/10">
        <h2 className="text-2xl font-bold mb-6">Welcome back</h2>

        <input
          className="w-full mb-4 p-3 rounded bg-black/40 border border-white/10"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          className="w-full mb-6 p-3 rounded bg-black/40 border border-white/10"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={handleLogin}
          className="w-full py-3 rounded bg-primary font-medium"
        >
          Login
        </button>
      </div>
    </div>
  )
}
