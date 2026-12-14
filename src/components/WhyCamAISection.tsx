"use client";

import React from "react";
import { Sparkles, Search, Bell, Smartphone, Check, Minus } from "lucide-react";
import { WHY_CAMAI } from "@/data/camaiContent";
import { Reveal, StaggerContainer, StaggerItem } from "./MotionPrimitives";

const whyIcons = {
  smarter: Sparkles,
  faster: Search,
  awareness: Bell,
  accessible: Smartphone,
} as const;

const comparisonRows = [
  {
    aspect: "Feed Monitoring",
    traditional: "Manual watching across multiple screens",
    camai: "AI-assisted continuous event analysis",
  },
  {
    aspect: "Incident Search",
    traditional: "Scrubbing through hours of recordings",
    camai: "Natural-language search via mobile chat",
  },
  {
    aspect: "Event Awareness",
    traditional: "Discovered after manual review",
    camai: "Organized logs & real-time notifications",
  },
  {
    aspect: "Team Access",
    traditional: "Tied to control room monitors",
    camai: "Accessible anywhere via mobile app",
  },
];

export function WhyCamAISection() {
  return (
    <section
      id="why-camai"
      className="py-20 lg:py-28 bg-[#F3F9FD] border-y border-[#DCECF8]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-14">
          <Reveal>
            <span className="inline-block px-3.5 py-1 rounded-full bg-white border border-[#70C9F5]/50 text-xs font-semibold tracking-wider uppercase text-[#38A9E8] mb-4">
              Why CamAI?
            </span>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#102A43] tracking-tight mb-4">
              Rethinking What Security Cameras Can Do.
            </h2>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="text-base sm:text-lg text-[#526579] leading-relaxed">
              Moving beyond passive recording to proactive, searchable, and mobile-accessible
              security intelligence.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* 4 Value Propositions */}
          <StaggerContainer className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {WHY_CAMAI.map((item) => {
              const Icon = whyIcons[item.id];
              return (
                <StaggerItem key={item.id} className="h-full">
                  <div className="group h-full p-6 rounded-2xl bg-white border border-[#DCECF8] hover:border-[#70C9F5] camai-card-shadow hover:camai-card-shadow-hover transition-all duration-300 hover:-translate-y-1">
                    <div className="w-12 h-12 rounded-xl bg-[#F3F9FD] group-hover:bg-[#38A9E8] border border-[#DCECF8] flex items-center justify-center text-[#38A9E8] group-hover:text-white mb-5 transition-colors duration-300">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-semibold text-[#102A43] mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#526579] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>

          {/* Traditional CCTV vs CamAI Comparison Card */}
          <Reveal direction="left" delay={0.2} className="lg:col-span-5">
            <div className="rounded-3xl bg-white border border-[#DCECF8] p-6 sm:p-7 camai-card-shadow">
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#F3F9FD]">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#38A9E8]">
                    System Shift
                  </p>
                  <h3 className="text-lg font-semibold text-[#102A43]">
                    Traditional CCTV vs. CamAI
                  </h3>
                </div>
              </div>

              <div className="space-y-4">
                {comparisonRows.map((row) => (
                  <div
                    key={row.aspect}
                    className="p-4 rounded-2xl bg-[#F3F9FD]/75 border border-[#DCECF8]"
                  >
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#174A70] mb-2">
                      {row.aspect}
                    </p>
                    <div className="space-y-1.5 text-xs sm:text-sm">
                      <div className="flex items-start gap-2 text-[#526579]">
                        <Minus className="w-4 h-4 text-[#526579]/70 shrink-0 mt-0.5" />
                        <span>{row.traditional}</span>
                      </div>
                      <div className="flex items-start gap-2 text-[#102A43] font-medium">
                        <Check className="w-4 h-4 text-[#38A9E8] shrink-0 mt-0.5" />
                        <span>{row.camai}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
