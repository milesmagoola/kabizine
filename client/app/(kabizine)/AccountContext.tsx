/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import * as client from "./client";

type AccountContextValue = {
  currentUser: any | null;
  setCurrentUser: (user: any | null) => void;
  loaded: boolean;
};

const AccountContext = createContext<AccountContextValue | null>(null);

export function AccountProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<any | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    client
      .fetchProfile()
      .then(setCurrentUser)
      .catch(() => setCurrentUser(null))
      .finally(() => setLoaded(true));
  }, []);

  return (
    <AccountContext.Provider value={{ currentUser, setCurrentUser, loaded }}>
      {children}
    </AccountContext.Provider>
  );
}

export function useAccountContext() {
  const value = useContext(AccountContext);
  if (!value) {
    throw new Error("useAccountContext must be used inside AccountProvider");
  }
  return value;
}
