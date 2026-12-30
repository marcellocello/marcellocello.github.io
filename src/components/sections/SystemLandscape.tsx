export function SystemLandscape() {
  return (
    <figure className="card-surface spot-card w-full min-w-0 overflow-hidden">
      <svg
        viewBox="30 66 600 250"
        role="img"
        aria-labelledby="system-landscape-svg-title system-landscape-svg-desc"
        className="block h-auto w-full"
      >
        <title id="system-landscape-svg-title">System landscape illustration</title>
        <desc id="system-landscape-svg-desc">
          Three connected deployment domains: regional command centers with citizen apps,
          visitor management and gate access, and on-premise AI CCTV surveillance for a
          factory.
        </desc>

            <path
              d="M48 292 H592"
              stroke="var(--line-strong)"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <g fill="var(--bg)" stroke="var(--accent)" strokeWidth="2">
              <circle cx="116" cy="292" r="7" />
              <circle cx="320" cy="292" r="7" />
              <circle cx="524" cy="292" r="7" />
            </g>
            <g fill="var(--accent)">
              <circle cx="116" cy="292" r="2.5" />
              <circle cx="320" cy="292" r="2.5" />
              <circle cx="524" cy="292" r="2.5" />
            </g>

            {/* Command center and citizen app */}
            <rect
              x="46"
              y="82"
              width="128"
              height="86"
              rx="10"
              fill="var(--surface-elevated)"
              stroke="var(--line-strong)"
              strokeWidth="2"
            />
            <line
              x1="58"
              y1="100"
              x2="162"
              y2="100"
              stroke="var(--line)"
              strokeWidth="1.5"
            />
            <circle cx="64" cy="91" r="2" fill="var(--status)" />
            <circle cx="72" cy="91" r="2" fill="var(--accent)" />
            <circle cx="80" cy="91" r="2" fill="var(--muted)" opacity="0.7" />
            <rect
              x="58"
              y="110"
              width="64"
              height="48"
              rx="5"
              fill="var(--accent)"
              fillOpacity="0.14"
              stroke="var(--accent)"
              strokeOpacity="0.45"
            />
            <path
              d="M68 145 L82 127 L98 135 L112 117"
              stroke="var(--accent)"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="82" cy="127" r="2.3" fill="var(--status)" />
            <circle cx="98" cy="135" r="2.3" fill="var(--accent)" />
            <circle cx="112" cy="117" r="2.3" fill="var(--status)" />
            <rect x="132" y="114" width="30" height="5" rx="2.5" fill="var(--muted)" opacity="0.6" />
            <rect x="132" y="128" width="24" height="5" rx="2.5" fill="var(--muted)" opacity="0.45" />
            <rect x="132" y="142" width="18" height="5" rx="2.5" fill="var(--accent)" opacity="0.7" />
            <path
              d="M110 168 V183 M92 183 H128"
              stroke="var(--line-strong)"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M174 148 Q196 164 186 186"
              stroke="var(--accent)"
              strokeWidth="1.5"
              strokeDasharray="4 5"
              strokeLinecap="round"
              opacity="0.55"
            />
            <rect
              x="180"
              y="184"
              width="26"
              height="46"
              rx="6"
              fill="var(--surface-elevated)"
              stroke="var(--accent)"
              strokeWidth="2"
            />
            <line x1="188" y1="198" x2="198" y2="198" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" />
            <line x1="188" y1="208" x2="194" y2="208" stroke="var(--muted)" strokeWidth="2" strokeLinecap="round" />
            <circle cx="193" cy="221" r="2" fill="var(--status)" />

            {/* Visitor check-in and integrated gate */}
            <rect
              x="226"
              y="104"
              width="28"
              height="34"
              rx="5"
              fill="var(--soft-bg)"
              stroke="var(--line-strong)"
              strokeWidth="1.5"
            />
            <g fill="var(--accent)">
              <rect x="232" y="110" width="6" height="6" rx="1" />
              <rect x="242" y="110" width="6" height="6" rx="1" />
              <rect x="232" y="120" width="6" height="6" rx="1" />
              <rect x="242" y="126" width="6" height="6" rx="1" />
            </g>
            <path
              d="M258 122 H306"
              stroke="var(--accent)"
              strokeWidth="1.5"
              strokeDasharray="4 5"
              strokeLinecap="round"
              opacity="0.55"
            />
            <rect
              x="262"
              y="142"
              width="16"
              height="108"
              rx="5"
              fill="var(--soft-bg)"
              stroke="var(--line-strong)"
              strokeWidth="2"
            />
            <rect
              x="372"
              y="142"
              width="16"
              height="108"
              rx="5"
              fill="var(--soft-bg)"
              stroke="var(--line-strong)"
              strokeWidth="2"
            />
            <path
              d="M278 174 L372 156"
              stroke="var(--status)"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <path
              d="M344 161 L362 158"
              stroke="var(--fg)"
              strokeWidth="5"
              strokeLinecap="round"
              opacity="0.3"
            />
            <rect
              x="310"
              y="92"
              width="52"
              height="72"
              rx="8"
              fill="var(--surface-elevated)"
              stroke="var(--accent)"
              strokeWidth="2"
            />
            <rect
              x="319"
              y="102"
              width="34"
              height="30"
              rx="4"
              fill="var(--accent)"
              fillOpacity="0.16"
              stroke="var(--accent)"
              strokeOpacity="0.4"
            />
            <path
              d="M328 117 L334 123 L344 111"
              stroke="var(--accent)"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <line x1="319" y1="142" x2="353" y2="142" stroke="var(--muted)" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
            <line x1="319" y1="150" x2="343" y2="150" stroke="var(--muted)" strokeWidth="1.5" strokeLinecap="round" opacity="0.45" />
            <path
              d="M336 164 V176 M320 176 H352"
              stroke="var(--line-strong)"
              strokeWidth="2"
              strokeLinecap="round"
            />

            {/* Factory CCTV with on-premise AI node */}
            <path
              d="M438 264 V206 L478 178 V206 L518 178 V206 L558 178 V206 L598 178 V264 Z"
              fill="var(--soft-bg)"
              stroke="var(--line-strong)"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <rect x="452" y="216" width="26" height="18" rx="3" fill="var(--bg)" stroke="var(--line)" strokeWidth="1.5" />
            <rect x="486" y="216" width="26" height="18" rx="3" fill="var(--bg)" stroke="var(--line)" strokeWidth="1.5" />
            <path
              d="M560 178 V134 H536"
              stroke="var(--line-strong)"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <rect
              x="492"
              y="120"
              width="48"
              height="24"
              rx="8"
              fill="var(--surface-elevated)"
              stroke="var(--accent)"
              strokeWidth="2"
            />
            <circle
              cx="500"
              cy="132"
              r="7"
              fill="var(--accent)"
              fillOpacity="0.25"
              stroke="var(--accent)"
              strokeWidth="2"
            />
            <circle cx="500" cy="132" r="2.5" fill="var(--accent)" />
            <circle cx="530" cy="127" r="2.5" fill="var(--status)" />
            <path
              d="M494 140 L472 176"
              stroke="var(--status)"
              strokeWidth="1.5"
              strokeDasharray="4 5"
              strokeLinecap="round"
              opacity="0.6"
            />
            <rect
              x="536"
              y="210"
              width="46"
              height="38"
              rx="6"
              fill="var(--surface-elevated)"
              stroke="var(--accent)"
              strokeWidth="2"
            />
            <line x1="545" y1="222" x2="573" y2="222" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" />
            <line x1="545" y1="232" x2="565" y2="232" stroke="var(--muted)" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
            <circle cx="573" cy="238" r="2.5" fill="var(--status)" />
      </svg>
    </figure>
  );
}
