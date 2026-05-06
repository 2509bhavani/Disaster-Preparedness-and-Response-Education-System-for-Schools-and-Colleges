import { useNavigate } from "react-router-dom";

function Landing() {
  const navigate = useNavigate();

  return (
    <div className="container">
      <h1>🚨 Disaster Preparedness System</h1>
      <p>Education & Virtual Drill Platform</p>

      <div className="card">
        <h3>Welcome!</h3>
        <p style={{ marginBottom: "25px", color: "#666" }}>
          Select your role to access the platform
        </p>

        <button onClick={() => navigate("/login/student")}>
          👨‍🎓 Student Login
        </button>

        <button onClick={() => navigate("/login/admin")}>
          👨‍💼 Admin Login
        </button>
      </div>

      <div style={{ marginTop: "40px", color: "#666", fontSize: "0.95em" }}>
        <p>
          <strong>Mission:</strong> Empowering communities through education
          and preparedness
        </p>
      </div>
    </div>
  );
}

export default Landing;