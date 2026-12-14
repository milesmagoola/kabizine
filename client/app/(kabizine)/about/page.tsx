"use client";
// 100% done!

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
    photo: `/images/Line_Up_-_Full_Illustration_1.jpg`,
    photo_caption:
      "An old photo of the original KABIZINE collective. Things have changed since those days...",
  },
  {
    id: "mk",
    label: "MK",
    description: MK_TEXT,
    photo: `/images/about-mk.jpg`,
    photo_caption:
      "MK at an art market! They usually mask, just took it off for the photo.",
  },
  {
    id: "process",
    label: "PROCESS DOC",
    description: PROCESS_TEXT,
    photo: `/images/about-process.png`,
    photo_caption: "MK's laptop wallpaper: a STUDIO KABILITO themed moodboard.",
  },
  {
    id: "privacy",
    label: "PRIVACY POLICY",
    description: PRIVACY_TEXT,
    photo: `/images/about-privacy.png`,
    photo_caption: "Always read privacy policies! Use your digital rights!!",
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
        <div className="kz-polaroid-corner">
          <Polaroid
            image={TABS.find((t) => t.id === tab)?.photo || ""}
            caption={TABS.find((t) => t.id === tab)?.photo_caption || ""}
            tilt={5}
          />
        </div>
      </div>
    </div>
  );
}

export default function About() {
  return (
    <Suspense fallback={<div>Loading...!</div>}>
      <AboutContent />
    </Suspense>
  );
}
