"use client";

import Link from "next/link";

export default function Home() {
  return (
    <div style={{ 
      minHeight: "100vh", 
      display: "flex", 
      flexDirection: "column", 
      alignItems: "center", 
      justifyContent: "center",
      textAlign: "center"
    }}>
      <h1>Startup tools at zero cost</h1>

      <p style={{ margin: "16px 0", color: "#555" }}>
        Access exclusive software deals built for early-stage teams.
      </p>

      <Link href="/deals">
        <button style={{
          padding: "10px 20px",
          background: "black",
          color: "white",
          border: "none",
          cursor: "pointer"
        }}>
          View Deals
        </button>
      </Link>
    </div>
  );
}
