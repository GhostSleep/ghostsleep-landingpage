// src/components/GhostIcon.jsx
import React from "react";

export default function GhostIcon({ className = "" }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`w-24 h-24 ${className}`}
    >
      <path
        d="M32 2C18 2 8 14 8 28v26c0 2 2 3 4 2l4-2 4 2 4-2 4 2 4-2 4 2 4-2 4 2c2 1 4 0 4-2V28C56 14 46 2 32 2Z"
        stroke="#CFCFCF"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="22" cy="26" r="2" fill="#CFCFCF" />
      <circle cx="42" cy="26" r="2" fill="#CFCFCF" />
    </svg>
  );
}
