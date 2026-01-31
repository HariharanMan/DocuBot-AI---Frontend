import { useEffect, useState } from "react"
import api from "../services/api"
import BotCard from "../components/BotCard"
import Navbar from "../components/Navbar"
import Button from "../components/Button"

export default function Dashboard() {
  const [bots, setBots] = useState([])
  const [botName, setBotName] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  // -----------------------
  // Fetch user bots
  // -----------------------
  const fetchBots = async () => {
    try {
      const res = await api.get("/bots")
      setBots(res.data)
    } catch (err) {
      console.error("Failed to fetch bots", err)
    }
  }

  useEffect(() => {
    fetchBots()
  }, [])

  // -----------------------
  // Create new bot
  // -----------------------
  const createBot = async () => {
    if (!botName.trim()) {
      setError("Bot name is required")
      return
    }

    if (loading) return

    setLoading(true)
    setError("")

    try {
      await api.post("/bots/create", {
        bot_name: botName,
      })
      setBotName("")
      fetchBots()
    } catch (err) {
      console.error("Failed to create bot", err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#0B0E14]">
      <Navbar />

      <div className="p-10">
        <h1 className="text-3xl font-bold mb-6">Your Bots</h1>

        {/* Create Bot */}
        <div className="mb-10 max-w-lg">
          <div className="flex gap-4">
            <input
              value={botName}
              onChange={(e) => {
                setBotName(e.target.value)
                if (error) setError("")
              }}
              disabled={loading}
              className={`flex-1 p-3 rounded-lg bg-black/40 border outline-none text-white
                ${
                  error
                    ? "border-red-500"
                    : "border-white/10 focus:border-indigo-500"
                }
                disabled:opacity-60`}
              placeholder="Enter bot name (e.g. Internship Bot)"
            />

            <Button
              onClick={createBot}
              disabled={loading}
              className="whitespace-nowrap"
            >
              {loading ? "Creating..." : "Create Bot"}
            </Button>
          </div>

          {/* Error message */}
          {error && (
            <p className="mt-2 text-sm text-red-400">{error}</p>
          )}
        </div>

        {/* Bots List */}
        {bots.length === 0 ? (
          <p className="text-gray-400">
            No bots created yet. Create your first bot above.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {bots.map((bot) => (
              <BotCard key={bot.bot_id} bot={bot} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
