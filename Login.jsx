import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { loginUser } from "services/api";

function Login({ onLogin }) {
  const { role } = useParams();
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    loginUser({ username, role })
      .then((res) => {
        onLogin(res.data);
        if (role === "student") {
          navigate("/student");
        } else {
          navigate("/admin");
        }
      })
      .catch(() => {
        setError("Login failed. Please check your credentials.");
      })
      .finally(() => setLoading(false));
  };

  return (
    <div className="container">
      <h2>
        {role === "student" ? "👨‍🎓 Student Login" : "👨‍💼 Admin Login"}
      </h2>
      <p>
        {role === "student"
          ? "Access learning modules and evaluation tests"
          : "Manage modules and view student analytics"}
      </p>

      <div className="card">
        <form onSubmit={handleSubmit}>
          <div style={{ textAlign: "left" }}>
            <label
              style={{
                display: "block",
                marginBottom: "8px",
                fontWeight: "500",
                color: "#2f2f2f"
              }}
            >
              Username
            </label>
            <input
              type="text"
              placeholder="Enter your username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          {error && (
            <p style={{ color: "#e05c5c", fontSize: "0.9em", marginTop: 8, textAlign: "left" }}>
              ⚠️ {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            style={{ width: "100%", marginTop: "10px", opacity: loading ? 0.7 : 1 }}
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <button
          className="btn-secondary"
          style={{ width: "100%", marginTop: "8px" }}
          onClick={() => navigate("/")}
        >
          ← Back to Home
        </button>
      </div>
    </div>
  );
}

export default Login;
