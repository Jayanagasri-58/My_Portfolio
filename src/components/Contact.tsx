"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  AlertCircle,
  Check,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import { portfolioConfig } from "@/data/portfolio";
import SectionHeading from "@/components/SectionHeading";
import { BrandIcon } from "@/components/SocialLinks";
import {
  buildGmailComposeUrl,
  buildOutlookComposeUrl,
  validateContactForm,
} from "@/lib/contactEmail";

type EmailService = "gmail" | "outlook";

export default function Contact() {
  const [copiedField, setCopiedField] = useState<EmailService | null>(null);
  const [selectedService, setSelectedService] = useState<EmailService | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "opened" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const [fallbackCompose, setFallbackCompose] = useState<{ label: string; url: string } | null>(
    null
  );

  const updateField = (field: keyof typeof formData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (status !== "idle") {
      setStatus("idle");
      setFeedback("");
      setFallbackCompose(null);
    }
  };

  const emailContacts = [
    {
      id: "gmail" as const,
      label: "Gmail",
      address: portfolioConfig.person.email,
      cardBorderClass: "border-purple-400/20",
      iconClass: "border-purple-400/30 bg-purple-500/15 text-purple-300",
      copyAriaLabel: "Copy Gmail address",
    },
    {
      id: "outlook" as const,
      label: "College Outlook",
      address: portfolioConfig.person.collegeEmail,
      cardBorderClass: "border-indigo-400/20",
      iconClass: "border-indigo-400/30 bg-indigo-500/15 text-indigo-300",
      copyAriaLabel: "Copy College Outlook email address",
    },
  ];

  const handleCopyEmail = async (field: "gmail" | "outlook", address: string) => {
    try {
      await navigator.clipboard.writeText(address);
      setCopiedField(field);
      setTimeout(() => setCopiedField((prev) => (prev === field ? null : prev)), 2000);
    } catch {
      // Clipboard fallback ignored cleanly
    }
  };

  const openComposeWindow = (provider: EmailService) => {
    setSelectedService(provider);

    const validation = validateContactForm(formData);
    if (!validation.valid) {
      setStatus("error");
      setFallbackCompose(null);
      setFeedback(validation.error ?? "Please fill in all required fields.");
      return;
    }

    const isGmail = provider === "gmail";
    const recipient = isGmail
      ? portfolioConfig.person.email
      : portfolioConfig.person.collegeEmail;
    const composeUrl = isGmail
      ? buildGmailComposeUrl(recipient, validation.trimmed)
      : buildOutlookComposeUrl(recipient, validation.trimmed);

    const popup = window.open(composeUrl, "_blank", "noopener,noreferrer");
    if (!popup) {
      setStatus("error");
      setFallbackCompose({
        label: isGmail ? "Open Gmail compose directly" : "Open Outlook compose directly",
        url: composeUrl,
      });
      setFeedback(
        `Popup blocked while opening ${isGmail ? "Gmail" : "Outlook"}. Please allow popups or use the direct link below.`
      );
      return;
    }

    setFallbackCompose(null);
    setStatus("opened");
    setFeedback(
      isGmail
        ? `Gmail compose window opened for ${recipient}. Please review the pre-filled details and press Send in Gmail to deliver your message.`
        : `Outlook compose window opened for ${recipient}. Please review the pre-filled details and press Send in Outlook to deliver your message.`
    );
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const validation = validateContactForm(formData);
    if (!validation.valid) {
      setStatus("error");
      setFallbackCompose(null);
      setFeedback(validation.error ?? "Please fill in all required fields.");
      return;
    }

    if (!selectedService) {
      setStatus("error");
      setFallbackCompose(null);
      setFeedback("Please choose Send via Gmail or Send via Outlook to select your email service.");
      return;
    }

    openComposeWindow(selectedService);
  };

  return (
    <section id="contact" className="scroll-mt-24">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.45 }}
        className="glass-card w-full rounded-2xl border border-purple-500/25 p-5 sm:p-7"
      >
        <SectionHeading
          eyebrow="Let's Connect"
          title="Get in Touch"
          subtitle="I'm always open to discussing new projects, creative ideas or opportunities."
        />

        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          {/* Direct Contact Info */}
          <div className="space-y-3 lg:col-span-5">
            {emailContacts.map((contact) => {
              const isCopied = copiedField === contact.id;
              return (
                <div
                  key={contact.id}
                  className={`flex items-center justify-between gap-3 rounded-xl border ${contact.cardBorderClass} bg-[#070b1a]/85 px-4 py-3`}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${contact.iconClass}`}
                    >
                      <Mail className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                        {contact.label}
                      </p>
                      <a
                        href={`mailto:${contact.address}`}
                        className="block truncate text-sm font-medium text-cyan-300 hover:underline"
                      >
                        {contact.address}
                      </a>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleCopyEmail(contact.id, contact.address)}
                    aria-label={contact.copyAriaLabel}
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-white/10 bg-white/[0.05] px-2.5 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-cyan-400/40 hover:text-white"
                  >
                    {isCopied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              );
            })}

            <div className="flex items-center gap-3 rounded-xl border border-blue-400/20 bg-[#070b1a]/85 px-4 py-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-blue-400/30 bg-blue-500/15 text-blue-300">
                <MapPin className="h-4 w-4" />
              </span>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                  Location
                </p>
                <p className="text-sm font-medium text-slate-200">
                  {portfolioConfig.person.location}
                </p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <form onSubmit={handleSubmit} noValidate className="space-y-3 lg:col-span-7">
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="sr-only">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => updateField("name", e.target.value)}
                  placeholder="Your Name"
                  className="w-full rounded-xl border border-purple-400/20 bg-[#070A16] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 transition-colors focus:border-cyan-400/60 focus:outline-none focus:ring-1 focus:ring-cyan-400/60"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="sr-only">
                  Your Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => updateField("email", e.target.value)}
                  placeholder="Your Email"
                  className="w-full rounded-xl border border-purple-400/20 bg-[#070A16] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 transition-colors focus:border-cyan-400/60 focus:outline-none focus:ring-1 focus:ring-cyan-400/60"
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-subject" className="sr-only">
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                required
                value={formData.subject}
                onChange={(e) => updateField("subject", e.target.value)}
                placeholder="Subject"
                className="w-full rounded-xl border border-purple-400/20 bg-[#070A16] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 transition-colors focus:border-cyan-400/60 focus:outline-none focus:ring-1 focus:ring-cyan-400/60"
              />
            </div>

            <div>
              <label htmlFor="contact-message" className="sr-only">
                Your Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                value={formData.message}
                onChange={(e) => updateField("message", e.target.value)}
                placeholder="Your Message"
                className="w-full resize-y rounded-xl border border-purple-400/20 bg-[#070A16] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 transition-colors focus:border-cyan-400/60 focus:outline-none focus:ring-1 focus:ring-cyan-400/60"
              />
            </div>

            {status !== "idle" && feedback && (
              <div
                role="status"
                className={`flex items-start gap-2 rounded-xl border p-3 text-sm ${
                  status === "opened"
                    ? "border-cyan-400/30 bg-cyan-400/10 text-cyan-100"
                    : "border-rose-400/30 bg-rose-400/10 text-rose-200"
                }`}
              >
                {status === "opened" ? (
                  <ExternalLink className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" />
                ) : (
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                )}
                <div className="space-y-1">
                  <p>{feedback}</p>
                  {fallbackCompose && (
                    <a
                      href={fallbackCompose.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-cyan-300 underline underline-offset-4 hover:text-cyan-200"
                    >
                      <span>{fallbackCompose.label}</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 via-purple-600 to-blue-500 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_0_22px_rgba(124,58,237,0.4)] transition-all hover:-translate-y-0.5 hover:shadow-[0_0_28px_rgba(59,130,246,0.5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <span>Send Message</span>
                <Send className="h-4 w-4" />
              </button>

              <button
                type="button"
                aria-pressed={selectedService === "gmail"}
                onClick={() => openComposeWindow("gmail")}
                className={`inline-flex items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold backdrop-blur-md transition-all hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 sm:text-sm ${
                  selectedService === "gmail"
                    ? "border-cyan-400/70 bg-purple-500/20 text-white shadow-[0_0_20px_rgba(34,211,238,0.28)]"
                    : "border-purple-400/25 bg-[#0c1022]/80 text-slate-100 hover:border-cyan-400/50 hover:bg-white/[0.08]"
                }`}
              >
                <BrandIcon id="gmail" className="h-4 w-4 text-purple-300" />
                <span>Send via Gmail</span>
              </button>

              <button
                type="button"
                aria-pressed={selectedService === "outlook"}
                onClick={() => openComposeWindow("outlook")}
                className={`inline-flex items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold backdrop-blur-md transition-all hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 sm:text-sm ${
                  selectedService === "outlook"
                    ? "border-cyan-400/70 bg-indigo-500/20 text-white shadow-[0_0_20px_rgba(34,211,238,0.28)]"
                    : "border-indigo-400/25 bg-[#0c1022]/80 text-slate-100 hover:border-cyan-400/50 hover:bg-white/[0.08]"
                }`}
              >
                <Mail className="h-4 w-4 text-cyan-300" />
                <span>Send via Outlook</span>
              </button>
            </div>
          </form>
        </div>
      </motion.div>
    </section>
  );
}
