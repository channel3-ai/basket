import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function truncateText(input: string, maxLength = 50) {
  if (!input) return input;
  if (input.length <= maxLength) {
    return input;
  }
  return `${input.slice(0, maxLength).trimEnd()}...`;
}
