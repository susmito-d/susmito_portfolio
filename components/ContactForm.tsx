"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Check, Send } from "lucide-react";
import { EMAIL } from "@/lib/site";

const TOPICS = [
  { id: "guidance", label: "Guidance or mentorship", hint: "You'd like to offer advice or mentor me" },
  { id: "project", label: "A project or task", hint: "Something small I could help build" },
  { id: "research", label: "Research help", hint: "Work for a professor or researcher" },
  { id: "other", label: "Something else", hint: "Anything at all" },
] as const;

const STEPS = ["About you", "Topic", "Message"] as const;

type Status = "idle" | "sending" | "sent" | "error";

export default function ContactForm() {
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState<"next" | "back">("next");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState<(typeof TOPICS)[number]["id"] | "">("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [error, setError] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const headingRef = useRef<HTMLHeadingElement>(null);
  const first = useRef(true);

  // Move focus to the step heading after each change so keyboard and screen reader users follow along
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    headingRef.current?.focus();
  }, [step, status]);

  function validate(s: number) {
    if (s === 0) {
      if (!name.trim()) return "Please tell me your name.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return "Please enter a valid email address so I can reply.";
    }
    if (s === 1 && !topic) return "Please choose one option.";
    if (s === 2 && message.trim().length < 10) return "Please write at least a sentence or two.";
    return "";
  }

  function next() {
    const e = validate(step);
    setError(e);
    if (e) return;
    setDir("next");
    setStep((s) => s + 1);
  }

  function back() {
    setError("");
    setDir("back");
    setStep((s) => Math.max(0, s - 1));
  }

  async function submit(ev: React.FormEvent) {
    ev.preventDefault();
    if (step < 2) return next();
    const e = validate(2);
    setError(e);
    if (e) return;
    setStatus("sending");

    // A filled hidden field means a bot. Pretend it worked and send nothing.
    if (website.trim() !== "") {
      setStatus("sent");
      return;
    }

    // Web3Forms must be called from the browser. Their free plan blocks calls made from a server.
    // The access key is public by design (it is an alias for your email address).
    const key = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
    if (!key) {
      console.error(
        "Contact form: NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY is missing. After editing .env.local, restart `npm run dev`."
      );
      setStatus("error");
      return;
    }

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: key,
          subject: `Portfolio message: ${topicLabel}`,
          from_name: name,
          name,
          email, // Web3Forms uses this as the reply-to address
          topic: topicLabel,
          message,
        }),
      });
      const out = await res.json().catch(() => ({}));
      if (res.ok && out.success) {
        setStatus("sent");
      } else {
        console.error("Web3Forms did not accept the message:", res.status, out);
        setStatus("error");
      }
    } catch (err) {
      console.error("Contact form: could not reach Web3Forms.", err);
      setStatus("error");
    }
  }

  const topicLabel = TOPICS.find((t) => t.id === topic)?.label ?? "Message";
  const mailto = `mailto:${EMAIL}?subject=${encodeURIComponent(`${topicLabel} (from ${name || "the website"})`)}&body=${encodeURIComponent(
    `${message}\n\n${name}\n${email}`
  )}`;

  if (status === "sent") {
    return (
      <div className="form-card stack-16" role="status">
        <h2 className="h2" ref={headingRef} tabIndex={-1}>
          Thank you, {name.split(" ")[0]}
        </h2>
        <p className="body-2 measure">
          Your message is on its way. I&apos;ll reply to {email} as soon as I can.
        </p>
        <p className="meta">If you don&apos;t hear back in a few days, write to {EMAIL} directly.</p>
      </div>
    );
  }

  return (
    <form className="form-card" onSubmit={submit} noValidate aria-label="Contact form">
      <div className="stepper" aria-hidden="true">
        {STEPS.map((label, i) => (
          <div key={label} className="stepper-item" data-state={i < step ? "done" : i === step ? "current" : "todo"}>
            <span className="stepper-bar" />
            <span className="stepper-label">{label}</span>
          </div>
        ))}
      </div>
      <p className="meta" style={{ marginBottom: 24 }}>
        Step {step + 1} of {STEPS.length}
      </p>

      <div className={`step step-${dir}`} key={step}>
        {step === 0 && (
          <div className="stack-24">
            <h2 className="h3" ref={headingRef} tabIndex={-1}>
              First, who am I talking to?
            </h2>
            <div className="field">
              <label htmlFor="cf-name">Your name</label>
              <input id="cf-name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} maxLength={120} />
            </div>
            <div className="field">
              <label htmlFor="cf-email">Your email</label>
              <input
                id="cf-email"
                type="email"
                autoComplete="email"
                inputMode="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                maxLength={200}
              />
            </div>
          </div>
        )}

        {step === 1 && (
          <fieldset className="stack-16" style={{ border: 0, padding: 0, margin: 0 }}>
            <legend className="h3" ref={headingRef as unknown as React.RefObject<HTMLLegendElement>} tabIndex={-1}>
              What would you like to talk about?
            </legend>
            <div className="option-grid">
              {TOPICS.map((t) => (
                <label key={t.id} className="option" data-checked={topic === t.id}>
                  <input
                    type="radio"
                    name="topic"
                    value={t.id}
                    checked={topic === t.id}
                    onChange={() => {
                      setTopic(t.id);
                      setError("");
                    }}
                  />
                  <span className="option-title">{t.label}</span>
                  <span className="option-hint">{t.hint}</span>
                </label>
              ))}
            </div>
          </fieldset>
        )}

        {step === 2 && (
          <div className="stack-24">
            <h2 className="h3" ref={headingRef} tabIndex={-1}>
              Your message
            </h2>
            <div className="field">
              <label htmlFor="cf-message">What would you like to say?</label>
              <textarea
                id="cf-message"
                rows={6}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                maxLength={4000}
              />
            </div>
          </div>
        )}
      </div>

      {/* Honeypot: hidden from people, visible to simple bots */}
      <div aria-hidden="true" style={{ position: "absolute", left: "-9999px", width: 1, height: 1, overflow: "hidden" }}>
        <label>
          Website
          <input tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
        </label>
      </div>

      <p className="form-error" role="alert" aria-live="assertive">
        {error}
      </p>

      {status === "error" && (
        <div className="form-fallback stack-8" role="alert">
          <p>
            Sorry, the message could not be sent from here. You can send it from your own email app instead; it&apos;s
            filled in for you.
          </p>
          <a className="btn btn-secondary btn-sm" href={mailto}>
            Open my email app
          </a>
        </div>
      )}

      <div className="form-actions">
        {step > 0 ? (
          <button type="button" className="btn btn-secondary" onClick={back}>
            <ArrowLeft size={18} strokeWidth={1.5} />
            Back
          </button>
        ) : (
          <span />
        )}
        {step < 2 ? (
          <button type="button" className="btn btn-primary" onClick={next}>
            Next
            <ArrowRight size={18} strokeWidth={1.5} />
          </button>
        ) : (
          <button type="submit" className="btn btn-primary" disabled={status === "sending"}>
            {status === "sending" ? (
              "Sending…"
            ) : (
              <>
                Send message
                <Send size={18} strokeWidth={1.5} />
              </>
            )}
          </button>
        )}
      </div>
    </form>
  );
}
