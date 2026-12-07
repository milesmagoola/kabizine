import Link from "next/link";

// TODO: put the logo file at public/images/logo.png
export default function Logo({ big = false }: { big?: boolean }) {
  return (
    <Link href="/home" className={big ? "kz-logo kz-logo-big" : "kz-logo"}>
      <img src="/images/logo.png" alt="KABILITO NT! logo" />
    </Link>
  );
}
