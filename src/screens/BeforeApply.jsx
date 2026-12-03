import StatusBar from "../components/StatusBar.jsx";
import TopBar from "../components/TopBar.jsx";
import { ArrowRight } from "../components/Icons.jsx";

const STEPS = [
  { n: "01", title: "12 fields, already filled", body: "AI uses your original resume." },
  { n: "02", title: "2 questions, just for you", body: "We won’t guess answers we can’t verify." },
  { n: "03", title: "One final review", body: "Nothing is sent until you submit." },
];

export default function BeforeApply({ onBack, onContinue }) {
  return (
    <section className="screen">
      <StatusBar />
      <TopBar title="Before you apply" onBack={onBack} />

      <h1 className="job-heading">Product designer · Google</h1>
      <p className="verified">Verified listing · Remote</p>

      <div className="time-card">
        <span className="time-label">About</span>
        <span className="time-value">4 minutes</span>
        <span className="time-sub">to review, answer and submit</span>
      </div>

      <h2 className="section-title ahead-title">Here’s what’s ahead</h2>
      <ol className="steps">
        {STEPS.map((s) => (
          <li key={s.n}>
            <span className="step-num">{s.n}</span>
            <div>
              <p className="step-title">{s.title}</p>
              <p className="muted small">{s.body}</p>
            </div>
          </li>
        ))}
      </ol>

      <p className="note">Save anytime. Pick up right where you left off.</p>

      <button className="btn-primary" onClick={onContinue}>
        Continue to application <ArrowRight />
      </button>
      <span className="home-indicator" aria-hidden="true" />
    </section>
  );
}
