/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import Link from "next/link";
import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import * as client from "../client";

function SearchContent() {
  const router = useRouter();
  const criteria = useSearchParams().get("criteria");
  const [text, setText] = useState(criteria ?? "");
  const [results, setResults] = useState<any[]>([]);

  useEffect(() => {
    if (criteria !== null) client.searchFundraisers(criteria).then(setResults);
  }, [criteria]);

  return (
    <div id="kz-search">
      <h1 className="kz-big-title">SEARCH</h1>
      <div className="kz-filters">
        <input
          placeholder="search fundraisers"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) =>
            e.key === "Enter" && router.push(`/search?criteria=${text}`)
          }
        />
        <button onClick={() => router.push(`/search?criteria=${text}`)}>
          search
        </button>
      </div>
      <div className="kz-card-grid">
        {results.map((f) => (
          <div key={f.id} className="kz-card kz-card-mint">
            <div>
              <h3>{f.title}</h3>
              <p>{f.description}</p>
              <p>
                ${f.raised} of ${f.goal}
              </p>
              <Link className="kz-button" href={`/details/${f.id}`}>
                Details
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense>
      <SearchContent />
    </Suspense>
  );
}
