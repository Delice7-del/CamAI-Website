"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Bell,
  Camera,
  CheckCircle2,
  Play,
  Scan,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from "lucide-react";

const headlineWordsLine1 = ["See", "Beyond", "Surveillance."];
const headlineWordsLine2 = ["Experience", "Intelligent", "Security."];

export function HeroSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="relative pt-28 pb-20 lg:pt-36 lg:pb-28 overflow-hidden bg-gradient-to-b from-[#F3F9FD] via-white to-white"
    >
      {/* Soft Animated Light-Blue Ambient Backdrop */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="absolute inset-0 bg-camai-grid opacity-70" />
        <motion.div
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  scale: [1, 1.08, 1],
                  opacity: [0.35, 0.5, 0.35],
                }
          }
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-32 -right-24 w-[580px] h-[580px] rounded-full bg-radial from-[#70C9F5]/35 via-[#38A9E8]/10 to-transparent blur-3xl"
        />
        <motion.div
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  scale: [1, 1.1, 1],
                  opacity: [0.25, 0.4, 0.25],
                }
          }
          transition={{ duration: 11, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
          className="absolute top-1/3 -left-32 w-[460px] h-[460px] rounded-full bg-radial from-[#70C9F5]/30 via-[#38A9E8]/5 to-transparent blur-3xl"
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Messaging & CTAs */}
          <div className="lg:col-span-6 text-left">
            <motion.div
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#70C9F5]/50 shadow-sm mb-6"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-camai-pulse-ring absolute inline-flex h-full w-full rounded-full bg-[#38A9E8]" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#38A9E8]" />
              </span>
              <span className="text-xs font-semibold tracking-[0.12em] uppercase text-[#174A70]">
                AI-POWERED INTELLIGENT SECURITY
              </span>
            </motion.div>

            {/* Word-by-word Cinematic Headline Reveal */}
            <h1 className="text-4xl sm:text-5xl xl:text-[3.45rem] font-bold text-[#102A43] tracking-tight leading-[1.12] mb-6">
              <span className="block">
                {headlineWordsLine1.map((word, idx) => (
                  <motion.span
                    key={word}
                    initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.45,
                      delay: shouldReduceMotion ? 0 : 0.1 + idx * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="inline-block mr-[0.26em]"
                  >
                    {word}
                  </motion.span>
                ))}
              </span>
              <span className="block mt-1">
                {headlineWordsLine2.map((word, idx) => (
                  <motion.span
                    key={word}
                    initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.48,
                      delay: shouldReduceMotion ? 0 : 0.36 + idx * 0.09,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`inline-block mr-[0.26em] ${
                      idx >= 1
                        ? "bg-gradient-to-r from-[#174A70] via-[#38A9E8] to-[#38A9E8] bg-clip-text text-transparent"
                        : ""
                    }`}
                  >
                    {word}
                  </motion.span>
                ))}
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="text-base sm:text-lg text-[#526579] leading-relaxed max-w-xl mb-8"
            >
              CamAI transforms traditional CCTV surveillance into intelligent,
              AI-powered security. Detect incidents in real time, recognize
              people and objects, track events, and interact with your security
              system through a simple mobile application.
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.68, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center gap-4"
            >
              <a
                href="#about"
                className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#38A9E8] hover:bg-[#174A70] text-white font-medium text-base shadow-[0_12px_28px_-8px_rgba(56,169,232,0.55)] hover:shadow-[0_16px_32px_-8px_rgba(23,74,112,0.45)] transition-all duration-250 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#102A43]"
              >
                Explore CamAI
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>

              <a
                href="#how-it-works"
                className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-white hover:bg-[#F3F9FD] text-[#102A43] border border-[#DCECF8] hover:border-[#70C9F5] font-medium text-base shadow-sm transition-all duration-250 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38A9E8]"
              >
                <span className="w-6 h-6 rounded-full bg-[#F3F9FD] group-hover:bg-[#70C9F5]/25 flex items-center justify-center text-[#38A9E8] transition-colors">
                  <Play className="w-3 h-3 fill-current ml-0.5" />
                </span>
                How It Works
              </a>
            </motion.div>

            {/* Ecosystem Pillars Strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.85 }}
              className="mt-10 pt-8 border-t border-[#DCECF8] grid grid-cols-3 gap-4 max-w-lg"
            >
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#F3F9FD] border border-[#DCECF8] flex items-center justify-center text-[#38A9E8] shrink-0">
                  <Camera className="w-4 h-4" />
                </div>
                <span className="text-xs sm:text-sm font-medium text-[#102A43] leading-tight">
                  AI Camera Feeds
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#F3F9FD] border border-[#DCECF8] flex items-center justify-center text-[#38A9E8] shrink-0">
                  <Scan className="w-4 h-4" />
                </div>
                <span className="text-xs sm:text-sm font-medium text-[#102A43] leading-tight">
                  Object & Face AI
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#F3F9FD] border border-[#DCECF8] flex items-center justify-center text-[#38A9E8] shrink-0">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <span className="text-xs sm:text-sm font-medium text-[#102A43] leading-tight">
                  Mobile Chat Control
                </span>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Sophisticated CamAI Ecosystem Visual */}
          <motion.div
            initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.96, y: shouldReduceMotion ? 0 : 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 relative"
          >
            <div className="relative mx-auto max-w-[580px]">
              {/* Main AI Surveillance Viewport Frame */}
              <div className="relative rounded-3xl bg-white border border-[#DCECF8] p-3 sm:p-4 camai-card-shadow">
                {/* Camera Top Telemetry Bar */}
                <div className="flex items-center justify-between px-3 py-2 mb-3 rounded-xl bg-[#F3F9FD] border border-[#DCECF8]">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#38A9E8] animate-pulse" />
                    <span className="text-xs font-semibold text-[#102A43] tracking-wide">
                      CAM-01 · MAIN ENTRANCE
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-[11px] font-medium text-[#174A70]">
                    <span className="px-2 py-0.5 rounded-md bg-white border border-[#70C9F5]/40">
                      AI Vision Active
                    </span>
                  </div>
                </div>

                {/* Stylized Camera Scene + Detection Bounding Boxes + Scanning Line */}
                <div className="relative h-[300px] sm:h-[340px] rounded-2xl overflow-hidden bg-gradient-to-br from-[#102A43] via-[#174A70] to-[#102A43] border border-[#174A70]">
                  {/* Architectural Lobby Perspective SVG */}
                  <svg
                    viewBox="0 0 600 360"
                    className="w-full h-full object-cover opacity-90"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    {/* Perspective floor & architectural glass */}
                    <defs>
                      <linearGradient id="floorGrad" x1="0" y1="220" x2="0" y2="360" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#174A70" stopOpacity="0.6" />
                        <stop offset="100%" stopColor="#0C2034" stopOpacity="0.95" />
                      </linearGradient>
                      <linearGradient id="glassGrad" x1="0" y1="30" x2="600" y2="230" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#38A9E8" stopOpacity="0.22" />
                        <stop offset="50%" stopColor="#70C9F5" stopOpacity="0.1" />
                        <stop offset="100%" stopColor="#174A70" stopOpacity="0.3" />
                      </linearGradient>
                    </defs>
                    <rect width="600" height="230" fill="url(#glassGrad)" />
                    <path d="M0 230L600 230L600 360L0 360Z" fill="url(#floorGrad)" />
                    {/* Architectural Columns & Glass Panels */}
                    <line x1="120" y1="0" x2="120" y2="230" stroke="#70C9F5" strokeOpacity="0.2" strokeWidth="2" />
                    <line x1="270" y1="0" x2="270" y2="230" stroke="#70C9F5" strokeOpacity="0.2" strokeWidth="2" />
                    <line x1="440" y1="0" x2="440" y2="230" stroke="#70C9F5" strokeOpacity="0.2" strokeWidth="2" />
                    <line x1="0" y1="230" x2="600" y2="230" stroke="#70C9F5" strokeOpacity="0.35" strokeWidth="1.5" />
                    {/* Perspective floor grid lines */}
                    <line x1="300" y1="230" x2="60" y2="360" stroke="#70C9F5" strokeOpacity="0.12" />
                    <line x1="300" y1="230" x2="210" y2="360" stroke="#70C9F5" strokeOpacity="0.12" />
                    <line x1="300" y1="230" x2="390" y2="360" stroke="#70C9F5" strokeOpacity="0.12" />
                    <line x1="300" y1="230" x2="540" y2="360" stroke="#70C9F5" strokeOpacity="0.12" />
                    {/* Modern Security Camera Icon mounted top-left */}
                    <g transform="translate(26, 22)">
                      <rect x="0" y="10" width="44" height="22" rx="6" fill="#FFFFFF" fillOpacity="0.15" stroke="#70C9F5" strokeWidth="1.5" />
                      <circle cx="34" cy="21" r="6" fill="#38A9E8" fillOpacity="0.5" stroke="#70C9F5" strokeWidth="1.5" />
                      <circle cx="34" cy="21" r="2.2" fill="#FFFFFF" />
                    </g>
                    {/* Person Silhouette 1 (walking center-left) */}
                    <g transform="translate(152, 130)">
                      <circle cx="24" cy="18" r="11" fill="#70C9F5" fillOpacity="0.7" />
                      <path
                        d="M8 42C8 35 15 31 24 31C33 31 40 35 40 42L44 82L34 84L31 124H17L14 84L4 82L8 42Z"
                        fill="#70C9F5"
                        fillOpacity="0.48"
                      />
                    </g>
                    {/* Object / Briefcase Silhouette near Person 1 */}
                    <rect x="204" y="218" width="24" height="18" rx="3" fill="#38A9E8" fillOpacity="0.55" stroke="#70C9F5" strokeOpacity="0.6" />
                    {/* Person Silhouette 2 (background right) */}
                    <g transform="translate(362, 150) scale(0.84)">
                      <circle cx="24" cy="18" r="11" fill="#FFFFFF" fillOpacity="0.45" />
                      <path
                        d="M8 42C8 35 15 31 24 31C33 31 40 35 40 42L44 82L34 84L31 124H17L14 84L4 82L8 42Z"
                        fill="#FFFFFF"
                        fillOpacity="0.3"
                      />
                    </g>
                  </svg>

                  {/* Animated Scanning Sweep Line */}
                  <div
                    aria-hidden="true"
                    className="animate-camai-scan absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-transparent via-[#70C9F5]/35 to-transparent border-b border-[#70C9F5]/80 pointer-events-none"
                  />

                  {/* Animated AI Detection Bounding Box 1: Person */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: 0.7 }}
                    className="absolute left-[23%] top-[33%] w-[16%] h-[42%] border-2 border-[#70C9F5] rounded-md bg-[#70C9F5]/10"
                  >
                    <span className="absolute -top-6 left-0 px-2 py-0.5 rounded bg-[#38A9E8] text-white text-[10px] font-semibold whitespace-nowrap shadow">
                      Person · 98%
                    </span>
                    <span className="absolute -top-1 -left-1 w-2 h-2 border-t-2 border-l-2 border-white" />
                    <span className="absolute -bottom-1 -right-1 w-2 h-2 border-b-2 border-r-2 border-white" />
                  </motion.div>

                  {/* Animated AI Detection Bounding Box 2: Object */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: 0.95 }}
                    className="absolute left-[33%] top-[59%] w-[9%] h-[11%] border border-dashed border-[#70C9F5] rounded bg-[#38A9E8]/15"
                  >
                    <span className="absolute -bottom-5 left-0 px-1.5 py-0.5 rounded bg-[#102A43]/90 border border-[#70C9F5]/40 text-[#70C9F5] text-[9px] font-medium whitespace-nowrap">
                      Bag
                    </span>
                  </motion.div>

                  {/* Animated AI Detection Bounding Box 3: Staff */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: 1.15 }}
                    className="absolute left-[58%] top-[39%] w-[13%] h-[34%] border border-[#70C9F5]/80 rounded-md bg-white/5"
                  >
                    <span className="absolute -top-6 left-0 px-2 py-0.5 rounded bg-[#102A43]/90 border border-[#70C9F5]/60 text-white text-[10px] font-medium whitespace-nowrap">
                      Verified Staff
                    </span>
                  </motion.div>

                  {/* Top-Right CCTV Lens Badge */}
                  <div className="absolute top-3 right-3 px-2.5 py-1 rounded-lg bg-[#102A43]/80 backdrop-blur-sm border border-[#70C9F5]/30 flex items-center gap-1.5">
                    <Camera className="w-3.5 h-3.5 text-[#70C9F5]" />
                    <span className="text-[11px] font-medium text-white">AI Edge Feed</span>
                  </div>

                  {/* Bottom Telemetry Strip */}
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-[#102A43]/80 backdrop-blur-md border border-[#70C9F5]/25 text-white text-[11px]">
                    <span className="flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-[#70C9F5]" />
                      Real-time event indexing active
                    </span>
                    <span className="text-[#70C9F5] font-medium">2 Subjects Tracked</span>
                  </div>
                </div>
              </div>

              {/* Floating Notification Card (Top-Left Overlap) */}
              <motion.div
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.9 }}
                className="hidden sm:flex items-center gap-3 absolute -left-6 top-16 px-3.5 py-2.5 rounded-2xl bg-white border border-[#DCECF8] shadow-[0_14px_30px_-8px_rgba(16,42,67,0.16)] max-w-[225px]"
              >
                <div className="w-9 h-9 rounded-xl bg-[#F3F9FD] border border-[#70C9F5]/40 flex items-center justify-center text-[#38A9E8] shrink-0">
                  <Bell className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#102A43]">Event Logged</p>
                  <p className="text-[11px] text-[#526579] leading-snug">
                    Visitor entered Gate A · 09:42
                  </p>
                </div>
              </motion.div>

              {/* Floating Smartphone CamAI Chat Mockup (Bottom-Right Overlap) */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 1.0 }}
                className="animate-camai-float mt-5 sm:mt-0 sm:absolute sm:-right-5 sm:-bottom-10 w-full sm:w-[235px] rounded-[24px] bg-[#102A43] p-2 shadow-[0_24px_48px_-12px_rgba(16,42,67,0.35)] border border-[#174A70]"
              >
                <div className="rounded-[18px] bg-white overflow-hidden">
                  {/* Phone Notch Header */}
                  <div className="bg-[#102A43] text-white px-3.5 py-2.5 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#70C9F5]" />
                      <span className="text-xs font-semibold tracking-tight">CamAI Mobile</span>
                    </div>
                    <span className="text-[10px] text-[#70C9F5]">Preview</span>
                  </div>

                  {/* Mini Chat Exchange */}
                  <div className="p-3 space-y-2.5 bg-[#F3F9FD]/60">
                    <div className="ml-auto max-w-[85%] rounded-xl rounded-tr-sm bg-[#38A9E8] text-white px-2.5 py-1.5 text-[11px] font-medium">
                      Who entered Gate A?
                    </div>
                    <div className="mr-auto max-w-[92%] rounded-xl rounded-tl-sm bg-white border border-[#DCECF8] px-2.5 py-2 text-[11px] text-[#102A43] shadow-xs">
                      <div className="flex items-center gap-1.5 text-[#38A9E8] font-semibold mb-1">
                        <UserCheck className="w-3.5 h-3.5" />
                        <span>Summary Ready</span>
                      </div>
                      <p className="text-[#526579] leading-snug">
                        1 verified staff &amp; 1 visitor logged at 09:42.
                      </p>
                      <div className="mt-1.5 flex items-center gap-1 text-[10px] font-medium text-[#174A70]">
                        <CheckCircle2 className="w-3 h-3 text-[#38A9E8]" />
                        <span>Clip #14 attached</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
