"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import * as client from "../client";

export default function Library() {
  const [issues, setIssues] = useState<Array<typeof issues | null>>([]);
  const [title, setTitle] = useState("");
  const [medium, setMedium] = useState("");

  useEffect(() => {
    client.findIssues({ title, medium }).then(setIssues);
  }, [title, medium]);

  return (
    <div id="kz-library">
      <h1 className="kz-big-title">KABIZINE</h1>
      <p>
        <Link href="/kabizine/story">Story (characters &amp; world)</Link> |{" "}
        <Link href="/kabizine/theatre">Theatre (log in)</Link>
      </p>
      <div className="kz-filters">
        <input
          placeholder="search the library"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <select value={medium} onChange={(e) => setMedium(e.target.value)}>
          <option value="">all media</option>
          <option value="zine">zines</option>
          <option value="comic">comics</option>
          <option value="animation">animations</option>
          <option value="illustration">illustrations</option>
        </select>
      </div>
      <div className="kz-card-grid">
        {issues.map((issue) => (
          <Link
            key={issue._id}
            href={`/kabizine/${issue._id}`}
            className="kz-card kz-card-mint"
          >
            <h3>{issue.title}</h3>
            <p>{issue.subtitle}</p>
            <img src={issue.cover} alt={`${issue.title} cover`} />
          </Link>
        ))}
      </div>
    </div>
  );
}
