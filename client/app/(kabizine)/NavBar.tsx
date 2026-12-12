"use client";

import Link from "next/link";
import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import Logo from "./Logo";
import { useAccountContext } from "./AccountContext";

export default function NavBar() {
  const { currentUser } = useAccountContext();
  const [open, setOpen] = useState(false);

  return (
    <header id="kz-navbar">
      <Logo />
      <button
        id="kz-menu-button"
        aria-label="menu"
        onClick={() => setOpen(!open)}
      >
        {open ? <FaTimes /> : <FaBars />}
      </button>
      {open && (
        <nav id="kz-menu" onClick={() => setOpen(false)}>
          <Link href="/home">HOME</Link>
          <Link href="/about">ABOUT</Link>
          <Link href="/kabizine">KABIZINE</Link>
          <Link href="/fundraiser">FUNDRAISER</Link>
          {/*<Link href="/village">VILLAGE</Link>*/}
          <Link href="/search">SEARCH</Link>
          {currentUser ? (
            <Link href="/profile">PROFILE ({currentUser.username})</Link>
          ) : (
            <Link href="/login">LOG IN / SIGN UP</Link>
          )}
        </nav>
      )}
    </header>
  );
}
