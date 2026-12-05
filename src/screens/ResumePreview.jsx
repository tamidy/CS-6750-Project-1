import { useState } from "react";
import StatusBar from "../components/StatusBar.jsx";
import TopBar from "../components/TopBar.jsx";
import Resume from "../components/Resume.jsx";
import { Check, ArrowRight, ArrowUpRight } from "../components/Icons.jsx";
import { buildResume } from "../resumeData.js";

export default function ResumePreview({ app, onBack, onContinue, onEditProfile }) {
  const [full, setFull] = useState(false);
  const data = buildResume(app);

  return (
    <section className="screen">
      <StatusBar />
      <TopBar title="Resume preview" onBack={onBack} />

      <h1 className="page-title">New Resume</h1>
      <p className="lede">Generated from your saved profile.</p>

      <div className="preview-meta">
        <span>Standard · 1 page</span>
        <button className="text-btn" onClick={() => setFull(true)}>Full screen <ArrowUpRight /></button>
      </div>

      <div className="paper"><Resume data={data} /></div>

      <div className="banner tight">
        <p className="banner-line"><Check size={13} /> Same profile details. Easy-to-read structure.</p>
        <p className="muted small">Need a change? Edit your profile and regenerate.</p>
      </div>

      <button className="btn-primary preview-cta" onClick={onContinue}>
        Continue to export <ArrowRight />
      </button>
      <button className="link-btn plain" onClick={onEditProfile}>Edit profile</button>

      {full && (
        <div className="overlay" role="dialog" aria-modal="true" aria-label="Resume full screen">
          <div className="overlay-bar"><button className="text-btn" onClick={() => setFull(false)}>Close</button></div>
          <div className="paper full"><Resume data={data} /></div>
        </div>
      )}
    </section>
  );
}
