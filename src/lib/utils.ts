import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Strip HTML tags and optionally truncate to maxLength. Used for plain-text previews (e.g. tour package listing). */
export function stripHtmlAndTruncate(html: string, maxLength: number = 120): string {
  if (!html?.trim()) return "";
  const text = html.replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength).trim() + "…";
}
