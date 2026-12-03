import { Grid, Wallet, Person } from "./Icons.jsx";

const TABS = [
  { id: "discover", label: "Discover", Icon: Grid },
  { id: "activity", label: "Activity", Icon: Wallet },
  { id: "profile", label: "Profile", Icon: Person },
];

export default function TabBar({ active, onChange }) {
  return (
    <nav className="tab-bar" aria-label="Main">
      {TABS.map(({ id, label, Icon }) => (
        <button
          key={id}
          className={"tab" + (active === id ? " is-active" : "")}
          aria-current={active === id ? "page" : undefined}
          onClick={() => onChange(id)}
        >
          <Icon />
          <span>{label}</span>
        </button>
      ))}
      <span className="home-indicator" aria-hidden="true" />
    </nav>
  );
}
