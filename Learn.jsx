import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

// ── All modules by category ───────────────────────────────────────────────────
const ALL_MODULES = {
  natural: [
    {
      title: "Earthquake",
      icon: "🌍",
      color: "#e8a87c",
      desc: "Learn safety steps before, during, and after earthquakes.",
      chapters: [
        "Understanding Earthquakes",
        "Before an Earthquake",
        "During an Earthquake",
        "After an Earthquake",
        "Emergency Kit Preparation"
      ]
    },
    {
      title: "Flood",
      icon: "🌊",
      color: "#6baed6",
      desc: "Understand flood warnings, evacuation routes, and water safety.",
      chapters: [
        "Types of Floods",
        "Flood Warning Signs",
        "Evacuation Planning",
        "Water Safety Tips",
        "Recovery After Floods"
      ]
    },
    {
      title: "Cyclone",
      icon: "🌪️",
      color: "#9b8dcf",
      desc: "Cyclone preparedness, warnings, and emergency actions.",
      chapters: [
        "What is a Cyclone",
        "Cyclone Warning System",
        "Securing Your Home",
        "Emergency Supplies",
        "Post-Cyclone Safety"
      ]
    },
    {
      title: "Tsunami",
      icon: "🌊",
      color: "#4292c6",
      desc: "Recognize tsunami warnings and know when and how to evacuate.",
      chapters: [
        "What Causes a Tsunami",
        "Warning Signs",
        "Evacuation Zones & Routes",
        "During a Tsunami",
        "After a Tsunami"
      ]
    },
    {
      title: "Landslide",
      icon: "⛰️",
      color: "#8c6d3f",
      desc: "Understand landslide risks, triggers, and safe responses.",
      chapters: [
        "What Triggers Landslides",
        "Warning Signs",
        "Evacuation Procedures",
        "During a Landslide",
        "Recovery & Rebuilding"
      ]
    },
    {
      title: "Wildfire",
      icon: "🔥",
      color: "#d94801",
      desc: "Wildfire prevention, evacuation planning, and home protection.",
      chapters: [
        "How Wildfires Start",
        "Fire Weather Conditions",
        "Home Defensible Space",
        "Evacuation Orders",
        "After the Fire"
      ]
    }
  ],

  manmade: [
    {
      title: "Industrial Accident",
      icon: "🏭",
      color: "#8b5e3c",
      desc: "Respond to factory explosions, toxic releases, and workplace disasters.",
      chapters: [
        "Types of Industrial Accidents",
        "Recognizing Hazardous Releases",
        "Shelter-in-Place Procedures",
        "Evacuation from Industrial Zones",
        "Reporting & Recovery"
      ]
    },
    {
      title: "Chemical Spill",
      icon: "☣️",
      color: "#6b7a1e",
      desc: "Handle chemical spills safely — identification, protection, and response.",
      chapters: [
        "Common Hazardous Chemicals",
        "Identifying a Spill",
        "Personal Protective Measures",
        "Evacuation vs Shelter-in-Place",
        "Decontamination Steps"
      ]
    },
    {
      title: "Nuclear Incident",
      icon: "☢️",
      color: "#555",
      desc: "Understand radiation risks and protective actions during nuclear emergencies.",
      chapters: [
        "Types of Nuclear Incidents",
        "Radiation Basics",
        "Protective Actions",
        "Shelter & Evacuation",
        "Post-Incident Health"
      ]
    },
    {
      title: "Building Collapse",
      icon: "🏗️",
      color: "#7f5539",
      desc: "Survival techniques and rescue actions during structural collapses.",
      chapters: [
        "Causes of Collapse",
        "Immediate Actions",
        "Trapped Survival Techniques",
        "Rescue Operations",
        "Structural Assessment"
      ]
    },
    {
      title: "Oil Spill",
      icon: "🛢️",
      color: "#333",
      desc: "Environmental and human safety during oil spill disasters.",
      chapters: [
        "Causes of Oil Spills",
        "Health Hazards",
        "Coastal Community Response",
        "Environmental Impact",
        "Cleanup & Recovery"
      ]
    },
    {
      title: "Stampede",
      icon: "🏃",
      color: "#b03a2e",
      desc: "Understand crowd crush dynamics and how to survive and prevent stampedes.",
      chapters: [
        "What Causes a Stampede",
        "Recognizing Crowd Danger Signs",
        "Survival Techniques in a Crowd",
        "How to Help Others Safely",
        "Event Safety & Prevention"
      ]
    }
  ],

  medical: [
    {
      title: "First Aid Basics",
      icon: "🩺",
      color: "#c0392b",
      desc: "Essential first aid skills everyone should know.",
      chapters: [
        "DRABC Framework",
        "Wound Care & Bleeding",
        "Burns & Scalds",
        "Fractures & Sprains",
        "CPR Basics"
      ]
    },
    {
      title: "Epidemic Response",
      icon: "🦠",
      color: "#16a085",
      desc: "Understand how to respond during disease outbreaks and epidemics.",
      chapters: [
        "How Epidemics Spread",
        "Isolation & Quarantine",
        "Personal Hygiene Measures",
        "Community Containment",
        "Mental Health During Outbreaks"
      ]
    },
    {
      title: "Mass Casualty",
      icon: "🚑",
      color: "#922b21",
      desc: "Triage principles and first response in mass casualty incidents.",
      chapters: [
        "What is a Mass Casualty Incident",
        "Triage Basics (START Method)",
        "Bystander First Response",
        "Coordinating with EMS",
        "Psychological First Aid"
      ]
    },
    {
      title: "Cardiac Emergency",
      icon: "❤️",
      color: "#e74c3c",
      desc: "Recognize and respond to heart attacks, cardiac arrest, and strokes.",
      chapters: [
        "Heart Attack Warning Signs",
        "Calling Emergency Services",
        "CPR Step-by-Step",
        "Using an AED",
        "Stroke Recognition (FAST)"
      ]
    },
    {
      title: "Poisoning Response",
      icon: "⚗️",
      color: "#7d3c98",
      desc: "First response for ingestion, inhalation, and contact poisoning.",
      chapters: [
        "Types of Poisoning",
        "Recognizing Symptoms",
        "Do's and Don'ts",
        "Contacting Poison Control",
        "Antidote Awareness"
      ]
    }
  ],

  fire: [
    {
      title: "Fire Prevention",
      icon: "🔥",
      color: "#e05c5c",
      desc: "How to prevent fires at home, school, and workplaces.",
      chapters: [
        "Fire Prevention Basics",
        "Common Fire Hazards",
        "Safe Storage of Flammables",
        "Kitchen & Electrical Safety",
        "Fire Safety Inspections"
      ]
    },
    {
      title: "Smoke & Alarms",
      icon: "🚨",
      color: "#c0392b",
      desc: "Smoke detectors, fire alarms, and early warning systems.",
      chapters: [
        "Types of Smoke Detectors",
        "Placement & Installation",
        "Testing & Maintenance",
        "Carbon Monoxide Alarms",
        "Responding to Alarm Activation"
      ]
    },
    {
      title: "Evacuation Planning",
      icon: "🏃",
      color: "#d35400",
      desc: "Plan and practice fire evacuation for buildings and homes.",
      chapters: [
        "Creating an Escape Plan",
        "Primary & Secondary Routes",
        "Assembly Points",
        "Helping People with Disabilities",
        "Practising Fire Drills"
      ]
    },
    {
      title: "Extinguisher Use",
      icon: "🧯",
      color: "#e67e22",
      desc: "Choose the right extinguisher and use PASS technique correctly.",
      chapters: [
        "Classes of Fire",
        "Types of Extinguishers",
        "PASS Technique",
        "When NOT to Fight a Fire",
        "Inspection & Maintenance"
      ]
    }
  ]
};

