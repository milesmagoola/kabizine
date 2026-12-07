"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Modal from "../Modal";
import Polaroid from "../Polaroid";
import * as client from "../client";

// One flower per donation. Search to highlight a donor, click a flower to meet them.
export default function Garden({ search = "" }: { search?: string }) {
  const [donations, setDonations] = useState<any[]>([]);
  const [selected, setSelected] = useState<any>(null);

  useEffect(() => {
    client.findDonations().then(setDonations);
  }, []);

  return (
    <div className="kz-garden">
      {donations.map((d) => {
        const match = search && d.name.toLowerCase().includes(search.toLowerCase());
        return (
          <button
            key={d._id}
            className={match ? "kz-flower kz-flower-match" : "kz-flower"}
            title={d.name}
            onClick={() => setSelected(d)}
          >
            ✿
          </button>
        );
      })}
      {selected && (
        <Modal dark onClose={() => setSelected(null)}>
          <div className="kz-donation-modal">
            <div>
              <h2>Donation</h2>
              <p>
                ${selected.amount} on {selected.date}. Short amount of
                information. Ut enim ad minim veniam, quis nostrud exercitation.
              </p>
              {selected.userId && (
                <Link href={`/profile/${selected.userId}`}>Visit their profile</Link>
              )}
            </div>
            <Polaroid caption={`meet ${selected.name}`} tilt={-6} />
          </div>
        </Modal>
      )}
    </div>
  );
}
