import React from "react";

export function NoseIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M12 4C10.5 4 9 5.5 9 7C9 8.5 10.5 10 12 10C13.5 10 15 8.5 15 7C15 5.5 13.5 4 12 4Z"
        fill="currentColor"
      />
      <path
        d="M12 10C11 10 10 10.5 10 11.5V14C10 15 11 16 12 16C13 16 14 15 14 14V11.5C14 10.5 13 10 12 10Z"
        fill="currentColor"
      />
      <path
        d="M10 14C10 15 10.5 16 11.5 16.5V20H12.5V16.5C13.5 16 14 15 14 14"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function MouthIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="12" cy="14" rx="6" ry="4" fill="currentColor" opacity="0.3" />
      <path
        d="M8 14C8 16 9.5 18 12 18C14.5 18 16 16 16 14"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

