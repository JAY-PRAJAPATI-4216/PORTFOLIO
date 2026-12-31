"use client";

import React, { useState } from "react";
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Loader2,
  MapPin,
  MessageCircle,
  Send,
} from "lucide-react";
import { profile } from "@/data/profile";
import { getConfiguredSocialLinks } from "@/data/social-links";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { GlassButton } from "@/components/ui/GlassButton";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
  website: string; // honeypot
}

type SubmitStatus =
  | { type: "idle" }
  | { type: "loading" }
  | { type: "success"; message: string; whatsappUrl: string }
  | { type: "error"; message: string };

const INITIAL_FORM: FormState = {
  name: "",
  email: "",
  subject: "",
  message: "",
  website: "",
};

export function ContactExperience() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<SubmitStatus>({ type: "idle" });

  const configuredSocials = getConfiguredSocialLinks();

  const validate = (): boolean => {
    const errors: Partial<Record<keyof FormState, string>> = {};

    if (form.name.trim().length < 2) {
      errors.name = "Please enter your name (at least 2 characters).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      errors.email = "Please enter a valid email address.";
    }
    if (form.subject.trim().length < 3) {
      errors.subject = "Please provide a brief subject (at least 3 characters).";
    }
    if (form.message.trim().length < 10) {
      errors.message = "Please write a message of at least 10 characters.";
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus({ type: "loading" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const payload = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        message?: string;
        whatsappUrl?: string;
      };

      if (!response.ok || !payload.ok || !payload.whatsappUrl) {
        setStatus({
          type: "error",
          message:
            payload.message ||
            "Unable to prepare your message right now. Please try again.",
        });
        return;
      }

      window.open(payload.whatsappUrl, "_blank", "noopener,noreferrer");

      setStatus({
        type: "success",
        whatsappUrl: payload.whatsappUrl,
        message:
          payload.message ||
          "Your message is ready in WhatsApp. Send it there so Jay can reply directly.",
      });
      setForm(INITIAL_FORM);
      setFieldErrors({});
    } catch {
      setStatus({
        type: "error",
        message:
          "Network error while preparing your message. Please check your connection and retry.",
      });
    }
  };

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      {/* Left Column: Location & Channels */}
      <div className="space-y-6 lg:col-span-5">
        <div className="glass-surface rounded-[30px_16px_30px_20px] p-6 sm:p-7">
          <p className="font-mono-tech text-xs uppercase tracking-[0.18em] text-periwinkle">
            Base Location
          </p>
          <div className="mt-3 flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-mint/55 text-plum">
              <MapPin className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="font-heading text-lg font-bold text-plum">
                {profile.location}
              </p>
              <p className="text-sm text-slate">
                {profile.profession}
              </p>
            </div>
          </div>

          {profile.availability.confirmed && (
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-mint/80 bg-mint/45 px-3.5 py-1.5 text-xs font-medium text-plum">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <span>{profile.availability.label}</span>
            </div>
          )}
        </div>

        <div className="glass-surface rounded-[30px_16px_30px_20px] p-6 sm:p-7">
          <p className="font-mono-tech text-xs uppercase tracking-[0.18em] text-periwinkle">
            Availability &amp; Collaboration
          </p>
          <h2 className="mt-2 font-heading text-xl font-bold text-plum">
            Direct Channels
          </h2>

          {configuredSocials.length > 0 ? (
            <div className="mt-5 space-y-3">
              {configuredSocials.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target={social.id === "email" ? undefined : "_blank"}
                  rel={social.id === "email" ? undefined : "noopener noreferrer"}
                  className="glass-pill group flex min-h-[54px] items-center justify-between gap-3 rounded-[20px_12px_20px_14px] px-4 py-3 transition hover:border-periwinkle/50"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-periwinkle/15 text-periwinkle">
                      <SocialIcon platform={social.id} className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-plum">
                        {social.label}
                      </p>
                      {social.handle && (
                        <p className="font-mono-tech text-xs text-slate">
                          {social.handle}
                        </p>
                      )}
                    </div>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 text-slate transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-plum"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          ) : (
            <p className="mt-3 text-sm leading-relaxed text-slate">
              Fill out the inquiry form alongside to send your details and message directly via WhatsApp so I can reach back out to you promptly.
            </p>
          )}
        </div>
      </div>

      {/* Right Column: Validated WhatsApp Contact Form */}
      <div className="lg:col-span-7">
        <div className="glass-surface-strong rounded-[34px_18px_34px_22px] p-6 sm:p-8">
          <div className="mb-6">
            <p className="font-mono-tech text-xs uppercase tracking-[0.18em] text-periwinkle">
              Direct Inquiry
            </p>
            <h2 className="mt-2 font-heading text-2xl font-bold text-plum">
              Send a Message
            </h2>
            <p className="mt-1.5 text-sm text-slate">
              Share your project details below to send a structured message directly on WhatsApp.
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            {/* Honeypot anti-spam field */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="contact-website">Website</label>
              <input
                id="contact-website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={form.website}
                onChange={(e) => setForm({ ...form, website: e.target.value })}
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block text-sm font-medium text-plum"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your full name"
                  className="w-full rounded-2xl border border-periwinkle/25 bg-white/75 px-4 py-3 text-sm text-plum placeholder:text-slate/60 focus:border-periwinkle focus:outline-none dark:bg-white/5"
                />
                {fieldErrors.name && (
                  <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                    {fieldErrors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block text-sm font-medium text-plum"
                >
                  Email Address
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@domain.com"
                  className="w-full rounded-2xl border border-periwinkle/25 bg-white/75 px-4 py-3 text-sm text-plum placeholder:text-slate/60 focus:border-periwinkle focus:outline-none dark:bg-white/5"
                />
                {fieldErrors.email && (
                  <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                    {fieldErrors.email}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="mb-1.5 block text-sm font-medium text-plum"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                required
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                placeholder="Project collaboration, internship, or inquiry"
                className="w-full rounded-2xl border border-periwinkle/25 bg-white/75 px-4 py-3 text-sm text-plum placeholder:text-slate/60 focus:border-periwinkle focus:outline-none dark:bg-white/5"
              />
              {fieldErrors.subject && (
                <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                  {fieldErrors.subject}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-1.5 block text-sm font-medium text-plum"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Share your idea, project scope, or how we can work together..."
                className="w-full resize-y rounded-2xl border border-periwinkle/25 bg-white/75 px-4 py-3 text-sm text-plum placeholder:text-slate/60 focus:border-periwinkle focus:outline-none dark:bg-white/5"
              />
              {fieldErrors.message && (
                <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                  {fieldErrors.message}
                </p>
              )}
            </div>

            {status.type === "success" && (
              <div
                role="status"
                className="space-y-3 rounded-2xl border border-emerald-500/35 bg-mint/45 p-4 text-sm text-plum"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700 dark:text-emerald-300" />
                  <p>{status.message}</p>
                </div>
                <a
                  href={status.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-plum px-4 py-2 text-xs font-medium text-ivory transition hover:bg-periwinkle"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Open WhatsApp Chat</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            )}

            {status.type === "error" && (
              <div
                role="alert"
                className="flex items-start gap-3 rounded-2xl border border-rose-400/40 bg-coral/35 p-4 text-sm text-plum"
              >
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-700 dark:text-rose-300" />
                <p className="font-medium">{status.message}</p>
              </div>
            )}

            <div className="pt-1">
              <GlassButton
                type="submit"
                variant="primary"
                disabled={status.type === "loading"}
                className="w-full sm:w-auto"
              >
                {status.type === "loading" ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>Preparing WhatsApp...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Send via WhatsApp</span>
                  </>
                )}
              </GlassButton>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
