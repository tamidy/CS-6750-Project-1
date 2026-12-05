import { useState } from "react";
import StatusBar from "../components/StatusBar.jsx";
import TopBar from "../components/TopBar.jsx";
import Resume from "../components/Resume.jsx";
import { Check, ArrowDown } from "../components/Icons.jsx";
import { buildResume, resumeToWordHtml } from "../resumeData.js";

const FORMATS = [
  { id: "pdf", title: "Text-based PDF", sub: "John_Doe_Resume.pdf", button: "Download PDF" },
  { id: "docx", title: "Word document (.docx)", sub: "Editable format for tools that request Word", button: "Download Word file" },
];
const PERKS = [
  "One column, no tables or text boxes",
  "Standard section headings",
  "Selectable text, not a scanned image",
  "Clear dates and contact details",
];

export default function ExportResume({ app, onBack }) {
  const [format, setFormat] = useState("pdf");
  const data = buildResume(app);
  const current = FORMATS.find((f) => f.id === format);

  const download = () => {
    if (format === "pdf") {
      // Prints only the resume (see @media print); choose "Save as PDF" in the dialog.
      window.print();
      return;
    }
    const blob = new Blob([resumeToWordHtml(data)], { type: "application/msword" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "John_Doe_Resume.doc";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <section className="screen">
        <StatusBar />
        <TopBar title="Export resume" onBack={onBack} />

        <h1 className="page-title">Export Resume</h1>
        <p className="lede">Your profile, formatted for application tools.<br />Choose the format the employer requests.</p>

        <h2 className="section-title format-title">Choose a format</h2>
        <div role="radiogroup" aria-label="Resume format" className="formats">
          {FORMATS.map((f) => (
            <button
              key={f.id}
              role="radio"
              aria-checked={format === f.id}
              className={"format-card" + (format === f.id ? " is-selected" : "")}
              onClick={() => setFormat(f.id)}
            >
              <span>
                <span className="format-name">{f.title}</span>
                <span className="muted small">{f.sub}</span>
              </span>
              <span className="radio">{format === f.id && <Check size={18} />}</span>
            </button>
          ))}
        </div>

        <h2 className="section-title perks-title">Built for easier parsing</h2>
        <ul className="card perks">
          {PERKS.map((p) => (
            <li key={p}><Check size={13} /> {p}</li>
          ))}
        </ul>

        <p className="muted small export-note">Application tools vary. Review autofilled fields before submitting to an employer.</p>

        <button className="btn-primary" onClick={download}>
          {current.button} <ArrowDown />
        </button>
        <span className="home-indicator" aria-hidden="true" />
      </section>
      <div className="print-only"><Resume data={data} /></div>
    </>
  );
}
