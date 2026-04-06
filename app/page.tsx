export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-gray-100 flex flex-col items-center justify-center text-center px-6">

      {/* Badge */}
      <div className="mb-4 px-4 py-1 bg-gray-200 text-sm rounded-full">
        🚀 AI Powered SaaS Dashboard
      </div>

      {/* Title */}
      <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
        Transform Your Data Into <br />
        <span className="text-blue-600">AI Insights Instantly</span>
      </h1>

      {/* Subtitle */}
      <p className="text-gray-600 max-w-2xl mb-10 text-lg">
        Upload your datasets, visualize analytics, and ask AI questions to uncover
        hidden patterns — all in a modern, high-performance dashboard built with Next.js.
      </p>

      {/* Buttons */}
      <div className="flex gap-4 flex-wrap justify-center">
        <a
          href="/upload"
          className="px-8 py-3 bg-black text-white rounded-xl hover:scale-105 transition"
        >
          🚀 Upload Dataset
        </a>

        <a
          href="/dashboard"
          className="px-8 py-3 border border-gray-300 rounded-xl hover:bg-gray-100 transition"
        >
          📊 View Dashboard
        </a>
      </div>

      {/* Feature Highlights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 max-w-5xl">
        
        <div className="p-6 bg-white rounded-xl shadow-sm">
          <h3 className="font-semibold text-lg mb-2">⚡ Fast Processing</h3>
          <p className="text-gray-500 text-sm">
            Built with Next.js for high performance and scalability.
          </p>
        </div>

        <div className="p-6 bg-white rounded-xl shadow-sm">
          <h3 className="font-semibold text-lg mb-2">📊 Smart Analytics</h3>
          <p className="text-gray-500 text-sm">
            Visualize trends and metrics with clean dashboards.
          </p>
        </div>

        <div className="p-6 bg-white rounded-xl shadow-sm">
          <h3 className="font-semibold text-lg mb-2">🤖 AI Insights</h3>
          <p className="text-gray-500 text-sm">
            Ask questions and get instant AI-powered answers.
          </p>
        </div>

      </div>

    </main>
  );
}