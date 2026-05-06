import { useState } from "react";
import { useNavigate } from "react-router-dom";

const CATEGORY_DATA = [
  {
    key: "natural",
    title: "Natural Disasters",
    icon: "🌍",
    color: "#5f8f6a",
    bg: "#f0f7f2",
    border: "#8fb996",
    desc: "Earthquakes, Floods, Cyclones, Tsunamis, Landslides & more",
    route: "/student/category/natural",
    modules: ["Earthquake", "Flood", "Cyclone", "Tsunami", "Landslide", "Wildfire"]
  },
  {
    key: "manmade",
    title: "Man-made Disasters",
    icon: "🏭",
    color: "#8b5e3c",
    bg: "#fdf4ee",
    border: "#c9956a",
    desc: "Industrial accidents, Chemical spills, Nuclear incidents & more",
    route: "/student/category/manmade",
    modules: ["Industrial Accident", "Chemical Spill", "Nuclear Incident", "Building Collapse", "Oil Spill", "Stampede"]
  },
  {
    key: "medical",
    title: "Medical Emergencies",
    icon: "🏥",
    color: "#c0392b",
    bg: "#fff0ef",
    border: "#e05c5c",
    desc: "First aid, Epidemic response, Mass casualty & more",
    route: "/student/category/medical",
    modules: ["First Aid Basics", "Epidemic Response", "Mass Casualty", "Cardiac Emergency", "Poisoning Response"]
  },
  {
    key: "fire",
    title: "Fire Safety",
    icon: "🔥",
    color: "#d35400",
    bg: "#fff5ee",
    border: "#e8a87c",
    desc: "Fire prevention, Evacuation, Extinguisher use & more",
    route: "/student/category/fire",
    modules: ["Fire Prevention", "Smoke & Alarms", "Evacuation Planning", "Extinguisher Use"]
  }
];

const ALL_DRILLS = [
  { key: "earthquake", title: "Earthquake", icon: "🌍", color: "#e8a87c" },
  { key: "flood",      title: "Flood",      icon: "🌊", color: "#6baed6" },
  { key: "cyclone",    title: "Cyclone",    icon: "🌪️", color: "#9b8dcf" },
  { key: "stampede",   title: "Stampede",   icon: "🏃", color: "#b03a2e" },
  { key: "fire",       title: "Fire",       icon: "🔥", color: "#e05c5c" }
];

