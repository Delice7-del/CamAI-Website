"use client";

import React from "react";
import { Building2, Landmark, Shield, CheckCircle2 } from "lucide-react";
import { WHO_WE_SERVE } from "@/data/camaiContent";
import { Reveal, StaggerContainer, StaggerItem } from "./MotionPrimitives";

const sectorIcons = {
  government: Landmark,
  security: Shield,
  institutions: Building2,
} as const;

export function WhoWeServeSection() {
  return (
    <section id="who-we-serve" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-14">
          <Reveal>
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#F3F9FD] border border-[#DCECF8] text-xs font-semibold tracking-wider uppercase text-[#38A9E8] mb-4">
              Who We Serve
            </span>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#102A43] tracking-tight mb-4">
              Intelligent Protection Across Different Environments.
            </h2>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="text-base sm:text-lg text-[#526579] leading-relaxed">
              CamAI is designed for organizations that require smarter surveillance,
              improved situational awareness, and more efficient security operations.
            </p>
          </Reveal>
        </div>

        <StaggerContainer className="grid grid-cols-1 lg:grid-cols-3 gap-7">
          {WHO_WE_SERVE.map((sector) => {
            const Icon = sectorIcons[sector.id];
            return (
              <StaggerItem key={sector.id} className="h-full">
                <div className="group h-full flex flex-col justify-between rounded-3xl bg-white border border-[#DCECF8] hover:border-[#70C9F5] overflow-hidden camai-card-shadow hover:camai-card-shadow-hover transition-all duration-300 hover:-translate-y-1.5">
                  {/* Top Visual Header */}
                  <div className="relative p-7 pb-6 bg-gradient-to-br from-[#F3F9FD] to-white border-b border-[#DCECF8]">
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-14 h-14 rounded-2xl bg-[#102A43] group-hover:bg-[#38A9E8] text-[#70C9F5] group-hover:text-white flex items-center justify-center transition-colors duration-300 shadow-sm">
                        <Icon className="w-7 h-7" />
                      </div>
                      <span className="text-[11px] font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-white border border-[#DCECF8] text-[#174A70]">
                        Target Sector
                      </span>
                    </div>
                    <h3 className="text-xl font-semibold text-[#102A43] mb-2">
                      {sector.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#526579] leading-relaxed">
                      {sector.description}
                    </p>
                  </div>

                  {/* Operational Focus Points */}
                  <div className="p-7 pt-5 bg-white space-y-3">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#38A9E8]">
                      Key Application Areas
                    </p>
                    <ul className="space-y-2.5">
                      {sector.focusPoints.map((point) => (
                        <li key={point} className="flex items-center gap-2.5 text-sm text-[#102A43]">
                          <CheckCircle2 className="w-4 h-4 text-[#38A9E8] shrink-0" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
