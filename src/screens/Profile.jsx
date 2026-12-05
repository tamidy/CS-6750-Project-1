import StatusBar from "../components/StatusBar.jsx";
import TabBar from "../components/TabBar.jsx";
import { Check, ArrowRight } from "../components/Icons.jsx";
import { SKILLS, EXPERIENCE_DATES } from "../resumeData.js";

export default function Profile({ app, onGenerate, onTab }) {
  const { contact, experience, education } = app;
  const rows = [
    { name: "Contact", lines: [`${contact.email} · ${contact.location}`] },
    { name: "Experience", lines: [`${experience.title} · ${experience.employer}`, EXPERIENCE_DATES] },
    { name: "Education", lines: [`${education.degree} · ${education.year}`, education.institution] },
    { name: "Skills", lines: [SKILLS.join(" · ")] },
  ];

  return (
    <section className="screen has-tabs">
      <StatusBar />
      <h1 className="page-title gen-title">Resume Generator</h1>
      <p className="lede">Turn your saved details into a resume.<br />No upload or extraction needed.</p>

      <div className="profile-hero">
        <p className="hero-name">{contact.name}</p>
        <p className="hero-sub">{experience.title} · {experience.years.replace(/ years?$/, "")} years of experience</p>
        <p className="hero-done"><Check size={12} /> All 4 sections complete</p>
      </div>

      <div className="card profile-list">
        {rows.map((r) => (
          <div className="profile-row" key={r.name}>
            <div>
              <h2>{r.name}</h2>
              {r.lines.map((l) => <p key={l} className="muted small">{l}</p>)}
            </div>
            <button className="edit-btn" aria-label={`Edit ${r.name}`}>Edit</button>
          </div>
        ))}
      </div>

      <button className="btn-primary gen-btn" onClick={onGenerate}>
        Generate my resume <ArrowRight />
      </button>
      <p className="muted center">Built directly from your profile.</p>

      <TabBar active="profile" onChange={onTab} />
    </section>
  );
}
