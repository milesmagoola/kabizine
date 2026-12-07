"use client";

import { useState } from "react";
import Garden from "./Garden";

export default function Village() {
  const [search, setSearch] = useState("");
  return (
    <div id="kz-village">
      <h1 className="kz-big-title">VILLAGE</h1>
      <h2 className="kz-serif">Giving Flowers</h2>
      <p>Donate to watch our garden grow! Search to spot your contribution or a friend&apos;s.</p>
      <input
        placeholder="givebutter name or username"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <Garden search={search} />
    </div>
  );
}
