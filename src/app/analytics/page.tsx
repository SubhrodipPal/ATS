'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  BarChart, Bar, LineChart, Line, PieChart, Pie, AreaChart, Area, 
  Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer 
} from 'recharts';
import { FiDownload, FiFilter } from 'react-icons/fi';

const mockApplicationsPerJob = [
  { name: 'Senior Frontend Engineer', count: 145 },
  { name: 'Product Manager', count: 98 },
  { name: 'UX Designer', count: 120 },
  { name: 'Backend Engineer', count: 85 },
  { name: 'Data Scientist', count: 65 },
];

const mockHiringFunnel = [
  { stage: 'Applied', count: 1000 },
  { stage: 'Screened', count: 400 },
  { stage: 'Interviewed', count: 150 },
  { stage: 'Offered', count: 45 },
  { stage: 'Hired', count: 32 },
];

const mockTimeToHire = [
  { month: 'Jan', days: 45 },
  { month: 'Feb', days: 42 },
  { month: 'Mar', days: 38 },
  { month: 'Apr', days: 35 },
  { month: 'May', days: 30 },
  { month: 'Jun', days: 28 },
];

const mockOfferAcceptance = [
  { name: 'Accepted', value: 75, color: '#10b981' },
  { name: 'Rejected', value: 15, color: '#ef4444' },
  { name: 'Pending', value: 10, color: '#f59e0b' },
];

const mockSourceAnalysis = [
  { name: 'LinkedIn', value: 45, color: '#0077b5' },
  { name: 'Direct', value: 25, color: '#8b5cf6' },
  { name: 'Referral', value: 20, color: '#ec4899' },
  { name: 'Other', value: 10, color: '#64748b' },
];

const mockMonthlyHiring = [
  { month: 'Jan', hires: 12 },
  { month: 'Feb', hires: 15 },
  { month: 'Mar', hires: 25 },
  { month: 'Apr', hires: 18 },
  { month: 'May', hires: 30 },
  { month: 'Jun', hires: 45 },
];

export default function AnalyticsPage() {
  const [dateRange, setDateRange] = useState('6m');

  return (
    <div className="min-h-screen p-8 text-white">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">
            Analytics Dashboard
          </h1>
          <div className="flex gap-4">
            <select 
              value={dateRange} 
              onChange={(e) => setDateRange(e.target.value)}
              className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-blue-500"
            >
              <option value="30d">Last 30 Days</option>
              <option value="3m">Last 3 Months</option>
              <option value="6m">Last 6 Months</option>
              <option value="1y">Last Year</option>
            </select>
            <button className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-sm font-medium transition-colors">
              <FiDownload className="w-4 h-4" /> Export Report
            </button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            { label: 'Total Applications', value: '1,245', change: '+12%', color: 'text-blue-400' },
            { label: 'Interviews Scheduled', value: '342', change: '+5%', color: 'text-purple-400' },
            { label: 'Offers Sent', value: '89', change: '+18%', color: 'text-green-400' },
            { label: 'Avg Time to Hire', value: '28 days', change: '-4 days', color: 'text-yellow-400' }
          ].map((stat, i) => (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              key={i} 
              className="bg-white/5 border border-white/10 rounded-xl p-6 backdrop-blur-sm"
            >
              <p className="text-gray-400 text-sm font-medium mb-2">{stat.label}</p>
              <div className="flex items-end gap-3">
                <h3 className="text-3xl font-bold">{stat.value}</h3>
                <span className={`text-sm mb-1 ${stat.change.startsWith('+') ? 'text-green-400' : 'text-blue-400'}`}>
                  {stat.change}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Applications Per Job */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="bg-white/5 border border-white/10 rounded-xl p-6">
            <h3 className="text-lg font-semibold mb-6">Applications Per Job</h3>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={mockApplicationsPerJob} layout="vertical" margin={{ left: 50 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" horizontal={false} />
                  <XAxis type="number" stroke="#94a3b8" />
                  <YAxis dataKey="name" type="category" stroke="#94a3b8" width={120} tick={{fontSize: 12}} />
                  <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155' }} />
                  <Bar dataKey="count" fill="#3b82f6" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Hiring Funnel */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="bg-white/5 border border-white/10 rounded-xl p-6">
            <h3 className="text-lg font-semibold mb-6">Hiring Funnel</h3>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={mockHiringFunnel}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                  <XAxis dataKey="stage" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155' }} />
                  <Bar dataKey="count" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Time to Hire */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="bg-white/5 border border-white/10 rounded-xl p-6">
            <h3 className="text-lg font-semibold mb-6">Time to Hire (Days)</h3>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={mockTimeToHire}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="month" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155' }} />
                  <Line type="monotone" dataKey="days" stroke="#10b981" strokeWidth={3} dot={{ r: 4, fill: '#10b981' }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Offer Acceptance Rate & Sources */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="grid grid-cols-2 gap-6 bg-white/5 border border-white/10 rounded-xl p-6">
            <div>
              <h3 className="text-lg font-semibold mb-2">Offer Acceptance</h3>
              <div className="h-[250px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={mockOfferAcceptance} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                      {mockOfferAcceptance.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none' }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="flex justify-center gap-4 text-xs">
                {mockOfferAcceptance.map((item, i) => (
                  <div key={i} className="flex items-center gap-1">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                    {item.name}
                  </div>
                ))}
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-2">Candidate Sources</h3>
              <div className="h-[250px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={mockSourceAnalysis} cx="50%" cy="50%" outerRadius={80} dataKey="value">
                      {mockSourceAnalysis.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none' }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-xs">
                {mockSourceAnalysis.map((item, i) => (
                  <div key={i} className="flex items-center gap-1">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                    {item.name}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Monthly Hiring Trend */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="lg:col-span-2 bg-white/5 border border-white/10 rounded-xl p-6">
            <h3 className="text-lg font-semibold mb-6">Monthly Hiring Trend</h3>
            <div className="h-[350px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={mockMonthlyHiring}>
                  <defs>
                    <linearGradient id="colorHires" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#ec4899" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#ec4899" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="month" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155' }} />
                  <Area type="monotone" dataKey="hires" stroke="#ec4899" fillOpacity={1} fill="url(#colorHires)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
