import Link from "next/link";

export default function NotFoundPage() {
  return (
    <div className="content-grid">
      <section className="card spacing-md">
        <h1>Page Not Found</h1>
        <p>The path you opened does not exist in this scripture app.</p>
        <Link className="inline-link" href="/">
          Go back home
        </Link>
      </section>
    </div>
  );
}
