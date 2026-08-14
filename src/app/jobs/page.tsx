"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";

export default function JobsPage() {
  const [jobs, setJobs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [employmentType, setEmploymentType] = useState<string[]>([]);
  const [workMode, setWorkMode] = useState<string[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const fetchJobs = async () => {
    setLoading(true);
    try {
      const queryParams = new URLSearchParams({
        page: page.toString(),
        limit: "10",
        ...(search && { search }),
        ...(employmentType.length && {
          employmentType: employmentType.join(","),
        }),
        ...(workMode.length && { workMode: workMode.join(",") }),
      });
      const res = await fetch(`/api/jobs?${queryParams}`);
      const data = await res.json();
      if (data.success) {
        setJobs(data.data);
        setTotalPages(data.pagination.totalPages);
      }
    } catch (error) {
      console.error("Failed to fetch jobs", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, [page, employmentType, workMode]); // Add dependencies

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setPage(1);
    fetchJobs();
  };

  const toggleEmploymentType = (type: string) => {
    setEmploymentType((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type],
    );
    setPage(1);
  };

  const toggleWorkMode = (mode: string) => {
    setWorkMode((prev) =>
      prev.includes(mode) ? prev.filter((m) => m !== mode) : [...prev, mode],
    );
    setPage(1);
  };

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 p-6 pt-24 font-sans">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-8">
        {/* Sidebar Filters */}
        <aside className="w-full lg:w-1/4 p-6 bg-gray-900/50 backdrop-blur-md rounded-2xl border border-gray-800 shadow-xl h-fit sticky top-24">
          <h2 className="text-xl font-semibold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-500">
            Filters
          </h2>

          <div className="mb-6">
            <h3 className="font-medium mb-3 text-gray-300">Employment Type</h3>
            {["Full-time", "Part-time", "Contract", "Internship"].map(
              (type) => (
                <label
                  key={type}
                  className="flex items-center gap-3 mb-2 cursor-pointer group"
                >
                  <input
                    type="checkbox"
                    checked={employmentType.includes(type)}
                    onChange={() => toggleEmploymentType(type)}
                    className="w-4 h-4 rounded bg-gray-800 border-gray-700 text-blue-500 focus:ring-blue-500 focus:ring-offset-gray-900"
                  />
                  <span className="text-gray-400 group-hover:text-gray-200 transition-colors">
                    {type}
                  </span>
                </label>
              ),
            )}
          </div>

          <div className="mb-6">
            <h3 className="font-medium mb-3 text-gray-300">Work Mode</h3>
            {["Remote", "Hybrid", "Onsite"].map((mode) => (
              <label
                key={mode}
                className="flex items-center gap-3 mb-2 cursor-pointer group"
              >
                <input
                  type="checkbox"
                  checked={workMode.includes(mode)}
                  onChange={() => toggleWorkMode(mode)}
                  className="w-4 h-4 rounded bg-gray-800 border-gray-700 text-blue-500 focus:ring-blue-500 focus:ring-offset-gray-900"
                />
                <span className="text-gray-400 group-hover:text-gray-200 transition-colors">
                  {mode}
                </span>
              </label>
            ))}
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1">
          <div className="mb-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <form onSubmit={handleSearch} className="w-full relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg
                  className="h-5 w-5 text-gray-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  ></path>
                </svg>
              </div>
              <input
                type="text"
                placeholder="Search jobs by title, skill, or keyword..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-gray-900/50 backdrop-blur border border-gray-800 rounded-xl focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 outline-none transition-all placeholder-gray-500 text-gray-200"
              />
              <button
                type="submit"
                className="absolute right-2 top-1.5 bottom-1.5 px-4 bg-blue-600 hover:bg-blue-500 text-white rounded-lg transition-colors font-medium"
              >
                Search
              </button>
            </form>

            <div className="flex gap-2">
              <button
                onClick={() => setViewMode("grid")}
                className={`p-2 rounded-lg transition-colors ${viewMode === "grid" ? "bg-gray-800 text-white" : "bg-transparent text-gray-500 hover:text-gray-300"}`}
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"
                  ></path>
                </svg>
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`p-2 rounded-lg transition-colors ${viewMode === "list" ? "bg-gray-800 text-white" : "bg-transparent text-gray-500 hover:text-gray-300"}`}
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h16M4 18h16"
                  ></path>
                </svg>
              </button>
            </div>
          </div>

          {loading ? (
            <div
              className={`grid gap-6 ${viewMode === "grid" ? "grid-cols-1 md:grid-cols-2" : "grid-cols-1"}`}
            >
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="animate-pulse bg-gray-900/50 rounded-2xl h-64 border border-gray-800"
                ></div>
              ))}
            </div>
          ) : jobs.length === 0 ? (
            <div className="text-center py-20 bg-gray-900/30 rounded-2xl border border-gray-800/50">
              <div className="text-gray-500 text-lg">
                No jobs found matching your criteria.
              </div>
            </div>
          ) : (
            <div
              className={`grid gap-6 ${viewMode === "grid" ? "grid-cols-1 xl:grid-cols-2" : "grid-cols-1"}`}
            >
              {jobs.map((job) => (
                <div
                  key={job._id}
                  className="group bg-gray-900/40 hover:bg-gray-800/60 backdrop-blur-sm p-6 rounded-2xl border border-gray-800 hover:border-gray-700 transition-all duration-300 flex flex-col shadow-lg hover:shadow-xl hover:-translate-y-1"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white font-bold text-xl shadow-inner">
                        {job.company?.name?.[0] || "C"}
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-100 group-hover:text-blue-400 transition-colors line-clamp-1">
                          {job.title}
                        </h3>
                        <p className="text-gray-400">
                          {job.company?.name || "Company Name"}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-4">
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-blue-500/10 text-blue-400 border border-blue-500/20">
                      {job.employmentType}
                    </span>
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-purple-500/10 text-purple-400 border border-purple-500/20">
                      {job.workMode}
                    </span>
                    {job.salaryMin && job.salaryMax && (
                      <span className="px-3 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                        ${(job.salaryMin / 1000).toFixed(0)}k - $
                        {(job.salaryMax / 1000).toFixed(0)}k
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2 text-gray-400 text-sm mb-6">
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.243-4.243a8 8 0 1111.314 0z"
                      ></path>
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                      ></path>
                    </svg>
                    {job.location}
                  </div>

                  <div className="mt-auto pt-4 border-t border-gray-800 flex justify-between items-center">
                    <div className="flex gap-2 max-w-[50%] overflow-hidden">
                      {job.skills?.slice(0, 3).map((skill: string) => (
                        <span
                          key={skill}
                          className="text-xs text-gray-500 bg-gray-800/50 px-2 py-1 rounded-md truncate"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                    <Link
                      href={`/jobs/${job._id}`}
                      className="px-5 py-2 bg-white/5 hover:bg-white/10 text-white rounded-lg transition-colors font-medium text-sm border border-white/10 hover:border-white/20"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center items-center gap-2 mt-10">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className="p-2 rounded-lg bg-gray-900 border border-gray-800 disabled:opacity-50 hover:bg-gray-800 transition-colors"
              >
                Previous
              </button>
              <span className="text-gray-400 mx-4">
                Page {page} of {totalPages}
              </span>
              <button
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                className="p-2 rounded-lg bg-gray-900 border border-gray-800 disabled:opacity-50 hover:bg-gray-800 transition-colors"
              >
                Next
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
