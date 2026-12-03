export const SECTION_NAMES = ["Contact", "Experience", "Education", "Role questions", "Final review"];

// Contact, experience and education arrive pre-reviewed from the resume.
export function getProgress(app) {
  const done = [true, true, true, Boolean(app.auth && app.start), app.confirmed];
  const count = done.filter(Boolean).length;
  return { done, count, percent: count * 20, nextIndex: done.indexOf(false) };
}
