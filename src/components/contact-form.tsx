"use client";

import { useState, type FormEvent } from "react";

const field = "mt-1 w-full rounded-md border border-line bg-surface p-3";

export function ContactForm() {
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setSending(true);
    setStatus("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!response.ok) throw new Error(String(response.status));
      form.reset();
      setStatus("Message sent. Thank you.");
    } catch {
      setStatus("The message was not sent. Please try again, or email me directly.");
    } finally {
      setSending(false);
    }
  }

  return (
    <form onSubmit={submit} className="grid gap-4">
      <label>
        Name
        <input name="name" required maxLength={100} autoComplete="name" className={field} />
      </label>
      <label>
        Email
        <input name="email" type="email" required autoComplete="email" className={field} />
      </label>
      <label>
        Subject
        <input name="subject" required maxLength={150} className={field} />
      </label>
      <label>
        Message
        <textarea name="message" required minLength={10} rows={6} className={field} />
      </label>
      <input
        name="company"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />
      <button
        type="submit"
        disabled={sending}
        className="min-h-11 rounded-md bg-accent px-5 py-3 font-medium text-bg disabled:opacity-60"
      >
        {sending ? "Sending" : "Send message"}
      </button>
      <p role="status">{status}</p>
    </form>
  );
}
