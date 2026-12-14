"use client";

import React from "react";
import { Compass, MapPin, ShieldCheck, Sparkles } from "lucide-react";
import { Reveal } from "./MotionPrimitives";

export function VisionSection() {
  return (
    <section id="vision" className="py-20 lg:py-28 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left: Modern Kigali & Intelligent Technology Architectural Visual */}
          <div className="lg:col-span-6 order-2 lg:order-1">
            <Reveal direction="right" delay={0.12}>
              <div className="relative rounded-3xl overflow-hidden border border-[#DCECF8] bg-[#F3F9FD] camai-card-shadow">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-gradient-to-br from-[#102A43] via-[#174A70] to-[#38A9E8]">
                  <svg
                    viewBox="0 0 800 500"
                    className="w-full h-full object-cover"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-label="Architectural illustration of modern Kigali, Rwanda with smart-city connectivity overlays"
                  >
                    <defs>
                      <linearGradient id="rwandaSky" x1="0" y1="0" x2="0" y2="500" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#F3F9FD" />
                        <stop offset="52%" stopColor="#70C9F5" stopOpacity="0.45" />
                        <stop offset="100%" stopColor="#174A70" />
                      </linearGradient>
                      <radialGradient id="domeGlow" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="#70C9F5" stopOpacity="0.7" />
                        <stop offset="100%" stopColor="#38A9E8" stopOpacity="0" />
                      </radialGradient>
                    </defs>

                    <rect width="800" height="500" fill="url(#rwandaSky)" />

                    {/* Subtle AI Connectivity Arcs in Sky */}
                    <path
                      d="M150 220 Q360 95 620 205"
                      stroke="#38A9E8"
                      strokeOpacity="0.45"
                      strokeWidth="1.5"
                      strokeDasharray="6 6"
                    />
                    <path
                      d="M235 200 Q420 125 690 230"
                      stroke="#174A70"
                      strokeOpacity="0.3"
                      strokeWidth="1.5"
                      strokeDasharray="4 6"
                    />

                    {/* Rolling Kigali Hills */}
                    <path d="M0 325 Q180 265 400 315 T800 295 L800 500 L0 500 Z" fill="#174A70" fillOpacity="0.35" />
                    <path d="M0 365 Q230 315 470 355 T800 340 L800 500 L0 500 Z" fill="#174A70" fillOpacity="0.65" />
                    <path d="M0 405 Q270 365 540 398 T800 385 L800 500 L0 500 Z" fill="#102A43" />

                    {/* Contemporary Kigali Skyline Towers */}
                    <g fill="#102A43" stroke="#70C9F5" strokeOpacity="0.35" strokeWidth="1.2">
                      <rect x="92" y="248" width="54" height="145" rx="4" />
                      <rect x="164" y="196" width="66" height="197" rx="4" fill="#174A70" />
                      <rect x="248" y="232" width="52" height="161" rx="4" />
                      <rect x="498" y="210" width="74" height="183" rx="4" fill="#174A70" />
                      <rect x="590" y="244" width="60" height="149" rx="4" />
                      <rect x="668" y="268" width="48" height="125" rx="4" />
                    </g>

                    {/* Tower Window Accent Lights */}
                    {[212, 232, 252, 272, 292].map((y) => (
                      <React.Fragment key={y}>
                        <line x1="176" y1={y} x2="218" y2={y} stroke="#70C9F5" strokeOpacity="0.55" strokeWidth="2" />
                        <line x1="512" y1={y + 10} x2="558" y2={y + 10} stroke="#70C9F5" strokeOpacity="0.5" strokeWidth="2" />
                      </React.Fragment>
                    ))}

                    {/* Iconic Kigali Convention Dome Motif */}
                    <circle cx="395" cy="340" r="95" fill="url(#domeGlow)" />
                    <path
                      d="M325 390 C325 316 465 316 465 390 Z"
                      fill="#174A70"
                      stroke="#70C9F5"
                      strokeWidth="2"
                    />
                    <path
                      d="M342 390 C342 332 448 332 448 390"
                      stroke="#70C9F5"
                      strokeOpacity="0.65"
                      strokeWidth="1.5"
                    />
                    <path
                      d="M362 390 C362 346 428 346 428 390"
                      stroke="#FFFFFF"
                      strokeOpacity="0.55"
                      strokeWidth="1.5"
                    />
                    <line x1="395" y1="334" x2="395" y2="390" stroke="#70C9F5" strokeOpacity="0.7" strokeWidth="1.5" />

                    {/* Smart Node Indicators */}
                    {[
                      { cx: 197, cy: 196 },
                      { cx: 395, cy: 334 },
                      { cx: 535, cy: 210 },
                    ].map((node, i) => (
                      <g key={i}>
                        <circle cx={node.cx} cy={node.cy} r="9" fill="#70C9F5" fillOpacity="0.3" />
                        <circle cx={node.cx} cy={node.cy} r="4" fill="#FFFFFF" stroke="#38A9E8" strokeWidth="2" />
                      </g>
                    ))}
                  </svg>

                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#102A43]/75 via-transparent to-transparent pointer-events-none"
                  />

                  <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-3">
                    <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/95 backdrop-blur-sm text-[#102A43] text-xs font-semibold shadow-sm">
                      <MapPin className="w-4 h-4 text-[#38A9E8]" />
                      <span>Built in Kigali, Rwanda</span>
                    </div>
                    <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#102A43]/85 backdrop-blur-sm border border-[#70C9F5]/40 text-white text-xs font-medium">
                      <ShieldCheck className="w-4 h-4 text-[#70C9F5]" />
                      <span>Smart Urban &amp; Institutional Security</span>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right: Vision Narrative */}
          <div className="lg:col-span-6 order-1 lg:order-2">
            <Reveal>
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#F3F9FD] border border-[#DCECF8] text-xs font-semibold tracking-wider uppercase text-[#38A9E8] mb-4">
                <Compass className="w-3.5 h-3.5" />
                Our Vision
              </span>
            </Reveal>

            <Reveal delay={0.08}>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#102A43] tracking-tight leading-tight mb-5">
                Building a Safer, Smarter Rwanda.
              </h2>
            </Reveal>

            <Reveal delay={0.14}>
              <p className="text-base sm:text-lg text-[#526579] leading-relaxed mb-6">
                We envision a Rwanda where intelligent technology helps create safer
                environments. By transforming traditional surveillance into AI-powered
                security, CamAI aims to empower security teams with better
                information, faster insights, and more efficient monitoring.
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="p-6 rounded-2xl bg-[#F3F9FD] border border-[#DCECF8]">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-white border border-[#70C9F5]/40 flex items-center justify-center text-[#38A9E8] shrink-0">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <p className="text-sm sm:text-base text-[#102A43] leading-relaxed font-medium">
                    From urban centers to universities, businesses, and public
                    institutions, we believe intelligent security can help shape a
                    safer and more connected future.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
