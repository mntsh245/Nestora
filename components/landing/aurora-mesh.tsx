"use client";

import React from "react";

export function AuroraMesh() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10 select-none">
      {/* Aurora Blob 1 (Indigo) */}
      <div
        className="absolute -top-[20%] left-[10%] w-[55vw] h-[55vw] max-w-[700px] max-h-[700px] rounded-full blur-[110px] opacity-35 dark:opacity-25 animate-mesh-float"
        style={{
          background: "radial-gradient(circle, #4338CA 0%, rgba(67, 56, 202, 0) 70%)",
        }}
      />

      {/* Aurora Blob 2 (Violet) */}
      <div
        className="absolute top-[15%] -right-[10%] w-[50vw] h-[50vw] max-w-[650px] max-h-[650px] rounded-full blur-[120px] opacity-30 dark:opacity-20 animate-mesh-float"
        style={{
          animationDelay: "-6s",
          background: "radial-gradient(circle, #7C3AED 0%, rgba(124, 58, 237, 0) 70%)",
        }}
      />

      {/* Aurora Blob 3 (Lavender / Soft highlight) */}
      <div
        className="absolute top-[40%] left-[25%] w-[45vw] h-[45vw] max-w-[550px] max-h-[550px] rounded-full blur-[100px] opacity-25 dark:opacity-15 animate-mesh-float"
        style={{
          animationDelay: "-12s",
          background: "radial-gradient(circle, #A78BFA 0%, rgba(167, 139, 250, 0) 70%)",
        }}
      />

      {/* Subtle Noise / Grid Texture */}
      <div className="absolute inset-0 bg-[radial-gradient(#4338ca_1px,transparent_1px)] [background-size:32px_32px] opacity-[0.03] dark:opacity-[0.05]" />
    </div>
  );
}

