import React from "react";

export default function Sidebar({ onLogout }) {
  return (
    <div
      style={{
        width: 250,
        backgroundColor: "#0a1a6b",
        color: "white",
        padding: "20px 15px",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 20 }}>
        Supply Chain
      </h2>

      <div style={{ flex: 1 }}>
        <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
          <li style={{ padding: "10px 0", opacity: 0.9 }}>Dashboard</li>
          <li style={{ padding: "10px 0", opacity: 0.9 }}>Contracts</li>
          <li style={{ padding: "10px 0", opacity: 0.9 }}>Suppliers</li>
          <li style={{ padding: "10px 0", opacity: 0.9 }}>Procurement</li>
        </ul>
      </div>

      <button
        onClick={onLogout}
        style={{
          background: "#e74c3c",
          color: "white",
          border: "none",
          borderRadius: 6,
          padding: "8px 12px",
          cursor: "pointer",
        }}
      >
        Logout
      </button>
    </div>
  );
}
