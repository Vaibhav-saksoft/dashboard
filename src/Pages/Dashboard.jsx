import React, { useState, useEffect } from "react";
import Sidebar from "../components/sidebar";

export default function Dashboard() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("auth_token");
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  return (
    <div style={{ display: "flex", height: "100vh", fontFamily: "Inter, sans-serif" }}>
      <Sidebar onLogout={handleLogout} />

      <div style={{ flex: 1, background: "#f8f9fc", padding: "20px 30px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <h1 style={{ fontSize: 22, color: "#222" }}>Supplier Lookup</h1>
          <div style={{ fontSize: 14, color: "#555" }}>
            Logged in as <b>{user?.username || "User"}</b>
          </div>
        </div>

        {/* Table Section */}
        <div
          style={{
            background: "white",
            borderRadius: 10,
            padding: 20,
            boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
          }}
        >
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              fontSize: 14,
            }}
          >
            <thead>
              <tr style={{ background: "#f0f2f9", textAlign: "left" }}>
                {[
                  "Supplier Ref",
                  "Supplier Name",
                  "Profile",
                  "Registration Type",
                  "Status",
                  "Action",
                ].map((h) => (
                  <th key={h} style={{ padding: 10 }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                {
                  ref: "#001",
                  name: "Nat'l Supply",
                  profile: "NAT-S",
                  reg: "National",
                  status: "Active",
                },
                {
                  ref: "#002",
                  name: "Int'l Logistics",
                  profile: "INT-L",
                  reg: "International",
                  status: "Suspended",
                },
              ].map((row) => (
                <tr key={row.ref} style={{ borderBottom: "1px solid #eee" }}>
                  <td style={{ padding: 10 }}>{row.ref}</td>
                  <td style={{ padding: 10 }}>{row.name}</td>
                  <td style={{ padding: 10 }}>{row.profile}</td>
                  <td style={{ padding: 10 }}>{row.reg}</td>
                  <td style={{ padding: 10 }}>
                    <span
                      style={{
                        background:
                          row.status === "Active" ? "#d1fae5" : "#fee2e2",
                        color:
                          row.status === "Active" ? "#047857" : "#b91c1c",
                        padding: "4px 10px",
                        borderRadius: 12,
                        fontSize: 13,
                      }}
                    >
                      {row.status}
                    </span>
                  </td>
                  <td style={{ padding: 10 }}>
                    <button
                      style={{
                        border: "none",
                        background: "transparent",
                        cursor: "pointer",
                        color: "#2563eb",
                      }}
                    >
                      👁
                    </button>
                    <button
                      style={{
                        border: "none",
                        background: "transparent",
                        cursor: "pointer",
                        color: "#ef4444",
                        marginLeft: 8,
                      }}
                    >
                      🗑
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
