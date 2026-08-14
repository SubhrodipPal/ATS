'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiUsers, FiHome, FiBriefcase, FiFileText, FiSearch, FiMoreVertical, FiEdit2, FiSlash } from 'react-icons/fi';

const mockUsers = [
  { id: 1, name: 'Alice Smith', email: 'alice@example.com', role: 'candidate', status: 'active', joined: '2023-01-15' },
  { id: 2, name: 'Bob Jones', email: 'bob@techcorp.com', role: 'recruiter', status: 'active', joined: '2023-02-20' },
  { id: 3, name: 'Charlie Brown', email: 'charlie@example.com', role: 'candidate', status: 'suspended', joined: '2023-03-10' },
  { id: 4, name: 'Admin User', email: 'admin@ats.com', role: 'admin', status: 'active', joined: '2022-11-01' },
];

const mockCompanies = [
  { id: 1, name: 'TechCorp Inc.', industry: 'Technology', size: '500-1000', jobsCount: 15 },
  { id: 2, name: 'Global Finance', industry: 'Finance', size: '1000-5000', jobsCount: 42 },
  { id: 3, name: 'Startup XYZ', industry: 'Software', size: '10-50', jobsCount: 3 },
];

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('users');
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="min-h-screen p-8 text-white">
      <div className="max-w-7xl mx-auto space-y-8">
        <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">
          Admin Control Panel
        </h1>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white/5 border border-white/10 rounded-xl p-6 flex items-center gap-4">
            <div className="p-3 bg-blue-500/20 text-blue-400 rounded-lg"><FiUsers className="w-6 h-6" /></div>
            <div><p className="text-sm text-gray-400">Total Users</p><p className="text-2xl font-bold">12,450</p></div>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-xl p-6 flex items-center gap-4">
            <div className="p-3 bg-purple-500/20 text-purple-400 rounded-lg"><FiHome className="w-6 h-6" /></div>
            <div><p className="text-sm text-gray-400">Companies</p><p className="text-2xl font-bold">842</p></div>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-xl p-6 flex items-center gap-4">
            <div className="p-3 bg-green-500/20 text-green-400 rounded-lg"><FiBriefcase className="w-6 h-6" /></div>
            <div><p className="text-sm text-gray-400">Active Jobs</p><p className="text-2xl font-bold">3,210</p></div>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-xl p-6 flex items-center gap-4">
            <div className="p-3 bg-yellow-500/20 text-yellow-400 rounded-lg"><FiFileText className="w-6 h-6" /></div>
            <div><p className="text-sm text-gray-400">Assessments</p><p className="text-2xl font-bold">45,120</p></div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 border-b border-white/10 pb-4">
          <button 
            onClick={() => setActiveTab('users')}
            className={`px-4 py-2 font-medium rounded-lg transition-colors ${activeTab === 'users' ? 'bg-white/10 text-white' : 'text-gray-400 hover:text-white'}`}
          >
            Users Management
          </button>
          <button 
            onClick={() => setActiveTab('companies')}
            className={`px-4 py-2 font-medium rounded-lg transition-colors ${activeTab === 'companies' ? 'bg-white/10 text-white' : 'text-gray-400 hover:text-white'}`}
          >
            Companies
          </button>
          <button 
            onClick={() => setActiveTab('settings')}
            className={`px-4 py-2 font-medium rounded-lg transition-colors ${activeTab === 'settings' ? 'bg-white/10 text-white' : 'text-gray-400 hover:text-white'}`}
          >
            Platform Settings
          </button>
        </div>

        {/* Content Area */}
        <div className="bg-white/5 border border-white/10 rounded-xl overflow-hidden backdrop-blur-sm">
          <div className="p-4 border-b border-white/10 flex justify-between items-center bg-black/20">
            <div className="relative w-64">
              <FiSearch className="w-4 h-4 absolute left-3 top-3 text-gray-400" />
              <input 
                type="text" 
                placeholder={`Search ${activeTab}...`}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-lg pl-9 pr-4 py-2 text-sm text-white focus:outline-none focus:border-blue-500"
              />
            </div>
            {activeTab === 'settings' && (
              <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-sm font-medium transition-colors">
                Save Changes
              </button>
            )}
          </div>

          <div className="overflow-x-auto">
            {activeTab === 'users' && (
              <table className="w-full text-left text-sm">
                <thead className="bg-white/5 text-gray-300">
                  <tr>
                    <th className="p-4 font-medium">Name</th>
                    <th className="p-4 font-medium">Email</th>
                    <th className="p-4 font-medium">Role</th>
                    <th className="p-4 font-medium">Status</th>
                    <th className="p-4 font-medium">Joined Date</th>
                    <th className="p-4 font-medium text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {mockUsers.map((user) => (
                    <tr key={user.id} className="hover:bg-white/5 transition-colors">
                      <td className="p-4">{user.name}</td>
                      <td className="p-4 text-gray-400">{user.email}</td>
                      <td className="p-4">
                        <span className={`px-2 py-1 rounded text-xs uppercase tracking-wider
                          ${user.role === 'admin' ? 'bg-purple-500/20 text-purple-300' : 
                            user.role === 'recruiter' ? 'bg-blue-500/20 text-blue-300' : 
                            'bg-gray-500/20 text-gray-300'}`}>
                          {user.role}
                        </span>
                      </td>
                      <td className="p-4">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1 w-max
                          ${user.status === 'active' ? 'text-green-400' : 'text-red-400'}`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${user.status === 'active' ? 'bg-green-400' : 'bg-red-400'}`}></span>
                          {user.status}
                        </span>
                      </td>
                      <td className="p-4 text-gray-400">{user.joined}</td>
                      <td className="p-4 text-right">
                        <div className="flex justify-end gap-2">
                          <button className="p-1.5 text-gray-400 hover:text-white hover:bg-white/10 rounded transition-colors"><FiEdit2 className="w-4 h-4" /></button>
                          <button className="p-1.5 text-gray-400 hover:text-red-400 hover:bg-red-500/10 rounded transition-colors"><FiSlash className="w-4 h-4" /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}

            {activeTab === 'companies' && (
              <table className="w-full text-left text-sm">
                <thead className="bg-white/5 text-gray-300">
                  <tr>
                    <th className="p-4 font-medium">Company Name</th>
                    <th className="p-4 font-medium">Industry</th>
                    <th className="p-4 font-medium">Size</th>
                    <th className="p-4 font-medium">Active Jobs</th>
                    <th className="p-4 font-medium text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {mockCompanies.map((company) => (
                    <tr key={company.id} className="hover:bg-white/5 transition-colors">
                      <td className="p-4 font-medium">{company.name}</td>
                      <td className="p-4 text-gray-400">{company.industry}</td>
                      <td className="p-4 text-gray-400">{company.size}</td>
                      <td className="p-4"><span className="px-2 py-1 bg-white/10 rounded-md text-xs">{company.jobsCount} jobs</span></td>
                      <td className="p-4 text-right">
                        <button className="p-1.5 text-gray-400 hover:text-white hover:bg-white/10 rounded transition-colors"><FiMoreVertical className="w-4 h-4" /></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}

            {activeTab === 'settings' && (
              <div className="p-8 max-w-2xl space-y-6">
                <div>
                  <h3 className="text-lg font-medium mb-4">Platform Configuration</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm text-gray-400 mb-1">Maintenance Mode</label>
                      <select className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500">
                        <option value="off">Disabled</option>
                        <option value="on">Enabled (Admins only)</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm text-gray-400 mb-1">Max Upload Size (MB)</label>
                      <input type="number" defaultValue={10} className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500" />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-400 mb-1">Allowed File Types</label>
                      <input type="text" defaultValue=".pdf,.doc,.docx" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500" />
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
          
          {['users', 'companies'].includes(activeTab) && (
            <div className="p-4 border-t border-white/10 flex justify-between items-center text-sm text-gray-400 bg-black/20">
              <span>Showing 1 to 10 of 45 entries</span>
              <div className="flex gap-2">
                <button className="px-3 py-1 bg-white/5 hover:bg-white/10 rounded border border-white/10 transition-colors">Prev</button>
                <button className="px-3 py-1 bg-white/5 hover:bg-white/10 rounded border border-white/10 transition-colors">Next</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
