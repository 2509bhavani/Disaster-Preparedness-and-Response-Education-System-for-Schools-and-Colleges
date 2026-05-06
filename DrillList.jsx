import { useNavigate, useParams } from "react-router-dom";

const CATEGORY_DRILLS = {
  natural: {
    title: "Natural Disasters",
    icon: "🌍",
    color: "#5f8f6a",
    drills: [
      {
        key: "earthquake",
        title: "Earthquake",
        icon: "🌍",
        color: "#e8a87c",
        desc: "5 scenarios — indoor safety, gas leaks, first aid, emergency kits",
        scenarios: 5,
        difficulty: "Medium"
      },
      {
        key: "flood",
        title: "Flood",
        icon: "🌊",
        color: "#6baed6",
        desc: "3 scenarios — flood watch response, moving water, re-entry safety",
        scenarios: 3,
        difficulty: "Medium"
      },
      {
        key: "cyclone",
        title: "Cyclone",
        icon: "🌪️",
        color: "#9b8dcf",
        desc: "3 scenarios — evacuation, eye of the storm, downed power lines",
        scenarios: 3,
        difficulty: "Hard"
      }
    ]
  },
  manmade: {
    title: "Man-made Disasters",
    icon: "🏭",
    color: "#8b5e3c",
    drills: [
      {
        key: "stampede",
        title: "Stampede",
        icon: "🏃",
        color: "#b03a2e",
        desc: "5 scenarios — crowd movement, crush survival, helping others, emergency call",
        scenarios: 5,
        difficulty: "Hard"
      }
    ]
  },
  fire: {
    title: "Fire Safety",
    icon: "🔥",
    color: "#d35400",
    drills: [
      {
        key: "fire",
        title: "Fire Evacuation",
        icon: "🔥",
        color: "#e05c5c",
        desc: "4 scenarios — smoke detection, crawling low, re-entry, extinguisher use",
        scenarios: 4,
        difficulty: "Medium"
      }
    ]
  }
};

const difficultyColor = {
  Easy:   { bg: "#d4edda", color: "#155724" },
  Medium: { bg: "#fff3cd", color: "#856404" },
  Hard:   { bg: "#f8d7da", color: "#721c24" }
};

function DrillList() {
  const navigate = useNavigate();
  const { category } = useParams();

  const cat = CATEGORY_DRILLS[category];

  if (!cat) {
    return (
      <div className="container">
        <h2>Category not found</h2>
        <button onClick={() => navigate("/student/drills")}>← Back</button>
      </div>
    );
  }

  return (
    <div className="container" style={{ maxWidth: 800 }}>

      {/* Breadcrumb */}
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 20, flexWrap: "wrap" }}>
        <button
          className="btn-secondary btn-small"
          style={{ margin: 0 }}
          onClick={() => navigate("/student/drills")}
        >
          ← Drill Categories
        </button>
        <span style={{ color: "#aaa" }}>›</span>
        <span style={{ fontWeight: 600, color: cat.color }}>
          {cat.icon} {cat.title}
        </span>
      </div>

      {/* Header */}
      <div style={{
        background: `linear-gradient(135deg, ${cat.color} 0%, ${cat.color}bb 100%)`,
        borderRadius: 14,
        padding: "24px 28px",
        color: "white",
        marginBottom: 28,
        boxShadow: `0 6px 20px ${cat.color}44`
      }}>
        <h2 style={{ margin: "0 0 6px", color: "white", fontSize: "1.6em" }}>
          {cat.icon} {cat.title} Drills
        </h2>
        <p style={{ margin: 0, opacity: 0.88 }}>
          {cat.drills.length} drill{cat.drills.length !== 1 ? "s" : ""} available — each is timed at 30 seconds per scenario
        </p>
      </div>

      {/* Drill Cards */}
      <div style={{ display: "flex", flexDirection: "column", gap: 18, marginBottom: 30 }}>
        {cat.drills.map((drill) => {
          const diff = difficultyColor[drill.difficulty];
          // Load saved score from localStorage
          const savedScores = JSON.parse(localStorage.getItem("drillScores") || "{}");
          const savedScore  = savedScores[drill.key];

          return (
            <div
              key={drill.key}
              style={{
                background: "white",
                borderRadius: 14,
                padding: "24px 26px",
                boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
                borderLeft: `6px solid ${drill.color}`,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 20,
                flexWrap: "wrap"
              }}
            >
              {/* Left info */}
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
                  <span style={{ fontSize: "2em" }}>{drill.icon}</span>
                  <h3 style={{ margin: 0, color: "#2f2f2f", fontSize: "1.2em" }}>
                    {drill.title}
                  </h3>
                  <span style={{
                    background: diff.bg, color: diff.color,
                    padding: "2px 10px", borderRadius: 20,
                    fontSize: "0.75em", fontWeight: 700
                  }}>
                    {drill.difficulty}
                  </span>
                </div>

                <p style={{ margin: "0 0 10px", color: "#666", fontSize: "0.9em", lineHeight: 1.5 }}>
                  {drill.desc}
                </p>

                <div style={{ display: "flex", gap: 16, fontSize: "0.85em", color: "#888" }}>
                  <span>⏱ 30s per question</span>
                  <span>❓ {drill.scenarios} scenarios</span>
                  {savedScore !== undefined && (
                    <span style={{
                      color: savedScore >= 75 ? "#5f8f6a" : savedScore >= 50 ? "#e8a87c" : "#e05c5c",
                      fontWeight: 600
                    }}>
                      🏅 Best: {savedScore}%
                    </span>
                  )}
                </div>
              </div>

              {/* Right button */}
              <div style={{ display: "flex", flexDirection: "column", gap: 8, alignItems: "flex-end" }}>
                <button
                  style={{ margin: 0, whiteSpace: "nowrap" }}
                  onClick={() => navigate(`/student/drill/${drill.key}`)}
                >
                  🧯 {savedScore !== undefined ? "Retry Drill" : "Start Drill"}
                </button>
                {savedScore !== undefined && (
                  <div style={{
                    fontSize: "0.8em", color: "#888", textAlign: "right"
                  }}>
                    Last score: {savedScore}%
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom tip */}
      <div style={{
        background: "#f9f9f9", borderRadius: 12,
        padding: "16px 20px", border: "2px solid #e0e0e0",
        fontSize: "0.9em", color: "#666"
      }}>
        💡 <strong>Tip:</strong> Read the learning modules for this category first before attempting the drill — it will improve your score significantly!
        <button
          className="btn-secondary btn-small"
          style={{ margin: "0 0 0 12px" }}
          onClick={() => navigate(`/student/category/${category}`)}
        >
          📚 Go to Learning Modules
        </button>
      </div>
    </div>
  );
}

export default DrillList;
