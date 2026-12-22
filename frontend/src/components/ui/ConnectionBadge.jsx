export default function ConnectionBadge({ online, checked, labels = {} }) {
  const state = !checked ? "checking" : online ? "online" : "offline";
  const label = {
    checking: labels.checking || "Checking…",
    online: labels.ready || "Ready to learn",
    offline: labels.offline || "Server offline"
  }[state];

  return (
    <span className={`connection-badge ${state}`} title="Local learning server status">
      <span className="connection-dot" aria-hidden="true" />
      {label}
    </span>
  );
}
