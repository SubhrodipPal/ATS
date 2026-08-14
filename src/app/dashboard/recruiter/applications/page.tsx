'use client';

import React, { useState } from 'react';
import KanbanBoard from '@/components/kanban/KanbanBoard';
import { IApplication, ApplicationStatus } from '@/types';

const MOCK_APPLICATIONS: IApplication[] = [
  {
    _id: 'app-1',
    candidate: { _id: 'c-1', name: 'Alice Johnson', email: 'alice@example.com', role: 'candidate', emailVerified: true, twoFactorEnabled: false, createdAt: new Date(), updatedAt: new Date() },
    job: { _id: 'j-1', title: 'Frontend Developer', status: 'active' } as any,
    status: 'applied',
    appliedAt: new Date(),
    source: 'linkedin',
    statusHistory: [],
    resume: { _id: 'r-1', aiScore: 85 } as any
  },
  {
    _id: 'app-2',
    candidate: { _id: 'c-2', name: 'Bob Smith', email: 'bob@example.com', role: 'candidate', emailVerified: true, twoFactorEnabled: false, createdAt: new Date(), updatedAt: new Date() },
    job: { _id: 'j-1', title: 'Frontend Developer', status: 'active' } as any,
    status: 'screening',
    appliedAt: new Date(Date.now() - 86400000),
    source: 'direct',
    statusHistory: [],
    resume: { _id: 'r-2', aiScore: 92 } as any
  },
  {
    _id: 'app-3',
    candidate: { _id: 'c-3', name: 'Charlie Davis', email: 'charlie@example.com', role: 'candidate', emailVerified: true, twoFactorEnabled: false, createdAt: new Date(), updatedAt: new Date() },
    job: { _id: 'j-2', title: 'Backend Engineer', status: 'active' } as any,
    status: 'technical_interview',
    appliedAt: new Date(Date.now() - 3 * 86400000),
    source: 'referral',
    statusHistory: [],
    resume: { _id: 'r-3', aiScore: 78 } as any
  }
];

export default function ApplicationsPage() {
  const [view, setView] = useState<'kanban' | 'table'>('kanban');
  const [jobFilter, setJobFilter] = useState('all');
  const [applications, setApplications] = useState(MOCK_APPLICATIONS);

  const handleStatusChange = async (applicationId: string, newStatus: ApplicationStatus) => {
    setApplications(prev => prev.map(app => app._id === applicationId ? { ...app, status: newStatus } : app));
  };

  const filteredApps = jobFilter === 'all' 
    ? applications 
    : applications.filter(app => typeof app.job === 'object' && app.job._id === jobFilter);

  return (
    <div className="p-6 space-y-6 max-w-[1600px] mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-zinc-100">Application Pipeline</h1>
        
        <div className="flex items-center gap-4">
          <select 
            value={jobFilter} 
            onChange={(e) => setJobFilter(e.target.value)}
            className="bg-zinc-900 border border-zinc-800 text-zinc-200 rounded-lg px-3 py-2 outline-none focus:border-zinc-600 transition-colors"
          >
            <option value="all">All Jobs</option>
            <option value="j-1">Frontend Developer</option>
            <option value="j-2">Backend Engineer</option>
          </select>
          
          <div className="flex bg-zinc-900 p-1 rounded-lg border border-zinc-800">
            <button 
              onClick={() => setView('kanban')}
              className={`px-3 py-1.5 rounded-md text-sm transition-colors ${view === 'kanban' ? 'bg-zinc-800 text-zinc-100' : 'text-zinc-400 hover:text-zinc-200'}`}
            >
              Kanban
            </button>
            <button 
              onClick={() => setView('table')}
              className={`px-3 py-1.5 rounded-md text-sm transition-colors ${view === 'table' ? 'bg-zinc-800 text-zinc-100' : 'text-zinc-400 hover:text-zinc-200'}`}
            >
              Table
            </button>
          </div>
        </div>
      </div>

      {view === 'kanban' ? (
        <KanbanBoard applications={filteredApps} onStatusChange={handleStatusChange} />
      ) : (
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-zinc-800/50 border-b border-zinc-800 text-zinc-400 text-sm">
                <th className="p-4 font-medium">Candidate</th>
                <th className="p-4 font-medium">Job</th>
                <th className="p-4 font-medium">Status</th>
                <th className="p-4 font-medium">Score</th>
                <th className="p-4 font-medium">Applied</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/50">
              {filteredApps.map(app => (
                <tr key={app._id} className="hover:bg-zinc-800/30 transition-colors">
                  <td className="p-4">
                    <div className="text-zinc-100">{typeof app.candidate === 'object' ? app.candidate.name : 'Unknown'}</div>
                  </td>
                  <td className="p-4 text-zinc-300">{typeof app.job === 'object' ? app.job.title : 'Unknown'}</td>
                  <td className="p-4">
                    <span className="bg-zinc-800 text-zinc-300 px-2 py-1 rounded text-xs capitalize">
                      {app.status.replace('_', ' ')}
                    </span>
                  </td>
                  <td className="p-4">
                    {app.resume && typeof app.resume === 'object' && app.resume.aiScore ? (
                      <span className="text-green-400">{app.resume.aiScore}%</span>
                    ) : (
                      <span className="text-zinc-600">N/A</span>
                    )}
                  </td>
                  <td className="p-4 text-zinc-400 text-sm">
                    {new Date(app.appliedAt).toLocaleDateString()}
                  </td>
                </tr>
              ))}
              {filteredApps.length === 0 && (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-zinc-500">No applications found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
