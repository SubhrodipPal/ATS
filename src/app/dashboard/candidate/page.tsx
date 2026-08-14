"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  HiOutlineBriefcase,
  HiOutlineCalendar,
  HiOutlineAcademicCap,
  HiOutlineGift,
  HiOutlineCheckCircle,
  HiOutlineDocumentSearch,
  HiOutlineUpload,
  HiOutlineSparkles,
} from "react-icons/hi";
import { useSession } from "next-auth/react";

const recentApplications = [
  {
    id: 1,
    company: "TechCorp Inc.",
    job: "Senior Frontend Engineer",
    date: "Oct 15, 2023",
    status: "Interviewing",
    statusColor: "bg-cyan-500/10 text-cyan-500 border-cyan-500/20",
  },
  {
    id: 2,
    company: "Innovate Labs",
    job: "React Developer",
    date: "Oct 12, 2023",
    status: "Applied",
    statusColor: "bg-blue-500/10 text-blue-500 border-blue-500/20",
  },
  {
    id: 3,
    company: "Global Systems",
    job: "UI/UX Engineer",
    date: "Oct 05, 2023",
    status: "Rejected",
    statusColor: "bg-rose-500/10 text-rose-500 border-rose-500/20",
  },
  {
    id: 4,
    company: "StartupX",
    job: "Frontend Lead",
    date: "Sep 28, 2023",
    status: "Offer",
    statusColor: "bg-green-500/10 text-green-500 border-green-500/20",
  },
];

const upcomingInterviews = [
  {
    id: 1,
    company: "TechCorp Inc.",
    job: "Senior Frontend Engineer",
    date: "Tomorrow",
    time: "10:00 AM EST",
    type: "Technical Interview (Video)",
  },
  {
    id: 2,
    company: "Innovate Labs",
    job: "React Developer",
    date: "Oct 20, 2023",
    time: "2:30 PM EST",
    type: "HR Screening (Phone)",
  },
];

