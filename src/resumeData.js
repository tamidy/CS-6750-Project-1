export const SKILLS = ["Figma", "Prototyping", "Design systems"];
export const EXPERIENCE_DATES = "2021–present";

export function buildResume(app) {
  const { contact, experience, education } = app;
  return {
    name: contact.name,
    title: experience.title,
    location: contact.location,
    phone: contact.phone,
    email: contact.email,
    summary: `${experience.title} with ${experience.years} of experience in prototyping and design systems.`,
    employer: experience.employer,
    dates: EXPERIENCE_DATES,
    experienceNote: "Product design, prototyping and design systems.",
    degree: education.degree,
    institution: education.institution,
    gradYear: education.year,
    skills: SKILLS,
  };
}

// Word opens HTML saved as .doc, so the export needs no extra libraries.
export function resumeToWordHtml(r) {
  return `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word"><head><meta charset="utf-8"><title>${r.name} Resume</title></head><body style="font-family:Calibri,Arial,sans-serif">
<h1>${r.name}</h1><p>${r.title}</p><p>${r.location} · ${r.phone}<br>${r.email}</p>
<h3>SUMMARY</h3><p>${r.summary}</p>
<h3>EXPERIENCE</h3><p><b>${r.title} | ${r.employer}</b><br>${r.dates}<br>${r.experienceNote}</p>
<h3>EDUCATION</h3><p>${r.degree}<br>${r.institution} | ${r.gradYear}</p>
<h3>SKILLS</h3><p>${r.skills.join(" · ")}</p></body></html>`;
}
