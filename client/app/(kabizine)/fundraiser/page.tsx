/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { FaRegPlusSquare } from "react-icons/fa";
import { useAccountContext } from "../AccountContext";
//import Garden from "../village/Garden";
import AddProductModal from "./AddProductModal";
import * as client from "../client";

const DONATE_LINK = "https://givebutter.com/lgbtqsouthsudan";

const TOTAL_FRAMES = 10;

export default function Fundraiser() {
  const { currentUser } = useAccountContext();
  const [fundraiser, setFundraiser] = useState<any>(null);
  const [products, setProducts] = useState<any[]>([]);
  const [showAdd, setShowAdd] = useState(false);
  //const [search, setSearch] = useState("");

  useEffect(() => {
    client.findCurrentFundraiser().then((f) => {
      setFundraiser(f);
      setProducts(f.products);
    });
  }, []);

  if (!fundraiser) return <p>Loading...!</p>;
  const percent = Math.round((fundraiser.raised / fundraiser.goal) * 100);
  // One frame per 10% funded: 0-9% -> frame 1, 10% -> 2, ... 90%+ -> 10
  const frame =
    Math.min(Math.max(Math.floor(percent / 10), 0), TOTAL_FRAMES - 1) + 1;
  const [featured, ...others] = products;
  const donations = [...fundraiser.donations].reverse();

  return (
    <div id="kz-fundraiser">
      <h1 className="kz-big-title">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`/images/Fundraiser_Animation/Untitled_Artwork-${frame}.png`}
          alt="Fundraiser"
          style={{ maxWidth: "100%", height: "auto" }}
        />
      </h1>

      <div className="kz-fundraiser-top">
        <div>
          <p>KABIZINE Issue 02 is dedicated to</p>
          <h2 className="kz-big-title">{fundraiser.title}</h2>
          <p>{fundraiser.description}</p>
          <p>
            <Link href={`/details/${fundraiser.id}`}>Fundraiser details</Link> |{" "}
            <Link href="/search">Search fundraisers</Link>
          </p>
          {/* featured product */}
          {featured && (
            <div className="kz-card kz-card-green">
              <div>
                <h3>{featured.title}</h3>
                <p>
                  <em>{featured.details}</em>
                </p>
                <Link
                  className="kz-button"
                  href={`/fundraiser/product/${featured._id}`}
                >
                  Learn more
                </Link>
              </div>
              {featured.image && <img src={featured.image} alt={featured.title} />}
            </div>
          )}
        </div>

        <div className="kz-fundraiser-side">
        <div className="kz-donate-card">
          <div
            className="kz-progress"
            style={{ ["--percent" as any]: `${percent}%` }}
          >
            <span>{percent}%</span>
          </div>
          <h3>
            ${fundraiser.raised} raised
            <br />
            of ${fundraiser.goal}
          </h3>
          <p>
            Donate directly through the &quot;Donate now&quot; button or buy any
            of the KABIZINE and FRIENDS OF KABIZINE digital zines, all of which
            donate 100% of their profits to this fundraiser.
          </p>
          <a
            className="kz-button"
            href={DONATE_LINK}
            target="_blank"
            rel="noreferrer"
          >
            Donate now
          </a>
          <button
            className="kz-button"
            onClick={() => navigator.clipboard.writeText(window.location.href)}
          >
            Share
          </button>
        </div>
        <ul className="kz-donor-list">
          {donations.slice(0, 10).map((d: any, i: number, arr: any[]) => (
            <li
              key={d._id}
              style={{ opacity: 1 - (i / arr.length) * 0.95 }}
            >
              {d.name ? `Donation from ${d.name}` : "Anonymous Donation"}
            </li>
          ))}
        </ul>
        </div>
      </div>

      {/* other products */}
      <div className="kz-card-grid">
        {others.map((p, i) => (
          <div
            key={p._id}
            className={
              i % 2 === 0 ? "kz-card kz-card-mint" : "kz-card kz-card-pink"
            }
          >
            <div>
              <h3>{p.title}</h3>
              <p>
                <em>{p.details}</em>
              </p>
              <Link className="kz-button" href={`/fundraiser/product/${p._id}`}>
                Learn more
              </Link>
            </div>
            {p.image && <img src={p.image} alt={p.title} />}
          </div>
        ))}
      </div>

      {(currentUser?.role === "ADMIN" || currentUser?.role === "CREATIVE") && (
        <button
          className="kz-icon-button"
          aria-label="add product"
          onClick={() => setShowAdd(true)}
        >
          <FaRegPlusSquare />
        </button>
      )}
      {showAdd && (
        <AddProductModal
          onClose={() => setShowAdd(false)}
          onAdded={(p) => setProducts([...products, p])}
        />
      )}

      {/*<h2 className="kz-big-title kz-garden-title">Giving Flowers</h2>
      <p>
        Donate to watch our garden grow! Search to spot your contribution or a
        friend&apos;s.
      </p>
      <input
        placeholder="givebutter name or username"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <Garden search={search} />*/}
    </div>
  );
}
