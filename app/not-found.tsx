import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-sm px-6 py-20 text-center">
      <h1 className="font-display text-4xl text-on-bg">Not here</h1>
      <Link href="/" className="flash-btn mt-6 inline-block bg-surface px-6 py-3 text-xl text-text">
        Back to Today
      </Link>
    </main>
  );
}
