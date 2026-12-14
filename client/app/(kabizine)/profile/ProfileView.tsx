/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useAccountContext } from "../AccountContext";
import Tabs from "../Tabs";
import Polaroid from "../Polaroid";
import * as client from "../client";

const BADGES = [
  { id: "COMPASSION", text: "Signed 3 petitions", image: "/images/Icon5.png" },
  {
    id: "CREATIVITY",
    text: "Made something physically",
    image: "/images/Icon7.png",
  },
  {
    id: "INTUITION",
    text: "Wrote down your hopes for a better future",
    image: "/images/Icon6.png",
  },
  { id: "BOLDNESS", text: "Joined a protest", image: "/images/Icon4.png" },
  {
    id: "LITERACY",
    text: "Facilitated a conversation",
    image: "/images/Icon3.png",
  },
  {
    id: "ENERGY",
    text: "Called your representatives",
    image: "/images/Icon2.png",
  },
];

export default function ProfileView({ profileId }: { profileId?: string }) {
  const { currentUser, setCurrentUser, loaded } = useAccountContext();
  const [user, setUser] = useState<any>(null);
  const [donations, setDonations] = useState<any[]>([]);
  const [causes, setCauses] = useState<any[]>([]);
  const [tab, setTab] = useState("me");
  const [settings, setSettings] = useState({
    username: "",
    password: "",
    favoriteImage: "",
  });

  const isMine = !profileId || profileId === currentUser?._id;

  useEffect(() => {
    if (!loaded) return;
    const load = async () => {
      const u = isMine ? currentUser : await client.findUserById(profileId!);
      if (!u) return;
      setUser(u);
      setSettings({
        username: u.username,
        password: "",
        favoriteImage: u.favoriteImage || "",
      });
      setDonations(await client.findDonations({ userId: u._id }));
      setCauses(
        await Promise.all(
          u.causes.map((title: string) => client.findFundraiserByTitle(title)),
        ),
      );
    };
    load();
  }, [loaded, currentUser, profileId, isMine]);

  const save = async () => {
    const updates: any = {
      _id: user._id,
      username: settings.username,
      favoriteImage: settings.favoriteImage.trim(),
    };
    if (settings.password) updates.password = settings.password;
    try {
      setError("");
      setCurrentUser(await client.updateUser(updates));
    } catch (e: any) {
      if (e?.response?.status === 401) {
        setCurrentUser(null);
        setError("Your session expired. Please log in again.");
      } else {
        setError("Couldn't save your changes, sorry!");
      }
    }
  };
  const [error, setError] = useState("");
  const signout = async () => {
    await client.signout();
    setCurrentUser(null);
  };

  if (!loaded) return <p>Loading...!</p>;
  if (!user) {
    return (
      <div id="kz-profile">
        <h1 className="kz-big-title">PROFILE</h1>
        <p>
          <Link href="/login">Log in</Link> to see your profile.
        </p>
      </div>
    );
  }

  const tabs = [
    {
      id: "me",
      label: isMine
        ? `HEY ${user.username.toUpperCase()}!!`
        : user.username.toUpperCase(),
    },
    { id: "contributions", label: "CONTRIBUTIONS" },
    ...(isMine ? [{ id: "settings", label: "SETTINGS" }] : []),
  ];

  return (
    <div id="kz-profile">
      <h1 className="kz-big-title">PROFILE</h1>
      <Tabs tabs={tabs} active={tab} onChange={setTab} />
      <div className="kz-tab-panel">
        {tab === "me" && (
          <>
            <p>{isMine ? "My" : `${user.username}'s`} badges of honor:</p>
            <div className="kz-badges">
              {BADGES.map((b) => (
                <div
                  key={b.id}
                  className={
                    user.badges.includes(b.id)
                      ? "kz-badge"
                      : "kz-badge kz-badge-locked"
                  }
                >
                  <div
                    className="kz-badge-icon"
                    style={{ background: user.favoriteColor }}
                  />
                  <strong>{b.id}</strong>
                  <small>{b.text}</small>
                </div>
              ))}
            </div>
            <p>Causes {isMine ? "I" : "they"} support:</p>
            {causes.map((c) => (
              <div key={c.id}>
                <h3>
                  <Link href={`/details/${c.id}`}>{c.title}</Link>
                </h3>
                {/*<p>
                  <em>{c.description}</em>
                </p>*/}
              </div>
            ))}
            <div className="kz-polaroid-corner">
              <Polaroid
                image={user.favoriteImage}
                caption={
                  <>
                    {isMine
                      ? "It's you! Thank you for being here."
                      : user.username}
                    {/*<br />
                    <Link href="/village">VISIT THE GARDEN</Link>*/}
                  </>
                }
                tilt={5}
              />
            </div>
          </>
        )}

        {tab === "contributions" && (
          <>
            {donations.length === 0 && <p>No donations yet.</p>}
            {donations.map((d) => (
              <p key={d._id}>
                Thank you for donating ${d.amount} to the fundraiser!
              </p>
            ))}
            {isMine && donations.length > 0 && (
              <p>
                There&apos;s somebody{" "}
                <Link href="/fundraiser/arg">missing</Link>... isn&apos;t there?
              </p>
            )}
            <div className="kz-polaroid-corner">
              <Polaroid
                caption={<Link href="/kabizine">Read Issue 02!</Link>}
                tilt={5}
              />
            </div>
          </>
        )}

        {tab === "settings" && isMine && (
          <div className="kz-form-columns">
            <div className="kz-form">
              <label htmlFor="kz-settings-username">Username</label>
              <input
                id="kz-settings-username"
                placeholder="username"
                value={settings.username}
                onChange={(e) =>
                  setSettings({ ...settings, username: e.target.value })
                }
              />
              <label htmlFor="kz-settings-password">New password</label>
              <input
                id="kz-settings-password"
                placeholder="leave blank to keep current"
                type="password"
                value={settings.password}
                onChange={(e) =>
                  setSettings({ ...settings, password: e.target.value })
                }
              />
              <label htmlFor="kz-settings-photo">Photo (image address)</label>
              <input
                id="kz-settings-photo"
                type="url"
                placeholder="https://..."
                value={settings.favoriteImage}
                onChange={(e) =>
                  setSettings({ ...settings, favoriteImage: e.target.value })
                }
              />
              {error && <p role="alert">{error}</p>}
              <button onClick={save}>Save</button>
              <button onClick={signout}>Sign out</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
