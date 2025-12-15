import * as React from 'react';

export const EngineIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M10 18h4" />
    <path d="M12 14v4" />
    <path d="M18 14V8h-2V6h-4v2H8v6" />
    <path d="M5 14H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h1" />
    <path d="M19 14h1a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-1" />
    <path d="M6 11h.01" />
    <path d="M18 11h.01" />
    <path d="M12 4V2" />
    <path d="m10 4 1.34 1.34" />
    <path d="m14 4-1.34 1.34" />
    <path d="M15 8h-2" />
    <path d="M11 8H9" />
  </svg>
);
