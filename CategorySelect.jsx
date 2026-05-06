import { useNavigate } from "react-router-dom";

const categories = [
  {
    key: "natural",
    title: "Natural Disasters",
    icon: "🌍",
    color: "#5f8f6a",
    bg: "#f0f7f2",
    border: "#8fb996",
    desc: "Earthquakes, Floods, Cyclones, Tsunamis, Landslides & more",
    modules: 6,
    examples: ["Earthquake", "Flood", "Cyclone", "Tsunami", "Landslide", "Wildfire"]
  },
  {
    key: "manmade",
    title: "Man-made Disasters",
    icon: "🏭",
    color: "#8b5e3c",
    bg: "#fdf4ee",
    border: "#c9956a",
    desc: "Industrial accidents, Chemical spills, Nuclear incidents & more",
    modules: 6,
    examples: ["Industrial Accident", "Chemical Spill", "Nuclear Incident", "Building Collapse", "Oil Spill", "Stampede"]
  },
  {
    key: "medical",
    title: "Medical Emergencies",
    icon: "🏥",
    color: "#c0392b",
    bg: "#fff0ef",
    border: "#e05c5c",
    desc: "First aid, Epidemic response, Mass casualty & more",
    modules: 5,
    examples: ["First Aid Basics", "Epidemic Response", "Mass Casualty", "Cardiac Emergency", "Poisoning"]
  },
  {
    key: "fire",
    title: "Fire Safety",
    icon: "🔥",
    color: "#d35400",
    bg: "#fff5ee",
    border: "#e8a87c",
    desc: "Fire prevention, Evacuation, Extinguisher use & more",
    modules: 4,
    examples: ["Fire Prevention", "Evacuation Planning", "Extinguisher Use", "Electrical Safety"]
  }
];

function CategorySelect({ user }) {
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
        <h2 style={{ margin: "0 0 6px", fontSize: "1.8em", color: "white" }}>
          👋 Hello, {user?.username || "Student"}!
        </h2>
        <p style={{ margin: 0, opacity: 0.88, fontSize: "1.05em" }}>
          Choose a disaster category to start learning
        </p>
      </div>

      <h2 style={{ marginBottom: 6 }}>📂 Select a Category</h2>
      <p style={{ color: "#666", marginBottom: 28 }}>
        Each category contains multiple learning modules with chapters and drills
      </p>

      {/* Category Cards Grid */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(2, 1fr)",
        gap: 22,
        marginBottom: 36
      }}>
        {categories.map((cat) => (
          <div
            key={cat.key}
            onClick={() => navigate(`/student/category/${cat.key}`)}
            style={{
              background: "white",
              borderRadius: 16,
              padding: "28px 26px",
              boxShadow: "0 6px 20px rgba(0,0,0,0.08)",
              borderLeft: `6px solid ${cat.border}`,
              cursor: "pointer",
              transition: "all 0.25s ease",
              textAlign: "left",
              position: "relative",
              overflow: "hidden"
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = "translateY(-5px)";
              e.currentTarget.style.boxShadow = "0 14px 35px rgba(0,0,0,0.13)";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 6px 20px rgba(0,0,0,0.08)";
            }}
          >
            {/* Background accent */}
            <div style={{
              position: "absolute", top: -20, right: -20,
              fontSize: "6em", opacity: 0.06, userSelect: "none",
              pointerEvents: "none"
            }}>
              {cat.icon}
            </div>

            <div style={{ fontSize: "2.8em", marginBottom: 10 }}>{cat.icon}</div>

            <h3 style={{ margin: "0 0 8px", color: "#2f2f2f", fontSize: "1.25em" }}>
              {cat.title}
            </h3>
            <p style={{ margin: "0 0 14px", color: "#666", fontSize: "0.92em", lineHeight: 1.5 }}>
              {cat.desc}
            </p>

            {/* Module tags */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 18 }}>
              {cat.examples.slice(0, 4).map((ex, i) => (
                <span key={i} style={{
                  background: cat.bg,
                  color: cat.color,
                  padding: "3px 10px",
                  borderRadius: 20,
                  fontSize: "0.78em",
                  fontWeight: 600,
                  border: `1px solid ${cat.border}44`
                }}>
                  {ex}
                </span>
              ))}
              {cat.examples.length > 4 && (
                <span style={{
                  background: "#f0f0f0", color: "#888",
                  padding: "3px 10px", borderRadius: 20,
                  fontSize: "0.78em", fontWeight: 600
                }}>
                  +{cat.examples.length - 4} more
                </span>
              )}
            </div>

            <div style={{
              display: "flex", justifyContent: "space-between", alignItems: "center"
            }}>
              <span style={{
                fontSize: "0.85em", color: "#888"
              }}>
                📚 {cat.modules} modules
              </span>
              <span style={{
                background: `linear-gradient(135deg, ${cat.color}, ${cat.color}cc)`,
                color: "white",
                padding: "7px 18px",
                borderRadius: 8,
                fontSize: "0.88em",
                fontWeight: 600
              }}>
                Start Learning →
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom shortcuts */}
      <div style={{
        background: "white", borderRadius: 14,
        padding: "20px 24px", boxShadow: "0 4px 16px rgba(0,0,0,0.07)",
        display: "flex", justifyContent: "space-between", alignItems: "center",
        flexWrap: "wrap", gap: 12
      }}>
        <div>
          <div style={{ fontWeight: 600, color: "#2f2f2f", marginBottom: 4 }}>
            📊 Track your progress
          </div>
          <div style={{ fontSize: "0.88em", color: "#888" }}>
            View your Preparedness Index, badges, and drill scores
          </div>
        </div>
        <button
          style={{ margin: 0 }}
          onClick={() => navigate("/student/dashboard")}
        >
          Go to My Dashboard →
        </button>
      </div>
    </div>
  );
}

export default CategorySelect;
