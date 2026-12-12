import Link from "next/link";

export default function Confirmation() {
  return (
    <div id="kz-confirmation">
      <h1 className="kz-big-title">THANK YOU!</h1>
      <p>Your purchase is confirmed and the fundraiser has been updated.</p>
      <Link href="/kabizine">Go to the library</Link>
    </div>
  );
}
