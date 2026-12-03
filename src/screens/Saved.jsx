import StatusBar from "../components/StatusBar.jsx";
import TabBar from "../components/TabBar.jsx";
import { Check, ArrowRight } from "../components/Icons.jsx";
import { getProgress, SECTION_NAMES } from "../progress.js";

const TIME_LEFT = ["", "", "", "About 2 min left", "About 1 min left"];

export default function Saved({ app, onResume, onTab }) {
  const { done, count, percent, nextIndex } = getProgress(app);
  const complete = nextIndex === -1;

  return (
    <section className="screen has-tabs">
      <StatusBar />

      {app.submitted ? (
        <div className="banner" role="status"><Check size={14} /> Application submitted to Google.</div>
      ) : (
        <div className="banner" role="status"><Check size={14} /> Application saved. Nothing sent yet.</div>
      )}

      <div className="card draft-card">
        <div className="job-top">
          <span className="company">Google</span>
          <span className={"pill " + (app.submitted ? "pill-mint" : "pill-sand")}>{app.submitted ? "Submitted" : "Draft"}</span>
        </div>
        <h1 className="job-title">Product designer</h1>
        <p className="muted">Remote · Verified listing</p>

        <hr />

        <div className="progress-row">
          <span>{count} of 5 sections reviewed</span>
          <span>{percent}%</span>
        </div>
        <div className="segments light" aria-hidden="true">
          {done.map((d, i) => <i key={i} className={d ? "on" : ""} />)}
        </div>

        {!app.submitted && (
          <>
            <p className="next-label">Next up</p>
            <div className="next-row">
              <span className="next-name">{complete ? "Submit application" : SECTION_NAMES[nextIndex]}</span>
              <span className="muted small">{complete ? "Ready to send" : TIME_LEFT[nextIndex]}</span>
            </div>
            <button className="btn-primary" onClick={onResume}>
              Resume application <ArrowRight />
            </button>
          </>
        )}
      </div>

      <p className="muted saved-note">{app.submitted ? "Submitted just now" : "Saved just now"}</p>

      <TabBar active="activity" onChange={onTab} />
    </section>
  );
}
