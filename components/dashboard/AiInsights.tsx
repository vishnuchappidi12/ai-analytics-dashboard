"use client";

import { useState } from "react";

export default function AiInsights({ data }: { data: any[] }) {
  const [question, setQuestion] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const askAI = async () => {
    try {
      setLoading(true);
      setResult("");

      const res = await fetch("/api/ai", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ data, question }),
      });

      // ✅ Handle API failure
      if (!res.ok) {
        const text = await res.text();
        console.error("API Error:", text);

        setResult("⚠️ AI service failed. Check API key or server.");
        return;
      }

      // ✅ Safe parsing
      const text = await res.text();

      if (!text) {
        setResult("⚠️ Empty response from AI.");
        return;
      }

      const json = JSON.parse(text);

      setResult(json.result || "No response received.");

    } catch (err) {
      console.error("Frontend Error:", err);
      setResult("⚠️ Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-6">
      <h2 className="text-xl font-semibold mb-2">🤖 AI Insights</h2>

      <div className="flex gap-2">
        <input
          className="border p-2 w-full rounded-lg"
          placeholder="Ask about your data..."
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
        />

        <button
          onClick={askAI}
          disabled={loading}
          className="px-4 py-2 bg-black text-white rounded-lg disabled:opacity-50"
        >
          {loading ? "Thinking..." : "Ask AI"}
        </button>
      </div>

      {/* Result */}
      {result && (
        <p className="mt-4 whitespace-pre-line bg-gray-100 p-4 rounded-lg">
          {result}
        </p>
      )}
    </div>
  );
}