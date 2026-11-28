"use client";

import { useState, FormEvent } from "react";
import { Mail, CheckCircle2 } from "lucide-react";

interface NewsletterBoxProps {
  variant?: "banner" | "compact";
}

export default function NewsletterBox({ variant = "banner" }: NewsletterBoxProps) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const cleanEmail = email.trim();
    if (!cleanEmail) return;

    setStatus("loading");
    setMessage("");

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: cleanEmail }),
      });
      const data = await res.json();

      if (!res.ok) {
        setStatus("error");
        setMessage(data.error || "Could not subscribe right now. Please try again.");
        return;
      }

      setStatus("success");
      setMessage(data.message || "You're subscribed to The NotCode Daily!");
      setEmail("");
    } catch {
      setStatus("error");
      setMessage("Network error. Please try again in a moment.");
    }
  }

  if (variant === "compact") {
    return (
      <form onSubmit={handleSubmit} className="space-y-2.5">
        <label htmlFor="footer-newsletter-email" className="sr-only">
          Email address
        </label>
        <input
          id="footer-newsletter-email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className="w-full rounded-lg border border-white/25 bg-white/10 px-3.5 py-2.5 text-sm text-white placeholder:text-white/70 focus:border-cta focus:outline-none"
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className="w-full rounded-lg bg-cta px-4 py-2.5 text-sm font-bold text-ink transition hover:bg-cta/90 disabled:opacity-60"
        >
          {status === "loading" ? "Subscribing..." : "Subscribe"}
        </button>
        {message && (
          <p
            className={`text-xs ${
              status === "error" ? "text-peach" : "text-cta"
            }`}
          >
            {message}
          </p>
        )}
      </form>
    );
  }

  return (
    <section
      aria-labelledby="newsletter-heading"
      className="mx-auto max-w-7xl px-4 py-10 sm:px-6"
    >
      <div className="rounded-[12px] border border-border-warm bg-sage/45 px-6 py-10 sm:px-10 lg:flex lg:items-center lg:justify-between lg:gap-10">
        <div className="max-w-xl">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-forest">
            <Mail className="h-4 w-4" />
            <span>Free Weekly Dispatch</span>
          </div>
          <h2
            id="newsletter-heading"
            className="mt-2 font-serif text-[28px] font-bold leading-tight text-ink"
          >
            The NotCode Daily — First access to our newest recipes
          </h2>
          <p className="mt-2 text-sm text-ink/80 sm:text-base">
            Seasonal dinner ideas, tested kitchen shortcuts, and our Sunday meal plan—delivered straight to your inbox without clutter.
          </p>
        </div>

        <div className="mt-6 w-full max-w-md lg:mt-0">
          <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
            <label htmlFor="banner-newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="banner-newsletter-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              className="flex-1 rounded-full border border-border-warm bg-white px-5 py-3 text-sm text-ink placeholder:text-muted focus:border-forest focus:outline-none"
            />
            <button
              type="submit"
              disabled={status === "loading"}
              className="shrink-0 rounded-full bg-cta px-6 py-3 text-sm font-bold text-ink transition hover:bg-cta/90 disabled:opacity-60"
            >
              {status === "loading" ? "Joining..." : "Subscribe"}
            </button>
          </form>

          {status === "success" && (
            <p className="mt-3 flex items-center gap-1.5 text-sm font-medium text-forest">
              <CheckCircle2 className="h-4 w-4" />
              <span>{message}</span>
            </p>
          )}
          {status === "error" && (
            <p className="mt-3 text-sm font-medium text-crimson">{message}</p>
          )}
        </div>
      </div>
    </section>
  );
}
