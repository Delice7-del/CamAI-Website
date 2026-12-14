import React from "react";

interface CamAILogoProps {
  variant?: "dark" | "light";
  size?: "sm" | "md" | "lg";
}

export function CamAILogo({ variant = "dark", size = "md" }: CamAILogoProps) {
  const iconSize = size === "sm" ? 30 : size === "lg" ? 40 : 34;
  const textSize =
    size === "sm" ? "text-lg" : size === "lg" ? "text-2xl" : "text-xl";
  const textColor = variant === "light" ? "text-white" : "text-[#102A43]";

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="2"
          y="2"
          width="36"
          height="36"
          rx="10"
          fill={variant === "light" ? "#174A70" : "#102A43"}
        />
        <rect
          x="2.75"
          y="2.75"
          width="34.5"
          height="34.5"
          rx="9.25"
          stroke="#70C9F5"
          strokeOpacity="0.45"
          strokeWidth="1.5"
        />
        {/* Lens aperture frame */}
        <path
          d="M12 14.5C12 13.1193 13.1193 12 14.5 12H17.5M22.5 12H25.5C26.8807 12 28 13.1193 28 14.5V17.5M28 22.5V25.5C28 26.8807 26.8807 28 25.5 28H22.5M17.5 28H14.5C13.1193 28 12 26.8807 12 25.5V22.5"
          stroke="#70C9F5"
          strokeWidth="2"
          strokeLinecap="round"
        />
        {/* AI Iris */}
        <circle
          cx="20"
          cy="20"
          r="5"
          stroke="#38A9E8"
          strokeWidth="2"
          fill="#70C9F5"
          fillOpacity="0.2"
        />
        <circle cx="20" cy="20" r="2.1" fill="#FFFFFF" />
        {/* Smart indicator dot */}
        <circle cx="29.5" cy="10.5" r="2" fill="#70C9F5" />
      </svg>
      <span
        className={`${textSize} font-bold tracking-tight leading-none ${textColor}`}
      >
        Cam<span className="text-[#38A9E8]">AI</span>
      </span>
    </span>
  );
}
