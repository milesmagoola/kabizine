"use client";
// finished!

import Link from "next/link";
import { useState } from "react";
import Logo from "./Logo";
import * as client from "./client";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const subscribe = async () => {
    const result = await client.subscribe(email);
    setMessage(result.message);
    setEmail("");
  };

  return (
    <footer id="kz-footer">
      <Logo big />
      <div id="kz-footer-right">
        <nav className="kz-footer-links">
          <Link href="/home">HOME</Link>
          <Link href="/about">ABOUT</Link>
          <Link href="/kabizine">KABIZINE</Link>
          <Link href="/fundraiser">FUNDRAISER</Link>
          {/*<Link href="/village">VILLAGE</Link>*/}
        </nav>
        <nav className="kz-footer-links">
          <Link href="/about?tab=privacy">PRIVACY POLICY</Link>
          <a
            href="https://miles-kabilito.framer.website"
            target="_blank"
            rel="noreferrer"
          >
            PORTFOLIO
          </a>
        </nav>
        <input
          id="kz-newsletter-email"
          placeholder="EMAIL HERE"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button id="kz-newsletter-submit" onClick={subscribe}>
          SUBMIT
        </button>
        {message && <p>{message}</p>}
      </div>
    </footer>
  );
}
