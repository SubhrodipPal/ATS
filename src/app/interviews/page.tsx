"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiCalendar,
  FiClock,
  FiVideo,
  FiMoreVertical,
  FiPlus,
  FiX,
} from "react-icons/fi";

const mockInterviews = [
  {
    _id: "1",
    candidateName: "Alice Smith",
    jobTitle: "Frontend Developer",
    date: "2026-08-15T10:00:00",
    duration: 60,
    meetingType: "Zoom",
    status: "Upcoming",
  },
  {
    _id: "2",
    candidateName: "Bob Jones",
    jobTitle: "Backend Developer",
    date: "2026-08-10T14:30:00",
    duration: 45,
    meetingType: "Google Meet",
    status: "Completed",
  },
];

export default function InterviewsPage() {
  const [activeTab, setActiveTab] = useState("Upcoming");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredInterviews = mockInterviews.filter(
    (i) => i.status === activeTab,
  );

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-white tracking-tight">
            Interviews
          </h1>
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg transition-colors shadow-lg shadow-indigo-500/20"
          >
            <FiPlus /> Schedule Interview
          </button>
        </div>

        <div className="flex gap-4 mb-6 border-b border-slate-800 pb-2">
          {["Upcoming", "Completed", "Cancelled"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-md transition-all ${
                activeTab === tab
                  ? "bg-slate-800 text-white"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="grid gap-4">
          {filteredInterviews.length > 0 ? (
            filteredInterviews.map((interview) => (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                key={interview._id}
                className="bg-slate-900 border border-slate-800 p-5 rounded-xl flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-indigo-900/50 rounded-full flex items-center justify-center text-indigo-400 font-bold border border-indigo-500/20">
                    {interview.candidateName.charAt(0)}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white">
                      {interview.candidateName}
                    </h3>
                    <p className="text-sm text-slate-400">
                      {interview.jobTitle}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-6 text-sm text-slate-300">
                  <div className="flex items-center gap-2">
                    <FiCalendar className="text-indigo-400" />
                    <span>
                      {new Date(interview.date).toLocaleDateString()} at{" "}
                      {new Date(interview.date).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FiClock className="text-indigo-400" />
                    <span>{interview.duration} min</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FiVideo className="text-indigo-400" />
                    <span>{interview.meetingType}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <button className="bg-indigo-600/10 hover:bg-indigo-600/20 text-indigo-400 border border-indigo-500/30 px-4 py-2 rounded-lg transition-colors">
                    Join Meeting
                  </button>
                  <button className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors">
                    <FiMoreVertical />
                  </button>
                </div>
              </motion.div>
            ))
          ) : (
            <div className="text-center py-12 text-slate-500">
              No {activeTab.toLowerCase()} interviews found.
            </div>
          )}
        </div>
      </div>

      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden"
            >
              <div className="flex justify-between items-center p-6 border-b border-slate-800">
                <h2 className="text-xl font-bold text-white">
                  Schedule Interview
                </h2>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  <FiX size={24} />
                </button>
              </div>
              <div className="p-6 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-1">
                    Candidate
                  </label>
                  <select className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-white focus:outline-none focus:border-indigo-500">
                    <option>Select candidate...</option>
                    <option>Alice Smith - Frontend Developer</option>
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-1">
                      Date
                    </label>
                    <input
                      type="date"
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-white focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-1">
                      Time
                    </label>
                    <input
                      type="time"
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-white focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-1">
                    Meeting Link
                  </label>
                  <input
                    type="url"
                    placeholder="https://..."
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>
              <div className="p-6 bg-slate-950/50 border-t border-slate-800 flex justify-end gap-3">
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-lg transition-colors"
                >
                  Schedule
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
