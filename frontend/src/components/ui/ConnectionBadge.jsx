export default function ConnectionBadge({ online, checked }) {
  const state = !checked ? "checking" : online ? "online" : "offline";
  const label = {
    checking: "Checking…",
    online: "Ready to learn",
    offline: "Server offline"
  }[state];

  return (
    <span className={`connection-badge ${state}`} title="Local learning server status">
      <span className="connection-dot" aria-hidden="true" />
      {label}
    </span>
  );
}