export default function CandidateDashboard() {
  const { data: session } = useSession();
  const userName = session?.user?.name?.split(" ")[0] || "Candidate";
  const profileCompletion = 75;
  const resumeScore = 82;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-100">
            Hello, {userName}
          </h1>
          <p className="text-slate-400 mt-1">
            Here is the status of your job applications and profile.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full md:w-64 bg-slate-900/80 border border-slate-800 p-4 rounded-xl flex items-center gap-4"
        >
          <div className="relative w-12 h-12 flex items-center justify-center shrink-0">
            <svg
              className="w-full h-full transform -rotate-90"
              viewBox="0 0 36 36"
            >
              <path
                className="text-slate-800"
                strokeWidth="3"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <path
                className="text-indigo-500"
                strokeDasharray={`${profileCompletion}, 100`}
                strokeWidth="3"
                strokeLinecap="round"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
            </svg>
            <span className="absolute text-xs font-bold text-slate-200">
              {profileCompletion}%
            </span>
          </div>
          <div>
            <p className="text-sm font-medium text-slate-200">Profile Status</p>
            <p className="text-xs text-indigo-400 mt-0.5 cursor-pointer hover:underline">
              Complete profile
            </p>
          </div>
        </motion.div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {[
          {
            title: "Applied Jobs",
            value: "12",
            icon: HiOutlineBriefcase,
            color: "text-blue-500",
          },
          {
            title: "Interviews",
            value: "3",
            icon: HiOutlineCalendar,
            color: "text-purple-500",
          },
          {
            title: "Assessments",
            value: "1",
            icon: HiOutlineAcademicCap,
            color: "text-orange-500",
          },
          {
            title: "Offers",
            value: "1",
            icon: HiOutlineGift,
            color: "text-green-500",
          },
        ].map((stat, i) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
            className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-2xl p-4 sm:p-6"
          >
            <div
              className={`w-10 h-10 rounded-xl ${stat.color} bg-current bg-opacity-10 flex items-center justify-center mb-4`}
            >
              <stat.icon className={`w-6 h-6 ${stat.color}`} />
            </div>
            <p className="text-2xl sm:text-3xl font-bold text-slate-100">
              {stat.value}
            </p>
            <p className="text-sm text-slate-400 mt-1">{stat.title}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content Area */}
        <div className="lg:col-span-2 space-y-6">
          {/* Recent Applications */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-2xl p-6"
          >
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-semibold text-slate-100">
                Recent Applications
              </h2>
              <button className="text-sm text-indigo-400 hover:text-indigo-300 font-medium">
                View All
              </button>
            </div>
            <div className="space-y-4">
              {recentApplications.map((app) => (
                <div
                  key={app.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-xl bg-slate-800/30 border border-slate-800 hover:border-slate-700 transition-colors gap-4"
                >
                  <div className="flex gap-4 items-center">
                    <div className="w-12 h-12 rounded-lg bg-slate-800 flex items-center justify-center shrink-0 font-bold text-lg text-slate-400 border border-slate-700">
                      {app.company.charAt(0)}
                    </div>
                    <div>
                      <h3 className="text-sm font-medium text-slate-200">
                        {app.job}
                      </h3>
                      <p className="text-xs text-slate-400 mt-1">
                        {app.company} • Applied on {app.date}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between sm:justify-end sm:gap-6 w-full sm:w-auto mt-2 sm:mt-0 border-t border-slate-800/50 sm:border-0 pt-3 sm:pt-0">
                    <span
                      className={`px-2.5 py-1 rounded-full text-xs font-medium border ${app.statusColor}`}
                    >
                      {app.status}
                    </span>
                    <button className="text-xs text-slate-400 hover:text-slate-200 underline decoration-slate-600 underline-offset-2">
                      Details
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Upcoming Interviews */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-2xl p-6"
          >
            <h2 className="text-lg font-semibold text-slate-100 mb-6">
              Upcoming Interviews
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {upcomingInterviews.map((interview) => (
                <div
                  key={interview.id}
                  className="p-4 rounded-xl bg-gradient-to-br from-indigo-900/20 to-slate-900 border border-indigo-500/20 relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 p-3 opacity-10">
                    <HiOutlineCalendar className="w-16 h-16 text-indigo-500" />
                  </div>
                  <div className="relative z-10">
                    <span className="inline-block px-2 py-1 bg-indigo-500/20 text-indigo-400 text-[10px] font-bold uppercase tracking-wider rounded mb-3">
                      {interview.date} • {interview.time}
                    </span>
                    <h3 className="text-sm font-medium text-slate-200">
                      {interview.job}
                    </h3>
                    <p className="text-xs text-slate-400 mt-1">
                      {interview.company}
                    </p>
                    <p className="text-xs text-slate-500 mt-3 flex items-center gap-1.5">
                      <HiOutlineCheckCircle className="w-4 h-4 text-emerald-500" />
                      {interview.type}
                    </p>
                    <div className="mt-4 flex gap-2">
                      <button className="flex-1 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-medium rounded-lg transition-colors">
                        Join Call
                      </button>
                      <button className="flex-1 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium rounded-lg transition-colors border border-slate-700">
                        Details
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Right Sidebar Area */}
        <div className="space-y-6">
          {/* Resume Match Score */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-2xl p-6 flex flex-col items-center text-center"
          >
            <h3 className="text-sm font-medium text-slate-200 mb-6 w-full text-left">
              Resume Strength
            </h3>
            <div className="relative w-32 h-32 mb-4">
              <svg
                className="w-full h-full transform -rotate-90"
                viewBox="0 0 36 36"
              >
                <path
                  className="text-slate-800"
                  strokeWidth="3"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <path
                  className="text-emerald-500"
                  strokeDasharray={`${resumeScore}, 100`}
                  strokeWidth="3"
                  strokeLinecap="round"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-bold text-slate-100">
                  {resumeScore}
                </span>
                <span className="text-[10px] text-slate-400 uppercase tracking-wide">
                  Excellent
                </span>
              </div>
            </div>
            <p className="text-xs text-slate-400 px-4">
              Your resume ranks in the top 15% of candidates for similar roles.
            </p>
            <button className="mt-4 text-xs font-medium text-indigo-400 hover:text-indigo-300">
              View detailed analysis &rarr;
            </button>
          </motion.div>

          {/* Skill & Career Recommendations */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.7 }}
            className="bg-gradient-to-br from-indigo-900/30 to-violet-900/20 backdrop-blur-xl border border-indigo-500/20 rounded-2xl p-6"
          >
            <div className="flex items-center gap-2 mb-4">
              <HiOutlineSparkles className="w-5 h-5 text-indigo-400" />
              <h3 className="text-sm font-semibold text-slate-100">
                Career Recommendations
              </h3>
            </div>
            <ul className="space-y-3">
              <li className="flex gap-3 text-sm p-3 bg-slate-900/50 rounded-lg border border-slate-800">
                <div className="w-2 h-2 mt-1.5 rounded-full bg-indigo-400 shrink-0" />
                <p className="text-slate-300 text-xs leading-relaxed">
                  <span className="text-slate-100 font-medium">
                    Add AWS certification.
                  </span>{" "}
                  Jobs you've applied to frequently require AWS knowledge.
                </p>
              </li>
              <li className="flex gap-3 text-sm p-3 bg-slate-900/50 rounded-lg border border-slate-800">
                <div className="w-2 h-2 mt-1.5 rounded-full bg-emerald-400 shrink-0" />
                <p className="text-slate-300 text-xs leading-relaxed">
                  <span className="text-slate-100 font-medium">
                    Prepare for System Design.
                  </span>{" "}
                  Your upcoming interview at TechCorp typically includes this.
                </p>
              </li>
            </ul>
          </motion.div>

          {/* Quick Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="grid grid-cols-2 gap-3"
          >
            <button className="flex flex-col items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-xl hover:bg-slate-800 hover:border-slate-700 transition-all group">
              <HiOutlineDocumentSearch className="w-6 h-6 text-slate-400 group-hover:text-blue-400 mb-2 transition-colors" />
              <span className="text-xs font-medium text-slate-300">
                Find Jobs
              </span>
            </button>
            <button className="flex flex-col items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-xl hover:bg-slate-800 hover:border-slate-700 transition-all group">
              <HiOutlineUpload className="w-6 h-6 text-slate-400 group-hover:text-emerald-400 mb-2 transition-colors" />
              <span className="text-xs font-medium text-slate-300">
                Update Resume
              </span>
            </button>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
