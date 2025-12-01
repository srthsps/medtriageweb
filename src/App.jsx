import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const API_URL = "http://10.119.82.86:5000/api/analysis/queue";

  const [queue, setQueue] = useState([]);
  const [expandedId, setExpandedId] = useState(null);

  useEffect(() => {
    const fetchQueue = async () => {
      try {
        const res = await fetch(API_URL);
        const data = await res.json();
        setQueue((prev) =>
          JSON.stringify(prev) !== JSON.stringify(data) ? data : prev
        );
      } catch (err) {
        console.error("API Error:", err);
      }
    };

    fetchQueue();
    const interval = setInterval(fetchQueue, 2000);
    return () => clearInterval(interval);
  }, []);

  const toggleReport = (id) => {
    if (expandedId === id) {
      setExpandedId(null);
    } else {
      setExpandedId(id);
    }
  };

  return (
    <div
      style={{
        padding: "40px",
        fontFamily: "Arial, sans-serif",
        backgroundColor: "#f4f6f8",
        minHeight: "100vh",
      }}
    >
      <header
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "40px",
        }}
      >
        <h1 style={{ color: "#1a237e", margin: 0 }}>🩺 Doctor's Dashboard</h1>
        <div
          style={{
            backgroundColor: "white",
            padding: "10px 20px",
            borderRadius: "20px",
            boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
          }}
        >
          <span style={{ color: "green", fontWeight: "bold" }}>
            ● Live System
          </span>
        </div>
      </header>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(350px, 1fr))",
          gap: "25px",
        }}
      >
        {queue.length === 0 && (
          <p style={{ color: "#666", fontSize: "1.2rem" }}>
            No patients in queue. Waiting for mobile uploads...
          </p>
        )}

        {queue.map((patient) => {
          const isExpanded = expandedId === patient.id;
          const visibleFindings = isExpanded
            ? patient.findings
            : patient.findings.slice(0, 3);

          return (
            <div
              key={patient.id}
              style={{
                backgroundColor: "white",
                borderRadius: "15px",
                overflow: "hidden",
                boxShadow: isExpanded
                  ? "0 8px 30px rgba(0,0,0,0.12)"
                  : "0 4px 15px rgba(0,0,0,0.05)",
                transition: "all 0.3s ease",
                gridColumn: isExpanded ? "span 2" : "auto",
              }}
            >
              <div
                style={{
                  backgroundColor:
                    patient.riskLevel === "HIGH" ? "#ffebee" : "#e8f5e9",
                  padding: "15px",
                  borderBottom: "1px solid #eee",
                  display: "flex",
                  justifyContent: "space-between",
                }}
              >
                <span style={{ fontWeight: "bold", color: "#555" }}>
                  {patient.timestamp}
                </span>
                <span
                  style={{
                    fontWeight: "bold",
                    color: patient.riskLevel === "HIGH" ? "red" : "green",
                  }}
                >
                  {patient.riskLevel} RISK
                </span>
              </div>

              <div
                style={{
                  height: isExpanded ? "400px" : "250px",
                  backgroundColor: "black",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  transition: "height 0.3s ease",
                }}
              >
                <img
                  src={patient.imageBase64}
                  alt="Scan"
                  style={{ maxHeight: "100%", maxWidth: "100%" }}
                />
              </div>

              <div style={{ padding: "20px" }}>
                <h3 style={{ margin: "0 0 5px 0", color: "#333" }}>
                  {patient.patientName}
                </h3>
                <p
                  style={{
                    margin: "0 0 15px 0",
                    color: "#888",
                    fontSize: "0.9rem",
                  }}
                >
                  Case ID: {patient.id.substring(0, 8)}
                </p>

                <div
                  style={{
                    marginTop: "15px",
                    padding: "10px",
                    backgroundColor: "#fafafa",
                    borderRadius: "8px",
                  }}
                >
                  <p
                    style={{
                      fontSize: "0.8rem",
                      color: "#888",
                      marginBottom: "10px",
                      fontWeight: "bold",
                      textTransform: "uppercase",
                    }}
                  >
                    {isExpanded
                      ? "Full AI Analysis (14 Classes)"
                      : "Top Findings"}
                  </p>

                  {visibleFindings.map((f, i) => (
                    <div
                      key={i}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        marginBottom: "8px",
                      }}
                    >
                      <span
                        style={{ flex: 1, fontSize: "0.95rem", color: "black" }}
                      >
                        {f.name}
                      </span>

                      <div
                        style={{
                          width: "80px",
                          height: "6px",
                          backgroundColor: "#eee",
                          borderRadius: "3px",
                          marginRight: "10px",
                        }}
                      >
                        <div
                          style={{
                            width: `${f.score}%`,
                            height: "100%",
                            borderRadius: "3px",
                            backgroundColor:
                              f.score > 50 ? "#ff4444" : "#4caf50",
                          }}
                        ></div>
                      </div>

                      <span
                        style={{
                          fontWeight: "bold",
                          fontSize: "0.9rem",
                          width: "45px",
                          textAlign: "right",
                        }}
                      >
                        {f.score.toFixed(1)}%
                      </span>
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => toggleReport(patient.id)}
                  style={{
                    width: "100%",
                    padding: "12px",
                    marginTop: "15px",
                    backgroundColor: isExpanded ? "#546e7a" : "#2196f3",
                    color: "white",
                    border: "none",
                    borderRadius: "8px",
                    cursor: "pointer",
                    fontWeight: "bold",
                    fontSize: "1rem",
                  }}
                >
                  {isExpanded ? "Close Report" : "Open Full Report"}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default App;
