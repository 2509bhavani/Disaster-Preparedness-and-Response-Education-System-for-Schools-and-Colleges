import { useNavigate } from "react-router-dom";

const drillCategories = [
  {
    key: "natural",
    title: "Natural Disasters",
    icon: "🌍",
    color: "#5f8f6a",
    bg: "#f0f7f2",
    border: "#8fb996",
    desc: "Practice responses to earthquakes, floods, cyclones and more",
    drills: ["Earthquake", "Flood", "Cyclone"],
    total: 3
  },
  {
    key: "manmade",
    title: "Man-made Disasters",
    icon: "🏭",
    color: "#8b5e3c",
    bg: "#fdf4ee",
    border: "#c9956a",
    desc: "Train for stampedes, industrial accidents and man-made crises",
    drills: ["Stampede"],
    total: 1
  },
  {
    key: "medical",
    title: "Medical Emergencies",
    icon: "🏥",
    color: "#c0392b",
    bg: "#fff0ef",
    border: "#e05c5c",
    desc: "Drill on first aid, cardiac response and emergency triage",
    drills: ["Coming Soon"],
    total: 0,
    comingSoon: true
  },
  {
    key: "fire",
    title: "Fire Safety",
    icon: "🔥",
    color: "#d35400",
    bg: "#fff5ee",
    border: "#e8a87c",
    desc: "Fire evacuation, extinguisher use and prevention drills",
    drills: ["Fire"],
    total: 1
  }
];

function DrillCategory({ user }) {
  const navigate = useNavigate();

  return (
    <div className="container" style={{ maxWidth: 1000 }}>

      {/* Header */}
      <div style={{
        background: "linear-gradient(135deg, #5f8f6a 0%, #3d6b4a 100%)",
        borderRadius: 16,
        padding: "28px 32px",
        color: "white",
        textAlign: "left",
        marginBottom: 32,
        boxShadow: "0 8px 24px rgba(95,143,106,0.25)"
      }}>
        <div style={{ fontSize: "2em", marginBottom: 6 }}>🧯</div>
        <h2 style={{ margin: "0 0 6px", fontSize: "1.8em", color: "white" }}>
          Virtual Drill Simulator
        </h2>
        <p style={{ margin: 0, opacity: 0.88, fontSize: "1.05em" }}>
          Choose a disaster category to start your timed drill
        </p>
      </div>

      <h2 style={{ marginBottom: 6 }}>📂 Select a Drill Category</h2>
      <p style={{ color: "#666", marginBottom: 28 }}>
        Each drill presents real scenarios with a 30-second timer — choose wisely!
      </p>

      {/* Category Cards */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(2, 1fr)",
        gap: 22,
        marginBottom: 36
      }}>
        {drillCategories.map((cat) => (
          <div
            key={cat.key}
            onClick={() => !cat.comingSoon && navigate(`/student/drill-category/${cat.key}`)}
            style={{
              background: cat.comingSoon ? "#fafafa" : "white",
              borderRadius: 16,
              padding: "28px 26px",
              boxShadow: "0 6px 20px rgba(0,0,0,0.08)",
              borderLeft: `6px solid ${cat.comingSoon ? "#ccc" : cat.border}`,
              cursor: cat.comingSoon ? "not-allowed" : "pointer",
              transition: "all 0.25s ease",
              textAlign: "left",
              position: "relative",
              overflow: "hidden",
              opacity: cat.comingSoon ? 0.7 : 1
            }}
            onMouseEnter={e => {
              if (cat.comingSoon) return;
              e.currentTarget.style.transform = "translateY(-5px)";
              e.currentTarget.style.boxShadow = "0 14px 35px rgba(0,0,0,0.13)";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 6px 20px rgba(0,0,0,0.08)";
            }}
          >
            {/* Background watermark */}
            <div style={{
              position: "absolute", top: -20, right: -20,
              fontSize: "6em", opacity: 0.06,
              userSelect: "none", pointerEvents: "none"
            }}>
              {cat.icon}
            </div>

            {cat.comingSoon && (
              <div style={{
                position: "absolute", top: 14, right: 14,
                background: "#888", color: "white",
                padding: "3px 10px", borderRadius: 20,
                fontSize: "0.75em", fontWeight: 700
              }}>
                Coming Soon
              </div>
            )}

            <div style={{ fontSize: "2.8em", marginBottom: 10 }}>{cat.icon}</div>
            <h3 style={{ margin: "0 0 8px", color: cat.comingSoon ? "#aaa" : "#2f2f2f", fontSize: "1.25em" }}>
              {cat.title}
            </h3>
            <p style={{ margin: "0 0 16px", color: "#666", fontSize: "0.92em", lineHeight: 1.5 }}>
              {cat.desc}
            </p>

            {/* Drill tags */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 18 }}>
              {cat.drills.map((d, i) => (
                <span key={i} style={{
                  background: cat.comingSoon ? "#f0f0f0" : cat.bg,
                  color: cat.comingSoon ? "#aaa" : cat.color,
                  padding: "3px 12px",
                  borderRadius: 20,
                  fontSize: "0.78em",
                  fontWeight: 600,
                  border: `1px solid ${cat.comingSoon ? "#ddd" : cat.border}44`
                }}>
                  🧯 {d}
                </span>
              ))}
            </div>

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: "0.85em", color: "#888" }}>
                {cat.comingSoon ? "Drills not yet available" : `⏱ ${cat.total} drill${cat.total !== 1 ? "s" : ""} available`}
              </span>
              {!cat.comingSoon && (
                <span style={{
                  background: `linear-gradient(135deg, ${cat.color}, ${cat.color}cc)`,
                  color: "white",
                  padding: "7px 18px",
                  borderRadius: 8,
                  fontSize: "0.88em",
                  fontWeight: 600
                }}>
                  Select →
                </span>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Info box */}
      <div style={{
        background: "white", borderRadius: 14,
        padding: "20px 24px", boxShadow: "0 4px 16px rgba(0,0,0,0.07)",
        display: "flex", justifyContent: "space-between",
        alignItems: "center", flexWrap: "wrap", gap: 12
      }}>
        <div>
          <div style={{ fontWeight: 600, color: "#2f2f2f", marginBottom: 4 }}>
            ⏱ How drills work
          </div>
          <div style={{ fontSize: "0.88em", color: "#888" }}>
            Each scenario gives you 30 seconds to choose the correct action. Your score is saved to your dashboard.
          </div>
        </div>
        <button
          style={{ margin: 0 }}
          onClick={() => navigate("/student/dashboard")}
        >
          📊 View My Scores →
        </button>
      </div>
    </div>
  );
}

export default DrillCategory;
