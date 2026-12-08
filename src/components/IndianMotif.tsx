import React from 'react';

export const DecorativeDivider: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
    <span className="h-px w-12 bg-[#D5C1A5]" />
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      className="text-[#705B4B] shrink-0"
    >
      <path
        d="M12 3C13.6 6.4 16.4 9.2 19.8 11C16.4 12.8 13.6 15.6 12 19C10.4 15.6 7.6 12.8 4.2 11C7.6 9.2 10.4 6.4 12 3Z"
        stroke="#705B4B"
        strokeOpacity="0.65"
        strokeWidth="1.25"
        fill="#EAE0CC"
        fillOpacity="0.7"
      />
      <circle cx="12" cy="11" r="1.6" fill="#A9BFA0" />
    </svg>
    <span className="h-px w-12 bg-[#D5C1A5]" />
  </div>
);

export const CornerMandalaMotif: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 220 220"
    fill="none"
    className={`pointer-events-none select-none ${className}`}
    aria-hidden="true"
  >
    <circle cx="220" cy="0" r="175" stroke="#D5C1A5" strokeOpacity="0.5" strokeWidth="1" />
    <circle cx="220" cy="0" r="140" stroke="#A9BFA0" strokeOpacity="0.45" strokeWidth="1" strokeDasharray="3 5" />
    <circle cx="220" cy="0" r="102" stroke="#D5C1A5" strokeOpacity="0.4" strokeWidth="1" />
    <path
      d="M220 175 C168 175 124 132 124 80 C124 44 158 10 220 0"
      stroke="#D5C1A5"
      strokeOpacity="0.38"
      strokeWidth="1"
    />
  </svg>
);
