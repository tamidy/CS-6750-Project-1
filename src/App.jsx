import { useState } from "react";
import Matches from "./screens/Matches.jsx";
import BeforeApply from "./screens/BeforeApply.jsx";
import Application from "./screens/Application.jsx";
import Saved from "./screens/Saved.jsx";
import Profile from "./screens/Profile.jsx";
import ResumePreview from "./screens/ResumePreview.jsx";
import ExportResume from "./screens/ExportResume.jsx";

const initialApp = {
  contact: { name: "John Doe", email: "john_doe12@gmail.com", phone: "+1 (XXX) XXX-XXXX", location: "San Francisco, CA" },
  experience: {
    title: "Product designer",
    employer: "Studio North",
    years: "5 years",
    description: "Created Figma designs. Led a group of 10 engineers and mentored 3 interns.",
  },
  education: { institution: "California College of the Arts", degree: "BFA, Interaction Design", year: "2021" },
  auth: "",
  start: "",
  confirmed: false,
  submitted: false,
  savedNow: false, // true right after "Save & exit", drives the banner on Saved applications
};

export default function App() {
  const [screen, setScreen] = useState("matches");
  const [app, setApp] = useState(initialApp);

  const update = (patch) => setApp((a) => ({ ...a, ...patch }));
  const go = (next) => setScreen(next);

  const onTab = (tab) => {
    if (tab === "discover") go("matches");
    if (tab === "activity") go("saved");
    if (tab === "profile") go("profile");
  };

  return (
    <main className="device">
      {screen === "matches" && <Matches onOpenJob={() => go("before")} onTab={onTab} />}
      {screen === "before" && <BeforeApply onBack={() => go("matches")} onContinue={() => go("application")} />}
      {screen === "application" && (
        <Application
          app={app}
          update={update}
          onBack={() => go("before")}
          onSave={() => { update({ savedNow: true }); go("saved"); }}
          onSubmit={() => { update({ submitted: true, savedNow: false }); go("saved"); }}
        />
      )}
      {screen === "profile" && <Profile app={app} onGenerate={() => go("preview")} onTab={onTab} />}
      {screen === "preview" && (
        <ResumePreview app={app} onBack={() => go("profile")} onContinue={() => go("export")} onEditProfile={() => go("profile")} />
      )}
      {screen === "export" && <ExportResume app={app} onBack={() => go("preview")} />}
      {screen === "saved" && (
        <Saved app={app} onResume={() => { update({ savedNow: false }); go("application"); }} onTab={onTab} />
      )}
    </main>
  );
}
