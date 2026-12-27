"use client";

import { type FormEvent, useState } from "react";

type Status = "idle" | "sending" | "success" | "error";

export default function ContactForm({ email }: { email: string }) {
  const [name, setName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: senderEmail.trim(),
          message: message.trim(),
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (res.ok) {
        setStatus("success");
        setFeedback("Thanks for reaching out! I’ll get back to you soon.");
        setName("");
        setSenderEmail("");
        setMessage("");
      } else {
        setStatus("error");
        setFeedback(
          data.message ||
            `Something went wrong. Please email ${email} directly.`
        );
      }
    } catch {
      setStatus("error");
      setFeedback(`Something went wrong. Please email ${email} directly.`);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-6 border border-foreground/15 p-6 md:gap-7 md:p-9"
    >
      <div className="flex flex-col gap-1.5">
        <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-normal uppercase leading-none text-foreground">
          Send a message
        </h2>
        <p className="font-sans text-[14px] text-foreground/65">
          Have a question, role, or project in mind? Drop a message below.
        </p>
      </div>

      <label className="flex flex-col gap-2 font-sans text-[12px] font-bold uppercase tracking-[0.14em] text-foreground/75">
        <span>Name</span>
        <input
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
          className="border-b border-foreground/25 bg-transparent py-3 font-sans text-[16px] font-normal normal-case tracking-normal text-foreground placeholder:text-foreground/35 focus:border-accent focus:outline-none"
        />
      </label>

      <label className="flex flex-col gap-2 font-sans text-[12px] font-bold uppercase tracking-[0.14em] text-foreground/75">
        <span>Email</span>
        <input
          type="email"
          required
          value={senderEmail}
          onChange={(e) => setSenderEmail(e.target.value)}
          placeholder="you@example.com"
          className="border-b border-foreground/25 bg-transparent py-3 font-sans text-[16px] font-normal normal-case tracking-normal text-foreground placeholder:text-foreground/35 focus:border-accent focus:outline-none"
        />
      </label>

      <label className="flex flex-col gap-2 font-sans text-[12px] font-bold uppercase tracking-[0.14em] text-foreground/75">
        <span>Message</span>
        <textarea
          required
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell me about the role, project, or timeline..."
          className="resize-none border-b border-foreground/25 bg-transparent py-3 font-sans text-[16px] font-normal normal-case tracking-normal text-foreground placeholder:text-foreground/35 focus:border-accent focus:outline-none"
        />
      </label>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        <button
          type="submit"
          disabled={status === "sending"}
          className="group inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-3 bg-foreground px-7 py-3.5 font-sans text-[13px] font-bold uppercase tracking-[0.1em] text-background transition-colors hover:bg-accent hover:text-foreground disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
        >
          <span>{status === "sending" ? "Sending..." : "Send message"}</span>
          {status !== "sending" && (
            <span
              aria-hidden="true"
              className="transition-transform group-hover:translate-x-1"
            >
              →
            </span>
          )}
        </button>

        {feedback && (
          <p
            role="status"
            className={`font-sans text-[13px] ${
              status === "success" ? "text-foreground" : "text-accent"
            }`}
          >
            {feedback}
          </p>
        )}
      </div>
    </form>
  );
}