const CATEGORY_META = {
  natural:  { title: "Natural Disasters",    icon: "🌍", color: "#5f8f6a" },
  manmade:  { title: "Man-made Disasters",   icon: "🏭", color: "#8b5e3c" },
  medical:  { title: "Medical Emergencies",  icon: "🏥", color: "#c0392b" },
  fire:     { title: "Fire Safety",          icon: "🔥", color: "#d35400" }
};

// ── Component ────────────────────────────────────────────────────────────────
function Learn({ user }) {
  const navigate = useNavigate();
  const { category } = useParams();          // e.g. "natural"
  const [expandedModule, setExpandedModule] = useState(null);

  const [readChapters, setReadChapters] = useState(
    () => JSON.parse(localStorage.getItem("readChapters") || "{}")
  );

  const meta    = CATEGORY_META[category] || CATEGORY_META.natural;
  const modules = ALL_MODULES[category]   || ALL_MODULES.natural;

  const toggleModule = (i) => setExpandedModule(expandedModule === i ? null : i);

  const markChapterRead = (moduleTitle, chapterIdx, totalChapters) => {
    const key     = `${moduleTitle}-${chapterIdx}`;
    const updated = { ...readChapters, [key]: true };
    setReadChapters(updated);
    localStorage.setItem("readChapters", JSON.stringify(updated));

    const allRead = Array.from({ length: totalChapters }, (_, i) =>
      updated[`${moduleTitle}-${i}`]
    ).every(Boolean);

    if (allRead) {
      const progress = JSON.parse(localStorage.getItem("moduleProgress") || "{}");
      progress[moduleTitle.toLowerCase().replace(/ /g, "_")] = { completed: true };
      localStorage.setItem("moduleProgress", JSON.stringify(progress));
    }
  };

  const getReadCount = (moduleTitle, total) =>
    Array.from({ length: total }, (_, i) =>
      readChapters[`${moduleTitle}-${i}`]
    ).filter(Boolean).length;

  // Drillable modules — only the 4 that have drill data
  const drillableKeys = ["earthquake", "flood", "fire", "cyclone"];
  const isDrillable = (title) =>
    drillableKeys.includes(title.toLowerCase());

  return (
    <div className="container" style={{ maxWidth: 1000 }}>

      {/* Breadcrumb */}
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 20, flexWrap: "wrap" }}>
        <button
          className="btn-secondary btn-small"
          style={{ margin: 0 }}
          onClick={() => navigate("/student")}
        >
          ← Categories
        </button>
        <span style={{ color: "#aaa" }}>›</span>
        <span style={{ fontWeight: 600, color: meta.color }}>
          {meta.icon} {meta.title}
        </span>
        <div style={{ marginLeft: "auto" }}>
          <button
            className="btn-secondary btn-small"
            style={{ margin: 0 }}
            onClick={() => navigate("/student/dashboard")}
          >
            📊 My Dashboard
          </button>
        </div>
      </div>

      {/* Page header */}
      <div style={{
        background: `linear-gradient(135deg, ${meta.color} 0%, ${meta.color}bb 100%)`,
        borderRadius: 14,
        padding: "24px 28px",
        color: "white",
        marginBottom: 28,
        boxShadow: `0 6px 20px ${meta.color}44`
      }}>
        <h2 style={{ margin: "0 0 6px", color: "white", fontSize: "1.6em" }}>
          {meta.icon} {meta.title}
        </h2>
        <p style={{ margin: 0, opacity: 0.88 }}>
          {modules.length} modules • Click any module to expand chapters
        </p>
      </div>

      {/* Modules grid */}
      <div className="modules-grid">
        {modules.map((m, i) => {
          const readCount = getReadCount(m.title, m.chapters.length);
          const allDone   = readCount === m.chapters.length;

          return (
            <div
              key={i}
              className={`module-card-wrapper ${expandedModule === i ? "expanded" : ""}`}
            >
              {/* Card header */}
              <div
                className="module-card"
                onClick={() => toggleModule(i)}
                style={{ borderTop: `4px solid ${m.color}` }}
              >
                <div style={{ fontSize: "2.4em", marginBottom: 8 }}>{m.icon}</div>
                <h3 style={{ margin: "0 0 6px" }}>{m.title}</h3>
                <p style={{ margin: "0 0 12px", fontSize: "0.92em", color: "#666" }}>{m.desc}</p>

                {/* Progress bar */}
                <div style={{ background: "#f0f0f0", borderRadius: 6, height: 6, overflow: "hidden" }}>
                  <div style={{
                    width: `${(readCount / m.chapters.length) * 100}%`,
                    height: "100%",
                    background: `linear-gradient(90deg, ${m.color}, ${m.color}bb)`,
                    borderRadius: 6,
                    transition: "width 0.4s ease"
                  }} />
                </div>
                <div style={{ fontSize: "0.8em", color: "#888", marginTop: 4 }}>
                  {readCount}/{m.chapters.length} chapters read {allDone && "✅"}
                </div>

                <div style={{ marginTop: 10, fontSize: "0.88em", color: m.color }}>
                  {expandedModule === i ? "▲ Click to collapse" : "▼ Click to expand"}
                </div>
              </div>

              {/* Expanded chapters */}
              {expandedModule === i && (
                <div className="module-chapters">
                  <h4>📚 Chapters — click a chapter to mark as read</h4>
                  <ul>
                    {m.chapters.map((chapter, idx) => {
                      const isRead = readChapters[`${m.title}-${idx}`];
                      return (
                        <li
                          key={idx}
                          onClick={(e) => {
                            e.stopPropagation();
                            markChapterRead(m.title, idx, m.chapters.length);
                          }}
                          style={{
                            background: isRead ? "#f0f7f2" : "white",
                            borderLeft: isRead ? `4px solid ${m.color}` : "4px solid #e0e0e0",
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            cursor: "pointer"
                          }}
                        >
                          <span>
                            <span className="chapter-number">{idx + 1}.</span> {chapter}
                          </span>
                          {isRead
                            ? <span style={{ color: m.color, fontWeight: 700 }}>✓</span>
                            : <span style={{ color: "#ccc", fontSize: "0.8em" }}>click to mark read</span>
                          }
                        </li>
                      );
                    })}
                  </ul>

                  {/* Drill button — only for modules with drill data */}
                  {isDrillable(m.title) ? (
                    <button
                      className="take-test-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/student/drill/${m.title.toLowerCase()}`);
                      }}
                    >
                      🧯 Start {m.title} Drill
                    </button>
                  ) : (
                    <button
                      className="take-test-btn"
                      style={{ opacity: 0.65, cursor: "default" }}
                      disabled
                      onClick={e => e.stopPropagation()}
                    >
                      🔒 Drill coming soon
                    </button>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Bottom evaluation section */}
      <div className="evaluation-section" style={{ marginTop: 40 }}>
        <h3>📝 Ready to Test Your Knowledge?</h3>
        <p>
          Take our comprehensive evaluation test to assess your disaster preparedness skills.
        </p>
        <button
          className="btn-secondary"
          onClick={() => navigate("/student/evaluation")}
        >
          Start Comprehensive Evaluation Test
        </button>
      </div>
    </div>
  );
}

export default Learn;