function Dashboard({ user }) {
  const navigate = useNavigate();

  const [drillScores]    = useState(() => JSON.parse(localStorage.getItem("drillScores")    || "{}"));
  const [readChapters]   = useState(() => JSON.parse(localStorage.getItem("readChapters")   || "{}"));
  const [moduleProgress] = useState(() => JSON.parse(localStorage.getItem("moduleProgress") || "{}"));

  const totalModules    = CATEGORY_DATA.reduce((s, c) => s + c.modules.length, 0);
  const completedModules = CATEGORY_DATA.reduce((s, c) =>
    s + c.modules.filter(t => moduleProgress[t.toLowerCase().replace(/ /g, "_")]?.completed).length, 0
  );
  const drillsAttempted  = ALL_DRILLS.filter(d => drillScores[d.key] !== undefined).length;

  const chaptersReadFor  = (title) =>
    Array.from({ length: 5 }, (_, i) => readChapters[`${title}-${i}`]).filter(Boolean).length;

  // Preparedness Index
  const learningScore    = (completedModules / totalModules) * 100;
  const drillVals        = ALL_DRILLS.map(d => drillScores[d.key]).filter(s => s !== undefined);
  const drillAvg         = drillVals.length ? drillVals.reduce((a, b) => a + b, 0) / drillVals.length : 0;
  const consistencyScore = (drillsAttempted / ALL_DRILLS.length) * 100;
  const preparednessIndex = Math.round((0.4 * learningScore) + (0.4 * drillAvg) + (0.2 * consistencyScore));
  const indexColor = preparednessIndex >= 75 ? "#5f8f6a" : preparednessIndex >= 50 ? "#e8a87c" : "#e05c5c";

  const getBadge = (score) => {
    if (score === undefined) return null;
    if (score >= 90) return { label: "Expert",     emoji: "🏆", color: "#f6c90e" };
    if (score >= 75) return { label: "Proficient", emoji: "🥈", color: "#5f8f6a" };
    return               { label: "Learner",       emoji: "📘", color: "#6baed6" };
  };

  return (
    <div className="container" style={{ maxWidth: 960 }}>

      {/* Welcome banner */}
      <div style={{
        background: "linear-gradient(135deg, #5f8f6a 0%, #3d6b4a 100%)",
        borderRadius: 16, padding: "28px 32px", color: "white",
        textAlign: "left", marginBottom: 28,
        boxShadow: "0 8px 24px rgba(95,143,106,0.25)"
      }}>
        <div style={{ fontSize: "2em", marginBottom: 6 }}>👋</div>
        <h2 style={{ margin: "0 0 4px", fontSize: "1.7em", color: "white" }}>
          Welcome back, {user?.username || "Student"}!
        </h2>
        <p style={{ margin: 0, opacity: 0.85 }}>Here's your disaster preparedness progress</p>
      </div>

      {/* Stats row */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginBottom: 32 }}>
        <div className="stat-card" style={{ textAlign: "center" }}>
          <div style={{ fontSize: "2em" }}>🎯</div>
          <div style={{ fontSize: "2.2em", fontWeight: 800, color: indexColor, margin: "6px 0 2px" }}>
            {preparednessIndex}
          </div>
          <div style={{ fontSize: "0.8em", color: "#888", textTransform: "uppercase", letterSpacing: "0.5px" }}>
            Preparedness Index
          </div>
          <div style={{ fontSize: "0.75em", color: "#aaa", marginTop: 4 }}>out of 100</div>
        </div>

        <div className="stat-card" style={{ textAlign: "center" }}>
          <div style={{ fontSize: "2em" }}>📚</div>
          <div style={{ fontSize: "2.2em", fontWeight: 800, color: "#2f2f2f", margin: "6px 0 2px" }}>
            {completedModules}/{totalModules}
          </div>
          <div style={{ fontSize: "0.8em", color: "#888", textTransform: "uppercase", letterSpacing: "0.5px" }}>
            Modules Completed
          </div>
        </div>

        <div className="stat-card" style={{ textAlign: "center" }}>
          <div style={{ fontSize: "2em" }}>🧯</div>
          <div style={{ fontSize: "2.2em", fontWeight: 800, color: "#2f2f2f", margin: "6px 0 2px" }}>
            {drillsAttempted}/{ALL_DRILLS.length}
          </div>
          <div style={{ fontSize: "0.8em", color: "#888", textTransform: "uppercase", letterSpacing: "0.5px" }}>
            Drills Attempted
          </div>
        </div>
      </div>

      {/* ── Category Learning Progress Cards ── same style as CategorySelect */}
      <h3 style={{ textAlign: "left", marginBottom: 6, color: "#2f2f2f" }}>📋 Learning Progress</h3>
      <p style={{ color: "#666", marginBottom: 20, fontSize: "0.95em" }}>
        Your progress across all disaster categories
      </p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 22, marginBottom: 36 }}>
        {CATEGORY_DATA.map((cat) => {
          const totalChapters = cat.modules.length * 5;
          const readTotal     = cat.modules.reduce((s, t) => s + chaptersReadFor(t), 0);
          const pct           = Math.round((readTotal / totalChapters) * 100);
          const completedInCat = cat.modules.filter(
            t => moduleProgress[t.toLowerCase().replace(/ /g, "_")]?.completed
          ).length;
          const tagsToShow    = cat.modules.slice(0, 4);
          const extra         = cat.modules.length - 4;

          return (
            <div
              key={cat.key}
              style={{
                background: "white", borderRadius: 16,
                padding: "26px 24px",
                boxShadow: "0 6px 20px rgba(0,0,0,0.08)",
                borderLeft: `6px solid ${cat.border}`,
                position: "relative", overflow: "hidden",
                cursor: "pointer", transition: "all 0.25s ease"
              }}
              onClick={() => navigate(cat.route)}
              onMouseEnter={e => {
                e.currentTarget.style.transform = "translateY(-4px)";
                e.currentTarget.style.boxShadow = "0 12px 32px rgba(0,0,0,0.13)";
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 6px 20px rgba(0,0,0,0.08)";
              }}
            >
              {/* Watermark */}
              <div style={{
                position: "absolute", top: -20, right: -20,
                fontSize: "6em", opacity: 0.06,
                userSelect: "none", pointerEvents: "none"
              }}>
                {cat.icon}
              </div>

              {/* Header */}
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                <span style={{ fontSize: "2em" }}>{cat.icon}</span>
                <h3 style={{ margin: 0, color: "#2f2f2f", fontSize: "1.15em" }}>{cat.title}</h3>
                {completedInCat === cat.modules.length && (
                  <span style={{ marginLeft: "auto", fontSize: "1.1em" }}>✅</span>
                )}
              </div>

              <p style={{ margin: "0 0 12px", color: "#666", fontSize: "0.88em", lineHeight: 1.5 }}>
                {cat.desc}
              </p>

              {/* Progress bar */}
              <div style={{ marginBottom: 12 }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.78em", color: "#888", marginBottom: 4 }}>
                  <span>📖 {readTotal}/{totalChapters} chapters read</span>
                  <span style={{ fontWeight: 600, color: cat.color }}>{pct}%</span>
                </div>
                <div style={{ background: "#f0f0f0", borderRadius: 6, height: 7, overflow: "hidden" }}>
                  <div style={{
                    width: `${pct}%`, height: "100%",
                    background: `linear-gradient(90deg, ${cat.color}, ${cat.color}bb)`,
                    borderRadius: 6, transition: "width 0.5s ease"
                  }} />
                </div>
              </div>

              {/* Module tags */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 16 }}>
                {tagsToShow.map((mod, i) => (
                  <span key={i} style={{
                    background: cat.bg, color: cat.color,
                    padding: "3px 10px", borderRadius: 20,
                    fontSize: "0.75em", fontWeight: 600,
                    border: `1px solid ${cat.border}44`
                  }}>
                    {mod}
                  </span>
                ))}
                {extra > 0 && (
                  <span style={{
                    background: "#f0f0f0", color: "#888",
                    padding: "3px 10px", borderRadius: 20,
                    fontSize: "0.75em", fontWeight: 600
                  }}>
                    +{extra} more
                  </span>
                )}
              </div>

              {/* Footer */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: "0.82em", color: "#888" }}>
                  📚 {completedInCat}/{cat.modules.length} modules done
                </span>
                <span style={{
                  background: `linear-gradient(135deg, ${cat.color}, ${cat.color}cc)`,
                  color: "white", padding: "7px 16px",
                  borderRadius: 8, fontSize: "0.85em", fontWeight: 600
                }}>
                  {pct > 0 ? "Continue →" : "Start Learning →"}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* ── Drill Scores ── */}
      <h3 style={{ textAlign: "left", marginBottom: 6, color: "#2f2f2f" }}>🧯 Drill Scores</h3>
      <p style={{ color: "#666", marginBottom: 20, fontSize: "0.95em" }}>
        Your performance across all available drills
      </p>
      <div style={{
        display: "grid", gridTemplateColumns: "repeat(5, 1fr)",
        gap: 12, marginBottom: 32
      }}>
        {ALL_DRILLS.map((drill) => {
          const score = drillScores[drill.key];
          const badge = getBadge(score);
          return (
            <div key={drill.key} style={{
              background: "white", borderRadius: 12,
              padding: "16px 12px", boxShadow: "0 4px 14px rgba(0,0,0,0.07)",
              borderTop: `4px solid ${drill.color}`, textAlign: "center"
            }}>
              <div style={{ fontSize: "1.8em", marginBottom: 6 }}>{drill.icon}</div>
              <div style={{ fontWeight: 600, fontSize: "0.88em", color: "#2f2f2f", marginBottom: 6 }}>
                {drill.title}
              </div>
              {score !== undefined ? (
                <>
                  <div style={{
                    fontSize: "1.5em", fontWeight: 800,
                    color: score >= 75 ? "#5f8f6a" : score >= 50 ? "#e8a87c" : "#e05c5c"
                  }}>
                    {score}%
                  </div>
                  {badge && (
                    <div style={{ fontSize: "0.72em", color: "#888", marginTop: 2 }}>
                      {badge.emoji} {badge.label}
                    </div>
                  )}
                </>
              ) : (
                <div style={{ fontSize: "0.75em", color: "#bbb", marginBottom: 4 }}>Not attempted</div>
              )}
              <button
                className="btn-small"
                style={{ margin: "10px 0 0", width: "100%", fontSize: "0.76em", padding: "6px 4px" }}
                onClick={() => navigate(`/student/drill/${drill.key}`)}
              >
                {score !== undefined ? "🔄 Retry" : "▶ Start"}
              </button>
            </div>
          );
        })}
      </div>

      {/* Certificate if all drills passed */}
      {drillsAttempted === ALL_DRILLS.length && drillAvg >= 75 && (
        <div style={{
          background: "linear-gradient(135deg, #f6c90e 0%, #f0a500 100%)",
          borderRadius: 16, padding: "26px 32px", textAlign: "center",
          color: "#2f2f2f", boxShadow: "0 8px 24px rgba(240,165,0,0.3)", marginBottom: 24
        }}>
          <div style={{ fontSize: "3em", marginBottom: 8 }}>🏆</div>
          <h3 style={{ margin: "0 0 8px", fontSize: "1.4em" }}>Outstanding Performance!</h3>
          <p style={{ margin: "0 0 16px", opacity: 0.85 }}>
            You've completed all drills with an average of {Math.round(drillAvg)}%
          </p>
          <button style={{ background: "white", color: "#f0a500", fontWeight: 700, border: "none", margin: 0 }}>
            🎓 Download Certificate
          </button>
        </div>
      )}

      {/* Quick actions */}
      <div style={{
        background: "white", borderRadius: 14,
        padding: "22px 24px", boxShadow: "0 4px 16px rgba(0,0,0,0.08)"
      }}>
        <h4 style={{ margin: "0 0 14px", color: "#2f2f2f" }}>⚡ Quick Actions</h4>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <button style={{ margin: 0 }} onClick={() => navigate("/student")}>
            📚 Continue Learning
          </button>
          <button className="btn-secondary" style={{ margin: 0 }} onClick={() => navigate("/student/drills")}>
            🧯 Start a Drill
          </button>
        </div>
      </div>

    </div>
  );
}

export default Dashboard;
