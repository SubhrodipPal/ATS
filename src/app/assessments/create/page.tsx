"use client";

import React, { useState } from "react";
import { FiPlus, FiTrash2, FiSave, FiEye } from "react-icons/fi";
import { motion } from "framer-motion";

export default function CreateAssessmentPage() {
  const [questions, setQuestions] = useState([
    { id: 1, type: "MCQ", text: "" },
  ]);

  const addQuestion = () => {
    setQuestions([...questions, { id: Date.now(), type: "MCQ", text: "" }]);
  };

  const removeQuestion = (id: number) => {
    setQuestions(questions.filter((q) => q.id !== id));
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold text-white">Create Assessment</h1>
          <div className="flex gap-3">
            <button className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-white px-4 py-2 rounded-lg transition-colors border border-slate-700">
              <FiEye /> Preview
            </button>
            <button className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg transition-colors">
              <FiSave /> Publish
            </button>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-400 mb-1">
              Title
            </label>
            <input
              type="text"
              className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-white focus:outline-none focus:border-indigo-500"
              placeholder="e.g., Senior React Developer Assessment"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-1">
                Duration (minutes)
              </label>
              <input
                type="number"
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-white focus:outline-none focus:border-indigo-500"
                placeholder="60"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-1">
                Passing Score (%)
              </label>
              <input
                type="number"
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-white focus:outline-none focus:border-indigo-500"
                placeholder="70"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-400 mb-1">
              Description
            </label>
            <textarea
              rows={3}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-white focus:outline-none focus:border-indigo-500"
            ></textarea>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-white">Questions</h2>
          {questions.map((q, index) => (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              key={q.id}
              className="bg-slate-900 border border-slate-800 p-6 rounded-xl"
            >
              <div className="flex justify-between items-start mb-4">
                <span className="bg-slate-800 text-slate-300 px-3 py-1 rounded-md text-sm font-medium">
                  Question {index + 1}
                </span>
                <button
                  onClick={() => removeQuestion(q.id)}
                  className="text-red-400 hover:text-red-300 transition-colors p-1 bg-red-400/10 rounded-md"
                >
                  <FiTrash2 />
                </button>
              </div>
              <div className="space-y-4">
                <div>
                  <select className="bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-white focus:outline-none focus:border-indigo-500">
                    <option value="MCQ">Multiple Choice</option>
                    <option value="Coding">Coding</option>
                    <option value="SQL">SQL</option>
                  </select>
                </div>
                <div>
                  <textarea
                    rows={2}
                    placeholder="Question text..."
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-white focus:outline-none focus:border-indigo-500"
                  ></textarea>
                </div>
              </div>
            </motion.div>
          ))}

          <button
            onClick={addQuestion}
            className="w-full py-4 border-2 border-dashed border-slate-700 hover:border-indigo-500 rounded-xl text-slate-400 hover:text-indigo-400 transition-colors flex items-center justify-center gap-2 font-medium"
          >
            <FiPlus /> Add Question
          </button>
        </div>
      </div>
    </div>
  );
}
