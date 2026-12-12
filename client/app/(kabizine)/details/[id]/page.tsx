/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import * as client from "../../client";

export default function Details() {
  const { id } = useParams<{ id: string }>();
  const [fundraiser, setFundraiser] = useState<any>(null);

  useEffect(() => {
    client.findFundraiserById(id).then(setFundraiser);
  }, [id]);

  if (!fundraiser) return <p>Loading...!</p>;
  return (
    <div id="kz-details">
      <h1 className="kz-big-title">{fundraiser.title}</h1>
      <p>{fundraiser.description}</p>
      <h3>
        ${fundraiser.raised} raised of ${fundraiser.goal}
      </h3>

      <h2>Donations</h2>
      <ul>
        {fundraiser.donations.map((d: any) => (
          <li key={d._id}>
            ${d.amount} from{" "}
            {d.userId ? (
              <Link href={`/profile/${d.userId}`}>{d.name}</Link>
            ) : (
              "Anonymous"
            )}
          </li>
        ))}
      </ul>

      <h2>Products</h2>
      <ul>
        {fundraiser.products.map((p: any) => (
          <li key={p._id}>
            <Link href={`/fundraiser/product/${p._id}`}>{p.title}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
