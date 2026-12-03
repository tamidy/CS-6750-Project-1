import StatusBar from "../components/StatusBar.jsx";
import TabBar from "../components/TabBar.jsx";
import { Check } from "../components/Icons.jsx";

export default function Matches({ onOpenJob, onTab }) {
  return (
    <section className="screen has-tabs">
      <StatusBar />

      <div className="card resume-card">
        <div className="resume-top">
          <div className="file-badge">PDF</div>
          <div>
            <p className="file-name">John_Doe_CV.pdf</p>
            <p className="parsed"><Check size={13} /> Resume parsed</p>
          </div>
        </div>
        <p className="resume-role">Product designer · 5 years</p>
        <p className="muted">Figma · Prototyping · Design systems</p>
        <div className="card-actions">
          <button className="text-btn">Review extracted details</button>
          <button className="text-btn">Replace</button>
        </div>
      </div>

      <div className="recs">
        <h1 className="section-title">Recommended for you</h1>
        <p className="muted small">Based on your resume’s skills and experience</p>

        <button className="card job-card featured" onClick={onOpenJob}>
          <span className="job-top">
            <span className="company">Google</span>
            <span className="pill pill-mint">94% match</span>
          </span>
          <span className="job-title">Product designer</span>
          <span className="job-meta">$140k–$170k · Remote · Verified</span>
          <span className="job-why">Matches your design systems experience</span>
        </button>

        <button className="card job-card compact" onClick={() => {}}>
          <span className="job-top">
            <span className="job-title-sm">UX designer · Microsoft</span>
            <span className="fit">89% fit</span>
          </span>
          <span className="muted">Remote · Not verified</span>
        </button>
      </div>

      <TabBar active="discover" onChange={onTab} />
    </section>
  );
}
