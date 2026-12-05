export default function Resume({ data: r, className = "" }) {
  return (
    <article className={"resume " + className}>
      <h1>{r.name}</h1>
      <p className="r-title">{r.title}</p>
      <p className="r-contact">{r.location} · {r.phone}<br />{r.email}</p>
      <hr />
      <h4>Summary</h4>
      <p className="r-body">{r.summary}</p>
      <h4>Experience</h4>
      <p className="r-strong">{r.title} | {r.employer}</p>
      <p className="r-dates">{r.dates}</p>
      <p className="r-body">{r.experienceNote}</p>
      <h4>Education</h4>
      <p className="r-strong r-plain">{r.degree}</p>
      <p className="r-dates">{r.institution} | {r.gradYear}</p>
      <h4>Skills</h4>
      <p className="r-body">{r.skills.join(" · ")}</p>
    </article>
  );
}
