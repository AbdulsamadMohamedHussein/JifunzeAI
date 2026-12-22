/**
 * Circular "today's goal" indicator. Sized for a child: a big number, a short
 * label and a ring that fills as lessons are finished.
 */
export default function GoalRing({ done = 0, goal = 1, label = "today" }) {
  const safeGoal = Math.max(goal, 1);
  const progress = Math.min(done / safeGoal, 1);
  const radius = 30;
  const circumference = 2 * Math.PI * radius;

  return (
    <div className="goal-ring" role="img" aria-label={`${done} of ${safeGoal} lessons ${label}`}>
      <svg viewBox="0 0 76 76" width="76" height="76" aria-hidden="true">
        <circle cx="38" cy="38" r={radius} fill="none" stroke="#e8edf5" strokeWidth="8" />
        <circle
          cx="38"
          cy="38"
          r={radius}
          fill="none"
          stroke="#3fbf7f"
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={circumference * (1 - progress)}
          transform="rotate(-90 38 38)"
        />
        <text x="38" y="43" textAnchor="middle" fontSize="19" fontWeight="800" fill="#102b55">
          {done}/{safeGoal}
        </text>
      </svg>
      <span>{label}</span>
    </div>
  );
}
