"use client";

import React, { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";

export default function JobDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [job, setJob] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const res = await fetch(`/api/jobs/${params.id}`);
        const data = await res.json();
        if (data.success) {
          setJob(data.data);
        }
      } catch (error) {
        console.error("Failed to fetch job", error);
      } finally {
        setLoading(false);
      }
    };
    if (params.id) {
      fetchJob();
    }
  }, [params.id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center text-white">
        Loading...
      </div>
    );
  }

  if (!job) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center text-white">
        Job not found.
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 p-6 pt-24 font-sans">
      <div className="max-w-4xl mx-auto">
        <Link
          href="/jobs"
          className="text-gray-400 hover:text-white mb-8 inline-flex items-center gap-2 transition-colors"
        >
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
              d="M10 19l-7-7m0 0l7-7m-7 7h18"
            ></path>
          </svg>
          Back to all jobs
        </Link>

        <div className="bg-gray-900/50 backdrop-blur-xl rounded-3xl border border-gray-800 shadow-2xl p-8 md:p-12">
          {/* Header */}
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-10 pb-10 border-b border-gray-800/50">
            <div className="flex items-center gap-6">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white font-bold text-3xl shadow-lg">
                {job.company?.name?.[0] || "C"}
              </div>
              <div>
                <h1 className="text-3xl md:text-4xl font-bold mb-2 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
                  {job.title}
                </h1>
                <p className="text-xl text-gray-400">
                  {job.company?.name || "Company Name"} •{" "}
                  {job.department || "General"}
                </p>
              </div>
            </div>
            <button className="w-full md:w-auto px-8 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-xl font-semibold shadow-lg shadow-blue-500/25 transition-all hover:-translate-y-0.5">
              Apply Now
            </button>
          </div>

          {/* Quick Info Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
            <div className="bg-gray-800/30 rounded-2xl p-4 border border-gray-800/50">
              <div className="text-gray-500 text-sm mb-1">Location</div>
              <div className="font-semibold text-gray-200">{job.location}</div>
            </div>
            <div className="bg-gray-800/30 rounded-2xl p-4 border border-gray-800/50">
              <div className="text-gray-500 text-sm mb-1">Employment Type</div>
              <div className="font-semibold text-gray-200">
                {job.employmentType}
              </div>
            </div>
            <div className="bg-gray-800/30 rounded-2xl p-4 border border-gray-800/50">
              <div className="text-gray-500 text-sm mb-1">Work Mode</div>
              <div className="font-semibold text-gray-200">{job.workMode}</div>
            </div>
            <div className="bg-gray-800/30 rounded-2xl p-4 border border-gray-800/50">
              <div className="text-gray-500 text-sm mb-1">Salary Range</div>
              <div className="font-semibold text-gray-200">
                {job.salaryMin && job.salaryMax
                  ? `$${job.salaryMin.toLocaleString()} - $${job.salaryMax.toLocaleString()}`
                  : "Not specified"}
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="space-y-10 text-gray-300 leading-relaxed">
            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">
                About the Role
              </h2>
              <div className="whitespace-pre-wrap">{job.description}</div>
            </section>

            {job.requirements && job.requirements.length > 0 && (
              <section>
                <h2 className="text-2xl font-semibold text-white mb-4">
                  Requirements
                </h2>
                <ul className="list-disc pl-5 space-y-2 marker:text-blue-500">
                  {job.requirements.map((req: string, i: number) => (
                    <li key={i}>{req}</li>
                  ))}
                </ul>
              </section>
            )}

            {job.benefits && job.benefits.length > 0 && (
              <section>
                <h2 className="text-2xl font-semibold text-white mb-4">
                  Benefits
                </h2>
                <ul className="list-disc pl-5 space-y-2 marker:text-emerald-500">
                  {job.benefits.map((benefit: string, i: number) => (
                    <li key={i}>{benefit}</li>
                  ))}
                </ul>
              </section>
            )}

            <section>
              <h2 className="text-xl font-semibold text-white mb-4">Skills</h2>
              <div className="flex flex-wrap gap-2">
                {job.skills?.map((skill: string) => (
                  <span
                    key={skill}
                    className="px-4 py-2 bg-gray-800 text-gray-300 rounded-xl border border-gray-700 text-sm font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </section>
          </div>

          {/* Footer Info */}
          <div className="mt-12 pt-8 border-t border-gray-800/50 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
            <div>Posted on: {new Date(job.createdAt).toLocaleDateString()}</div>
            {job.deadline && (
              <div>
                Apply before: {new Date(job.deadline).toLocaleDateString()}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
