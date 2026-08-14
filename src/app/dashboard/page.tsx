"use client";

import { useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function DashboardIndexPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "unauthenticated") {
      router.replace("/login");
      return;
    }

    if (status === "authenticated" && session?.user) {
      const role = (session.user as any).role || "candidate";
      if (role === "admin") {
        router.replace("/dashboard/admin");
      } else if (role === "recruiter" || role === "hiring_manager") {
        router.replace("/dashboard/recruiter");
      } else {
        router.replace("/dashboard/candidate");
      }
    }
  }, [status, session, router]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-4">
      <div className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
      <p className="text-slate-400 font-medium">Redirecting to your dashboard...</p>
    </div>
  );
}
