import { useState, useEffect, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";

const DRILL_DATA = {
  earthquake: {
    title: "Earthquake", icon: "🌍", color: "#e8a87c",
    steps: [
      {
        id: 1,
        situation: "You are sitting at your desk at school. Suddenly the floor begins shaking violently. Books fall off shelves.",
        image: "🏫",
        choices: [
          { text: "Run to the nearest exit immediately", correct: false, feedback: "❌ Running during shaking is dangerous — you may fall or be hit by falling objects." },
          { text: "Drop, Cover under desk, and Hold On", correct: true,  feedback: "✅ Correct! DROP to hands and knees, take COVER under sturdy furniture, HOLD ON until shaking stops." },
          { text: "Stand in the doorway", correct: false, feedback: "❌ This is an outdated myth. Doorways are no safer than any other spot in modern buildings." },
          { text: "Run outside into the open", correct: false, feedback: "❌ Wait until shaking stops before going outside. Falling debris is a major hazard." }
        ]
      },
      {
        id: 2,
        situation: "The shaking has stopped. You are safely under your desk. What do you do next?",
        image: "🔍",
        choices: [
          { text: "Jump up and run outside immediately", correct: false, feedback: "❌ Check for hazards first before moving. Aftershocks can occur any time." },
          { text: "Check yourself and others for injuries, then look for exit hazards", correct: true, feedback: "✅ Correct! Check for injuries, look for broken glass and debris before moving." },
          { text: "Use your phone to call friends", correct: false, feedback: "❌ Keep calls to emergencies only — lines must be free for rescue operations." },
          { text: "Ignore everything and continue class", correct: false, feedback: "❌ Always assess the situation. Structural damage may not be visible." }
        ]
      },
      {
        id: 3,
        situation: "You notice a gas smell while evacuating the building after the earthquake. What do you do?",
        image: "⚠️",
        choices: [
          { text: "Turn on lights to see better", correct: false, feedback: "❌ Never operate electrical switches near a gas leak — sparks can ignite gas." },
          { text: "Open windows, leave immediately, and call emergency services from outside", correct: true, feedback: "✅ Correct! Ventilate if quick, evacuate immediately, and report from a safe distance." },
          { text: "Light a match to check for the leak", correct: false, feedback: "❌ Absolutely never! An open flame near gas is catastrophic." },
          { text: "Wait for firefighters inside", correct: false, feedback: "❌ Evacuate immediately. Gas can ignite or cause asphyxiation." }
        ]
      },
      {
        id: 4,
        situation: "You are outside and safe. A classmate has a deep cut on their arm from broken glass. No adults are nearby.",
        image: "🩹",
        choices: [
          { text: "Ignore it, wait for an adult", correct: false, feedback: "❌ Uncontrolled bleeding can be life-threatening. Basic first aid matters." },
          { text: "Apply firm pressure with a clean cloth and keep it elevated", correct: true, feedback: "✅ Correct! Direct pressure and elevation are first-line treatments for bleeding wounds." },
          { text: "Remove the glass pieces first", correct: false, feedback: "❌ Do not remove embedded objects — it can worsen bleeding." },
          { text: "Pour water vigorously on the wound", correct: false, feedback: "❌ Gentle rinsing is okay but firm pressure on the wound is the priority." }
        ]
      },
      {
        id: 5,
        situation: "Your family's emergency kit is damaged. Which item is the MOST critical to replace first?",
        image: "🎒",
        choices: [
          { text: "Flashlight", correct: false, feedback: "⚠️ Important, but not #1. Phone flashlights can serve as backup." },
          { text: "Water (at least 1 litre per person per day)", correct: true, feedback: "✅ Correct! Water is the most critical survival need — humans survive only 3 days without it." },
          { text: "Extra clothing", correct: false, feedback: "⚠️ Important for comfort, but water is the immediate survival priority." },
          { text: "Radio", correct: false, feedback: "⚠️ Useful for information, but water is the immediate survival need." }
        ]
      }
    ]
  },
  flood: {
    title: "Flood", icon: "🌊", color: "#6baed6",
    steps: [
      {
        id: 1,
        situation: "Heavy rainfall has continued for 2 days. Authorities issue a Flood Watch for your area. What should you do?",
        image: "📻",
        choices: [
          { text: "Continue daily activities, it's just a watch", correct: false, feedback: "❌ A flood watch means conditions are favorable for flooding. Begin preparations now." },
          { text: "Prepare your emergency kit and know your evacuation route", correct: true, feedback: "✅ Correct! A watch means be ready. Prepare emergency supplies and review evacuation routes." },
          { text: "Drive to higher ground immediately", correct: false, feedback: "❌ A WATCH means prepare, not evacuate yet. Wait for a WARNING to evacuate." },
          { text: "Sandbag your entire house alone", correct: false, feedback: "⚠️ Sandbags help, but your first step is kit preparation and monitoring alerts." }
        ]
      },
      {
        id: 2,
        situation: "Floodwaters begin entering your street. There is 30 cm of moving water between you and your car.",
        image: "🚗",
        choices: [
          { text: "Wade through the water to reach your car", correct: false, feedback: "❌ Just 15 cm of moving water can knock an adult down. 30 cm can carry a car away." },
          { text: "Stay inside on higher floors and wait for rescue", correct: true, feedback: "✅ Correct! 'Turn Around, Don't Drown.' Move to upper floors and call for rescue." },
          { text: "Try to drive through the water quickly", correct: false, feedback: "❌ 60 cm of water can float most vehicles. Never drive into floodwater." },
          { text: "Swim across to safety", correct: false, feedback: "❌ Floodwater contains debris, chemicals, and strong currents. Never swim in it." }
        ]
      },
      {
        id: 3,
        situation: "Floodwaters have receded. You want to return home. What is the first thing to check?",
        image: "🏠",
        choices: [
          { text: "Whether your belongings are damaged", correct: false, feedback: "⚠️ Belongings matter but structural safety comes first." },
          { text: "Turn electricity back on to check appliances", correct: false, feedback: "❌ Never turn on electricity in a flood-damaged building before a qualified check." },
          { text: "Official clearance that the area is safe to return", correct: true, feedback: "✅ Correct! Wait for official all-clear. Floodwater leaves structural damage, contamination, and live wires." },
          { text: "Whether your neighbors have returned", correct: false, feedback: "❌ Neighbors returning doesn't mean it's safe. Wait for official clearance." }
        ]
      }
    ]
  },
  fire: {
    title: "Fire", icon: "🔥", color: "#e05c5c",
    steps: [
      {
        id: 1,
        situation: "You smell smoke coming from the hallway of your school building. The fire alarm has not gone off yet.",
        image: "🚨",
        choices: [
          { text: "Wait for the fire alarm before doing anything", correct: false, feedback: "❌ Don't wait for alarms. If you smell smoke, act immediately." },
          { text: "Alert others, activate the nearest fire alarm, and evacuate", correct: true, feedback: "✅ Correct! Alert others, pull the nearest alarm, and evacuate using the safest route." },
          { text: "Investigate where the smoke is coming from first", correct: false, feedback: "❌ Never investigate a fire. Every second counts — evacuate immediately." },
          { text: "Open windows to let smoke out", correct: false, feedback: "❌ Opening windows can feed oxygen to a fire and increase its intensity." }
        ]
      },
      {
        id: 2,
        situation: "You need to escape through a corridor with thick smoke. You cannot see the exit clearly.",
        image: "💨",
        choices: [
          { text: "Stand upright and run as fast as possible", correct: false, feedback: "❌ Smoke rises — standing means inhaling more toxic fumes. Smoke inhalation is the #1 fire killer." },
          { text: "Crawl low on the floor to stay below smoke, cover mouth with cloth", correct: true, feedback: "✅ Correct! Clean air stays near the floor. Crawl and cover your mouth and nose." },
          { text: "Turn back and wait in a room", correct: false, feedback: "⚠️ Partially right — only shelter in place if the exit is completely blocked." },
          { text: "Break a window for air and stay there", correct: false, feedback: "⚠️ Only do this as a last resort when all exits are blocked and you need to signal for rescue." }
        ]
      },
      {
        id: 3,
        situation: "You escape outside. A friend says their bag is inside and wants to go back in. What do you do?",
        image: "🏃",
        choices: [
          { text: "Go with them to help retrieve the bag quickly", correct: false, feedback: "❌ Never re-enter a burning building. Possessions can be replaced; lives cannot." },
          { text: "Strongly advise them not to go back and inform a teacher/firefighter", correct: true, feedback: "✅ Correct! Alert adults and emergency services. Never re-enter under any circumstances." },
          { text: "Let them decide — it's their choice", correct: false, feedback: "❌ In emergencies, peer safety matters. Actively intervene and get adult help." },
          { text: "Distract them until help arrives", correct: false, feedback: "⚠️ Close, but the right action is to immediately inform emergency responders." }
        ]
      },
      {
        id: 4,
        situation: "A small fire starts in a wastebasket. There is a fire extinguisher nearby. Should you use it?",
        image: "🧯",
        choices: [
          { text: "Yes — use it immediately without hesitation", correct: false, feedback: "⚠️ Verify: Is the fire small and contained? Do you have an exit behind you? If yes, use PASS technique." },
          { text: "Only if the fire is small, you know how to use it, and the exit is behind you (PASS technique)", correct: true, feedback: "✅ Correct! PASS: Pull pin, Aim at base, Squeeze handle, Sweep side to side." },
          { text: "No — always let firefighters handle it", correct: false, feedback: "⚠️ For a very small contained fire, a trained person with an extinguisher can prevent spread." },
          { text: "Pour water on it immediately", correct: false, feedback: "❌ Water is dangerous on electrical or grease fires. Use the correct extinguisher type." }
        ]
      }
    ]
  },
  cyclone: {
    title: "Cyclone", icon: "🌪️", color: "#9b8dcf",
    steps: [
      {
        id: 1,
        situation: "A Cyclone Warning is issued for your coastal district. You live 2 km from the sea. What is your first action?",
        image: "🌀",
        choices: [
          { text: "Board up your house and shelter inside", correct: false, feedback: "⚠️ Boarding up is useful but if you're in a coastal area, evacuation is the first priority." },
          { text: "Evacuate to a designated cyclone shelter inland", correct: true, feedback: "✅ Correct! Coastal areas face storm surge risk. Move to an official cyclone shelter immediately." },
          { text: "Go to the beach to watch the approaching storm", correct: false, feedback: "❌ Extremely dangerous. Storm surges from cyclones can be 6+ meters high." },
          { text: "Call relatives to discuss what to do", correct: false, feedback: "❌ Act first. Evacuation decisions must be immediate when warned." }
        ]
      },
      {
        id: 2,
        situation: "You are sheltering safely indoors during a cyclone. The wind suddenly goes very quiet. What does this mean?",
        image: "😶",
        choices: [
          { text: "The cyclone has passed — go outside to check damage", correct: false, feedback: "❌ This is the most dangerous mistake. The calm is the cyclone's eye passing over you." },
          { text: "It is the eye of the cyclone — stay sheltered, violent winds will return shortly", correct: true, feedback: "✅ Correct! The eye brings brief calm, but the back wall of the cyclone brings equally fierce winds back." },
          { text: "Open windows to ventilate the house", correct: false, feedback: "❌ Never open windows — dangerous winds are minutes away." },
          { text: "Check on neighbors outside", correct: false, feedback: "❌ Remain sheltered. The back half of the cyclone is approaching." }
        ]
      },
      {
        id: 3,
        situation: "After the cyclone, you find a downed power line blocking the road near your shelter. What do you do?",
        image: "⚡",
        choices: [
          { text: "Move the wire aside using a wooden stick", correct: false, feedback: "❌ Even non-metallic materials can conduct electricity near a live wire. Never approach downed lines." },
          { text: "Drive over it quickly", correct: false, feedback: "❌ Downed power lines can electrify vehicles and the surrounding ground." },
          { text: "Stay back at least 10 meters and report it to authorities", correct: true, feedback: "✅ Correct! Treat all downed power lines as live. Keep distance and report to emergency authorities." },
          { text: "Check if it's sparking before deciding", correct: false, feedback: "❌ A wire doesn't need to spark to be live and lethal. Always assume it's energized." }
        ]
      }
    ]
  }
};

const TIMER_SECONDS = 30;

function Drill() {
  const { module } = useParams();
  const navigate = useNavigate();

  const drillKey = module?.toLowerCase();
  const drill = DRILL_DATA[drillKey];

  const [step, setStep] = useState(0);
  const [selected, setSelected] = useState(null);
  const [answered, setAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [timer, setTimer] = useState(TIMER_SECONDS);
  const [timedOut, setTimedOut] = useState(false);
  const [finished, setFinished] = useState(false);
  const [answers, setAnswers] = useState([]);
  const timerRef = useRef(null);

  useEffect(() => {
    if (answered || finished) return;
    setTimer(TIMER_SECONDS);
    timerRef.current = setInterval(() => {
      setTimer(prev => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          setTimedOut(true);
          setAnswered(true);
          setAnswers(a => [...a, { correct: false, timedOut: true }]);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timerRef.current);
  }, [step, finished]);

  if (!drill) {
    return (
      <div className="container">
        <h2>Module not found</h2>
        <button onClick={() => navigate("/student")}>← Back to Modules</button>
      </div>
    );
  }

  const currentStep = drill.steps[step];
  const totalSteps = drill.steps.length;

  const handleChoice = (choice, idx) => {
    if (answered) return;
    clearInterval(timerRef.current);
    setSelected(idx);
    setAnswered(true);
    setTimedOut(false);
    if (choice.correct) setScore(s => s + 1);
    setAnswers(a => [...a, { correct: choice.correct, timedOut: false }]);
  };

  const handleNext = () => {
    const newScore = score + (answers[answers.length - 1]?.correct ? 0 : 0);
    if (step + 1 >= totalSteps) {
      const finalScore = Math.round((score / totalSteps) * 100);
      const savedScores = JSON.parse(localStorage.getItem("drillScores") || "{}");
      savedScores[drillKey] = finalScore;
      localStorage.setItem("drillScores", JSON.stringify(savedScores));

      const savedProgress = JSON.parse(localStorage.getItem("moduleProgress") || "{}");
      if (finalScore >= 60) {
        savedProgress[drillKey] = { completed: true };
        localStorage.setItem("moduleProgress", JSON.stringify(savedProgress));
      }
      setFinished(true);
    } else {
      setStep(s => s + 1);
      setSelected(null);
      setAnswered(false);
      setTimedOut(false);
    }
  };

  const finalScore = Math.round((score / totalSteps) * 100);
  const timerColor = timer > 15 ? "#5f8f6a" : timer > 7 ? "#e8a87c" : "#e05c5c";

  // ── RESULTS ──────────────────────────────────────────────
  if (finished) {
    const badge =
      finalScore >= 90 ? { label: "Expert Responder", emoji: "🏆", color: "#f6c90e" }
      : finalScore >= 75 ? { label: "Proficient",      emoji: "🥈", color: "#8fb996" }
      : finalScore >= 50 ? { label: "Learner",         emoji: "📘", color: "#6baed6" }
      :                    { label: "Needs Practice",  emoji: "📝", color: "#e8a87c" };

    return (
      <div className="container" style={{ maxWidth: 600 }}>
        <div style={{
          background: "white", borderRadius: 20,
          padding: "40px 35px", boxShadow: "0 12px 40px rgba(0,0,0,0.12)", textAlign: "center"
        }}>
          <div style={{ fontSize: "3.5em", marginBottom: 10 }}>{drill.icon}</div>
          <h2 style={{ margin: "0 0 6px", color: "#2f2f2f" }}>
            {drill.title} Drill Complete!
          </h2>

          {/* Circular score */}
          <div style={{
            margin: "24px auto",
            width: 130, height: 130, borderRadius: "50%",
            background: `conic-gradient(${drill.color} ${finalScore * 3.6}deg, #f0f0f0 0deg)`,
            display: "flex", alignItems: "center", justifyContent: "center",
            boxShadow: "0 4px 20px rgba(0,0,0,0.1)"
          }}>
            <div style={{
              width: 100, height: 100, borderRadius: "50%", background: "white",
              display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center"
            }}>
              <span style={{ fontSize: "1.8em", fontWeight: 800, color: drill.color }}>
                {finalScore}%
              </span>
              <span style={{ fontSize: "0.7em", color: "#888" }}>{score}/{totalSteps}</span>
            </div>
          </div>

          <div style={{
            display: "inline-block",
            background: badge.color + "33", color: badge.color === "#f6c90e" ? "#a07800" : badge.color,
            padding: "8px 22px", borderRadius: 30, fontWeight: 700, fontSize: "1.1em", marginBottom: 16
          }}>
            {badge.emoji} {badge.label}
          </div>

          <p style={{ color: "#666", marginBottom: 24 }}>
            {finalScore >= 60
              ? `Great job! You know how to respond in a ${drill.title} situation.`
              : "Keep practicing! Review the module and try again to improve your score."}
          </p>

          {/* Answer review */}
          <div style={{ textAlign: "left", marginBottom: 24 }}>
            <p style={{ fontWeight: 600, marginBottom: 10, color: "#2f2f2f" }}>Your answers:</p>
            {answers.map((a, i) => (
              <div key={i} style={{
                display: "flex", alignItems: "center", gap: 10, padding: "8px 12px",
                background: a.correct ? "#d4edda" : "#f8d7da",
                borderRadius: 8, marginBottom: 6, fontSize: "0.9em"
              }}>
                <span>{a.correct ? "✅" : a.timedOut ? "⏰" : "❌"}</span>
                <span style={{ color: "#2f2f2f" }}>
                  Q{i + 1}: {drill.steps[i]?.situation.slice(0, 55)}...
                </span>
              </div>
            ))}
          </div>

          <div style={{ display: "flex", gap: 12 }}>
            <button
              style={{ flex: 1, margin: 0 }}
              onClick={() => {
                setStep(0); setScore(0); setAnswers([]);
                setSelected(null); setAnswered(false);
                setTimedOut(false); setFinished(false);
              }}
            >
              🔄 Retry Drill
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

  // ── DRILL ──────────────────────────────────────────────
  return (
    <div className="container" style={{ maxWidth: 680 }}>

      {/* Header */}
      <div style={{
        display: "flex", justifyContent: "space-between",
        alignItems: "center", marginBottom: 20
      }}>
        <button
          className="btn-secondary btn-small"
          style={{ margin: 0 }}
          onClick={() => navigate("/student")}
        >
          ← Back
        </button>
        <h3 style={{ margin: 0, color: "#2f2f2f" }}>
          {drill.icon} {drill.title} Drill
        </h3>
        <span style={{ fontSize: "0.9em", color: "#888" }}>
          {step + 1} / {totalSteps}
        </span>
      </div>

      {/* Progress bar */}
      <div style={{
        background: "#e0e0e0", borderRadius: 8, height: 6, marginBottom: 20, overflow: "hidden"
      }}>
        <div style={{
          width: `${((step + 1) / totalSteps) * 100}%`,
          height: "100%",
          background: `linear-gradient(90deg, ${drill.color}, ${drill.color}aa)`,
          borderRadius: 8, transition: "width 0.4s ease"
        }} />
      </div>

      {/* Card */}
      <div style={{
        background: "white", borderRadius: 18,
        padding: "30px", boxShadow: "0 8px 30px rgba(0,0,0,0.1)", marginBottom: 16
      }}>

        {/* Timer */}
        <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 16 }}>
          <div style={{
            display: "flex", alignItems: "center", gap: 6,
            padding: "6px 14px", background: timerColor + "22",
            borderRadius: 20, color: timerColor, fontWeight: 700,
            transition: "background 0.3s, color 0.3s"
          }}>
            ⏱ {timer}s
          </div>
        </div>

        {/* Scenario */}
        <div style={{ textAlign: "center", marginBottom: 24 }}>
          <div style={{ fontSize: "3em", marginBottom: 12 }}>{currentStep.image}</div>
          <p style={{
            fontSize: "1.1em", color: "#2f2f2f",
            lineHeight: 1.6, fontWeight: 500, margin: 0
          }}>
            {currentStep.situation}
          </p>
        </div>

        {/* Choices */}
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {currentStep.choices.map((choice, idx) => {
            let bg = "white";
            let border = "2px solid #e0e0e0";
            let color = "#2f2f2f";

            if (answered) {
              if (choice.correct) {
                bg = "#d4edda"; border = "2px solid #5f8f6a"; color = "#155724";
              } else if (selected === idx && !choice.correct) {
                bg = "#f8d7da"; border = "2px solid #e05c5c"; color = "#721c24";
              }
            } else if (selected === idx) {
              bg = drill.color + "22"; border = `2px solid ${drill.color}`;
            }

            return (
              <div
                key={idx}
                onClick={() => handleChoice(choice, idx)}
                style={{
                  padding: "14px 18px", background: bg, border, borderRadius: 10,
                  cursor: answered ? "default" : "pointer", color,
                  fontSize: "0.95em", lineHeight: 1.5,
                  transition: "all 0.2s ease",
                  fontWeight: answered && choice.correct ? 600 : 400
                }}
              >
                <span style={{ fontWeight: 700, marginRight: 8 }}>
                  {["A", "B", "C", "D"][idx]}.
                </span>
                {choice.text}
              </div>
            );
          })}
        </div>

        {/* Feedback */}
        {answered && (
          <div style={{
            marginTop: 18, padding: "14px 18px", borderRadius: 10,
            background: timedOut ? "#fff3cd"
              : answers[answers.length - 1]?.correct ? "#d4edda" : "#f8d7da",
            fontSize: "0.95em", lineHeight: 1.5, color: "#2f2f2f"
          }}>
            {timedOut
              ? "⏰ Time's up! " + currentStep.choices.find(c => c.correct)?.feedback
              : currentStep.choices[selected]?.feedback}
          </div>
        )}
      </div>

      {/* Next button */}
      {answered && (
        <button style={{ width: "100%", margin: 0 }} onClick={handleNext}>
          {step + 1 >= totalSteps ? "See Results 🎯" : "Next Scenario →"}
        </button>
      )}
    </div>
  );
}

export default Drill;
