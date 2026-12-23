import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap page">
      <div className="stack-24" style={{ maxWidth: 560 }}>
        <h1 className="h1">Page not found</h1>
        <p className="lead">That address doesn&apos;t exist on this site. It may have moved, or the link may be wrong.</p>
        <div className="hero-actions">
          <Link href="/" className="btn btn-primary">
            Go home
          </Link>
          <Link href="/work" className="btn btn-secondary">
            See projects
          </Link>
        </div>
      </div>
    </div>
  );
}
