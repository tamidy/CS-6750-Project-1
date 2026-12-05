# Resume-powered matches

React + Vite prototype of four screens: Resume-powered matches, Before you apply,
Your application (single page) and Saved applications.

    npm install
    npm run dev

Flow: tap the Google card → Continue to application → answer the two role
questions and confirm → Submit. "Save & exit" and "Save and finish later" go to
Saved applications, where progress reflects your answers and "Resume application"
returns you to the form.

Screen sources are in `src/screens`, shared pieces in `src/components`, and the
progress logic in `src/progress.js`. Colors live in the `:root` variables in
`src/styles.css`.

## Deploying to GitHub Pages

1. Push to the `main` branch.
2. In the repo, go to Settings → Pages and set Source to "GitHub Actions".
3. The included workflow builds the app and publishes it.

Don't point Pages at the repo root or branch directly: the source `index.html`
loads `/src/main.jsx`, which browsers can't run, and it 404s.

## Resume generator screens

Profile tab → Generate my resume → Resume preview → Continue to export.
"Download PDF" opens the print dialog with only the resume visible (choose
"Save as PDF"); the Word option downloads a .doc file Word can open.
