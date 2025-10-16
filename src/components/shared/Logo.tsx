"use client";

import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  size?: number;
  showText?: boolean;
  textClassName?: string;
}

export const Logo = ({ className, size = 32, showText = false, textClassName }: LogoProps) => {
  return (
    <div className={cn("flex items-center space-x-2", className)}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 500 500"
        xmlns="http://www.w3.org/2000/svg"
        className="flex-shrink-0"
      >
        <defs>
          <style>
            {`
              .logo-primary {
                fill: var(--primary, #fb2c36);
              }
              .logo-white {
                fill: #fff;
              }
            `}
          </style>
        </defs>
        <rect className="logo-primary" width="500" height="500" rx="50" ry="50" />
        <g>
          <path
            className="logo-white"
            d="M127.36,196.4v76.65c0,29.65,24.04,53.66,53.66,53.66h137.98c29.65,0,53.66-24.01,53.66-53.66v-76.65c0-23.85-15.55-44.06-37.1-51.05l-.61-.18-3.71-1.01-5.21-1.41-152.82-41.82s-.06-.03-.09-.03l-3.16-.86c-.12-.03-.28-.03-.4-.03-4.23,0-7.67,3.43-7.67,7.67,0,.25,0,.49.03.77v.03l1.04,3.1,7.45,22.38s.03.03.03.03c.43.77.71,1.63.83,2.54.06.37.09.74.09,1.1,0,1.96-.74,3.74-1.96,5.12-.8.89-1.81,1.59-2.94,2.02-.43.09-.83.21-1.23.37-.03,0-.09.03-.15.03-21.83,6.78-37.71,27.17-37.71,51.23Z"
          />
          <path
            className="logo-white"
            d="M232.3,359.06c3.31,12.29-3.97,24.88-16.23,28.18l-44.41,11.95c-12.29,3.31-24.88-3.94-28.18-16.23-3.3-12.26,3.94-24.88,16.23-28.18l44.41-11.95c12.26-3.3,24.88,3.97,28.18,16.23Z"
          />
          <path
            className="logo-white"
            d="M267.7,359.06c-3.31,12.29,3.97,24.88,16.23,28.18l44.41,11.95c12.29,3.31,24.88-3.94,28.18-16.23,3.3-12.26-3.94-24.88-16.23-28.18l-44.41-11.95c-12.26-3.3-24.88,3.97-28.18,16.23Z"
          />
          <g>
            <circle className="logo-primary" cx="185.44" cy="234.73" r="23" />
            <circle className="logo-primary" cx="246.76" cy="234.73" r="23" />
            <circle className="logo-primary" cx="308.09" cy="234.73" r="23" />
          </g>
          <path className="logo-white" d="M387.98,211.73v45.99c12.7,0,23-10.3,23-23s-10.3-23-23-23Z" />
          <path className="logo-white" d="M112.02,257.72v-45.99c-12.7,0-23,10.3-23,23s10.3,23,23,23Z" />
        </g>
      </svg>
      {showText && <span className={cn("text-primary text-2xl font-bold", textClassName)}>KLIVE</span>}
    </div>
  );
};
