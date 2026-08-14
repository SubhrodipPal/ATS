"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { FiClock, FiFileText, FiPlus, FiCheckCircle } from "react-icons/fi";

const mockAssessments = [
  {
    _id: "1",
    title: "React Frontend Developer Test",
    duration: 60,
    status: "evaluated",
    score: 92,
  },
  {
    _id: "2",
    title: "Node.js Backend Basics",
    duration: 45,
    status: "pending",
    score: null,
  },
];

export default function AssessmentsPage() {
  const isRecruiter = true; // Mock role

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-white tracking-tight">
            Assessments
          </h1>
          {isRecruiter && (
            <Link
              href="/assessments/create"
              className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg transition-colors shadow-lg shadow-indigo-500/20"
            >
              <FiPlus /> Create Assessment
            </Link>
          )}
        </div>

        <div className="grid gap-4">
          {mockAssessments.map((assessment) => (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              key={assessment._id}
              className="bg-slate-900 border border-slate-800 p-6 rounded-xl flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div>
                <h3 className="text-xl font-semibold text-white mb-2">
                  {assessment.title}
                </h3>
                <div className="flex items-center gap-4 text-sm text-slate-400">
                  <span className="flex items-center gap-1">
                    <FiClock /> {assessment.duration} min
                  </span>
                  <span className="flex items-center gap-1">
                    <FiFileText /> 5 Questions
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-4">
                {assessment.status === "evaluated" ? (
                  <div className="flex flex-col items-end">
                    <span className="text-emerald-400 flex items-center gap-1 text-sm font-medium">
                      <FiCheckCircle /> Evaluated
                    </span>
                    <span className="text-2xl font-bold text-white">
                      {assessment.score}%
                    </span>
                  </div>
                ) : (
                  <span className="px-3 py-1 bg-yellow-500/10 text-yellow-500 rounded-full text-sm font-medium border border-yellow-500/20">
                    Pending
                  </span>
                )}

                <Link
                  href={
                    isRecruiter
                      ? `/assessments/${assessment._id}/results`
                      : `/assessments/${assessment._id}/take`
                  }
                  className="bg-indigo-600/10 hover:bg-indigo-600/20 text-indigo-400 border border-indigo-500/30 px-6 py-2 rounded-lg transition-colors font-medium"
                >
                  {isRecruiter ? "View Results" : "Start Test"}
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
