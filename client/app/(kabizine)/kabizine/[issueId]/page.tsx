"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import * as client from "../../client";

// Interactive reader: flip through the pages of an issue
export default function Reader() {
  const { issueId } = useParams<{ issueId: string }>();
  const [issue, setIssue] = useState<any>(null);
  const [page, setPage] = useState(0);

  useEffect(() => {
    client.findIssueById(issueId).then(setIssue);
  }, [issueId]);

  if (!issue) return <p>Loading...</p>;
  const current = issue.pages[page];

  return (
    <div id="kz-reader">
      <h2 className="kz-center">KABIZINE</h2>
      <h1 className="kz-big-title kz-center">{issue.title}</h1>
      <img className="kz-reader-page" src={current.image} alt={current.caption} />
      <div className="kz-reader-controls">
        {page > 0 ? (
          <button className="kz-arrow" onClick={() => setPage(page - 1)}>
            <FaArrowLeft />
          </button>
        ) : (
          <span />
        )}
        <p>{current.caption}</p>
        {page < issue.pages.length - 1 ? (
          <button className="kz-arrow" onClick={() => setPage(page + 1)}>
            <FaArrowRight />
          </button>
        ) : (
          <span />
        )}
      </div>
    </div>
  );
}
