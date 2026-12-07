"use client";

import { useEffect, useState } from "react";
import Tabs from "../../Tabs";
import * as client from "../../client";

const TABS = [
  { id: "characters", label: "CHARACTERS" },
  { id: "world", label: "WORLD BIBLE" },
];

export default function Story() {
  const [tab, setTab] = useState("characters");
  const [characters, setCharacters] = useState<any[]>([]);

  useEffect(() => {
    client.findCharacters().then(setCharacters);
  }, []);

  return (
    <div id="kz-story">
      <h1 className="kz-big-title">STORY</h1>
      <Tabs tabs={TABS} active={tab} onChange={setTab} />
      <div className="kz-tab-panel">
        {tab === "characters" ? (
          characters.map((c) => (
            <div key={c._id}>
              <h3>{c.name}</h3>
              <p><em>{c.community}</em></p>
              <p>{c.backstory}</p>
            </div>
          ))
        ) : (
          <p>World building and lore (lite). Lorem ipsum dolor sit amet.</p>
        )}
      </div>
    </div>
  );
}
