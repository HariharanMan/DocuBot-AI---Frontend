import { useState } from "react"
import { useNavigate } from "react-router-dom"
import api from "../services/api"
import Button from "../components/Button"

export default function Signup() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const navigate = useNavigate()

  const handleSignup = async () => {
    try {
      const res = await api.post("/auth/signup", null, {
        params: { email, password },
      })

      // ✅ OPTIONAL: auto-login after signup
      if (res.data.access_token) {
        localStorage.setItem("token", res.data.access_token)
        navigate("/dashboard")
      } else {
        navigate("/login")
      }
    } catch (err) {
      alert("Signup failed. Email may already exist.")
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0B0E14]">
      <div className="bg-white/5 p-8 rounded-xl w-96 border border-white/10">
        <h2 className="text-2xl font-bold mb-6">Create your account</h2>

        <input
          className="w-full mb-4 p-3 rounded bg-black/40 border border-white/10 outline-none"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          className="w-full mb-6 p-3 rounded bg-black/40 border border-white/10 outline-none"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <Button onClick={handleSignup} className="w-full">
          Sign up
        </Button>
      </div>
    </div>
  )
}
