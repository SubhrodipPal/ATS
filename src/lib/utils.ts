import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { ApplicationStatus } from "../types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: Date | string | number): string {
  if (!date) return "";
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(date));
}

export function formatCurrency(
  amount: number,
  currency: string = "USD",
): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatSalaryRange(
  min: number,
  max: number,
  currency: string = "USD",
): string {
  return `${formatCurrency(min, currency)} - ${formatCurrency(max, currency)}`;
}

export function getInitials(name: string): string {
  if (!name) return "??";
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].substring(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export function truncateText(text: string, maxLength: number): string {
  if (!text || text.length <= maxLength) return text || "";
  return `${text.substring(0, maxLength)}...`;
}

export function generateSlug(text: string): string {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^\w-]+/g, "")
    .replace(/--+/g, "-");
}

export function calculateMatchPercentage(
  candidateSkills: string[],
  requiredSkills: string[],
): number {
  if (!requiredSkills.length) return 100;
  if (!candidateSkills.length) return 0;

  const normalizedCandidateSkills = candidateSkills.map((s) =>
    s.toLowerCase().trim(),
  );
  const normalizedRequiredSkills = requiredSkills.map((s) =>
    s.toLowerCase().trim(),
  );

  const matches = normalizedRequiredSkills.filter((skill) =>
    normalizedCandidateSkills.includes(skill),
  ).length;

  return Math.round((matches / requiredSkills.length) * 100);
}

export function getStatusColor(status: ApplicationStatus | string): string {
  switch (status) {
    case "applied":
      return "bg-blue-500/10 text-blue-500 hover:bg-blue-500/20";
    case "screening":
      return "bg-purple-500/10 text-purple-500 hover:bg-purple-500/20";
    case "shortlisted":
      return "bg-amber-500/10 text-amber-500 hover:bg-amber-500/20";
    case "technical_interview":
    case "hr_interview":
      return "bg-orange-500/10 text-orange-500 hover:bg-orange-500/20";
    case "offer":
      return "bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500/20";
    case "hired":
      return "bg-green-500/10 text-green-500 hover:bg-green-500/20";
    case "rejected":
      return "bg-red-500/10 text-red-500 hover:bg-red-500/20";
    default:
      return "bg-gray-500/10 text-gray-500 hover:bg-gray-500/20";
  }
}

export function getStatusLabel(status: ApplicationStatus | string): string {
  switch (status) {
    case "applied":
      return "Applied";
    case "screening":
      return "Screening";
    case "shortlisted":
      return "Shortlisted";
    case "technical_interview":
      return "Technical Interview";
    case "hr_interview":
      return "HR Interview";
    case "offer":
      return "Offer Extended";
    case "hired":
      return "Hired";
    case "rejected":
      return "Rejected";
    default:
      return (status as string)
        .replace(/_/g, " ")
        .replace(/\b\w/g, (l) => l.toUpperCase());
  }
}

export function timeAgo(date: Date | string | number): string {
  const d = new Date(date);
  const now = new Date();
  const seconds = Math.round((now.getTime() - d.getTime()) / 1000);

  if (seconds < 60) return "just now";

  const minutes = Math.round(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;

  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${hours}h ago`;

  const days = Math.round(hours / 24);
  if (days < 30) return `${days}d ago`;

  const months = Math.round(days / 30);
  if (months < 12) return `${months}mo ago`;

  const years = Math.round(months / 12);
  return `${years}y ago`;
}

export function debounce<T extends (...args: any[]) => void>(
  fn: T,
  delay: number,
): (...args: Parameters<T>) => void {
  let timeoutId: ReturnType<typeof setTimeout>;

  return function (...args: Parameters<T>) {
    if (timeoutId) clearTimeout(timeoutId);
    timeoutId = setTimeout(() => {
      fn(...args);
    }, delay);
  };
}

export function validateEmail(email: string): boolean {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

export function validatePassword(password: string): {
  isValid: boolean;
  message: string;
} {
  if (password.length < 8)
    return {
      isValid: false,
      message: "Password must be at least 8 characters",
    };
  if (!/[A-Z]/.test(password))
    return {
      isValid: false,
      message: "Password must contain at least one uppercase letter",
    };
  if (!/[a-z]/.test(password))
    return {
      isValid: false,
      message: "Password must contain at least one lowercase letter",
    };
  if (!/[0-9]/.test(password))
    return {
      isValid: false,
      message: "Password must contain at least one number",
    };

  return { isValid: true, message: "Valid password" };
}

export function generateMeetingLink(): string {
  const id = Math.random().toString(36).substring(2, 12);
  return `https://meet.company.com/${id.slice(0, 3)}-${id.slice(3, 7)}-${id.slice(7)}`;
}

export const APPLICATION_STAGES = [
  { id: "applied", label: "Applied", color: "bg-blue-500 text-white" },
  { id: "screening", label: "Screening", color: "bg-purple-500 text-white" },
  { id: "shortlisted", label: "Shortlisted", color: "bg-amber-500 text-white" },
  {
    id: "technical_interview",
    label: "Technical Interview",
    color: "bg-orange-500 text-white",
  },
  {
    id: "hr_interview",
    label: "HR Interview",
    color: "bg-orange-400 text-white",
  },
  { id: "offer", label: "Offer", color: "bg-emerald-500 text-white" },
  { id: "hired", label: "Hired", color: "bg-green-500 text-white" },
  { id: "rejected", label: "Rejected", color: "bg-red-500 text-white" },
] as const;
