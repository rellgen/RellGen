import { cn } from "@/lib/utils";

export function RellGenLogo({ className }: { className?: string }) {
  return (
    <div className={cn("relative flex items-center justify-center", className)}>
      {/* Background Glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#9333EA] via-[#EC4899] to-[#EAB308] opacity-30 blur-2xl rounded-full scale-110"></div>
      
      <svg
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full relative z-10 drop-shadow-[0_0_8px_rgba(236,72,153,0.5)]"
      >
        <defs>
          <linearGradient id="neon-grad" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#4F46E5" />
            <stop offset="40%" stopColor="#EC4899" />
            <stop offset="100%" stopColor="#EAB308" />
          </linearGradient>
          
          <filter id="neon-glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>

          <filter id="outer-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Outer Rounded Neon Square Border */}
        <rect
          x="5"
          y="5"
          width="90"
          height="90"
          rx="25"
          stroke="url(#neon-grad)"
          strokeWidth="3"
          className="opacity-100"
          filter="url(#outer-glow)"
        />

        {/* Stylized Modern 'R' Logo */}
        <g filter="url(#neon-glow)">
          {/* Top part of R */}
          <path
            d="M30 35C30 35 70 35 70 45C70 55 45 55 45 55L35 30L75 30"
            stroke="url(#neon-grad)"
            strokeWidth="8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="drop-shadow-sm"
          />
          {/* Bottom leg of R */}
          <path
            d="M45 55L70 80"
            stroke="url(#neon-grad)"
            strokeWidth="8"
            strokeLinecap="round"
            className="drop-shadow-sm"
          />
          {/* Refined 'R' shape based on image */}
          <path
            d="M25 35L75 35L45 55L75 80"
            stroke="url(#neon-grad)"
            strokeWidth="8"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ display: 'none' }} // Reference path, we use the one below
          />
          
          {/* Closer approximation of the speed-style 'R' */}
          <path
            d="M30 35L80 35L45 55M35 55L85 80"
            stroke="url(#neon-grad)"
            strokeWidth="8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </svg>
    </div>
  );
}
