import { useLocation, useNavigate } from "react-router-dom";

// Usage: navigate("/student/result", {
//   state: { module: "Earthquake", score: 4, total: 5, answers: [...] }
// })

function Result() {
  const navigate = useNavigate();
  const location = useLocation();

  const state = location.state || {};
  const moduleName = state.module || "Disaster Preparedness";
  const score     = state.score ?? 0;
  const total     = state.total ?? 5;
  const answers   = state.answers || [];

  const percent = Math.round((score / total) * 100);

  const badge =
    percent >= 90 ? { label: "Expert Responder",   emoji: "🏆", color: "#f6c90e",  msg: "Outstanding! You are fully prepared." }
    : percent >= 75 ? { label: "Proficient",         emoji: "🥈", color: "#5f8f6a",  msg: "Great work! Minor areas to review." }
    : percent >= 50 ? { label: "Learner",             emoji: "📘", color: "#6baed6",  msg: "Good effort! Review the module and try again." }
    :                 { label: "Needs More Practice", emoji: "📝", color: "#e8a87c",  msg: "Keep studying and try again soon." };

  const moduleKey = moduleName.toLowerCase();
  const moduleIcons = { earthquake: "🌍", flood: "🌊", fire: "🔥", cyclone: "🌪️" };
  const icon = moduleIcons[moduleKey] || "📋";

  // Save score + progress to localStorage
  const savedScores = JSON.parse(localStorage.getItem("drillScores") || "{}");
  if (!savedScores[moduleKey]) {
    savedScores[moduleKey] = percent;
    localStorage.setItem("drillScores", JSON.stringify(savedScores));
  }
  if (percent >= 75) {
    const savedProgress = JSON.parse(localStorage.getItem("moduleProgress") || "{}");
    if (!savedProgress[moduleKey]) {
      savedProgress[moduleKey] = { completed: true };
      localStorage.setItem("moduleProgress", JSON.stringify(savedProgress));
    }
  }

  return (
    <div className="container" style={{ maxWidth: 600 }}>
      <div style={{
        background: "white", borderRadius: 20,
        padding: "40px 35px", boxShadow: "0 12px 40px rgba(0,0,0,0.12)", textAlign: "center"
      }}>
        <div style={{ fontSize: "3.5em", marginBottom: 8 }}>{icon}</div>
        <h2 style={{ margin: "0 0 4px", color: "#2f2f2f" }}>
          {moduleName} Test Results
        </h2>
        <p style={{ color: "#888", margin: "0 0 24px" }}>Here's how you performed</p>

        {/* Circular score */}
        <div style={{
          margin: "0 auto 20px", width: 140, height: 140, borderRadius: "50%",
          background: `conic-gradient(${badge.color} ${percent * 3.6}deg, #f0f0f0 0deg)`,
          display: "flex", alignItems: "center", justifyContent: "center",
          boxShadow: "0 4px 20px rgba(0,0,0,0.1)"
        }}>
          <div style={{
            width: 108, height: 108, borderRadius: "50%", background: "white",
            display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center"
          }}>
            <span style={{ fontSize: "2em", fontWeight: 800, color: badge.color, lineHeight: 1 }}>
              {percent}%
            </span>
            <span style={{ fontSize: "0.75em", color: "#888" }}>{score} / {total}</span>
          </div>
        </div>

        {/* Badge */}
        <div style={{
          display: "inline-flex", alignItems: "center", gap: 8,
          background: badge.color + "28",
          color: badge.color === "#f6c90e" ? "#9a7200" : badge.color,
          padding: "9px 22px", borderRadius: 30, fontWeight: 700,
          fontSize: "1.05em", marginBottom: 14
        }}>
          {badge.emoji} {badge.label}
        </div>

        <p style={{ color: "#555", marginBottom: 28 }}>{badge.msg}</p>

        {/* Answer breakdown */}
        {answers.length > 0 && (
          <div style={{ textAlign: "left", marginBottom: 26 }}>
            <p style={{ fontWeight: 600, marginBottom: 10, color: "#2f2f2f" }}>
              Question Review:
            </p>
            {answers.map((a, i) => (
              <div key={i} style={{
                display: "flex", alignItems: "flex-start", gap: 10,
                padding: "10px 14px",
                background: a.correct ? "#d4edda" : "#f8d7da",
                borderRadius: 8, marginBottom: 8, fontSize: "0.9em"
              }}>
                <span style={{ fontSize: "1.2em" }}>
                  {a.correct ? "✅" : "❌"}
                </span>
                <div>
                  <div style={{ fontWeight: 600, color: "#2f2f2f", marginBottom: 2 }}>
                    Q{i + 1}: {a.question}
                  </div>
                  {!a.correct && a.correctAnswer && (
                    <div style={{ color: "#555", fontSize: "0.9em" }}>
                      ✔ Correct answer: {a.correctAnswer}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Certificate if passing */}
        {percent >= 75 && (
          <div style={{
            background: "linear-gradient(135deg, #5f8f6a 0%, #3d6b4a 100%)",
            borderRadius: 12, padding: "18px 20px", color: "white",
            marginBottom: 24, textAlign: "center"
          }}>
            <div style={{ fontSize: "1.8em", marginBottom: 4 }}>🎓</div>
            <div style={{ fontWeight: 700, marginBottom: 4 }}>
              Module Certificate Earned!
            </div>
            <div style={{ opacity: 0.85, fontSize: "0.9em" }}>
              You've passed the {moduleName} module with {percent}%
            </div>
          </div>
        )}

        {/* Actions */}
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <button
            style={{ flex: 1, margin: 0 }}
            onClick={() => navigate(`/student/drill/${moduleKey}`)}
          >
            🧯 Try Drill
          </button>
          <button
            className="btn-secondary"
            style={{ flex: 1, margin: 0 }}
            onClick={() => navigate("/student/dashboard")}
          >
            📊 Dashboard
          </button>
        </div>
        <button
          className="btn-secondary"
          style={{ width: "100%", marginTop: 10 }}
          onClick={() => navigate("/student")}
        >
          ← Back to Modules
        </button>
      </div>
    </div>
  );
}

export default Result;
