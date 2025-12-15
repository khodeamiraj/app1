import * as React from 'react';

export const AppLogo = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    {...props}
  >
    <path d="M12 2c-5.52 0-10 4.48-10 10s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-12h2v4h-2v-4zm0 6h2v2h-2v-2z" />
    <path d="M17.5,10.5h-1.5v-1c0-0.83-0.67-1.5-1.5-1.5H9.5c-0.83,0-1.5,0.67-1.5,1.5v4c0,0.83,0.67,1.5,1.5,1.5h1.5v1c0,0.83,0.67,1.5,1.5,1.5h2c0.83,0,1.5-0.67,1.5-1.5v-4c0-0.83-0.67-1.5-1.5-1.5H13.5v-1c0-0.28,0.22-0.5,0.5-0.5H15c0.28,0,0.5,0.22,0.5,0.5v1h2V10.5z M10,13H9v-2h1V13z M12,16h-1v-2h1V16z M15,13h-1v-2h1V13z"/>
  </svg>
);
