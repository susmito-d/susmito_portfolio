import type { Metadata } from "next";
import { Mail } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import { EMAIL, SOCIALS } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/contact" },
  title: "Contact",
  description:
    "Get in touch with Susmito Datta: send a message through the form, email him, or find him on GitHub, LinkedIn and X. Open to helping and to guidance.",
};

export default function ContactPage() {
  return (
    <div className="wrap page">
      <header className="stack-24" style={{ marginBottom: 64 }}>
        <h1 className="h1 rise">Contact</h1>
        <p className="lead rise" style={{ ["--i" as string]: 1 }}>
          I&apos;m early in my career and still learning. If there&apos;s something I could help with, a small project or
          research work for a professor or researcher, I&apos;m happy to do it free of charge, because I&apos;d learn from
          it. And if you&apos;re open to offering guidance or mentorship, I&apos;d be very grateful.
        </p>
      </header>

      <div className="split" style={{ gridTemplateColumns: undefined }}>
        <aside className="split-aside stack-32" style={{ maxWidth: 360 }}>
          <div className="stack-8">
            <h2 className="h4">Prefer email?</h2>
            <p className="serif" style={{ fontSize: "1.375rem", overflowWrap: "anywhere" }}>
              {EMAIL}
            </p>
            <a className="btn btn-secondary btn-sm" href={`mailto:${EMAIL}`} style={{ marginTop: 8 }}>
              <Mail size={16} strokeWidth={1.5} />
              Write an email
            </a>
          </div>

          <div className="stack-8">
            <h2 className="h4">Elsewhere</h2>
            <div className="rows">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="row"
                  style={{ gridTemplateColumns: "96px minmax(0,1fr)", textDecoration: "none", paddingBlock: 12 }}
                >
                  <span className="row-label">{s.label}</span>
                  <span className="link" style={{ textDecoration: "none" }}>
                    {s.handle}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </aside>

        <div className="form-first" style={{ maxWidth: 640 }}>
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
