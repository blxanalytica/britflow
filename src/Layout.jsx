import React from "react";

export default function Layout({ children }) {
  return (
    <div 
      className="min-h-screen"
      style={{
        background: `
          radial-gradient(1200px 800px at 50% -10%, rgba(120,105,255,0.10), transparent 70%),
          linear-gradient(180deg, #0E0E10, #121318 60%, #0B0C10)
        `,
      }}
    >
      {children}
    </div>
  );
}