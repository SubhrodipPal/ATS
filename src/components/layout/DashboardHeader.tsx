"use client";

import React, { useState } from "react";
import { useSession } from "next-auth/react";
import {
  HiOutlineSearch,
  HiOutlineBell,
  HiOutlineMoon,
  HiOutlineSun,
  HiOutlineMenu,
} from "react-icons/hi";
import { motion, AnimatePresence } from "framer-motion";

interface DashboardHeaderProps {
  onMenuClick: () => void;
}

export default function DashboardHeader({ onMenuClick }: DashboardHeaderProps) {
  const { data: session } = useSession();
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between h-16 px-4 sm:px-6 bg-slate-950/80 backdrop-blur-md border-b border-slate-800 shadow-sm">
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuClick}
          className="p-2 -ml-2 text-slate-400 rounded-lg hover:bg-slate-800 hover:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 lg:hidden"
        >
          <HiOutlineMenu className="w-6 h-6" />
        </button>

        {/* Global Search */}
        <div className="hidden sm:flex items-center max-w-md w-full relative">
          <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
            <HiOutlineSearch className="w-5 h-5 text-slate-500" />
          </div>
          <input
            type="text"
            className="block w-full sm:w-64 lg:w-96 p-2 pl-10 text-sm text-slate-200 bg-slate-900 border border-slate-700 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 placeholder-slate-400 transition-all focus:w-full"
            placeholder="Search jobs, candidates..."
          />
          <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
            <span className="text-xs text-slate-500 border border-slate-700 rounded px-1.5 py-0.5">
              ⌘K
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-4">
        {/* Search Mobile */}
        <button className="p-2 text-slate-400 rounded-full hover:bg-slate-800 hover:text-slate-200 sm:hidden">
          <HiOutlineSearch className="w-5 h-5" />
        </button>

        {/* Theme Toggle */}
        <button
          onClick={() => setIsDarkMode(!isDarkMode)}
          className="p-2 text-slate-400 rounded-full hover:bg-slate-800 hover:text-slate-200 focus:outline-none transition-colors"
        >
          {isDarkMode ? (
            <HiOutlineSun className="w-5 h-5" />
          ) : (
            <HiOutlineMoon className="w-5 h-5" />
          )}
        </button>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
            className="p-2 text-slate-400 rounded-full hover:bg-slate-800 hover:text-slate-200 focus:outline-none transition-colors relative"
          >
            <HiOutlineBell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-500"></span>
            </span>
          </button>

          <AnimatePresence>
            {isNotificationsOpen && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className="absolute right-0 mt-2 w-80 bg-slate-900 border border-slate-800 rounded-xl shadow-lg shadow-black/50 overflow-hidden z-50"
              >
                <div className="px-4 py-3 border-b border-slate-800 flex justify-between items-center">
                  <h3 className="font-semibold text-slate-200">
                    Notifications
                  </h3>
                  <span className="text-xs text-indigo-400 cursor-pointer hover:text-indigo-300">
                    Mark all read
                  </span>
                </div>
                <div className="max-h-[300px] overflow-y-auto">
                  <div className="px-4 py-3 border-b border-slate-800/50 hover:bg-slate-800/50 transition-colors cursor-pointer">
                    <p className="text-sm text-slate-300">
                      <span className="font-medium text-slate-200">
                        Sarah Jenkins
                      </span>{" "}
                      applied for Frontend Developer
                    </p>
                    <p className="text-xs text-slate-500 mt-1">
                      10 minutes ago
                    </p>
                  </div>
                  <div className="px-4 py-3 border-b border-slate-800/50 hover:bg-slate-800/50 transition-colors cursor-pointer">
                    <p className="text-sm text-slate-300">
                      Interview with{" "}
                      <span className="font-medium text-slate-200">
                        Alex Chen
                      </span>{" "}
                      starting in 30 mins
                    </p>
                    <p className="text-xs text-slate-500 mt-1">
                      30 minutes ago
                    </p>
                  </div>
                </div>
                <div className="px-4 py-2 border-t border-slate-800 bg-slate-900/50 text-center">
                  <span className="text-sm text-indigo-400 cursor-pointer hover:text-indigo-300">
                    View all notifications
                  </span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Profile Dropdown */}
        <div className="relative ml-2">
          <button
            onClick={() => setIsProfileOpen(!isProfileOpen)}
            className="flex items-center gap-2 focus:outline-none"
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 p-0.5">
              <div className="w-full h-full rounded-full bg-slate-900 border-2 border-transparent overflow-hidden">
                <img
                  src={
                    session?.user?.image ||
                    `https://ui-avatars.com/api/?name=${session?.user?.name || "User"}&background=1e293b&color=cbd5e1`
                  }
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </button>

          <AnimatePresence>
            {isProfileOpen && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className="absolute right-0 mt-2 w-48 bg-slate-900 border border-slate-800 rounded-xl shadow-lg shadow-black/50 overflow-hidden z-50 py-1"
              >
                <div className="px-4 py-2 border-b border-slate-800 mb-1">
                  <p className="text-sm font-medium text-slate-200 truncate">
                    {session?.user?.name || "User Name"}
                  </p>
                  <p className="text-xs text-slate-500 truncate">
                    {session?.user?.email || "user@example.com"}
                  </p>
                </div>
                <a
                  href="/dashboard/profile"
                  className="block px-4 py-2 text-sm text-slate-300 hover:bg-slate-800 hover:text-slate-100 transition-colors"
                >
                  Your Profile
                </a>
                <a
                  href="/dashboard/settings"
                  className="block px-4 py-2 text-sm text-slate-300 hover:bg-slate-800 hover:text-slate-100 transition-colors"
                >
                  Settings
                </a>
                <div className="border-t border-slate-800 mt-1 pt-1">
                  <button className="block w-full text-left px-4 py-2 text-sm text-rose-400 hover:bg-slate-800 hover:text-rose-300 transition-colors">
                    Sign out
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}
