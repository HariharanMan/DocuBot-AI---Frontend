import { Link } from "react-router-dom"

export default function Hero() {
  return (
    <section className="flex flex-col items-center justify-center text-center px-6 py-24">
      {/* Heading */}
      <h1 className="text-5xl md:text-6xl font-bold leading-tight max-w-4xl">
        Build your personal
        <span className="block bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-500 to-blue-500">
          AI chatbot for documents
        </span>
      </h1>

      {/* Subtitle */}
      <p className="mt-6 text-gray-400 max-w-2xl text-lg">
        Upload your documents, create custom AI bots, and get accurate answers.
        No hallucinations. Fully private. Powered by RAG.
      </p>

      {/* CTA Buttons */}
      <div className="mt-10 flex gap-4">
        <Link
          to="/signup"
          className="px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 font-medium"
        >
          Get Started Free
        </Link>

        <Link
          to="/login"
          className="px-6 py-3 rounded-xl border border-white/20 text-gray-300 hover:bg-white/10 transition"
        >
          Login
        </Link>
      </div>
    </section>
  )
}
