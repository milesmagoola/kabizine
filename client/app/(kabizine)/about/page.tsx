"use client";
// finished!

import { Suspense, useState } from "react";
import Tabs from "../Tabs";
import Polaroid from "../Polaroid";
import { useSearchParams } from "next/navigation";
import { STUDIO_TEXT, MK_TEXT, PROCESS_TEXT, PRIVACY_TEXT } from "./copy";

const TABS = [
  {
    id: "studio",
    label: "STUDIO KABILITO",
    description: STUDIO_TEXT,
    photo: `/images/about-studio.jpg`,
    photo_caption: "Photo of STUDIO KABILITO",
  },
  {
    id: "mk",
    label: "MK",
    description: MK_TEXT,
    photo: `/images/about-mk.jpg`,
    photo_caption: "Photo of MK",
  },
  {
    id: "process",
    label: "PROCESS DOC",
    description: PROCESS_TEXT,
    photo: `/images/about-process.jpg`,
    photo_caption: "Photo of process documentation",
  },
  {
    id: "privacy",
    label: "PRIVACY POLICY",
    description: PRIVACY_TEXT,
    photo: `/images/about-privacy.jpg`,
    photo_caption: "Photo of privacy policy",
  },
];

function AboutContent() {
  const startTab = useSearchParams().get("tab") || "studio";
  const [tab, setTab] = useState(startTab);
  const copy = TABS.find((t) => t.id === tab)?.description || "";

  return (
    <div id="kz-about">
      <h1 className="kz-big-title">ABOUT</h1>
      <Tabs tabs={TABS} active={tab} onChange={setTab} />
      <div className="kz-tab-panel">
        <p>{copy}</p>
      </div>
      <div className="kz-polaroid-photo">
        <Polaroid
          image={TABS.find((t) => t.id === tab)?.photo || ""}
          caption={TABS.find((t) => t.id === tab)?.photo_caption || ""}
          tilt={-5}
        />
      </div>
    </div>
  );
}

export default function About() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <AboutContent />
    </Suspense>
  );
}
