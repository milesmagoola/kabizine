/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAccountContext } from "../AccountContext";
import * as client from "../client";

export default function Login() {
  const router = useRouter();
  const { setCurrentUser } = useAccountContext();
  const [credentials, setCredentials] = useState({
    username: "",
    password: "",
  });
  const [newUser, setNewUser] = useState({
    username: "",
    password: "",
    favoriteColor: "",
    favoriteImage: "",
    inviteCode: "",
  });
  const [error, setError] = useState("");

  const signin = async () => {
    try {
      setCurrentUser(await client.signin(credentials));
      router.push("/profile");
    } catch (e: any) {
      setError(e.response?.data?.message ?? "Could not sign in");
    }
  };
  const signup = async () => {
    try {
      // right invite code = CREATIVE, otherwise FRIEND
      setCurrentUser(await client.signup(newUser));
      router.push("/profile");
    } catch (e: any) {
      setError(e.response?.data?.message ?? "Could not sign up");
    }
  };

  return (
    <div id="kz-login">
      <Link href="/home" className="kz-close">
        ✕
      </Link>
      {error && <p className="kz-error">{error}</p>}
      <div className="kz-form-columns">
        <div className="kz-form">
          <h1 className="kz-big-title">Sign in</h1>
          <input
            id="kz-signin-username"
            placeholder="username"
            value={credentials.username}
            onChange={(e) =>
              setCredentials({ ...credentials, username: e.target.value })
            }
          />
          <input
            id="kz-signin-password"
            type="password"
            placeholder="password"
            value={credentials.password}
            onChange={(e) =>
              setCredentials({ ...credentials, password: e.target.value })
            }
          />
          <button onClick={signin}>sign in</button>
        </div>
        <div className="kz-form kz-form-divided">
          <h1 className="kz-big-title">Sign up</h1>
          <input
            placeholder="cute username*"
            value={newUser.username}
            onChange={(e) =>
              setNewUser({ ...newUser, username: e.target.value })
            }
          />
          <input
            type="password"
            placeholder="clever password*"
            value={newUser.password}
            onChange={(e) =>
              setNewUser({ ...newUser, password: e.target.value })
            }
          />
          <input
            placeholder="favorite color (hex code)"
            value={newUser.favoriteColor}
            onChange={(e) =>
              setNewUser({ ...newUser, favoriteColor: e.target.value })
            }
          />
          <small>
            not sure?{" "}
            <a href="https://coolors.co" target="_blank" rel="noreferrer">
              coolors
            </a>
          </small>
          <input
            placeholder="favorite fictional character or meme (image link)"
            value={newUser.favoriteImage}
            onChange={(e) =>
              setNewUser({ ...newUser, favoriteImage: e.target.value })
            }
          />
          <small>
            not sure?{" "}
            <a href="https://tumblr.com" target="_blank" rel="noreferrer">
              tumblr
            </a>
          </small>
          <input
            placeholder="secret invite code"
            value={newUser.inviteCode}
            onChange={(e) =>
              setNewUser({ ...newUser, inviteCode: e.target.value })
            }
          />
          <small>Black creatives: contact MK for the invite code!</small>
          <button onClick={signup}>sign up</button>
        </div>
      </div>
    </div>
  );
}
