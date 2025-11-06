import React, { useEffect, useState } from "react";
import axios from "axios";

// Color palette for production-grade look
const colors = {
  primary: "#075985",        // deep blue
  secondary: "#0ea5e9",      // bright blue
  accent: "#fbbf24",         // gold
  danger: "#ef4444",         // red
  bg: "#f3f4f6",             // light gray
  border: "#e5e7eb",         // muted gray
  white: "#fff"
};

function App() {
  const [employees, setEmployees] = useState([]);
  const [name, setName] = useState("");
  const [roster, setRoster] = useState([]);
  const [days, setDays] = useState(30);

  useEffect(() => {
    axios.get("http://localhost:8080/api/employees")
      .then(res => setEmployees(res.data))
      .catch(err => console.error("Error fetching employees:", err));
  }, []);

  const addEmployee = () => {
    axios.post("http://localhost:8080/api/roster/employees", { name })
      .then(res => setEmployees([...employees, res.data]))
      .catch(err => console.error("Error adding employee:", err));
    setName("");
  };

  // const deleteEmployee = (id) => {
  //   axios.delete(`http://localhost:8080/api/employees/${id}`)
  //     .then(() => setEmployees(employees.filter(e => e.id !== id)))
  //     .catch(err => console.error("Error deleting employee:", err));
  // };

  const generateRoster = () => {
    axios.get(`http://localhost:8080/api/roster/generate?days=${days}`)
      .then(res => setRoster(res.data))
      .catch(err => console.error("Error generating roster:", err));
  };

  // CSV Download Functionality
  const downloadCSV = () => {
    if (!roster || roster.length === 0) {
      alert("No roster data to export!");
      return;
    }
    // CSV header
    let csv = "Date,Day,Shift,Staff 1,Staff 2,Staff 3,Backup\n";
    // Each day/shifts
    roster.forEach(day => {
      day.shifts.forEach(shift => {
        // Always output 4 staff cells
        const staffCells = [...shift.staff, ...Array(4 - shift.staff.length).fill(null)]
          .slice(0, 4)
          .map(m => (m ? `"${m.name}"` : '""'));
        csv += `"${day.date}","${day.day}","${shift.type}",${staffCells.join(",")}\n`;
      });
    });
    // Create Blob and Download
    const blob = new Blob([csv], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `roster_${days}_days.csv`;
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
    a.remove();
  };

  return (
    <div style={{ background: colors.bg, minHeight: "100vh", padding: "40px 0" }}>
      <div style={{
        background: colors.white,
        borderRadius: "16px",
        boxShadow: "0 6px 24px 0 rgba(7, 89, 133, 0.07)",
        padding: "36px",
        maxWidth: "860px",
        margin: "auto"
      }}>
        <h1 style={{
          textAlign: "center",
          color: colors.primary,
          fontSize: "2.3rem",
          fontWeight: 700,
          marginBottom: "18px",
          letterSpacing: "2px"
        }}>
          Company Employee Roster Manager
        </h1>
        <p style={{
          textAlign: "center",
          color: colors.secondary,
          fontWeight: 500,
          marginBottom: "30px",
          fontSize: "1.07rem"
        }}>
          Assign shifts seamlessly. Export anywhere.
        </p>

        {/* Employee Add Card */}
        <div style={{
          background: colors.bg,
          borderRadius: "10px",
          padding: "20px 24px",
          marginBottom: "24px",
          boxShadow: "0 2px 8px 0 rgba(14, 165, 233, .04)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between"
        }}>
          <input
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="Type employee name …"
            style={{
              padding: "12px",
              fontSize: "1.1rem",
              width: "60%",
              border: `1.5px solid ${colors.border}`,
              borderRadius: "7px",
              marginRight: "18px",
              outline: "none"
            }}
          />
          <button
            onClick={addEmployee}
            style={{
              padding: "12px 22px",
              background: colors.primary,
              color: colors.white,
              border: `1.5px solid ${colors.primary}`,
              borderRadius: "7px",
              fontWeight: 600,
              cursor: "pointer",
              fontSize: "1.09rem",
              transition: ".2s",
              boxShadow: "0 2px 8px 0 rgba(7,89,133,0.08)"
            }}
          >
            + Add Employee
          </button>
        </div>

        {/* Employees List Card */}
        {/* <div style={{
          background: colors.bg,
          borderRadius: "10px",
          padding: "16px 24px",
          marginBottom: "26px",
          boxShadow: "0 1px 6px 0 rgba(14, 165, 233, .03)"
        }}> */}
          {/* <h3 style={{ color: colors.primary, fontSize: "1.18rem", fontWeight: 600, marginBottom: 10, letterSpacing: "1px" }}>
            Current Employees
          </h3> */}
          {/* <ul style={{ listStyleType: "none", padding: 0, margin: 0 }}>
            {employees.length === 0 && <li style={{ color: colors.danger, fontStyle: "italic", fontSize: "0.97rem" }}>No employees yet.</li>}
            {employees.map(emp => (
              <li key={emp.id} style={{
                marginBottom: "10px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                borderBottom: `1px solid ${colors.border}`,
                paddingBottom: "6px"
              }}> */}
                {/* <span style={{ color: colors.primary, fontWeight: 500, fontSize: "1rem" }}>{emp.name}</span>
                <button
                  onClick={() => deleteEmployee(emp.id)}
                  style={{
                    padding: "5px 12px",
                    background: colors.danger,
                    color: colors.white,
                    border: "none",
                    borderRadius: "4px",
                    cursor: "pointer",
                    fontWeight: 500,
                    fontSize: "0.98rem",
                    boxShadow: "0 1px 3px 0 rgba(239,68,68,.11)"
                  }}
                  onMouseOver={e => e.target.style.background = colors.primary}
                  onMouseOut={e => e.target.style.background = colors.danger}
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        </div> */}

        {/* Roster Controls */}
        <div style={{
          marginBottom: "32px",
          display: "flex",
          alignItems: "center",
          gap: "24px",
          justifyContent: "space-between"
        }}>
          <div>
            <input
              type="number"
              min="1"
              max="31"
              value={days}
              onChange={e => setDays(Number(e.target.value))}
              style={{
                padding: "10px",
                marginRight: "11px",
                width: "110px",
                fontSize: "1.1rem",
                border: `1.5px solid ${colors.border}`,
                borderRadius: "7px",
                outline: "none"
              }}
            />
            <button
              onClick={generateRoster}
              style={{
                padding: "10px 18px",
                background: colors.secondary,
                color: colors.white,
                border: `1.5px solid ${colors.secondary}`,
                borderRadius: "7px",
                fontWeight: 600,
                cursor: "pointer",
                fontSize: "1.09rem",
                boxShadow: "0 1px 6px 0 rgba(14, 165, 233, .07)",
                transition: ".2s"
              }}
            >
              Generate {days}-Day Roster
            </button>
          </div>
          <button
            onClick={downloadCSV}
            style={{
              padding: "10px 20px",
              background: colors.accent,
              color: colors.primary,
              border: `2px solid ${colors.accent}`,
              borderRadius: "7px",
              fontWeight: 700,
              fontSize: "1.08rem",
              cursor: "pointer",
              boxShadow: "0 1px 8px 0 rgba(251,191,36,0.07)",
              transition: ".21s"
            }}
            disabled={!roster || roster.length === 0}
            onMouseOver={e => { if (!e.target.disabled) e.target.style.background = colors.primary; e.target.style.color = colors.white; }}
            onMouseOut={e => { if (!e.target.disabled) e.target.style.background = colors.accent; e.target.style.color = colors.primary; }}
          >
            Download CSV
          </button>
        </div>

        {/* Roster Table */}
        <div style={{
          maxHeight: "430px",
          overflowY: "auto",
          borderRadius: "8px",
          boxShadow: "0 2px 8px 0 rgba(7,89,133,0.05)",
          background: colors.bg
        }}>
          <table style={{
            width: "100%",
            borderCollapse: "collapse",
            background: colors.white,
            borderRadius: "7px",
            overflow: "hidden"
          }}>
            <thead>
              <tr style={{ backgroundColor: colors.primary, color: colors.white }}>
                <th style={tableHeaderStyle}>Date</th>
                <th style={tableHeaderStyle}>Day</th>
                <th style={tableHeaderStyle}>Shift</th>
                <th style={tableHeaderStyle}>Staff 1</th>
                <th style={tableHeaderStyle}>Staff 2</th>
                <th style={tableHeaderStyle}>Staff 3</th>
                <th style={tableHeaderStyle}>Backup</th>
              </tr>
            </thead>
            <tbody>
              {roster.length === 0 && (
                <tr>
                  <td colSpan={7} style={{ ...tableCellStyle, textAlign: "center", color: colors.secondary }}>
                    Generate a roster to see assignments!
                  </td>
                </tr>
              )}
              {roster.map(day =>
                day.shifts.map((shift) => (
                  <tr key={day.date + shift.type} style={{ backgroundColor: "#f9fafb" }}>
                    <td style={tableCellStyle}>{day.date}</td>
                    <td style={tableCellStyle}>{day.day}</td>
                    <td style={tableCellStyle}>{shift.type}</td>
                    {/* Always show 4 staff slots */}
                    {[...shift.staff, ...Array(4 - shift.staff.length).fill(null)].slice(0, 4).map((m, i) =>
                      <td key={i} style={tableCellStyle}>{m ? m.name : ""}</td>
                    )}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}

const tableHeaderStyle = {
  padding: "13px",
  border: "1px solid #e5e7eb",
  textAlign: "left",
  fontWeight: "bold",
  fontSize: "1.01rem"
};

const tableCellStyle = {
  padding: "11px",
  border: "1px solid #e5e7eb",
  fontSize: "0.98rem"
};

export default App;