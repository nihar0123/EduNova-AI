"use client";

import { useState } from "react";
import TopicInput from "@/components/TopicInput";
import ExplanationCard from "@/components/ExplanationCard";

interface ExplainResult {
  topic: string;
  explanation: string;
}

export default function Home() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<ExplainResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleExplain = async (topic: string) => {
    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch("/api/explain", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Something went wrong. Please try again.");
        return;
      }

      setResult({ topic, explanation: data.explanation });
    } catch {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen" style={{ backgroundColor: "var(--cream)" }}>
      {/* Background decorative elements */}
      <div
        className="fixed top-0 right-0 w-96 h-96 rounded-full opacity-5 pointer-events-none"
        style={{
          background: "radial-gradient(circle, #D4832A 0%, transparent 70%)",
          transform: "translate(30%, -30%)",
        }}
      />
      <div
        className="fixed bottom-0 left-0 w-80 h-80 rounded-full opacity-5 pointer-events-none"
        style={{
          background: "radial-gradient(circle, #6B8F6B 0%, transparent 70%)",
          transform: "translate(-30%, 30%)",
        }}
      />

      <div className="max-w-2xl mx-auto px-6 py-16 relative">
        {/* Header */}
        <header className="mb-14 animate-fade-up" style={{ animationDelay: "0ms" }}>
          {/* Logo / Brand */}
          <div className="flex items-center gap-3 mb-10">
            <div
              className="w-9 h-9 rounded-lg flex items-center justify-center"
              style={{ backgroundColor: "var(--ink)" }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"
                  stroke="#F5F0E8"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <span
              className="text-sm font-600 tracking-widest uppercase text-ink/50"
              style={{ fontFamily: "'Syne', sans-serif", fontWeight: 600 }}
            >
              KALNET
            </span>
          </div>

          {/* Headline */}
          <h1
            className="text-5xl font-800 leading-tight mb-4 text-ink"
            style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800 }}
          >
            Study Smarter
            <br />
            <span style={{ color: "var(--amber)" }}>with AI.</span>
          </h1>
          <p
            className="text-lg text-ink/50 max-w-md"
            style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300 }}
          >
            Enter any topic and get an instant, easy-to-understand explanation —
            no textbook required.
          </p>
        </header>

        {/* Input Section */}
        <section
          className="animate-fade-up"
          style={{ animationDelay: "100ms", animationFillMode: "both" }}
        >
          <TopicInput onSubmit={handleExplain} isLoading={isLoading} />
        </section>

        {/* Loading State */}
        {isLoading && (
          <div
            className="mt-10 animate-fade-up"
            style={{ animationFillMode: "both" }}
          >
            <div className="flex items-center gap-4 p-6 bg-white rounded-2xl border border-ink/8">
              <div className="flex gap-1.5">
                {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    className="w-2 h-2 rounded-full bg-amber animate-bounce"
                    style={{ animationDelay: `${i * 150}ms` }}
                  />
                ))}
              </div>
              <p
                className="text-ink/50 text-sm"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                Generating explanation...
              </p>
            </div>
          </div>
        )}

        {/* Error State */}
        {error && !isLoading && (
          <div
            className="mt-10 animate-fade-up"
            style={{ animationFillMode: "both" }}
          >
            <div className="flex items-start gap-4 p-6 bg-white rounded-2xl border border-red-100">
              <div className="w-8 h-8 rounded-full bg-red-50 flex items-center justify-center shrink-0 mt-0.5">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="8" x2="12" y2="12" />
                  <line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
              </div>
              <p
                className="text-red-500 text-sm mt-1"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                {error}
              </p>
            </div>
          </div>
        )}

        {/* Explanation Result */}
        {result && !isLoading && (
          <div className="mt-10">
            <ExplanationCard topic={result.topic} explanation={result.explanation} />
          </div>
        )}

        {/* Footer */}
        <footer className="mt-20 pt-8 border-t border-ink/6">
          <p
            className="text-xs text-ink/25 text-center"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            KALNET AI Study Explainer · Powered by Gemini AI
          </p>
        </footer>
      </div>
    </main>
  );
}
