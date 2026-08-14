"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import { motion } from "framer-motion";
import {
  HiOutlineHome,
  HiOutlineBriefcase,
  HiOutlineUsers,
  HiOutlineClipboardList,
  HiOutlineCalendar,
  HiOutlineAcademicCap,
  HiOutlineGift,
  HiOutlineChartBar,
  HiOutlineCog,
  HiOutlineLogout,
  HiOutlineMenu,
  HiOutlineX,
  HiOutlineUser,
  HiOutlineShieldCheck,
  HiOutlineOfficeBuilding,
  HiOutlineDocumentSearch,
  HiOutlineChatAlt2,
  HiOutlinePlusCircle,
} from "react-icons/hi";

const ROLES = {
  RECRUITER: "RECRUITER",
  CANDIDATE: "CANDIDATE",
  ADMIN: "ADMIN",
  HIRING_MANAGER: "HIRING_MANAGER",
  INTERVIEWER: "INTERVIEWER",
};

const getNavItems = (role: string) => {
  const normalizedRole = (role || "").toUpperCase();
  switch (normalizedRole) {
    case ROLES.RECRUITER:
      return [
        {
          name: "Dashboard",
          path: "/dashboard/recruiter",
          icon: HiOutlineHome,
        },
        { name: "Jobs", path: "/dashboard/jobs", icon: HiOutlineBriefcase },
        {
          name: "Candidates",
          path: "/dashboard/candidates",
          icon: HiOutlineUsers,
        },
        {
          name: "Applications",
          path: "/dashboard/applications",
          icon: HiOutlineClipboardList,
        },
        {
          name: "Interviews",
          path: "/dashboard/interviews",
          icon: HiOutlineCalendar,
        },
        {
          name: "Assessments",
          path: "/dashboard/assessments",
          icon: HiOutlineAcademicCap,
        },
        { name: "Offers", path: "/dashboard/offers", icon: HiOutlineGift },
        {
          name: "Analytics",
          path: "/dashboard/analytics",
          icon: HiOutlineChartBar,
        },
        { name: "Settings", path: "/dashboard/settings", icon: HiOutlineCog },
      ];
    case ROLES.CANDIDATE:
      return [
        {
          name: "Dashboard",
          path: "/dashboard/candidate",
          icon: HiOutlineHome,
        },
        { name: "Find Jobs", path: "/jobs", icon: HiOutlineDocumentSearch },
        {
          name: "My Applications",
          path: "/dashboard/candidate/applications",
          icon: HiOutlineClipboardList,
        },
        {
          name: "Interviews",
          path: "/dashboard/candidate/interviews",
          icon: HiOutlineCalendar,
        },
        {
          name: "Assessments",
          path: "/dashboard/candidate/assessments",
          icon: HiOutlineAcademicCap,
        },
        {
          name: "Offers",
          path: "/dashboard/candidate/offers",
          icon: HiOutlineGift,
        },
        {
          name: "Profile",
          path: "/dashboard/candidate/profile",
          icon: HiOutlineUser,
        },
        { name: "Settings", path: "/dashboard/settings", icon: HiOutlineCog },
      ];
    case ROLES.ADMIN:
      return [
        { name: "Dashboard", path: "/dashboard/admin", icon: HiOutlineHome },
        { name: "Users", path: "/dashboard/admin/users", icon: HiOutlineUsers },
        {
          name: "Companies",
          path: "/dashboard/admin/companies",
          icon: HiOutlineOfficeBuilding,
        },
        {
          name: "Jobs",
          path: "/dashboard/admin/jobs",
          icon: HiOutlineBriefcase,
        },
        {
          name: "Assessments",
          path: "/dashboard/admin/assessments",
          icon: HiOutlineAcademicCap,
        },
        {
          name: "Analytics",
          path: "/dashboard/admin/analytics",
          icon: HiOutlineChartBar,
        },
        {
          name: "Settings",
          path: "/dashboard/admin/settings",
          icon: HiOutlineCog,
        },
        {
          name: "Audit Logs",
          path: "/dashboard/admin/audit-logs",
          icon: HiOutlineShieldCheck,
        },
      ];
    case ROLES.HIRING_MANAGER:
      return [
        {
          name: "Dashboard",
          path: "/dashboard/hiring-manager",
          icon: HiOutlineHome,
        },
        {
          name: "Candidates",
          path: "/dashboard/hiring-manager/candidates",
          icon: HiOutlineUsers,
        },
        {
          name: "Interviews",
          path: "/dashboard/hiring-manager/interviews",
          icon: HiOutlineCalendar,
        },
        {
          name: "Feedback",
          path: "/dashboard/hiring-manager/feedback",
          icon: HiOutlineChatAlt2,
        },
        {
          name: "Analytics",
          path: "/dashboard/hiring-manager/analytics",
          icon: HiOutlineChartBar,
        },
      ];
    case ROLES.INTERVIEWER:
      return [
        {
          name: "Dashboard",
          path: "/dashboard/interviewer",
          icon: HiOutlineHome,
        },
        {
          name: "Interviews",
          path: "/dashboard/interviewer/interviews",
          icon: HiOutlineCalendar,
        },
        {
          name: "Feedback",
          path: "/dashboard/interviewer/feedback",
          icon: HiOutlineChatAlt2,
        },
      ];
    default:
      return [{ name: "Dashboard", path: "/dashboard", icon: HiOutlineHome }];
  }
};

