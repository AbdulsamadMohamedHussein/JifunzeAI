export default function Notice({ message, tone = "success", onDismiss }) {
  if (!message) return null;

  return (
    <button type="button" className={`notice ${tone}`} onClick={onDismiss}>
      {message} <span aria-hidden="true">✕</span>
    </button>
  );
}
