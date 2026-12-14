"use client";

import React from "react";
import {
  ShieldAlert,
  UserCheck,
  Box,
  GitCommitHorizontal,
  MessageSquare,
  BellRing,
} from "lucide-react";
import { SERVICES_FEATURES } from "@/data/camaiContent";
import { Reveal, StaggerContainer, StaggerItem } from "./MotionPrimitives";

const serviceIcons = {
  "threat-detection": ShieldAlert,
  "face-recognition": UserCheck,
  "object-detection": Box,
  "event-tracking": GitCommitHorizontal,
  "ai-chat": MessageSquare,
  alerts: BellRing,
} as const;

export function ServicesSection() {
  return (
    <section id="services" className="py-20 lg:py-28 bg-[#F3F9FD] border-y border-[#DCECF8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="max-w-3xl mx-auto text-center mb-14">
          <Reveal>
            <span className="inline-block px-3.5 py-1 rounded-full bg-white border border-[#70C9F5]/50 text-xs font-semibold tracking-wider uppercase text-[#38A9E8] mb-4">
              Our Services &amp; Features
            </span>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#102A43] tracking-tight mb-4">
              Intelligent Security. Simplified.
            </h2>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="text-base sm:text-lg text-[#526579] leading-relaxed">
              Six core AI capabilities designed to turn passive camera feeds into an
              organized, responsive security ecosystem.
            </p>
          </Reveal>
        </div>

        {/* 6-Card Grid */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {SERVICES_FEATURES.map((feature) => {
            const Icon = serviceIcons[feature.id];
            return (
              <StaggerItem key={feature.id} className="h-full">
                <article className="group relative h-full flex flex-col justify-between p-7 rounded-2xl bg-white border border-[#DCECF8] hover:border-[#70C9F5] camai-card-shadow hover:camai-card-shadow-hover transition-all duration-300 hover:-translate-y-1.5 overflow-hidden">
                  {/* Soft Blue Gradient Reveal on Hover */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-br from-[#F3F9FD]/90 via-transparent to-[#70C9F5]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                  />

                  <div className="relative z-10">
                    <div className="flex items-center justify-between gap-3 mb-6">
                      <div className="w-13 h-13 rounded-2xl bg-[#F3F9FD] group-hover:bg-[#38A9E8] border border-[#DCECF8] group-hover:border-[#38A9E8] flex items-center justify-center text-[#38A9E8] group-hover:text-white transition-all duration-300 shadow-xs">
                        <Icon className="w-6 h-6 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3" />
                      </div>
                      <span className="text-xs font-medium px-3 py-1 rounded-full bg-[#F3F9FD] group-hover:bg-white text-[#174A70] border border-[#DCECF8] transition-colors">
                        {feature.tag}
                      </span>
                    </div>

                    <h3 className="text-xl font-semibold text-[#102A43] mb-3 group-hover:text-[#174A70] transition-colors">
                      {feature.title}
                    </h3>

                    <p className="text-sm sm:text-base text-[#526579] leading-relaxed">
                      {feature.description}
                    </p>
                  </div>

                  <div className="relative z-10 mt-6 pt-4 border-t border-[#F3F9FD] flex items-center justify-between text-xs font-medium text-[#38A9E8]">
                    <span>CamAI Core Module</span>
                    <span className="h-1.5 w-6 rounded-full bg-[#70C9F5]/60 group-hover:w-12 group-hover:bg-[#38A9E8] transition-all duration-300" />
                  </div>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
