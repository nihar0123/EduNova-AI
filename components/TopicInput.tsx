"use client";

import { useState, KeyboardEvent } from "react";

interface TopicInputProps {
  onSubmit: (topic: string) => void;
  isLoading: boolean;
}

const EXAMPLE_TOPICS = [
  "Newton's Laws",
  "Photosynthesis",
  "Binary Search",
  "World War II",
  "The Water Cycle",
  "DNA & RNA",
];

export default function TopicInput({ onSubmit, isLoading }: TopicInputProps) {
  const [topic, setTopic] = useState("");

  const handleSubmit = () => {
    if (topic.trim() && !isLoading) {
      onSubmit(topic.trim());
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") handleSubmit();
  };

  const handleExample = (example: string) => {
    setTopic(example);
  };

  return (
    <div className="w-full">
      {/* Input Row */}
      <div className="flex gap-3 items-stretch">
        <div className="flex-1 relative">
          <input
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Enter any study topic..."
            maxLength={200}
            disabled={isLoading}
            className="w-full px-5 py-4 bg-white border-2 border-ink/10 rounded-xl 
                       font-body text-ink placeholder-ink/30 text-base
                       focus:outline-none focus:border-amber transition-all duration-200
                       disabled:opacity-50 disabled:cursor-not-allowed"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          />
          {topic.length > 150 && (
            <span className="absolute right-4 bottom-4 text-xs text-ink/30 font-mono">
              {topic.length}/200
            </span>
          )}
        </div>

        <button
          onClick={handleSubmit}
          disabled={!topic.trim() || isLoading}
          className="px-7 py-4 bg-ink text-cream rounded-xl font-display font-600 text-sm
                     tracking-wide uppercase transition-all duration-200
                     hover:bg-amber hover:text-white active:scale-95
                     disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-ink
                     whitespace-nowrap"
          style={{ fontFamily: "'Syne', sans-serif", fontWeight: 600 }}
        >
          {isLoading ? (
            <span className="flex items-center gap-2">
              <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeDasharray="32" strokeDashoffset="12" />
              </svg>
              Working...
            </span>
          ) : (
            "Explain Topic"
          )}
        </button>
      </div>

      {/* Example chips */}
      <div className="mt-4">
        <p className="text-xs text-ink/40 mb-2 uppercase tracking-widest" style={{ fontFamily: "'Syne', sans-serif" }}>
          Try an example
        </p>
        <div className="flex flex-wrap gap-2">
          {EXAMPLE_TOPICS.map((ex) => (
            <button
              key={ex}
              onClick={() => handleExample(ex)}
              disabled={isLoading}
              className="px-3 py-1.5 border border-ink/15 rounded-full text-xs text-ink/60
                         hover:border-amber hover:text-amber transition-all duration-150
                         disabled:opacity-30 disabled:cursor-not-allowed"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              {ex}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
