import { useState } from "react";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from "recharts";

function Admin() {
  const [expandedSection, setExpandedSection] = useState(null);

  const [modules] = useState([
    { name: "Earthquake", students: 45, avgScore: 78 },
    { name: "Flood",      students: 38, avgScore: 82 },
    { name: "Fire",       students: 52, avgScore: 75 },
    { name: "Cyclone",    students: 41, avgScore: 80 }
  ]);

  const [students] = useState([
    { name: "John Doe",       completedModules: 4, avgScore: 85, lastActive: "2 hours ago" },
    { name: "Jane Smith",     completedModules: 3, avgScore: 78, lastActive: "1 day ago" },
    { name: "Mike Johnson",   completedModules: 2, avgScore: 72, lastActive: "3 days ago" },
    { name: "Sarah Williams", completedModules: 4, avgScore: 92, lastActive: "5 hours ago" },
    { name: "Tom Brown",      completedModules: 1, avgScore: 68, lastActive: "1 week ago" }
  ]);

  const [uploadForm, setUploadForm] = useState({
    name: "", category: "Natural Disasters", description: "", chapters: ""
  });
  const [uploadMsg, setUploadMsg] = useState("");

  const [alertForm, setAlertForm] = useState({ type: "Earthquake", message: "" });
  const [alertSent, setAlertSent] = useState(false);

  const COLORS = ["#e8a87c", "#6baed6", "#e05c5c", "#9b8dcf"];

  const toggleSection = (section) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  const handleUpload = () => {
    if (!uploadForm.name.trim()) {
      setUploadMsg("⚠️ Please enter a module name.");
      return;
    }
    setUploadMsg("✅ Module uploaded successfully!");
    setUploadForm({ name: "", category: "Natural Disasters", description: "", chapters: "" });
    setTimeout(() => setUploadMsg(""), 3000);
  };

  const handleAlert = () => {
    if (!alertForm.message.trim()) return;
    setAlertSent(true);
    setTimeout(() => {
      setAlertSent(false);
      setAlertForm({ type: "Earthquake", message: "" });
    }, 3000);
  };

  return (
    <div className="container">
      <h2>👨‍💼 Admin Dashboard</h2>
      <p>Manage learning modules and monitor student progress</p>

      {/* Quick Stats */}
      <div className="admin-stats">
        <div className="stat-card">
          <div className="stat-icon">👨‍🎓</div>
          <div className="stat-value">176</div>
          <div className="stat-label">Total Enrollments</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">📚</div>
          <div className="stat-value">4</div>
          <div className="stat-label">Active Modules</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">📊</div>
          <div className="stat-value">79%</div>
          <div className="stat-label">Avg Score</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">✅</div>
          <div className="stat-value">68%</div>
          <div className="stat-label">Completion Rate</div>
        </div>
      </div>

      <div className="admin-grid">

        {/* Upload Module */}
        <div className={`admin-section-card ${expandedSection === "upload" ? "expanded" : ""}`}>
          <div className="admin-section-header" onClick={() => toggleSection("upload")}>
            <div>
              <h3>📚 Upload Learning Modules</h3>
              <p>Add new disaster preparedness content</p>
            </div>
            <div className="expand-icon">{expandedSection === "upload" ? "▲" : "▼"}</div>
          </div>
          {expandedSection === "upload" && (
            <div className="admin-section-content">
              <div className="form-group">
                <label>Module Name</label>
                <input type="text" placeholder="e.g., Tsunami Safety"
                  value={uploadForm.name}
                  onChange={e => setUploadForm({ ...uploadForm, name: e.target.value })} />
              </div>
              <div className="form-group">
                <label>Module Category</label>
                <select value={uploadForm.category}
                  onChange={e => setUploadForm({ ...uploadForm, category: e.target.value })}>
                  <option>Natural Disasters</option>
                  <option>Man-made Disasters</option>
                  <option>Medical Emergency</option>
                  <option>Fire Safety</option>
                </select>
              </div>
              <div className="form-group">
                <label>Module Description</label>
                <textarea placeholder="Detailed description of the module content"
                  value={uploadForm.description}
                  onChange={e => setUploadForm({ ...uploadForm, description: e.target.value })} />
              </div>
              <div className="form-group">
                <label>Number of Chapters</label>
                <input type="number" placeholder="5" min="1"
                  value={uploadForm.chapters}
                  onChange={e => setUploadForm({ ...uploadForm, chapters: e.target.value })} />
              </div>
              {uploadMsg && (
                <p style={{ color: uploadMsg.startsWith("✅") ? "#5f8f6a" : "#e05c5c", marginBottom: 10 }}>
                  {uploadMsg}
                </p>
              )}
              <button style={{ width: "100%", margin: "4px 0" }} onClick={handleUpload}>
                📤 Upload Module
              </button>
            </div>
          )}
        </div>

        {/* Module Analytics + Charts */}
        <div className={`admin-section-card ${expandedSection === "modules" ? "expanded" : ""}`}>
          <div className="admin-section-header" onClick={() => toggleSection("modules")}>
            <div>
              <h3>📊 Module Analytics</h3>
              <p>Performance metrics for each module</p>
            </div>
            <div className="expand-icon">{expandedSection === "modules" ? "▲" : "▼"}</div>
          </div>
          {expandedSection === "modules" && (
            <div className="admin-section-content">
              <div className="analytics-table" style={{ marginBottom: 28 }}>
                <table>
                  <thead>
                    <tr>
                      <th>Module</th><th>Students</th><th>Avg Score</th><th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {modules.map((module, idx) => (
                      <tr key={idx}>
                        <td><strong>{module.name}</strong></td>
                        <td>{module.students}</td>
                        <td>
                          <span className={`score-badge ${module.avgScore >= 80 ? "high" : module.avgScore >= 70 ? "medium" : "low"}`}>
                            {module.avgScore}%
                          </span>
                        </td>
                        <td>
                          <button className="btn-small" onClick={() => alert(`Viewing ${module.name} details`)}>
                            View
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <h4 style={{ textAlign: "left", marginBottom: 12, color: "#2f2f2f" }}>
                📊 Average Score by Module
              </h4>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={modules} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                  <XAxis dataKey="name" tick={{ fontSize: 13 }} />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 12 }} />
                  <Tooltip formatter={(v) => `${v}%`} />
                  <Bar dataKey="avgScore" radius={[6, 6, 0, 0]}>
                    {modules.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>

              <h4 style={{ textAlign: "left", margin: "24px 0 12px", color: "#2f2f2f" }}>
                🥧 Student Enrollment Distribution
              </h4>
              <ResponsiveContainer width="100%" height={240}>
                <PieChart>
                  <Pie data={modules} dataKey="students" nameKey="name"
                    cx="50%" cy="50%" outerRadius={90}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                    {modules.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
                  </Pie>
                  <Tooltip formatter={(v) => `${v} students`} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        {/* Student Management */}
        <div className={`admin-section-card ${expandedSection === "students" ? "expanded" : ""}`}>
          <div className="admin-section-header" onClick={() => toggleSection("students")}>
            <div>
              <h3>👥 Student Management</h3>
              <p>Track individual student progress</p>
            </div>
            <div className="expand-icon">{expandedSection === "students" ? "▲" : "▼"}</div>
          </div>
          {expandedSection === "students" && (
            <div className="admin-section-content">
              <div className="student-list">
                {students.map((student, idx) => (
                  <div key={idx} className="student-item">
                    <div className="student-info">
                      <div className="student-avatar">{student.name.charAt(0)}</div>
                      <div>
                        <h4>{student.name}</h4>
                        <p className="student-meta">
                          {student.completedModules}/4 modules • Last active: {student.lastActive}
                        </p>
                      </div>
                    </div>
                    <div className="student-stats">
                      <span className={`score-badge ${student.avgScore >= 80 ? "high" : student.avgScore >= 70 ? "medium" : "low"}`}>
                        {student.avgScore}%
                      </span>
                      <button className="btn-small" onClick={() => alert(`Viewing ${student.name}'s profile`)}>
                        Details
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Evaluation Reports */}
        <div className={`admin-section-card ${expandedSection === "reports" ? "expanded" : ""}`}>
          <div className="admin-section-header" onClick={() => toggleSection("reports")}>
            <div>
              <h3>📈 Evaluation Reports</h3>
              <p>Generate and download assessment reports</p>
            </div>
            <div className="expand-icon">{expandedSection === "reports" ? "▲" : "▼"}</div>
          </div>
          {expandedSection === "reports" && (
            <div className="admin-section-content">
              <div className="report-options">
                <div className="report-card">
                  <h4>📄 Student Performance Report</h4>
                  <p>Detailed scores and progress for all students</p>
                  <button className="btn-secondary" onClick={() => alert("Generating report...")}>Generate Report</button>
                </div>
                <div className="report-card">
                  <h4>📊 Module Completion Report</h4>
                  <p>Completion rates and time spent per module</p>
                  <button className="btn-secondary" onClick={() => alert("Generating report...")}>Generate Report</button>
                </div>
                <div className="report-card">
                  <h4>🎯 Assessment Analytics</h4>
                  <p>Question-wise analysis and difficulty metrics</p>
                  <button className="btn-secondary" onClick={() => alert("Generating report...")}>Generate Report</button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Mock Emergency Alert — NEW */}
        <div
          className={`admin-section-card ${expandedSection === "alert" ? "expanded" : ""}`}
          style={{ borderTop: "4px solid #e05c5c" }}
        >
          <div className="admin-section-header" onClick={() => toggleSection("alert")}>
            <div>
              <h3>🚨 Trigger Mock Emergency</h3>
              <p>Send drill alert instructions to all students</p>
            </div>
            <div className="expand-icon">{expandedSection === "alert" ? "▲" : "▼"}</div>
          </div>
          {expandedSection === "alert" && (
            <div className="admin-section-content">
              <div className="form-group">
                <label>Disaster Type</label>
                <select value={alertForm.type}
                  onChange={e => setAlertForm({ ...alertForm, type: e.target.value })}>
                  <option>Earthquake</option>
                  <option>Flood</option>
                  <option>Fire</option>
                  <option>Cyclone</option>
                </select>
              </div>
              <div className="form-group">
                <label>Alert Message</label>
                <textarea
                  placeholder="e.g., Earthquake drill — proceed to assembly point immediately and follow the protocol."
                  value={alertForm.message}
                  onChange={e => setAlertForm({ ...alertForm, message: e.target.value })}
                />
              </div>
              {alertSent ? (
                <div style={{
                  background: "#d4edda", color: "#155724",
                  padding: "14px 18px", borderRadius: 8,
                  fontWeight: 600, textAlign: "center"
                }}>
                  ✅ Emergency alert sent to all students!
                </div>
              ) : (
                <button
                  style={{
                    width: "100%", margin: "4px 0",
                    background: "linear-gradient(135deg, #e05c5c, #c0392b)",
                    boxShadow: "0 4px 12px rgba(224,92,92,0.35)"
                  }}
                  onClick={handleAlert}
                >
                  🚨 Send Emergency Alert to All Students
                </button>
              )}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}

export default Admin;