interface SidebarProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

export default function Sidebar({ isOpen, setIsOpen }: SidebarProps) {
  const { data: session } = useSession();
  const pathname = usePathname();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isDesktop, setIsDesktop] = useState(true);

  useEffect(() => {
    const checkWidth = () => setIsDesktop(window.innerWidth >= 1024);
    checkWidth();
    window.addEventListener('resize', checkWidth);
    return () => window.removeEventListener('resize', checkWidth);
  }, []);

  // Default to candidate if no role is found for now
  const userRole = (session?.user as any)?.role || ROLES.CANDIDATE;
  const navItems = getNavItems(userRole);

  const toggleSidebar = () => {
    if (!isDesktop) {
      setIsOpen(!isOpen);
    } else {
      setIsCollapsed(!isCollapsed);
    }
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/80 backdrop-blur-sm lg:hidden transition-opacity"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{
          width: isCollapsed && isDesktop ? 80 : 280,
          x: !isOpen && !isDesktop ? -300 : 0,
        }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className={`fixed inset-y-0 left-0 z-50 flex flex-col h-screen bg-slate-900/95 backdrop-blur-md border-r border-slate-800 text-slate-300 shadow-xl overflow-hidden`}
      >
        {/* Logo Area */}
        <div className="flex items-center justify-between h-16 px-4 border-b border-slate-800 shrink-0">
          <Link href="/" className="flex items-center gap-2 overflow-hidden">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shrink-0 shadow-lg shadow-indigo-500/20">
              <span className="text-white font-bold text-lg">H</span>
            </div>
            {!isCollapsed && (
              <span className="font-bold text-xl bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-violet-400 whitespace-nowrap">
                HireSmart
              </span>
            )}
          </Link>
          <button
            onClick={toggleSidebar}
            className="p-1.5 rounded-md hover:bg-slate-800 text-slate-400 hover:text-slate-200 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            {!isDesktop ? (
              <HiOutlineX size={20} />
            ) : (
              <HiOutlineMenu size={20} />
            )}
          </button>
        </div>

        {/* Navigation Links */}
        <div className="flex-1 overflow-y-auto py-4 px-3 space-y-1 scrollbar-hide">
          {navItems.map((item) => {
            const isActive =
              pathname === item.path || pathname.startsWith(`${item.path}/`);
            return (
              <Link
                key={item.name}
                href={item.path}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group ${
                  isActive
                    ? "bg-indigo-500/10 text-indigo-400 font-medium"
                    : "hover:bg-slate-800/50 hover:text-slate-200"
                }`}
                title={isCollapsed ? item.name : undefined}
              >
                <item.icon
                  className={`shrink-0 w-5 h-5 ${isActive ? "text-indigo-400" : "text-slate-400 group-hover:text-slate-200"}`}
                />
                {!isCollapsed && <span className="truncate">{item.name}</span>}
                {isActive && !isCollapsed && (
                  <motion.div
                    layoutId="activeNav"
                    className="absolute left-0 w-1 h-8 bg-indigo-500 rounded-r-full"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.2 }}
                  />
                )}
              </Link>
            );
          })}
        </div>

        {/* User Info & Logout */}
        <div className="p-4 border-t border-slate-800 shrink-0">
          <div
            className={`flex items-center ${isCollapsed ? "justify-center" : "gap-3"} mb-4`}
          >
            <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center shrink-0 border border-slate-700 overflow-hidden">
              {session?.user?.image ? (
                <img
                  src={session.user.image}
                  alt="Avatar"
                  className="w-full h-full object-cover"
                />
              ) : (
                <HiOutlineUser className="w-5 h-5 text-slate-400" />
              )}
            </div>
            {!isCollapsed && (
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-slate-200 truncate">
                  {session?.user?.name || "User Name"}
                </p>
                <p className="text-xs text-slate-500 truncate capitalize">
                  {userRole.toLowerCase().replace("_", " ")}
                </p>
              </div>
            )}
          </div>

          <button
            onClick={() => signOut({ callbackUrl: "/" })}
            className={`flex items-center w-full gap-3 px-3 py-2 text-sm font-medium text-rose-400 rounded-lg hover:bg-rose-500/10 transition-colors ${
              isCollapsed ? "justify-center" : ""
            }`}
            title={isCollapsed ? "Logout" : undefined}
          >
            <HiOutlineLogout className="shrink-0 w-5 h-5" />
            {!isCollapsed && <span>Logout</span>}
          </button>
        </div>
      </motion.aside>
    </>
  );
}
