import Link from "next/link";
import { NAV_LINKS, SOCIALS } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="stack-8">
            <p className="serif" style={{ fontSize: 24, lineHeight: 1.2 }}>
              Susmito Datta
            </p>
            <p className="body-2" style={{ maxWidth: "34ch" }}>
              Software builder learning AI engineering in public, from Bangladesh.
            </p>
          </div>

          <nav aria-label="Footer">
            <p className="meta" style={{ marginBottom: 12 }}>
              Site
            </p>
            <div className="footer-list">
              {NAV_LINKS.map((l) => (
                <Link key={l.href} href={l.href}>
                  {l.label}
                </Link>
              ))}
            </div>
          </nav>

          <div>
            <p className="meta" style={{ marginBottom: 12 }}>
              Elsewhere
            </p>
            <div className="footer-list">
              {SOCIALS.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="footer-base">
          <p className="meta">© {new Date().getFullYear()} Susmito Datta</p>
          <p className="meta">Thanks for stopping by. I&apos;m still learning, and this page will keep growing with me.</p>
        </div>
      </div>
    </footer>
  );
}
