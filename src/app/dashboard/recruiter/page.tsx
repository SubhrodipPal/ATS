"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  BarChart,
  Bar,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts";
import {
  HiOutlineBriefcase,
  HiOutlineUsers,
  HiOutlineCalendar,
  HiOutlineClipboardList,
  HiOutlineTrendingUp,
  HiOutlineTrendingDown,
  HiOutlinePlus,
  HiOutlineSearch,
  HiOutlineVideoCamera,
  HiOutlineDocumentText,
} from "react-icons/hi";
import { useSession } from "next-auth/react";

// Mock Data
const hiringFunnelData = [
  { name: "Applied", count: 1240, color: "#3b82f6" }, // blue
  { name: "Screening", count: 850, color: "#eab308" }, // yellow
  { name: "Shortlisted", count: 320, color: "#a855f7" }, // purple
  { name: "Interview", count: 145, color: "#06b6d4" }, // cyan
  { name: "Offer", count: 42, color: "#22c55e" }, // green
  { name: "Hired", count: 28, color: "#10b981" }, // emerald
];

const monthlyTrendData = [
  { month: "Jan", hires: 12, applications: 240 },
  { month: "Feb", hires: 15, applications: 310 },
  { month: "Mar", hires: 18, applications: 350 },
  { month: "Apr", hires: 14, applications: 280 },
  { month: "May", hires: 22, applications: 420 },
  { month: "Jun", hires: 28, applications: 480 },
];

const recentApplications = [
  {
    id: 1,
    name: "Alice Freeman",
    job: "Senior Frontend Engineer",
    date: "2 hours ago",
    status: "In Review",
    statusColor: "bg-yellow-500/10 text-yellow-500 border-yellow-500/20",
  },
  {
    id: 2,
    name: "David Chen",
    job: "Product Manager",
    date: "5 hours ago",
    status: "Interview",
    statusColor: "bg-cyan-500/10 text-cyan-500 border-cyan-500/20",
  },
  {
    id: 3,
    name: "Emma Watson",
    job: "UX Designer",
    date: "1 day ago",
    status: "Shortlisted",
    statusColor: "bg-purple-500/10 text-purple-500 border-purple-500/20",
  },
  {
    id: 4,
    name: "James Smith",
    job: "Backend Developer",
    date: "1 day ago",
    status: "Applied",
    statusColor: "bg-blue-500/10 text-blue-500 border-blue-500/20",
  },
  {
    id: 5,
    name: "Sophia Lee",
    job: "Data Scientist",
    date: "2 days ago",
    status: "Offer",
    statusColor: "bg-green-500/10 text-green-500 border-green-500/20",
  },
];

const upcomingInterviews = [
  {
    id: 1,
    name: "Michael Brown",
    job: "DevOps Engineer",
    time: "Today, 2:00 PM",
    type: "Technical Round",
    icon: HiOutlineVideoCamera,
  },
  {
    id: 2,
    name: "Sarah Connor",
    job: "Marketing Lead",
    time: "Today, 4:30 PM",
    type: "Culture Fit",
    icon: HiOutlineUsers,
  },
  {
    id: 3,
    name: "John Doe",
    job: "Sales Director",
    time: "Tomorrow, 10:00 AM",
    type: "Final Round",
    icon: HiOutlineVideoCamera,
  },
];

const StatCard = ({
  title,
  value,
  icon: Icon,
  trend,
  trendValue,
  colorClass,
  delay,
}: any) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4, delay }}
    className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-2xl p-6 hover:bg-slate-900 transition-colors"
  >
    <div className="flex items-start justify-between">
      <div>
        <p className="text-sm font-medium text-slate-400 mb-1">{title}</p>
        <h3 className="text-3xl font-bold text-slate-100">{value}</h3>
      </div>
      <div className={`p-3 rounded-xl ${colorClass} bg-opacity-10 bg-current`}>
        <Icon className={`w-6 h-6 ${colorClass.replace("text-", "text-")}`} />
      </div>
    </div>
    <div className="mt-4 flex items-center text-sm">
      <span
        className={`flex items-center font-medium ${trend === "up" ? "text-emerald-400" : "text-rose-400"}`}
      >
        {trend === "up" ? (
          <HiOutlineTrendingUp className="mr-1" />
        ) : (
          <HiOutlineTrendingDown className="mr-1" />
        )}
        {trendValue}
      </span>
      <span className="text-slate-500 ml-2">vs last month</span>
    </div>
  </motion.div>
);

