import Link from "next/link";
// finished!

export default function Logo({ big = false }: { big?: boolean }) {
  return (
    <Link href="/home" className={big ? "kz-logo kz-logo-big" : "kz-logo"}>
      <img src="/images/Logo_Pictorial_Dark.png" alt="KABILITO NT! logo" />
    </Link>
  );
}
