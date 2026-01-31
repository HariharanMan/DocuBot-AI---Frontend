import Navbar from "../components/Navbar"
import Hero from "../components/Hero"

export default function Landing() {
  return (
    <div className="min-h-screen bg-[#0B0E14] flex flex-col">
      {/* Navbar */}
      <Navbar />

      {/* Hero */}
      <Hero />

      {/* Project Details Section */}
      <section className="px-8 py-20 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-6">
          What is DocuBot AI?
        </h2>

        <p className="text-center text-gray-400 max-w-3xl mx-auto">
          DocuBot AI is a multi-user, document-based AI chatbot platform built using
          Retrieval-Augmented Generation (RAG). It allows users to create custom AI bots
          that answer questions strictly based on uploaded documents — ensuring accuracy,
          privacy, and zero hallucinations.
        </p>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
          <div className="p-6 rounded-xl bg-white/5 border border-white/10">
            <h3 className="text-xl font-semibold mb-3">📄 Document Grounded AI</h3>
            <p className="text-gray-400 text-sm">
              AI responses are generated only from your uploaded documents using RAG.
              If the information is not present, the bot will not hallucinate.
            </p>
          </div>

          <div className="p-6 rounded-xl bg-white/5 border border-white/10">
            <h3 className="text-xl font-semibold mb-3">🤖 Multi-Bot per User</h3>
            <p className="text-gray-400 text-sm">
              Create multiple bots for different use cases like internships,
              resumes, projects, or notes — all isolated and secure.
            </p>
          </div>

          <div className="p-6 rounded-xl bg-white/5 border border-white/10">
            <h3 className="text-xl font-semibold mb-3">🔐 Secure & Private</h3>
            <p className="text-gray-400 text-sm">
              Each user can access only their own bots and documents.
              Authentication and strict data isolation are built-in.
            </p>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="px-8 py-20 bg-black/30">
        <h2 className="text-3xl font-bold text-center mb-12">
          How It Works
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-6xl mx-auto">
          <div className="text-center">
            <div className="text-4xl mb-3">1️⃣</div>
            <p className="text-gray-300">Sign up & login securely</p>
          </div>

          <div className="text-center">
            <div className="text-4xl mb-3">2️⃣</div>
            <p className="text-gray-300">Create your AI bot</p>
          </div>

          <div className="text-center">
            <div className="text-4xl mb-3">3️⃣</div>
            <p className="text-gray-300">Upload documents</p>
          </div>

          <div className="text-center">
            <div className="text-4xl mb-3">4️⃣</div>
            <p className="text-gray-300">Ask questions & get answers</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto py-6 text-center text-gray-500 text-sm border-t border-white/10">
        © {new Date().getFullYear()} DocuBot AI. All rights reserved.
      </footer>
    </div>
  )
}
