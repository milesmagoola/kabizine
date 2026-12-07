import Link from "next/link";

export default function NotFound() {
  return (
    <div id="kz-not-found" style={{ padding: 40 }}>
      <h2>Page Not Found</h2>
      <p>You&apos;ve strayed too far! Let&apos;s get you home.</p>
      <Link href="/home" id="kz-not-found-home-link">
        Take my hand
      </Link>
    </div>
  );
}
