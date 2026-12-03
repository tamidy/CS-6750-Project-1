import { ArrowLeft } from "./Icons.jsx";

export default function TopBar({ title, onBack, action }) {
  return (
    <header className="top-bar">
      <button className="back-btn" onClick={onBack} aria-label="Go back">
        <ArrowLeft />
      </button>
      <h2 className="top-title">{title}</h2>
      {action ? (
        <button className="top-action" onClick={action.onClick}>{action.label}</button>
      ) : (
        <span className="top-action-spacer" />
      )}
    </header>
  );
}
