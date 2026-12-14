"use client";

import React from "react";
import { EyeOff, Clock, DatabaseZap, Monitor } from "lucide-react";
import { PROBLEM_CARDS, PROBLEM_STATS } from "@/data/camaiContent";
import { AnimatedCounter, Reveal, StaggerContainer, StaggerItem } from "./MotionPrimitives";

const problemIcons = {
  attention: EyeOff,
  fatigue: Clock,
  volume: DatabaseZap,
} as const;

export function ProblemSection() {
  return (
    <section id="problem" className="py-20 lg:py-28 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-14">
          <Reveal>
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#F3F9FD] border border-[#DCECF8] text-xs font-semibold tracking-wider uppercase text-[#38A9E8] mb-4">
              The Challenge
            </span>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#102A43] tracking-tight mb-4">
              Traditional Surveillance Has Its Limits.
            </h2>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="text-base sm:text-lg text-[#526579] leading-relaxed">
              Security teams generate enormous amounts of video footage, but manually
              monitoring every camera and reviewing every incident is increasingly
              difficult.
            </p>
          </Reveal>
        </div>

        {/* Animated Contextual Statistics Bar */}
        <Reveal delay={0.18} className="mb-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {PROBLEM_STATS.map((stat, idx) => (
              <div
                key={stat.label}
                className="flex items-start gap-4 p-6 rounded-2xl bg-[#F3F9FD] border border-[#DCECF8] camai-card-shadow"
              >
                <div className="w-12 h-12 rounded-xl bg-white border border-[#70C9F5]/40 flex items-center justify-center text-[#38A9E8] shrink-0">
                  {idx === 0 ? (
                    <Monitor className="w-6 h-6" />
                  ) : (
                    <Clock className="w-6 h-6" />
                  )}
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-bold text-[#102A43] tracking-tight">
                    <AnimatedCounter
                      target={stat.value}
                      prefix={stat.prefix}
                      suffix={stat.suffix}
                    />
                  </div>
                  <p className="text-sm font-semibold text-[#174A70] mt-0.5">
                    {stat.label}
                  </p>
                  <p className="text-xs sm:text-sm text-[#526579] mt-1 leading-relaxed">
                    {stat.context}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Three Problem Cards */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {PROBLEM_CARDS.map((card) => {
            const Icon = problemIcons[card.id];
            return (
              <StaggerItem key={card.id} className="h-full">
                <div className="group h-full flex flex-col justify-between p-7 rounded-2xl bg-white border border-[#DCECF8] hover:border-[#70C9F5] camai-card-shadow hover:camai-card-shadow-hover transition-all duration-300 hover:-translate-y-1.5">
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-13 h-13 rounded-2xl bg-[#F3F9FD] group-hover:bg-[#38A9E8] border border-[#DCECF8] group-hover:border-[#38A9E8] flex items-center justify-center text-[#38A9E8] group-hover:text-white transition-all duration-300">
                        <Icon className="w-6 h-6 transition-transform duration-300 group-hover:scale-110" />
                      </div>
                      <span className="text-xs font-medium px-3 py-1 rounded-full bg-[#F3F9FD] text-[#174A70] border border-[#DCECF8]">
                        {card.metric}
                      </span>
                    </div>

                    <h3 className="text-xl font-semibold text-[#102A43] mb-3">
                      {card.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#526579] leading-relaxed">
                      {card.description}
                    </p>
                  </div>

                  {/* Subtle bottom indicator bar */}
                  <div className="mt-6 pt-4 border-t border-[#F3F9FD] flex items-center gap-2 text-xs font-medium text-[#38A9E8]">
                    <span className="h-1.5 w-8 rounded-full bg-[#70C9F5]/60 group-hover:w-14 group-hover:bg-[#38A9E8] transition-all duration-300" />
                    <span>Operational bottleneck</span>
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
