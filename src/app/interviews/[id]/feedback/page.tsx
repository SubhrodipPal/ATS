"use client";

import React from "react";
import { FiStar, FiUser, FiBriefcase, FiSend } from "react-icons/fi";

export default function SubmitFeedbackPage() {
  const categories = [
    "Technical Skills",
    "Communication",
    "Problem Solving",
    "Teamwork",
    "Leadership",
    "Overall Rating",
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 p-8">
      <div className="max-w-3xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-6">
            Interview Feedback
          </h1>
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl flex items-center gap-6">
            <div className="w-16 h-16 bg-indigo-900/50 rounded-full flex items-center justify-center text-indigo-400 font-bold text-xl border border-indigo-500/20">
              AS
            </div>
            <div>
              <h2 className="text-xl font-semibold text-white flex items-center gap-2">
                <FiUser className="text-slate-400" /> Alice Smith
              </h2>
              <p className="text-slate-400 flex items-center gap-2 mt-1">
                <FiBriefcase className="text-slate-500" /> Frontend Developer
              </p>
            </div>
          </div>
        </div>

        <form className="space-y-8 bg-slate-900 border border-slate-800 p-8 rounded-xl shadow-xl">
          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-white border-b border-slate-800 pb-2">
              Ratings
            </h3>
            {categories.map((cat) => (
              <div
                key={cat}
                className="flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <label className="text-slate-300 font-medium md:w-1/3">
                  {cat}
                </label>
                <div className="flex-1">
                  <input
                    type="range"
                    min="1"
                    max="10"
                    className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                  />
                </div>
                <span className="text-indigo-400 font-bold bg-indigo-500/10 px-3 py-1 rounded-md min-w-[3rem] text-center">
                  8
                </span>
              </div>
            ))}
          </div>

          <div className="space-y-6 pt-6 border-t border-slate-800">
            <h3 className="text-xl font-semibold text-white border-b border-slate-800 pb-2">
              Written Evaluation
            </h3>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Strengths
              </label>
              <textarea
                rows={3}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-white focus:outline-none focus:border-indigo-500 placeholder:text-slate-600"
                placeholder="What did the candidate do well?"
              ></textarea>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Weaknesses / Areas for Improvement
              </label>
              <textarea
                rows={3}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-white focus:outline-none focus:border-indigo-500 placeholder:text-slate-600"
                placeholder="Where did the candidate struggle?"
              ></textarea>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                General Comments
              </label>
              <textarea
                rows={4}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-white focus:outline-none focus:border-indigo-500 placeholder:text-slate-600"
                placeholder="Additional thoughts or observations..."
              ></textarea>
            </div>
          </div>

          <div className="pt-6 border-t border-slate-800">
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Final Recommendation
            </label>
            <select className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-white focus:outline-none focus:border-indigo-500 mb-8">
              <option value="">Select recommendation...</option>
              <option value="strong_hire">Strong Hire</option>
              <option value="hire">Hire</option>
              <option value="no_hire">No Hire</option>
              <option value="strong_no_hire">Strong No Hire</option>
            </select>

            <button
              type="button"
              className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg font-medium transition-colors shadow-lg shadow-indigo-500/20"
            >
              <FiSend /> Submit Feedback
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
