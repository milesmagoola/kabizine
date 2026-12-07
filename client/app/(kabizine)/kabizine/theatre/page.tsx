"use client";

import Link from "next/link";
import { useAccountContext } from "../../AccountContext";

// The page that needs a login
export default function Theatre() {
  const { currentUser, loaded } = useAccountContext();
  if (!loaded) return <p>Loading...</p>;
  if (!currentUser) {
    return (
      <div id="kz-theatre">
        <h1 className="kz-big-title">THEATRE</h1>
        <p>
          Please <Link href="/login">log in</Link> to watch the full animation.
        </p>
      </div>
    );
  }
  return (
    <div id="kz-theatre">
      <h1 className="kz-big-title">THEATRE</h1>
      {/* TODO: embed the full animation */}
      <div className="kz-polaroid-empty" style={{ height: 300 }} />
    </div>
  );
}
