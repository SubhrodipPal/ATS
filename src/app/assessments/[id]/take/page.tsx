"use client";

import React, { useState, useEffect } from "react";
import {
  FiClock,
  FiAlertTriangle,
  FiChevronLeft,
  FiChevronRight,
  FiCheck,
} from "react-icons/fi";

export default function TakeAssessmentPage() {
  const [timeLeft, setTimeLeft] = useState(3600); // 1 hour
  const [warnings, setWarnings] = useState(0);

  useEffect(() => {
    const timer = setInterval(
      () => setTimeLeft((t) => Math.max(0, t - 1)),
      1000,
    );

    const handleVisibility = () => {
      if (document.hidden) setWarnings((w) => w + 1);
    };
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  const formatTime = (s: number) =>
    `${Math.floor(s / 60)
      .toString()
      .padStart(2, "0")}:${(s % 60).toString().padStart(2, "0")}`;
  const isLowTime = timeLeft < 300;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 flex flex-col">
      {/* Header */}
      <header className="bg-slate-900 border-b border-slate-800 p-4 flex justify-between items-center sticky top-0 z-10">
        <h1 className="text-xl font-bold text-white">
          Frontend Developer Assessment
        </h1>
        <div
          className={`flex items-center gap-2 font-mono text-xl px-4 py-1.5 rounded-md font-bold ${isLowTime ? "bg-red-500/10 text-red-500 border border-red-500/30 animate-pulse" : "bg-slate-800 text-emerald-400"}`}
        >
          <FiClock /> {formatTime(timeLeft)}
        </div>
      </header>

      {warnings > 0 && (
        <div className="bg-red-500/20 text-red-400 p-3 flex justify-center items-center gap-2 text-sm font-medium border-b border-red-500/30">
          <FiAlertTriangle /> Warning: You have switched tabs {warnings}{" "}
          time(s). This is being recorded.
        </div>
      )}

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside className="w-64 bg-slate-900/50 border-r border-slate-800 p-4 overflow-y-auto hidden md:block">
          <h3 className="text-sm font-medium text-slate-400 mb-4 uppercase tracking-wider">
            Questions
          </h3>
          <div className="grid grid-cols-4 gap-2">
            {[1, 2, 3, 4, 5].map((q) => (
              <button
                key={q}
                className={`h-10 rounded-md font-medium text-sm transition-colors ${q === 1 ? "bg-indigo-600 text-white" : "bg-slate-800 text-slate-400 hover:bg-slate-700"}`}
              >
                {q}
              </button>
            ))}
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8 overflow-y-auto flex flex-col max-w-4xl mx-auto w-full">
          <div className="flex-1">
            <span className="text-indigo-400 font-medium mb-2 block">
              Question 1 of 5
            </span>
            <h2 className="text-2xl text-white font-semibold mb-6">
              Write a React component that fetches and displays a list of users.
            </h2>

            <div className="relative rounded-xl overflow-hidden border border-slate-700 bg-[#0d1117] mb-6 focus-within:border-indigo-500 transition-colors shadow-inner">
              <div className="bg-slate-800 px-4 py-2 border-b border-slate-700 text-xs font-mono text-slate-400 flex justify-between">
                <span>App.tsx</span>
                <span>React</span>
              </div>
              <textarea
                className="w-full h-80 bg-transparent p-4 text-slate-300 font-mono text-sm leading-relaxed resize-none focus:outline-none"
                style={{ fontFamily: "'Fira Code', monospace" }}
                defaultValue={`import React, { useState, useEffect } from 'react';\n\nexport default function App() {\n  // Write your code here\n  \n  return (\n    <div>Hello World</div>\n  );\n}`}
                spellCheck="false"
              />
            </div>
          </div>

          <div className="flex justify-between items-center pt-6 border-t border-slate-800 mt-auto">
            <button className="flex items-center gap-2 px-4 py-2 text-slate-400 hover:text-white transition-colors">
              <FiChevronLeft /> Previous
            </button>
            <div className="flex gap-3">
              <button className="px-4 py-2 rounded-lg border border-slate-700 text-slate-300 hover:bg-slate-800 transition-colors">
                Flag for Review
              </button>
              <button className="flex items-center gap-2 px-4 py-2 text-white bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors">
                Next <FiChevronRight />
              </button>
              <button className="flex items-center gap-2 px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium shadow-lg shadow-indigo-500/20 transition-all">
                <FiCheck /> Submit Test
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
