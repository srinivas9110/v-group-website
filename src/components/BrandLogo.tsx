import React from "react";

interface BrandLogoProps {
  variant?: "lockup" | "mark" | "flame";
  tone?: "light" | "dark";
  className?: string;
}

export function BrandLogo({
  variant = "lockup",
  tone = "light",
  className = "",
}: BrandLogoProps) {
  const vColor = tone === "dark" ? "#F7F5F0" : "#183A3E";
  const textColor = tone === "dark" ? "#F7F5F0" : "#122022";
  const subTextColor = tone === "dark" ? "#DECBB2" : "#183A3E";

  if (variant === "flame") {
    return (
      <svg
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden="true"
        className={className || "h-7 w-7"}
      >
        <path
          d="M16.5 3C20.4 9.2 24.2 14.2 21.5 21.2C20.1 24.8 17.2 27 16 29C14.3 25.2 11.8 22.5 12.2 17.5C12.6 13.3 15.4 8.3 16.5 3Z"
          fill="#E05A16"
        />
      </svg>
    );
  }

  if (variant === "mark") {
    return (
      <svg
        viewBox="0 0 48 48"
        fill="none"
        aria-label="V Group Mark"
        className={className || "h-9 w-9"}
      >
        <path d="M7 11L21 41L26.5 29.5L17.5 11H7Z" fill={vColor} />
        <path d="M30.5 11L23.5 26L28 35.5L41 11H30.5Z" fill={vColor} />
        <path
          d="M24 5C27 9.8 30 13.6 27.9 19C26.9 21.5 24.8 23.2 23.8 24.8C22.5 21.9 20.6 19.8 21 16C21.3 12.8 23.2 9.1 24 5Z"
          fill="#E05A16"
        />
      </svg>
    );
  }

  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg
        viewBox="0 0 48 48"
        fill="none"
        aria-hidden="true"
        className="h-9 w-9 shrink-0"
      >
        <path d="M7 11L21 41L26.5 29.5L17.5 11H7Z" fill={vColor} />
        <path d="M30.5 11L23.5 26L28 35.5L41 11H30.5Z" fill={vColor} />
        <path
          d="M24 5C27 9.8 30 13.6 27.9 19C26.9 21.5 24.8 23.2 23.8 24.8C22.5 21.9 20.6 19.8 21 16C21.3 12.8 23.2 9.1 24 5Z"
          fill="#E05A16"
        />
      </svg>
      <div className="flex flex-col leading-none">
        <span
          className="font-serif text-lg font-semibold tracking-tight"
          style={{ color: textColor }}
        >
          V GROUP
        </span>
        <span
          className="text-[9px] font-semibold uppercase tracking-[0.22em]"
          style={{ color: subTextColor }}
        >
          Fenestration &amp; Interiors
        </span>
      </div>
    </div>
  );
}
