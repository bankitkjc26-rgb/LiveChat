import { cn } from "@/lib/utils";

export function getInitials(fullName: string) {
  if (!fullName) return "?";
  const parts = fullName.trim().split(/\s+/);
  const first = parts[0]?.[0] ?? "";
  const last = parts.length > 1 ? (parts[parts.length - 1]?.[0] ?? "") : "";
  return (first + last).toUpperCase() || "?";
}

export function getGroupSpacing(isFirstInGroup?: boolean, isLastInGroup?: boolean) {
  const top = isFirstInGroup ? "mt-8" : "mt-0.5";
  const bottom = isLastInGroup ? "mb-8" : "mb-0.5";
  return cn(top, bottom);
}

export function getRadiusClasses(isOwn: boolean, isFirst: boolean, isLast: boolean) {
  if (isFirst && isLast) {
    return "rounded-2xl";
  }
  if (isFirst) {
    return isOwn ? "rounded-t-2xl rounded-bl-2xl" : "rounded-t-2xl rounded-br-2xl";
  }
  if (isLast) {
    return isOwn ? "rounded-b-2xl rounded-tl-2xl" : "rounded-b-2xl rounded-tr-2xl";
  }
  return isOwn ? "rounded-tl-2xl rounded-bl-2xl" : "rounded-tr-2xl rounded-br-2xl";
}

export function getBubbleClasses(isOwn: boolean) {
  const bubbleOwnClass = "bg-primary/10";
  const bubbleOtherClass = "bg-white border border-neutral-200";
  return isOwn ? bubbleOwnClass : bubbleOtherClass;
}
