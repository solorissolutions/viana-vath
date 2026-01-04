"use client";

import { useState } from "react";
import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";

type Status = "idle" | "sending" | "sent" | "error";

export default function ContactPage() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setError(null);

    const form = e.currentTarget;
    const formData = new FormData(form);

    const payload = {
      name: String(formData.get("name") || ""),
      email: String(formData.get("email") || ""),
      message: String(formData.get("message") || ""),
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const data = (await res.json().catch(() => null)) as {
          error?: string;
        } | null;
        throw new Error(data?.error || "Submission failed");
      }

      form.reset();
      setStatus("sent");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Submission failed");
    }
  }

  return (
    <div className="bg-background">
      <Container>
        <div className="pb-16 sm:pb-24">
          <Reveal>
            <h1 className="font-serif text-[40px] leading-[1.06] tracking-[-0.01em] sm:text-[56px]">
              Bookings & Inquiries
            </h1>
          </Reveal>
          <p className="mt-6 max-w-[68ch] text-[15px] leading-8 text-foreground/72">
            For professional inquiries, bookings, or collaborations, please use
            the contact form below or reach out via representation.
            <br />
            contact@vianavath.com
          </p>

          <div className="mt-10 h-px w-full bg-line" />

          <form
            onSubmit={onSubmit}
            className="mt-12 grid max-w-[720px] grid-cols-1 gap-6"
          >
            <label className="grid gap-2">
              <span className="text-[11px] uppercase tracking-[0.22em] text-foreground/70">
                Name
              </span>
              <input
                name="name"
                autoComplete="name"
                className="h-12 rounded-none border border-line bg-background px-4 text-[14px] text-foreground outline-none transition-colors focus:border-accent/70"
                required
              />
            </label>

            <label className="grid gap-2">
              <span className="text-[11px] uppercase tracking-[0.22em] text-foreground/70">
                Email
              </span>
              <input
                name="email"
                type="email"
                autoComplete="email"
                className="h-12 rounded-none border border-line bg-background px-4 text-[14px] text-foreground outline-none transition-colors focus:border-accent/70"
                required
              />
            </label>

            <label className="grid gap-2">
              <span className="text-[11px] uppercase tracking-[0.22em] text-foreground/70">
                Message
              </span>
              <textarea
                name="message"
                rows={6}
                className="resize-none rounded-none border border-line bg-background px-4 py-3 text-[14px] leading-7 text-foreground outline-none transition-colors focus:border-accent/70"
                required
              />
            </label>

            <div className="mt-2 flex items-center gap-6">
              <button
                type="submit"
                disabled={status === "sending"}
                className="h-12 border border-line bg-foreground px-6 text-[11px] uppercase tracking-[0.24em] text-background transition-opacity hover:opacity-90 disabled:opacity-60"
              >
                {status === "sending" ? "Sending" : "Send"}
              </button>

              <div className="text-[11px] uppercase tracking-[0.22em] text-foreground/70">
                {status === "sent" ? "Received." : null}
                {status === "error" ? error || "Error." : null}
              </div>
            </div>
          </form>
        </div>
      </Container>
    </div>
  );
}
