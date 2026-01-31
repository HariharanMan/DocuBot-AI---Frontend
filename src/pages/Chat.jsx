import { useParams } from "react-router-dom"
import { useState } from "react"
import { useEffect } from "react"
import api from "../services/api"
import Navbar from "../components/Navbar"
import Button from "../components/Button"

export default function Chat() {
  const { botId } = useParams()

  const [messages, setMessages] = useState([])
  const [question, setQuestion] = useState("")
  const [loading, setLoading] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [uploadedDocs, setUploadedDocs] = useState([])

  // ------------------------
  // Ask question to bot
  // ------------------------
  const askBot = async () => {
    if (!question.trim()) return

    setMessages((prev) => [
      ...prev,
      { role: "user", text: question },
    ])

    setLoading(true)
    setQuestion("")

    try {
      const res = await api.post(
        `/bots/${botId}/ask`,
        null,
        { params: { question } }
      )

      setMessages((prev) => [
        ...prev,
        { role: "bot", text: res.data.answer },
      ])
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "bot", text: "Something went wrong. Please try again." },
      ])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
  const fetchDocs = async () => {
    try {
      const res = await api.get(`/bots/${botId}/documents`)
      setUploadedDocs(res.data)
    } catch (err) {
      console.error("Failed to load documents")
    }
  }

  fetchDocs()
}, [botId])


  // ------------------------
  // Upload document
  // ------------------------
  const uploadDocument = async (file) => {
    if (!file) return

    setUploading(true)

    const formData = new FormData()
    formData.append("file", file)

    try {
      const res = await api.post(`/bots/${botId}/upload`, formData)

      setUploadedDocs((prev) => [
        ...prev,
        {
          doc_id: res.data.doc_id,
          doc_name: res.data.doc_name,
        },
      ])
    } catch {
      console.error("Upload failed")
    } finally {
      setUploading(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#0B0E14]">
      <Navbar />

      {/* Upload Section */}
      <div className="px-6 py-4 border-b border-white/10">
        <label className="inline-flex items-center gap-3 cursor-pointer text-sm text-gray-400 hover:text-white">
          📄 Upload document
          <input
            type="file"
            className="hidden"
            onChange={(e) => uploadDocument(e.target.files[0])}
          />
        </label>

        {uploading && (
          <p className="text-sm text-purple-400 mt-2">
            Uploading document...
          </p>
        )}

        {/* Uploaded docs list */}
        {uploadedDocs.length > 0 && (
          <div className="mt-3 space-y-2">
            {uploadedDocs.map((doc) => (
              <div
                key={doc.doc_id}
                className="flex items-center gap-2 text-sm text-green-400"
              >
                ✅
                <span className="cursor-pointer underline hover:text-green-300">
                  {doc.doc_name}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>



      {/* Chat Messages */}
      <div className="flex-1 px-6 py-4 overflow-y-auto space-y-4">
        {messages.length === 0 && (
          <p className="text-center text-gray-400 mt-10">
            Ask questions based on your uploaded documents
          </p>
        )}

        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`max-w-xl p-4 rounded-xl text-sm leading-relaxed ${
              msg.role === "user"
                ? "ml-auto bg-gradient-to-r from-indigo-500 to-purple-600"
                : "mr-auto bg-white/10"
            }`}
          >
            {msg.text}
          </div>
        ))}

        {loading && (
          <div className="text-gray-400 text-sm">
            Bot is thinking...
          </div>
        )}
      </div>

      {/* Input Box */}
      <div className="p-4 border-t border-white/10 flex gap-3">
        <input
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && askBot()}
          placeholder="Ask something..."
          className="flex-1 p-3 rounded-lg bg-black/40 border border-white/10 text-white outline-none"
        />

        <Button onClick={askBot} disabled={loading}>
          Send
        </Button>
      </div>
    </div>
  )
}
