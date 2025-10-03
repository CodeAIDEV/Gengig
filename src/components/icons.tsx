export const Logo = (props: React.SVGProps<SVGSVGElement>) => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
        <path 
            d="M10.5,12a1.5,1.5 0 1,0 3,0a1.5,1.5 0 1,0 -3,0"
            fill="currentColor"
        />
        <path
        d="M17.5 14.667V12c0-3.313-2.687-6-6-6h-1c-3.313 0-6 2.687-6 6v1.333c0 3.314 2.687 6 6 6h1c1.306 0 2.52-.415 3.535-1.15"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        />
        <path
        d="M18.5 18.5L20 20"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        />
        <path
        d="M18.5 8.5L20 7"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        />
    </svg>
  );
  