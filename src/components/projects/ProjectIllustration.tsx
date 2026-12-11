interface ProjectIllustrationProps {
  projectId: string;
}

export const ProjectIllustration = ({
  projectId,
}: ProjectIllustrationProps) => {
  switch (projectId) {
    case "donation-management":
      return (
        <svg
          viewBox="0 0 280 176"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full"
          aria-hidden="true"
        >
          {/* Isometric base grid */}
          <path
            d="M140 152L46 106L140 60L234 106L140 152Z"
            fill="#FAFAFA"
            stroke="#E5E5E5"
            strokeWidth="1.2"
          />
          {/* Left ledger block */}
          <g className="transition-transform duration-300 group-hover:-translate-y-1">
            <path
              d="M92 92L64 78L92 64L120 78L92 92Z"
              fill="#FFFFFF"
              stroke="#18181B"
              strokeWidth="1.2"
            />
            <path
              d="M64 78V104L92 118V92L64 78Z"
              fill="#F4F4F5"
              stroke="#18181B"
              strokeWidth="1.2"
            />
            <path
              d="M120 78V104L92 118V92L120 78Z"
              fill="#E4E4E7"
              stroke="#18181B"
              strokeWidth="1.2"
            />
            <circle cx="92" cy="78" r="5" fill="#10B981" fillOpacity="0.2" stroke="#059669" strokeWidth="1.2" />
          </g>
          {/* Center stacked fund distribution vault */}
          <g className="transition-transform duration-300 group-hover:-translate-y-2">
            <path
              d="M140 78L104 60L140 42L176 60L140 78Z"
              fill="#ECFDF5"
              stroke="#059669"
              strokeWidth="1.4"
            />
            <path
              d="M104 60V88L140 106V78L104 60Z"
              fill="#FFFFFF"
              stroke="#18181B"
              strokeWidth="1.3"
            />
            <path
              d="M176 60V88L140 106V78L176 60Z"
              fill="#F4F4F5"
              stroke="#18181B"
              strokeWidth="1.3"
            />
            {/* Floating currency coin */}
            <ellipse cx="140" cy="30" rx="14" ry="8" fill="#10B981" fillOpacity="0.18" stroke="#059669" strokeWidth="1.4" />
            <path d="M135 30H145M140 27V33" stroke="#059669" strokeWidth="1.4" strokeLinecap="round" />
          </g>
          {/* Right KPI chart block */}
          <g className="transition-transform duration-300 group-hover:-translate-y-1">
            <path
              d="M188 102L162 89L188 76L214 89L188 102Z"
              fill="#FFFFFF"
              stroke="#18181B"
              strokeWidth="1.2"
            />
            <path
              d="M162 89V113L188 126V102L162 89Z"
              fill="#F4F4F5"
              stroke="#18181B"
              strokeWidth="1.2"
            />
            <path
              d="M214 89V113L188 126V102L214 89Z"
              fill="#E4E4E7"
              stroke="#18181B"
              strokeWidth="1.2"
            />
            <path d="M178 90L186 85L193 88L200 81" stroke="#059669" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </svg>
      );

    case "htain-thein":
      return (
        <svg
          viewBox="0 0 280 176"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full"
          aria-hidden="true"
        >
          <path
            d="M140 154L52 110L140 66L228 110L140 154Z"
            fill="#FAFAFA"
            stroke="#E5E5E5"
            strokeWidth="1.2"
          />
          {/* Bottom server slab */}
          <g>
            <path d="M140 132L86 105L140 78L194 105L140 132Z" fill="#FFFFFF" stroke="#18181B" strokeWidth="1.3" />
            <path d="M86 105V119L140 146V132L86 105Z" fill="#F4F4F5" stroke="#18181B" strokeWidth="1.3" />
            <path d="M194 105V119L140 146V132L194 105Z" fill="#E4E4E7" stroke="#18181B" strokeWidth="1.3" />
            <circle cx="102" cy="119" r="2.2" fill="#E11D48" />
            <circle cx="110" cy="123" r="2.2" fill="#18181B" />
          </g>
          {/* Middle API layer */}
          <g className="transition-transform duration-300 group-hover:-translate-y-1">
            <path d="M140 106L86 79L140 52L194 79L140 106Z" fill="#FFF1F2" stroke="#E11D48" strokeWidth="1.4" />
            <path d="M86 79V93L140 120V106L86 79Z" fill="#FFFFFF" stroke="#18181B" strokeWidth="1.3" />
            <path d="M194 79V93L140 120V106L194 79Z" fill="#F4F4F5" stroke="#18181B" strokeWidth="1.3" />
            <circle cx="102" cy="93" r="2.2" fill="#E11D48" />
            <circle cx="110" cy="97" r="2.2" fill="#E11D48" />
          </g>
          {/* Top TDD / OpenAPI core */}
          <g className="transition-transform duration-300 group-hover:-translate-y-2.5">
            <path d="M140 78L94 55L140 32L186 55L140 78Z" fill="#FFFFFF" stroke="#18181B" strokeWidth="1.4" />
            <path d="M94 55V67L140 90V78L94 55Z" fill="#F4F4F5" stroke="#18181B" strokeWidth="1.3" />
            <path d="M186 55V67L140 90V78L186 55Z" fill="#E4E4E7" stroke="#18181B" strokeWidth="1.3" />
            <path d="M132 55L138 60L150 49" stroke="#E11D48" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </svg>
      );

    case "compliance-wizard":
      return (
        <svg
          viewBox="0 0 280 176"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full"
          aria-hidden="true"
        >
          <path
            d="M140 154L50 109L140 64L230 109L140 154Z"
            fill="#FAFAFA"
            stroke="#E5E5E5"
            strokeWidth="1.2"
          />
          {/* Layered policy document sheets */}
          <g>
            <path d="M140 134L84 106L140 78L196 106L140 134Z" fill="#F4F4F5" stroke="#A1A1AA" strokeWidth="1.2" />
          </g>
          <g className="transition-transform duration-300 group-hover:-translate-y-1">
            <path d="M140 116L84 88L140 60L196 88L140 116Z" fill="#FFFFFF" stroke="#18181B" strokeWidth="1.3" />
            <path d="M116 86L152 68" stroke="#D4D4D8" strokeWidth="2" strokeLinecap="round" />
            <path d="M126 92L162 74" stroke="#D4D4D8" strokeWidth="2" strokeLinecap="round" />
            <path d="M136 98L164 84" stroke="#D4D4D8" strokeWidth="2" strokeLinecap="round" />
          </g>
          {/* Floating AI evaluation prism */}
          <g className="transition-transform duration-300 group-hover:-translate-y-2.5">
            <path d="M140 24L168 48L140 72L112 48L140 24Z" fill="#EEF2FF" stroke="#4F46E5" strokeWidth="1.5" />
            <path d="M140 24L140 72" stroke="#4F46E5" strokeWidth="1.1" strokeOpacity="0.45" />
            <path d="M112 48L168 48" stroke="#4F46E5" strokeWidth="1.1" strokeOpacity="0.45" />
            <circle cx="140" cy="48" r="5" fill="#4F46E5" />
          </g>
          {/* Verification rays */}
          <path d="M116 64L104 78M164 64L176 78" stroke="#4F46E5" strokeWidth="1.2" strokeDasharray="3 3" />
        </svg>
      );

    case "ecommerce-platform":
      return (
        <svg
          viewBox="0 0 280 176"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full"
          aria-hidden="true"
        >
          <path
            d="M140 154L50 109L140 64L230 109L140 154Z"
            fill="#FAFAFA"
            stroke="#E5E5E5"
            strokeWidth="1.2"
          />
          {/* Containerized storefront cube */}
          <g className="transition-transform duration-300 group-hover:-translate-y-1.5">
            <path d="M140 94L92 70L140 46L188 70L140 94Z" fill="#EFF6FF" stroke="#2563EB" strokeWidth="1.4" />
            <path d="M92 70V110L140 134V94L92 70Z" fill="#FFFFFF" stroke="#18181B" strokeWidth="1.3" />
            <path d="M188 70V110L140 134V94L188 70Z" fill="#F4F4F5" stroke="#18181B" strokeWidth="1.3" />
            {/* Container ribs */}
            <path d="M108 78V118M124 86V126" stroke="#D4D4D8" strokeWidth="1.2" />
            <path d="M156 86V126M172 78V118" stroke="#D4D4D8" strokeWidth="1.2" />
          </g>
          {/* Floating real-time WebSocket nodes */}
          <g className="transition-transform duration-300 group-hover:-translate-y-2.5">
            <circle cx="88" cy="48" r="7" fill="#FFFFFF" stroke="#2563EB" strokeWidth="1.4" />
            <circle cx="192" cy="48" r="7" fill="#FFFFFF" stroke="#E11D48" strokeWidth="1.4" />
            <path d="M95 51L124 62M185 51L156 62" stroke="#18181B" strokeWidth="1.2" strokeDasharray="3 3" />
            <circle cx="140" cy="30" r="6" fill="#2563EB" />
            <path d="M140 36V46" stroke="#2563EB" strokeWidth="1.3" />
          </g>
        </svg>
      );

    case "education-support":
      return (
        <svg
          viewBox="0 0 280 176"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full"
          aria-hidden="true"
        >
          <path
            d="M140 154L52 110L140 66L228 110L140 154Z"
            fill="#FAFAFA"
            stroke="#E5E5E5"
            strokeWidth="1.2"
          />
          {/* Stacked course modules */}
          <g>
            <path d="M140 132L88 106L140 80L192 106L140 132Z" fill="#FFFFFF" stroke="#18181B" strokeWidth="1.3" />
            <path d="M88 106V118L140 144V132L88 106Z" fill="#F4F4F5" stroke="#18181B" strokeWidth="1.3" />
            <path d="M192 106V118L140 144V132L192 106Z" fill="#E4E4E7" stroke="#18181B" strokeWidth="1.3" />
          </g>
          <g className="transition-transform duration-300 group-hover:-translate-y-1">
            <path d="M140 108L92 84L140 60L188 84L140 108Z" fill="#F0F9FF" stroke="#0284C7" strokeWidth="1.4" />
            <path d="M92 84V95L140 119V108L92 84Z" fill="#FFFFFF" stroke="#18181B" strokeWidth="1.3" />
            <path d="M188 84V95L140 119V108L188 84Z" fill="#F4F4F5" stroke="#18181B" strokeWidth="1.3" />
          </g>
          {/* Floating mortarboard / progress cap */}
          <g className="transition-transform duration-300 group-hover:-translate-y-2.5">
            <path d="M140 66L98 45L140 24L182 45L140 66Z" fill="#FFFFFF" stroke="#18181B" strokeWidth="1.4" />
            <circle cx="140" cy="45" r="4" fill="#0284C7" />
            <path d="M182 45V61" stroke="#0284C7" strokeWidth="1.5" strokeLinecap="round" />
            <circle cx="182" cy="63" r="2.5" fill="#0284C7" />
          </g>
        </svg>
      );

    case "lucky-draw":
      return (
        <svg
          viewBox="0 0 280 176"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full"
          aria-hidden="true"
        >
          <path
            d="M140 154L50 109L140 64L230 109L140 154Z"
            fill="#FAFAFA"
            stroke="#E5E5E5"
            strokeWidth="1.2"
          />
          {/* Isometric seat matrix */}
          <g className="transition-transform duration-300 group-hover:-translate-y-1">
            {[
              [140, 72],
              [114, 85],
              [166, 85],
              [88, 98],
              [140, 98],
              [192, 98],
              [114, 111],
              [166, 111],
              [140, 124],
            ].map(([cx, cy], idx) => {
              const highlighted = idx === 4 || idx === 1 || idx === 7;
              return (
                <path
                  key={idx}
                  d={`M${cx} ${cy - 10}L${cx + 20} ${cy}L${cx} ${cy + 10}L${cx - 20} ${cy}Z`}
                  fill={highlighted ? "#FFFBEB" : "#FFFFFF"}
                  stroke={highlighted ? "#D97706" : "#18181B"}
                  strokeWidth={highlighted ? "1.4" : "1.1"}
                />
              );
            })}
          </g>
          {/* Floating ticket / prize badge */}
          <g className="transition-transform duration-300 group-hover:-translate-y-2.5">
            <path d="M140 52L116 40L140 28L164 40L140 52Z" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.4" />
            <circle cx="140" cy="40" r="3.5" fill="#D97706" />
          </g>
        </svg>
      );

    case "domalog":
    default:
      return (
        <svg
          viewBox="0 0 280 176"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full"
          aria-hidden="true"
        >
          <path
            d="M140 154L50 109L140 64L230 109L140 154Z"
            fill="#FAFAFA"
            stroke="#E5E5E5"
            strokeWidth="1.2"
          />
          {/* Connected community nodes */}
          <path
            d="M96 96L140 74L184 96L140 118Z"
            stroke="#D4D4D8"
            strokeWidth="1.3"
            strokeDasharray="3 3"
          />
          <g className="transition-transform duration-300 group-hover:-translate-y-1">
            <path d="M96 106L74 95L96 84L118 95L96 106Z" fill="#FFFFFF" stroke="#18181B" strokeWidth="1.2" />
            <path d="M184 106L162 95L184 84L206 95L184 106Z" fill="#FFFFFF" stroke="#18181B" strokeWidth="1.2" />
            <path d="M140 128L118 117L140 106L162 117L140 128Z" fill="#FFFFFF" stroke="#18181B" strokeWidth="1.2" />
          </g>
          {/* Central gaming journal card */}
          <g className="transition-transform duration-300 group-hover:-translate-y-2.5">
            <path d="M140 82L102 63L140 44L178 63L140 82Z" fill="#FFF7ED" stroke="#EA580C" strokeWidth="1.4" />
            <path d="M102 63V76L140 95V82L102 63Z" fill="#FFFFFF" stroke="#18181B" strokeWidth="1.3" />
            <path d="M178 63V76L140 95V82L178 63Z" fill="#F4F4F5" stroke="#18181B" strokeWidth="1.3" />
            <path d="M134 63H146M140 59V67" stroke="#EA580C" strokeWidth="1.8" strokeLinecap="round" />
          </g>
        </svg>
      );
  }
};
