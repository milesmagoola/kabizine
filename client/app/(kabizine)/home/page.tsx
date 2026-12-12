"use client";
// updated!

//import Link from "next/link";
import { useEffect, useState } from "react";
import { useAccountContext } from "../AccountContext";
import * as client from "../client";
//import Logo from "../Logo";

const Previews = [
  {
    name: "ABOUT",
    image: "/images/about-mk.jpg",
    tint: "var(--pink)",
    href: "/about",
    description:
      "Learn more about STUDIO KABILITO and its founder MK, as well as how this project was made. The privacy policy lives here too, come check it out!",
  },
  {
    name: "KABIZINE",
    image: "/images/Line_Up_-_Full_Illustration_1.jpg",
    tint: "var(--olive)",
    href: "/kabizine",
    description:
      "Read each issue of KABIZINE and other zines shared by our community.",
  },
  {
    name: "FUNDRAISER",
    image: "/images/fundraiser_header.jpg",
    tint: "var(--mint)",
    href: "/fundraiser",
    description:
      "Support KABIZINE's annual fundraiser by donating directly or buying digital zines by KABIZINE and FRIENDS OF KABIZINE.",
  },
  {
    name: "PROFILE",
    image: "/images/Profile_Picture_1.jpg",
    tint: "var(--orange)",
    href: "/profile",
    description: "Manage your account settings and view your donation history.",
  },
];

export default function Home() {
  const { currentUser } = useAccountContext();
  const [home, setHome] = useState<
    "home" | "about" | "kabizine" | "fundraiser" | "account"
  >("home");
  // useState<any>(null)

  useEffect(() => {
    client.fetchHome().then(setHome);
  }, [currentUser]);

  return (
    <div id="kz-home">
      {currentUser ? (
        <p className="kz-home-side-text-1">
          Welcome to Kabizine - the non-profit branch of STUDIO KABILITO, making
          activism a lil fun. Just for you, {currentUser.username}!
        </p>
      ) : (
        <p className="kz-home-side-text-1">
          Welcome to Kabizine - the non-profit branch of STUDIO KABILITO, making
          activism a lil fun. Come as you are!
        </p>
      )}
      <img src="/images/Kabizine_Wordmark_Temp.png" alt="KABIZINE Logo" />
      <p className="kz-home-side-text-2">
        Learn more about perspectives, issues, and stories relevant to the Black
        LGBTQ+ community, support Black creatives and our allies, and take
        action by donating to the annual KABIZINE fundraiser.
      </p>
      <div id="kz-previews">
        {Previews.map((preview) => (
          <div
            key={preview.name}
            className="kz-preview"
            tabIndex={0}
            style={
              {
                "--preview-image": `url("${preview.image}")`,
                "--preview-tint": preview.tint,
              } as React.CSSProperties
            }
          >
            <h2>{preview.name}</h2>
            <div className="kz-preview-description">
              <p>{preview.description}</p>
              <a href={preview.href} className="kz-button">
                Learn More
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