export default function RecruiterDashboard() {
  const { data: session } = useSession();
  const userName = session?.user?.name?.split(" ")[0] || "Recruiter";

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-100">
            Welcome back, {userName}
          </h1>
          <p className="text-slate-400 mt-1">
            Here's what's happening in your hiring pipeline today.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3"
        >
          <button className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-sm font-medium transition-colors border border-slate-700">
            Generate Report
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-sm font-medium transition-colors shadow-lg shadow-indigo-500/20">
            <HiOutlinePlus className="w-4 h-4" />
            Post Job
          </button>
        </motion.div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Open Jobs"
          value="24"
          icon={HiOutlineBriefcase}
          trend="up"
          trendValue="+12%"
          colorClass="text-blue-500"
          delay={0.1}
        />
        <StatCard
          title="Active Candidates"
          value="1,240"
          icon={HiOutlineUsers}
          trend="up"
          trendValue="+18%"
          colorClass="text-emerald-500"
          delay={0.2}
        />
        <StatCard
          title="Today's Interviews"
          value="8"
          icon={HiOutlineCalendar}
          trend="down"
          trendValue="-2"
          colorClass="text-purple-500"
          delay={0.3}
        />
        <StatCard
          title="Pending Reviews"
          value="142"
          icon={HiOutlineClipboardList}
          trend="up"
          trendValue="+5%"
          colorClass="text-orange-500"
          delay={0.4}
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Hiring Funnel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="lg:col-span-1 bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-2xl p-6"
        >
          <h3 className="text-lg font-semibold text-slate-100 mb-6">
            Hiring Funnel
          </h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={hiringFunnelData}
                layout="vertical"
                margin={{ top: 0, right: 30, left: 20, bottom: 0 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#1e293b"
                  horizontal={true}
                  vertical={false}
                />
                <XAxis
                  type="number"
                  stroke="#64748b"
                  tick={{ fill: "#64748b", fontSize: 12 }}
                />
                <YAxis
                  dataKey="name"
                  type="category"
                  stroke="#64748b"
                  tick={{ fill: "#94a3b8", fontSize: 12 }}
                  width={80}
                />
                <Tooltip
                  cursor={{ fill: "#1e293b", opacity: 0.4 }}
                  contentStyle={{
                    backgroundColor: "#0f172a",
                    borderColor: "#1e293b",
                    borderRadius: "8px",
                    color: "#f8fafc",
                  }}
                />
                <Bar dataKey="count" radius={[0, 4, 4, 0]} barSize={24}>
                  {hiringFunnelData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Monthly Trend */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="lg:col-span-2 bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-2xl p-6"
        >
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-semibold text-slate-100">
              Hiring Trend
            </h3>
            <select className="bg-slate-800 border border-slate-700 text-slate-300 text-sm rounded-lg focus:ring-indigo-500 focus:border-indigo-500 p-2 outline-none">
              <option>Last 6 months</option>
              <option>This year</option>
            </select>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={monthlyTrendData}
                margin={{ top: 5, right: 30, left: 0, bottom: 5 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#1e293b"
                  vertical={false}
                />
                <XAxis
                  dataKey="month"
                  stroke="#64748b"
                  tick={{ fill: "#94a3b8", fontSize: 12 }}
                />
                <YAxis
                  yAxisId="left"
                  stroke="#64748b"
                  tick={{ fill: "#94a3b8", fontSize: 12 }}
                />
                <YAxis
                  yAxisId="right"
                  orientation="right"
                  stroke="#64748b"
                  tick={{ fill: "#94a3b8", fontSize: 12 }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#0f172a",
                    borderColor: "#1e293b",
                    borderRadius: "8px",
                  }}
                  itemStyle={{ color: "#e2e8f0" }}
                />
                <Line
                  yAxisId="left"
                  type="monotone"
                  dataKey="applications"
                  stroke="#3b82f6"
                  strokeWidth={3}
                  dot={{
                    r: 4,
                    fill: "#3b82f6",
                    strokeWidth: 2,
                    stroke: "#0f172a",
                  }}
                  activeDot={{ r: 6 }}
                  name="Applications"
                />
                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey="hires"
                  stroke="#10b981"
                  strokeWidth={3}
                  dot={{
                    r: 4,
                    fill: "#10b981",
                    strokeWidth: 2,
                    stroke: "#0f172a",
                  }}
                  activeDot={{ r: 6 }}
                  name="Hires"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Applications Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.7 }}
          className="lg:col-span-2 bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-2xl overflow-hidden flex flex-col"
        >
          <div className="p-6 border-b border-slate-800 flex justify-between items-center">
            <h3 className="text-lg font-semibold text-slate-100">
              Recent Applications
            </h3>
            <button className="text-sm text-indigo-400 hover:text-indigo-300 font-medium">
              View All
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-slate-400">
              <thead className="text-xs uppercase bg-slate-800/50 text-slate-400">
                <tr>
                  <th scope="col" className="px-6 py-4 font-medium">
                    Candidate
                  </th>
                  <th scope="col" className="px-6 py-4 font-medium">
                    Job Title
                  </th>
                  <th scope="col" className="px-6 py-4 font-medium">
                    Applied
                  </th>
                  <th scope="col" className="px-6 py-4 font-medium">
                    Status
                  </th>
                  <th scope="col" className="px-6 py-4 font-medium text-right">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                {recentApplications.map((app) => (
                  <tr
                    key={app.id}
                    className="border-b border-slate-800/50 hover:bg-slate-800/30 transition-colors"
                  >
                    <td className="px-6 py-4 font-medium text-slate-200 whitespace-nowrap">
                      {app.name}
                    </td>
                    <td className="px-6 py-4">{app.job}</td>
                    <td className="px-6 py-4">{app.date}</td>
                    <td className="px-6 py-4">
                      <span
                        className={`px-2.5 py-1 rounded-full text-xs font-medium border ${app.statusColor}`}
                      >
                        {app.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="text-indigo-400 hover:text-indigo-300 font-medium text-xs bg-indigo-500/10 hover:bg-indigo-500/20 px-3 py-1.5 rounded-lg transition-colors">
                        Review
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Upcoming Interviews & Quick Actions */}
        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-2xl p-6"
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-semibold text-slate-100">
                Upcoming Interviews
              </h3>
            </div>
            <div className="space-y-4">
              {upcomingInterviews.map((interview) => (
                <div
                  key={interview.id}
                  className="flex gap-4 items-start p-3 rounded-xl hover:bg-slate-800/50 transition-colors border border-transparent hover:border-slate-800"
                >
                  <div className="w-10 h-10 rounded-lg bg-indigo-500/10 text-indigo-400 flex items-center justify-center shrink-0 border border-indigo-500/20">
                    <interview.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-slate-200">
                      {interview.name}
                    </h4>
                    <p className="text-xs text-slate-400 mt-0.5">
                      {interview.job} • {interview.type}
                    </p>
                    <p className="text-xs text-indigo-400 mt-1.5 font-medium">
                      {interview.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full mt-4 py-2 border border-slate-700 text-slate-300 rounded-lg text-sm font-medium hover:bg-slate-800 transition-colors">
              View Calendar
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.9 }}
            className="grid grid-cols-2 gap-3"
          >
            <button className="flex flex-col items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-xl hover:bg-slate-800 hover:border-slate-700 transition-all group">
              <HiOutlineSearch className="w-6 h-6 text-slate-400 group-hover:text-indigo-400 mb-2 transition-colors" />
              <span className="text-xs font-medium text-slate-300">
                Find Candidates
              </span>
            </button>
            <button className="flex flex-col items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-xl hover:bg-slate-800 hover:border-slate-700 transition-all group">
              <HiOutlineDocumentText className="w-6 h-6 text-slate-400 group-hover:text-purple-400 mb-2 transition-colors" />
              <span className="text-xs font-medium text-slate-300">
                Create Assessment
              </span>
            </button>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
