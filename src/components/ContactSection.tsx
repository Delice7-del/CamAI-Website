"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Copy,
  Mail,
  MapPin,
  Phone,
  Send,
  Info,
} from "lucide-react";
import { CONTACT_INFO } from "@/data/camaiContent";
import { Reveal } from "./MotionPrimitives";

export function ContactSection() {
  const shouldReduceMotion = useReducedMotion();
  const [name, setName] = useState("");
  const [organization, setOrganization] = useState("");
  const [email, setEmail] = useState("");
  const [interest, setInterest] = useState("Investor Inquiry");
  const [message, setMessage] = useState("");
  const [preparedDraft, setPreparedDraft] = useState(false);
  const [copied, setCopied] = useState(false);

  const buildMailtoLink = () => {
    const subject = encodeURIComponent(`CamAI ${interest} — ${organization || name || "Website Inquiry"}`);
    const body = encodeURIComponent(
      `Hello CamAI Team,\n\nName: ${name || "Not provided"}\nOrganization: ${organization || "Not provided"}\nEmail: ${email || "Not provided"}\nInquiry Type: ${interest}\n\nMessage:\n${message || "I would like to learn more about CamAI and request a demonstration."}\n`
    );
    return `mailto:${CONTACT_INFO.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPreparedDraft(true);
    setCopied(false);
  };

  const handleCopyDetails = async () => {
    const text = `CamAI Inquiry (${interest})\nName: ${name}\nOrganization: ${organization}\nEmail: ${email}\nMessage: ${message}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-20 lg:py-28 relative overflow-hidden bg-gradient-to-br from-[#102A43] via-[#174A70] to-[#102A43] text-white"
    >
      {/* Subtle Animated Blue Gradient & Floating Tech Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <motion.div
          animate={
            shouldReduceMotion
              ? undefined
              : { scale: [1, 1.12, 1], opacity: [0.22, 0.36, 0.22] }
          }
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-32 left-1/4 w-[520px] h-[520px] rounded-full bg-radial from-[#70C9F5]/30 via-[#38A9E8]/10 to-transparent blur-3xl"
        />
        <div className="absolute inset-0 bg-camai-grid opacity-20" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Investor & Partner CTA + Direct Contact Channels */}
          <div className="lg:col-span-6">
            <Reveal>
              <span className="inline-block px-3.5 py-1 rounded-full bg-white/10 border border-[#70C9F5]/40 text-xs font-semibold tracking-wider uppercase text-[#70C9F5] mb-5">
                Partner &amp; Invest
              </span>
            </Reveal>

            <Reveal delay={0.08}>
              <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-white tracking-tight leading-tight mb-4">
                Let&apos;s Build the Future of Intelligent Security.
              </h2>
            </Reveal>

            <Reveal delay={0.12}>
              <p className="text-lg font-medium text-[#70C9F5] mb-3">
                Security Is Evolving. Be Part of What&apos;s Next.
              </p>
              <p className="text-base sm:text-lg text-white/85 leading-relaxed mb-8">
                Interested in discovering what CamAI can do for your organization?
                Discover how CamAI is transforming traditional surveillance into
                intelligent protection. We would love to connect with investors,
                potential partners, and organizations interested in smarter security
                solutions.
              </p>
            </Reveal>

            {/* Primary Action Buttons */}
            <Reveal delay={0.18}>
              <div className="flex flex-wrap items-center gap-4 mb-10">
                <a
                  href="#demo-form-name"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById("demo-form-name")?.focus();
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#38A9E8] hover:bg-[#70C9F5] hover:text-[#102A43] text-white font-medium text-base shadow-[0_12px_28px_-8px_rgba(56,169,232,0.55)] transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  Request a Demo
                  <ArrowRight className="w-4 h-4" />
                </a>

                <a
                  href={CONTACT_INFO.emailHref}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/25 text-white font-medium text-base transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#70C9F5]"
                >
                  <Mail className="w-4 h-4 text-[#70C9F5]" />
                  Contact Our Team
                </a>
              </div>
            </Reveal>

            {/* Direct Contact Info Cards */}
            <Reveal delay={0.24}>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="group p-4 rounded-2xl bg-white/8 hover:bg-white/14 border border-white/15 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#70C9F5]"
                >
                  <Phone className="w-5 h-5 text-[#70C9F5] mb-2" />
                  <p className="text-xs text-white/70">Phone</p>
                  <p className="text-sm font-medium text-white group-hover:text-[#70C9F5] transition-colors mt-0.5">
                    {CONTACT_INFO.phoneDisplay}
                  </p>
                </a>

                <a
                  href={CONTACT_INFO.emailHref}
                  className="group p-4 rounded-2xl bg-white/8 hover:bg-white/14 border border-white/15 transition-colors sm:col-span-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#70C9F5]"
                >
                  <Mail className="w-5 h-5 text-[#70C9F5] mb-2" />
                  <p className="text-xs text-white/70">Email</p>
                  <p className="text-sm font-medium text-white group-hover:text-[#70C9F5] transition-colors mt-0.5 break-all">
                    {CONTACT_INFO.email}
                  </p>
                </a>

                <div className="p-4 rounded-2xl bg-white/8 border border-white/15 sm:col-span-3 flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-[#70C9F5] shrink-0" />
                  <div>
                    <p className="text-xs text-white/70">Location</p>
                    <p className="text-sm font-medium text-white">
                      {CONTACT_INFO.location}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Demo & Partnership Request Form */}
          <div className="lg:col-span-6">
            <Reveal direction="left" delay={0.16}>
              <div className="rounded-3xl bg-white text-[#102A43] p-6 sm:p-8 shadow-[0_28px_56px_-14px_rgba(6,18,30,0.45)] border border-[#DCECF8]">
                <div className="mb-6">
                  <h3 className="text-2xl font-bold text-[#102A43] mb-1.5">
                    Request a Demo or Connect
                  </h3>
                  <p className="text-sm text-[#526579]">
                    Share your details below to prepare a direct inquiry with our team
                    in Kigali.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="demo-form-name"
                        className="block text-xs font-semibold text-[#102A43] mb-1.5"
                      >
                        Full Name *
                      </label>
                      <input
                        id="demo-form-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your full name"
                        className="w-full px-4 py-2.5 rounded-xl bg-[#F3F9FD] border border-[#DCECF8] text-sm text-[#102A43] placeholder:text-[#526579]/60 focus:outline-none focus:border-[#38A9E8] focus:bg-white transition-colors"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="demo-form-org"
                        className="block text-xs font-semibold text-[#102A43] mb-1.5"
                      >
                        Organization / Firm
                      </label>
                      <input
                        id="demo-form-org"
                        type="text"
                        value={organization}
                        onChange={(e) => setOrganization(e.target.value)}
                        placeholder="Company or institution"
                        className="w-full px-4 py-2.5 rounded-xl bg-[#F3F9FD] border border-[#DCECF8] text-sm text-[#102A43] placeholder:text-[#526579]/60 focus:outline-none focus:border-[#38A9E8] focus:bg-white transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="demo-form-email"
                        className="block text-xs font-semibold text-[#102A43] mb-1.5"
                      >
                        Work Email *
                      </label>
                      <input
                        id="demo-form-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@organization.com"
                        className="w-full px-4 py-2.5 rounded-xl bg-[#F3F9FD] border border-[#DCECF8] text-sm text-[#102A43] placeholder:text-[#526579]/60 focus:outline-none focus:border-[#38A9E8] focus:bg-white transition-colors"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="demo-form-interest"
                        className="block text-xs font-semibold text-[#102A43] mb-1.5"
                      >
                        Inquiry Focus
                      </label>
                      <select
                        id="demo-form-interest"
                        value={interest}
                        onChange={(e) => setInterest(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl bg-[#F3F9FD] border border-[#DCECF8] text-sm text-[#102A43] focus:outline-none focus:border-[#38A9E8] focus:bg-white transition-colors"
                      >
                        <option value="Investor Inquiry">Investor Inquiry</option>
                        <option value="Product Demo">Product Demo</option>
                        <option value="Strategic Partnership">Strategic Partnership</option>
                        <option value="Security Deployment">Security Deployment</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="demo-form-message"
                      className="block text-xs font-semibold text-[#102A43] mb-1.5"
                    >
                      Project or Partnership Notes *
                    </label>
                    <textarea
                      id="demo-form-message"
                      rows={3}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us about your security goals, organization, or investment interest..."
                      className="w-full px-4 py-2.5 rounded-xl bg-[#F3F9FD] border border-[#DCECF8] text-sm text-[#102A43] placeholder:text-[#526579]/60 focus:outline-none focus:border-[#38A9E8] focus:bg-white transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#38A9E8] hover:bg-[#174A70] text-white font-medium text-base shadow-[0_10px_24px_-8px_rgba(56,169,232,0.5)] transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#102A43]"
                  >
                    <Send className="w-4 h-4" />
                    Prepare Demo Inquiry
                  </button>
                </form>

                {/* Honest Client-Side Feedback (No Fake Delivery) */}
                {preparedDraft && (
                  <div
                    role="status"
                    className="mt-5 p-4 rounded-2xl bg-[#F3F9FD] border border-[#70C9F5] space-y-3"
                  >
                    <div className="flex items-start gap-2.5">
                      <Info className="w-5 h-5 text-[#38A9E8] shrink-0 mt-0.5" />
                      <div className="text-xs sm:text-sm text-[#102A43]">
                        <p className="font-semibold">
                          Your inquiry draft is ready — no backend server is connected on this static preview.
                        </p>
                        <p className="text-[#526579] mt-1">
                          To send your request directly to our team, open the pre-filled email draft
                          or copy your message details below.
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2.5">
                      <a
                        href={buildMailtoLink()}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#102A43] hover:bg-[#174A70] text-white text-xs sm:text-sm font-medium transition-colors"
                      >
                        <Mail className="w-4 h-4 text-[#70C9F5]" />
                        Open Pre-Filled Email Draft
                      </a>

                      <button
                        type="button"
                        onClick={handleCopyDetails}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white hover:bg-[#DCECF8]/40 border border-[#DCECF8] text-[#102A43] text-xs sm:text-sm font-medium transition-colors"
                      >
                        {copied ? (
                          <>
                            <CheckCircle2 className="w-4 h-4 text-[#38A9E8]" />
                            Copied Details
                          </>
                        ) : (
                          <>
                            <Copy className="w-4 h-4 text-[#38A9E8]" />
                            Copy Inquiry Text
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
