import type { EngineeringNodeId } from "../../constants/engineeringNodes";

interface NodeIconProps {
  id: EngineeringNodeId;
  accent: string;
  className?: string;
}

export const NodeIcon = ({
  id,
  accent,
  className = "h-7 w-7 shrink-0",
}: NodeIconProps) => {
  switch (id) {
    case "users":
      return (
        <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
          <circle cx="18" cy="12" r="5" fill={accent} />
          <path
            d="M9 28c0-5 4-8 9-8s9 3 9 8"
            fill="none"
            stroke={accent}
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      );
    case "frontend":
      return (
        <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
          <rect
            x="5"
            y="7"
            width="26"
            height="18"
            rx="3"
            fill="#FFFFFF"
            stroke="#18181B"
            strokeWidth="1.6"
          />
          <rect
            x="8.5"
            y="10.5"
            width="19"
            height="11"
            rx="1.2"
            fill={accent}
            fillOpacity="0.18"
            stroke={accent}
            strokeWidth="1.3"
          />
          <path
            d="M13 29h10M18 25v4"
            stroke="#18181B"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );
    case "backend":
      return (
        <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
          <rect
            x="6"
            y="7"
            width="24"
            height="6.5"
            rx="1.5"
            fill="#FFFFFF"
            stroke="#18181B"
            strokeWidth="1.5"
          />
          <rect
            x="6"
            y="15"
            width="24"
            height="6.5"
            rx="1.5"
            fill={accent}
            fillOpacity="0.16"
            stroke={accent}
            strokeWidth="1.5"
          />
          <rect
            x="6"
            y="23"
            width="24"
            height="6.5"
            rx="1.5"
            fill="#FFFFFF"
            stroke="#18181B"
            strokeWidth="1.5"
          />
          <circle cx="10" cy="10.2" r="1.2" fill={accent} />
          <circle cx="10" cy="18.2" r="1.2" fill={accent} />
          <circle cx="10" cy="26.2" r="1.2" fill="#18181B" />
        </svg>
      );
    case "ai":
      return (
        <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
          <polygon
            points="18,6 29,18 18,30 7,18"
            fill={accent}
            fillOpacity="0.14"
            stroke={accent}
            strokeWidth="1.6"
          />
          <circle cx="18" cy="18" r="3.2" fill={accent} />
        </svg>
      );
    case "queue":
      return (
        <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
          <path
            d="M18 8L29 13.5L18 19L7 13.5Z"
            fill={accent}
            fillOpacity="0.18"
            stroke={accent}
            strokeWidth="1.5"
          />
          <path
            d="M7 18.5L18 24L29 18.5"
            fill="none"
            stroke="#18181B"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M7 23.5L18 29L29 23.5"
            fill="none"
            stroke="#18181B"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "database":
      return (
        <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
          <ellipse
            cx="18"
            cy="10"
            rx="10"
            ry="3.8"
            fill={accent}
            fillOpacity="0.18"
            stroke={accent}
            strokeWidth="1.5"
          />
          <path
            d="M8 10v16c0 2.1 4.5 3.8 10 3.8s10-1.7 10-3.8V10"
            fill="none"
            stroke="#18181B"
            strokeWidth="1.5"
          />
          <path
            d="M8 18c0 2.1 4.5 3.8 10 3.8s10-1.7 10-3.8"
            fill="none"
            stroke={accent}
            strokeWidth="1.4"
          />
        </svg>
      );
    case "infrastructure":
      return (
        <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
          <rect
            x="4"
            y="19"
            width="28"
            height="9"
            rx="2"
            fill={accent}
            fillOpacity="0.14"
            stroke={accent}
            strokeWidth="1.5"
          />
          <rect
            x="7"
            y="10"
            width="7"
            height="7"
            rx="1.2"
            fill="#FFFFFF"
            stroke="#18181B"
            strokeWidth="1.4"
          />
          <rect
            x="14.5"
            y="8"
            width="7"
            height="9"
            rx="1.2"
            fill="#FFFFFF"
            stroke="#18181B"
            strokeWidth="1.4"
          />
          <rect
            x="22"
            y="10"
            width="7"
            height="7"
            rx="1.2"
            fill="#FFFFFF"
            stroke="#18181B"
            strokeWidth="1.4"
          />
        </svg>
      );
  }
};
