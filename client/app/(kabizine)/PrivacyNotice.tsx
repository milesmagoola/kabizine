"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const KEY = "kz-privacy-seen";

export default function PrivacyNotice() {
  const [show, setShow] = useState(false);

  // only for first-time visitors
  useEffect(() => {
    if (!localStorage.getItem(KEY)) setShow(true);
  }, []);

  if (!show) return null;
  const dismiss = () => {
    localStorage.setItem(KEY, "1");
    setShow(false);
  };

  return (
    <div id="kz-privacy-notice" role="dialog" aria-label="Privacy notice">
      <p>
        Hey, did you know baddies read privacy policies?{" "}
        <Link href="/about?tab=privacy" onClick={dismiss}>
          privacy policy
        </Link>
        .
      </p>
      <button onClick={dismiss}>Nah, I&apos;ll read it later.</button>
    </div>
  );
}
