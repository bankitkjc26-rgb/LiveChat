import React from "react";
import Image from "next/image";

type Size = "xs" | "sm" | "md" | "lg" | "xl";

interface AvatarProps {
  fullName?: string | null;
  avatarUrl?: string | null;
  size?: Size;
  className?: string;
  variant?: "blue" | "primary";
}

const sizeMap = {
  xs: "h-6 w-6 text-xs",
  sm: "h-8 w-8 text-sm",
  md: "h-10 w-10 text-base",
  lg: "h-12 w-12 text-lg",
  xl: "h-16 w-16 text-xl",
};

export const Avatar = ({ fullName, avatarUrl, size = "md", className = "", variant = "primary" }: AvatarProps) => {
  const displayName = fullName || "User";
  const initials = displayName
    .split(" ")
    .map((word) => word.charAt(0))
    .join("")
    .toUpperCase()
    .slice(0, 2);

  const backgroundColor =
    variant === "primary"
      ? "bg-gradient-to-br from-primary to-primary/80"
      : "bg-gradient-to-br from-blue-400 to-blue-600";

  return (
    <div className={`relative flex ${sizeMap[size]} ${className}`}>
      <div className={`aspect-square h-full w-full overflow-hidden rounded-full ${backgroundColor}`}>
        {avatarUrl ? (
          <Image
            src={avatarUrl}
            alt={displayName}
            width={size === "xs" ? 24 : size === "sm" ? 32 : size === "md" ? 40 : size === "lg" ? 48 : 64}
            height={size === "xs" ? 24 : size === "sm" ? 32 : size === "md" ? 40 : size === "lg" ? 48 : 64}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center font-medium text-white">{initials}</div>
        )}
      </div>
    </div>
  );
};
