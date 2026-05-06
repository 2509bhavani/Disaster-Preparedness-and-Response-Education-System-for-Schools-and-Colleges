import { useNavigate, useLocation } from "react-router-dom";

function Navbar({ user, onLogout }) {
  const navigate = useNavigate();
  const location = useLocation();

  // Hide on landing page and login pages
  const isLanding   = location.pathname === "/";
  const isLoginPage = location.pathname.startsWith("/login");

  if (!user || isLanding || isLoginPage) return null;

  return (
    <div style={{
      background: "linear-gradient(135deg, #5f8f6a, #3d6b4a)",
      padding: "12px 30px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      color: "white",
      boxShadow: "0 2px 10px rgba(0,0,0,0.15)",
      position: "sticky",
      top: 0,
      zIndex: 100
    }}>
      <span
        style={{ fontWeight: 700, fontSize: "1.15em", cursor: "pointer" }}
        onClick={() => navigate(user.role === "student" ? "/student" : "/admin")}
      >
        🚨 DisPrep
      </span>

      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <span style={{ opacity: 0.85, fontSize: "0.95em" }}>
          👤 {user.username}
        </span>

        {user.role === "student" && (
          <>
            <button
              onClick={() => navigate("/student/drills")}
              style={{
                margin: 0, padding: "6px 14px", fontSize: "0.85em",
                background: "rgba(255,255,255,0.2)",
                border: "1px solid rgba(255,255,255,0.4)",
                color: "white", boxShadow: "none"
              }}
            >
              🧯 Drills
            </button>
            <button
              onClick={() => navigate("/student/dashboard")}
              style={{
                margin: 0, padding: "6px 14px", fontSize: "0.85em",
                background: "rgba(255,255,255,0.2)",
                border: "1px solid rgba(255,255,255,0.4)",
                color: "white", boxShadow: "none"
              }}
            >
              📊 Dashboard
            </button>
          </>
        )}

        <button
          onClick={() => { onLogout(); navigate("/"); }}
          style={{
            margin: 0, padding: "6px 14px", fontSize: "0.85em",
            background: "rgba(255,255,255,0.15)",
            border: "1px solid rgba(255,255,255,0.35)",
            color: "white", boxShadow: "none"
          }}
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default Navbar;
