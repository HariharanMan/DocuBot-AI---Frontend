import { Link, useNavigate } from "react-router-dom"

export default function Navbar() {
  const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.removeItem("token")
    navigate("/")
  }

  return (
    <nav className="flex items-center justify-between px-8 py-5 border-b border-white/10 bg-[#0B0E14]">
      {/* Logo */}
      <Link
        to="/dashboard"
        className="text-xl font-bold tracking-wide"
      >
        DocuBot AI
      </Link>

      {/* Right actions */}
      <div className="flex items-center gap-6">
        <button
          onClick={handleLogout}
          className="text-gray-400 hover:text-white transition"
        >
          Logout
        </button>
      </div>
    </nav>
  )
}
