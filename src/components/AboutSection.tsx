"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Cpu, MessageSquareText, Radar, Camera, Smartphone, Database, ArrowRight } from "lucide-react";
import { INTRO_CAPABILITIES } from "@/data/camaiContent";
import { Reveal, StaggerContainer, StaggerItem } from "./MotionPrimitives";

const capabilityIcons = {
  detection: Radar,
  recognition: Cpu,
  conversational: MessageSquareText,
} as const;

export function AboutSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="py-20 lg:py-28 bg-[#F3F9FD] border-y border-[#DCECF8] relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-camai-dots opacity-50 pointer-events-none" aria-hidden="true" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Column: Text & 3 Capabilities */}
          <div className="lg:col-span-6">
            <Reveal>
              <span className="inline-block px-3.5 py-1 rounded-full bg-white border border-[#70C9F5]/50 text-xs font-semibold tracking-wider uppercase text-[#38A9E8] mb-4">
                Introducing CamAI
              </span>
            </Reveal>

            <Reveal delay={0.08}>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#102A43] tracking-tight leading-tight mb-5">
                Meet CamAI. Intelligence Behind Every Camera.
              </h2>
            </Reveal>

            <Reveal delay={0.14}>
              <p className="text-base sm:text-lg text-[#526579] leading-relaxed mb-8">
                CamAI is an intelligent security solution that integrates AI-powered
                video analysis with an interactive mobile application. It helps
                security teams understand what is happening, identify important
                events, and retrieve relevant information without manually reviewing
                hours of footage.
              </p>
            </Reveal>

            <StaggerContainer className="space-y-4">
              {INTRO_CAPABILITIES.map((cap) => {
                const Icon = capabilityIcons[cap.id];
                return (
                  <StaggerItem key={cap.id}>
                    <div className="group flex items-start gap-4 p-5 rounded-2xl bg-white border border-[#DCECF8] hover:border-[#70C9F5] camai-card-shadow transition-all duration-300 hover:-translate-y-0.5">
                      <div className="w-11 h-11 rounded-xl bg-[#F3F9FD] group-hover:bg-[#38A9E8] border border-[#DCECF8] group-hover:border-[#38A9E8] flex items-center justify-center text-[#38A9E8] group-hover:text-white shrink-0 transition-colors duration-300">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-[#102A43] mb-1">
                          {cap.title}
                        </h3>
                        <p className="text-sm sm:text-base text-[#526579] leading-relaxed">
                          {cap.description}
                        </p>
                      </div>
                    </div>
                  </StaggerItem>
                );
              })}
            </StaggerContainer>
          </div>

          {/* Right Column: Camera -> AI Processing -> Mobile Ecosystem Illustration */}
          <div className="lg:col-span-6">
            <Reveal direction="left" delay={0.15}>
              <div className="rounded-3xl bg-white border border-[#DCECF8] p-6 sm:p-8 camai-card-shadow relative overflow-hidden">
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#F3F9FD]">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#38A9E8]">
                      Connected Architecture
                    </p>
                    <h3 className="text-lg font-semibold text-[#102A43]">
                      Cameras, AI Engine &amp; Mobile App
                    </h3>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-[#F3F9FD] border border-[#DCECF8] text-xs font-medium text-[#174A70]">
                    End-to-End Flow
                  </span>
                </div>

                {/* 3-Node Visual Architecture */}
                <div className="space-y-5">
                  {/* Node 1: Cameras */}
                  <div className="relative flex items-center gap-4 p-4 rounded-2xl bg-[#F3F9FD] border border-[#DCECF8]">
                    <div className="w-12 h-12 rounded-xl bg-[#102A43] text-[#70C9F5] flex items-center justify-center shrink-0 shadow-sm">
                      <Camera className="w-6 h-6" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-sm font-semibold text-[#102A43]">
                          1. Surveillance Cameras
                        </p>
                        <span className="text-[11px] font-medium px-2 py-0.5 rounded bg-white text-[#38A9E8] border border-[#DCECF8]">
                          Live Feeds
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-[#526579] mt-0.5">
                        Multi-angle video streams captured continuously across entrances and zones.
                      </p>
                    </div>
                  </div>

                  {/* Animated Connector 1 -> 2 */}
                  <div className="flex justify-center">
                    <div className="relative h-8 w-0.5 bg-[#DCECF8] overflow-hidden rounded-full">
                      {!shouldReduceMotion && (
                        <motion.div
                          animate={{ y: [-12, 32] }}
                          transition={{ duration: 1.6, repeat: Infinity, ease: "linear" }}
                          className="w-full h-4 bg-gradient-to-b from-transparent via-[#38A9E8] to-transparent"
                        />
                      )}
                    </div>
                  </div>

                  {/* Node 2: AI Processing & Event Store */}
                  <div className="relative p-5 rounded-2xl bg-gradient-to-br from-[#102A43] to-[#174A70] text-white shadow-md">
                    <div className="flex items-center justify-between gap-3 mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-xl bg-white/10 border border-[#70C9F5]/40 flex items-center justify-center text-[#70C9F5]">
                          <Cpu className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold">
                            2. CamAI Intelligence Engine
                          </p>
                          <p className="text-xs text-[#70C9F5]">
                            Detection · Recognition · Event Indexing
                          </p>
                        </div>
                      </div>
                      <Database className="w-5 h-5 text-[#70C9F5]/80 shrink-0" />
                    </div>

                    <div className="grid grid-cols-3 gap-2 pt-2">
                      {["People", "Objects", "Timeline"].map((chip) => (
                        <div
                          key={chip}
                          className="px-2.5 py-1.5 rounded-lg bg-white/10 border border-white/10 text-center text-xs font-medium text-white/90"
                        >
                          {chip}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Animated Connector 2 -> 3 */}
                  <div className="flex justify-center">
                    <div className="relative h-8 w-0.5 bg-[#DCECF8] overflow-hidden rounded-full">
                      {!shouldReduceMotion && (
                        <motion.div
                          animate={{ y: [-12, 32] }}
                          transition={{
                            duration: 1.6,
                            repeat: Infinity,
                            ease: "linear",
                            delay: 0.7,
                          }}
                          className="w-full h-4 bg-gradient-to-b from-transparent via-[#38A9E8] to-transparent"
                        />
                      )}
                    </div>
                  </div>

                  {/* Node 3: Mobile Application */}
                  <div className="relative flex items-center gap-4 p-4 rounded-2xl bg-[#F3F9FD] border border-[#70C9F5]/50">
                    <div className="w-12 h-12 rounded-xl bg-[#38A9E8] text-white flex items-center justify-center shrink-0 shadow-sm">
                      <Smartphone className="w-6 h-6" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-sm font-semibold text-[#102A43]">
                          3. CamAI Mobile App
                        </p>
                        <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#174A70]">
                          Ask &amp; Review
                          <ArrowRight className="w-3 h-3 text-[#38A9E8]" />
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-[#526579] mt-0.5">
                        Natural-language questions, instant alerts, event summaries, and clip retrieval.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
