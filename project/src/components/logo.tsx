"use client";

import { cn } from "@/lib/utils";

/**
 * @fileOverview The primary logo for SaveYour.
 * A flat, minimal, professional fintech icon featuring a geometric umbrella 
 * protecting a centered savings coin.
 */

export function SaveYourLogo({ className }: { className?: string }) {
  return (
    <svg 
      viewBox="0 0 100 100" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg" 
      className={cn("select-none", className)}
    >
      {/* Umbrella Canopy - Perfect Geometric Semi-circle */}
      <path 
        d="M10 50C10 27.9086 27.9086 10 50 10C72.0914 10 90 27.9086 90 50H10Z" 
        fill="currentColor"
      />
      
      {/* Umbrella Handle - Clean vertical line, no hook */}
      <rect 
        x="47.5" 
        y="50" 
        width="5" 
        height="12" 
        fill="currentColor"
      />
      
      {/* Savings Coin - Perfectly centered under canopy and handle */}
      <circle 
        cx="50" 
        cy="78" 
        r="20" 
        fill="white" 
        stroke="currentColor" 
        strokeWidth="5"
      />
      
      {/* Dollar Sign - Bold, minimal, centered within the coin */}
      <text 
        x="50" 
        y="85" 
        textAnchor="middle" 
        fill="currentColor" 
        style={{ 
          fontSize: '22px', 
          fontWeight: '900', 
          fontFamily: 'sans-serif',
          userSelect: 'none'
        }}
      >
        $
      </text>
    </svg>
  );
}
