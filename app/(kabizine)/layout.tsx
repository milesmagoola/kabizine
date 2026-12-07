import { type ReactNode, Suspense } from "react";
import { AccountProvider } from "./AccountContext";
import NavBar from "./NavBar";
import Footer from "./Footer";
import "./kabizine.css";

export default function KabizineLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <Suspense>
      <AccountProvider>
        <div id="kz-kabizine">
          <NavBar />
          <main id="kz-main">{children}</main>
          <Footer />
        </div>
      </AccountProvider>
    </Suspense>
  );
}
