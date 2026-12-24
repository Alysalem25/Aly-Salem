"use client";
import { useState, type FormEvent } from "react";
export default function ContactForm() {
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setBusy(true); setStatus("");
    try {
      const r = await fetch("/api/contact", { method: "POST", body: new FormData(form) });
      setStatus(r.ok ? "Message sent." : (await r.json()).error);
      if (r.ok) form.reset();
    } catch { setStatus("Could not send. Check your connection and try again."); }
    setBusy(false);
  }
  const box = "mt-1 w-full rounded-lg border border-line bg-card p-3";
  return (
    <form onSubmit={send} className="space-y-4">
      {["name", "email"].map((n) => <label key={n} className="block capitalize">{n}<input name={n} type={n === "email" ? "email" : "text"} required maxLength={200} className={box} /></label>)}
      <label className="block">What do you need?<select name="subject" className={box}>{["Job opportunity", "Web app", "Website", "Security or testing", "Other"].map((o) => <option key={o}>{o}</option>)}</select></label>
      <label className="block">Message<textarea name="message" required maxLength={4000} rows={5} className={box} /></label>
      <button disabled={busy} className="btn btn-main">{busy ? "Sending…" : "Send message"}</button>
      <p role="status">{status}</p>
    </form>
  );
}
