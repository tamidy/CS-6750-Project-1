import StatusBar from "../components/StatusBar.jsx";
import TopBar from "../components/TopBar.jsx";
import { Check, Chevron } from "../components/Icons.jsx";
import { getProgress, SECTION_NAMES } from "../progress.js";

const AUTH_OPTIONS = ["Yes, no sponsorship needed", "Yes, I will need sponsorship", "No"];
const START_OPTIONS = ["Immediately", "In 2 weeks", "In 1 month", "In 2+ months"];

function Field({ label, value, onChange, multiline }) {
  const Tag = multiline ? "textarea" : "input";
  return (
    <label className="field">
      <span className="field-label">{label}</span>
      <Tag value={value} onChange={(e) => onChange(e.target.value)} rows={multiline ? 3 : undefined} />
    </label>
  );
}

function Select({ id, label, placeholder, value, options, onChange }) {
  return (
    <div className="select-group">
      <label htmlFor={id} className="question">{label}</label>
      <div className="select-wrap">
        <select id={id} value={value} onChange={(e) => onChange(e.target.value)} className={value ? "" : "is-empty"}>
          <option value="" disabled>{placeholder}</option>
          {options.map((o) => <option key={o}>{o}</option>)}
        </select>
        <Chevron />
      </div>
    </div>
  );
}

function Reviewed() {
  return <span className="reviewed"><Check size={11} /> Reviewed</span>;
}

export default function Application({ app, update, onBack, onSave, onSubmit }) {
  const { done, count, percent } = getProgress(app);
  const remainingQuestions = (app.auth ? 0 : 1) + (app.start ? 0 : 1);
  const canSubmit = done.every(Boolean);

  const set = (group, key) => (v) => update({ [group]: { ...app[group], [key]: v } });

  const remainingText = [
    remainingQuestions > 0 && `${remainingQuestions} question${remainingQuestions > 1 ? "s" : ""}`,
    !app.confirmed && "your confirmation",
  ].filter(Boolean).join(" + ");

  return (
    <section className="screen">
      <StatusBar />
      <TopBar title="Application" onBack={onBack} action={{ label: "Save & exit", onClick: onSave }} />

      <h1 className="job-heading">Product designer · Google</h1>
      <p className="verified">Verified listing · Remote</p>

      {/* Progress */}
      <div className="progress-card" aria-label={`${count} of 5 sections reviewed`}>
        <div className="progress-row">
          <span>{count} of 5 sections reviewed</span>
          <span className="mint">{percent}%</span>
        </div>
        <div className="segments" aria-hidden="true">
          {done.map((d, i) => <i key={i} className={d ? "on" : ""} />)}
        </div>
        <ul className="stepper">
          {["Contact", "Experience", "Education", "Questions", "Review"].map((label, i) => (
            <li key={label} className={done[i] ? "is-done" : ""}>
              <span className="stepper-mark">{done[i] ? <Check size={14} /> : i + 1}</span>
              <span>{label}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="filled-card">
        <p className="filled-title">12 fields filled from your resume</p>
        <p className="filled-file">John_Doe_CV.pdf · Attached</p>
        <p className="muted small">Review or edit any detail. Unknown answers are left blank — never guessed.</p>
      </div>

      {/* 01 Contact */}
      <div className="card form-card">
        <div className="form-head"><h2>01 <span>Contact</span></h2><Reviewed /></div>
        <p className="muted small">AI filled · Tap any field to edit</p>
        <Field label="Full name" value={app.contact.name} onChange={set("contact", "name")} />
        <Field label="Email address" value={app.contact.email} onChange={set("contact", "email")} />
        <Field label="Phone number" value={app.contact.phone} onChange={set("contact", "phone")} />
        <Field label="Location" value={app.contact.location} onChange={set("contact", "location")} />
      </div>

      {/* 02 Experience */}
      <div className="card form-card">
        <div className="form-head"><h2>02 <span>Experience</span></h2><Reviewed /></div>
        <p className="muted small">AI filled · Tap any field to edit</p>
        <Field label="Current title" value={app.experience.title} onChange={set("experience", "title")} />
        <Field label="Current employer" value={app.experience.employer} onChange={set("experience", "employer")} />
        <Field label="Total experience" value={app.experience.years} onChange={set("experience", "years")} />
        <Field label="Job Description" value={app.experience.description} onChange={set("experience", "description")} multiline />
      </div>

      {/* 03 Education */}
      <div className="card form-card">
        <div className="form-head"><h2>03 <span>Education</span></h2><Reviewed /></div>
        <p className="muted small">AI filled · Tap any field to edit</p>
        <Field label="Institution" value={app.education.institution} onChange={set("education", "institution")} />
        <Field label="Degree" value={app.education.degree} onChange={set("education", "degree")} />
        <Field label="Graduation year" value={app.education.year} onChange={set("education", "year")} />
      </div>

      {/* 04 Role questions */}
      <div className="card form-card">
        <div className="form-head">
          <h2>04 <span>{SECTION_NAMES[3]}</span></h2>
          {remainingQuestions > 0 ? <span className="to-answer">{remainingQuestions} to answer</span> : <Reviewed />}
        </div>
        <p className="muted small">Not in your resume. These need your input.</p>
        <Select id="auth" label="Authorized to work in the United States? *" placeholder="Select an answer"
          value={app.auth} options={AUTH_OPTIONS} onChange={(v) => update({ auth: v })} />
        <Select id="start" label="When could you start? *" placeholder="Choose a date"
          value={app.start} options={START_OPTIONS} onChange={(v) => update({ start: v })} />
        <p className="muted small required-note">* Required by Google</p>
      </div>

      {/* 05 Final review */}
      <div className="card form-card">
        <div className="form-head">
          <h2>05 <span>Final review</span></h2>
          {app.confirmed ? <Reviewed /> : <span className="pending">Pending</span>}
        </div>
        <p className="muted small final-copy">
          Your resume and the answers above will be shared with Google only after you submit.
        </p>
        <label className="check-row">
          <input type="checkbox" checked={app.confirmed} onChange={(e) => update({ confirmed: e.target.checked })} />
          <span className="check-box" aria-hidden="true">{app.confirmed && <Check size={14} />}</span>
          <span>I confirm my information is accurate and agree to share this application with Google.</span>
        </label>
        {!canSubmit && <p className="remaining">{remainingText} remaining</p>}
      </div>

      <button className="btn-primary" disabled={!canSubmit} onClick={onSubmit}>Submit application</button>
      <button className="link-btn" onClick={onSave}>Save and finish later</button>
      <span className="home-indicator" aria-hidden="true" />
    </section>
  );
}
