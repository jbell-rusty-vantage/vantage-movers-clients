import Link from "next/link";

export default function NotFound() {
  return (
    <main className="statepage">
      <h1>Page not found</h1>
      <p>The page you’re looking for may have moved.</p>
      <Link className="btn btn--primary" href="/">Back to home</Link>
    </main>
  );
}
