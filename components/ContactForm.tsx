"use client";
import { useState } from "react";
import { profile } from "@/lib/site";

// Sends messages straight to Faraz's inbox through Web3Forms (https://web3forms.com),
// a free form-to-email service, so the site needs no backend.
// Set NEXT_PUBLIC_WEB3FORMS_KEY to enable it. Without a key, the form falls back
// to opening the visitor's email app with the message filled in.
const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "";
const ENDPOINT = "https://api.web3forms.com/submit";

type Status = "idle" | "sending" | "sent" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [note, setNote] = useState("");

  const openMailApp = (name: string, email: string, message: string) => {
    const subject = `Hello from ${name || "your portfolio"}`;
    const body = `${message}\n\n${name}${email ? ` (${email})` : ""}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    if (f.get("botcheck")) return; // honeypot: bots fill hidden fields
    const name = String(f.get("name") || "").trim();
    const email = String(f.get("email") || "").trim();
    const message = String(f.get("message") || "").trim();

    if (!ACCESS_KEY) {
      openMailApp(name, email, message);
      setStatus("idle");
      setNote(`Your email app should open now. If it doesn't, write to ${profile.email}.`);
      return;
    }

    setStatus("sending");
    setNote("Sending your message…");
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject: `New portfolio message from ${name}`,
          from_name: `${profile.name} portfolio`,
          name,
          email,
          replyto: email,
          message,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) throw new Error(data.message || `Request failed (${res.status})`);
      setStatus("sent");
      setNote(`Thanks ${name.split(" ")[0] || "there"}, your message is on its way. I'll reply to ${email} soon.`);
      form.reset();
    } catch {
      setStatus("error");
      setNote(`Sorry, that didn't send. Please try again, or email ${profile.email} directly.`);
    }
  };

  const sending = status === "sending";
  const label = sending ? "Sending…" : status === "sent" ? "Message sent" : status === "error" ? "Try again" : "Send message";

  return (
    <form className="form" onSubmit={onSubmit} aria-label="Contact form" aria-busy={sending} data-status={status}>
      <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ display: "none" }} />
      <label className="field">
        <span>Your name</span>
        <input id="name" name="name" autoComplete="name" placeholder="Full name" required disabled={sending} />
      </label>
      <label className="field">
        <span>Email address</span>
        <input id="email" name="email" type="email" autoComplete="email" placeholder="you@company.com" required disabled={sending} />
      </label>
      <label className="field">
        <span>What are you building?</span>
        <textarea id="message" name="message" rows={3} placeholder="Role, project or idea" required disabled={sending} />
      </label>
      <button className="btn" type="submit" disabled={sending}>
        {label}
        <span className={`dot${sending ? " spin" : ""}`} aria-hidden="true">{status === "sent" ? "✓" : sending ? "◌" : "→"}</span>
      </button>
      <p className={`note ${status}`} role={status === "error" ? "alert" : "status"} aria-live="polite">
        {note || (ACCESS_KEY ? "Goes straight to my inbox. I usually reply within a day." : "Opens your email app with the message ready to send.")}
      </p>
    </form>
  );
}
