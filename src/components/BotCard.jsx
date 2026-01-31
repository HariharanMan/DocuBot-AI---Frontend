import { useNavigate } from "react-router-dom"

export default function BotCard({ bot }) {
  const navigate = useNavigate()

  return (
    <div
      onClick={() => navigate(`/bots/${bot.bot_id}`)}
      className="cursor-pointer p-6 rounded-xl bg-white/5 border border-white/10 
                 hover:border-purple-500/50 hover:bg-white/10 transition"
    >
      <h3 className="text-lg font-semibold">{bot.bot_name}</h3>
      <p className="text-sm text-gray-400 mt-2">
        AI bot powered by your documents
      </p>
    </div>
  )
}
