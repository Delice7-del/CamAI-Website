"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Camera, Cpu, Database, MessageSquare, BellRing, CheckCircle2 } from "lucide-react";
import { WORKFLOW_STEPS } from "@/data/camaiContent";
import { Reveal } from "./MotionPrimitives";

const stepIcons = [Camera, Cpu, MessageSquare, BellRing];

export function HowItWorksSection() {
  const [activeStep, setActiveStep] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!autoPlay || shouldReduceMotion) return;
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % WORKFLOW_STEPS.length);
    }, 3600);
    return () => clearInterval(timer);
  }, [autoPlay, shouldReduceMotion]);

  return (
    <section id="how-it-works" className="py-20 lg:py-28 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="max-w-3xl mx-auto text-center mb-14">
          <Reveal>
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#F3F9FD] border border-[#DCECF8] text-xs font-semibold tracking-wider uppercase text-[#38A9E8] mb-4">
              How CamAI Works
            </span>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#102A43] tracking-tight mb-4">
              From Camera Feeds to Actionable Intelligence.
            </h2>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="text-base sm:text-lg text-[#526579] leading-relaxed">
              Four simple stages transform ordinary surveillance into intelligent
              security.
            </p>
          </Reveal>
        </div>

        {/* Desktop Horizontal Timeline + Interactive Animated Pipeline */}
        <Reveal delay={0.18}>
          <div className="relative">
            {/* Horizontal connecting track (Desktop) */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-11 left-[10%] right-[10%] h-1 rounded-full bg-[#DCECF8] overflow-hidden"
            >
              <motion.div
                className="h-full bg-gradient-to-r from-[#70C9F5] via-[#38A9E8] to-[#174A70] rounded-full"
                animate={{
                  width: `${((activeStep + 1) / WORKFLOW_STEPS.length) * 100}%`,
                }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 relative">
              {WORKFLOW_STEPS.map((item, index) => {
                const Icon = stepIcons[index];
                const isActive = activeStep === index;
                const isCompleted = index < activeStep;

                return (
                  <div key={item.step} className="relative flex lg:flex-col items-start lg:items-stretch gap-4 lg:gap-0">
                    {/* Vertical mobile connector */}
                    {index < WORKFLOW_STEPS.length - 1 && (
                      <div
                        aria-hidden="true"
                        className="lg:hidden absolute left-6 top-14 bottom-0 w-0.5 bg-[#DCECF8]"
                      >
                        <div
                          className={`w-full transition-all duration-500 ${
                            index < activeStep ? "h-full bg-[#38A9E8]" : "h-0"
                          }`}
                        />
                      </div>
                    )}

                    {/* Node Icon Button */}
                    <button
                      type="button"
                      onClick={() => {
                        setAutoPlay(false);
                        setActiveStep(index);
                      }}
                      className="relative z-10 lg:mx-auto lg:mb-6 shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38A9E8] rounded-2xl"
                      aria-label={`Inspect ${item.title}`}
                    >
                      <div
                        className={`w-12 h-12 lg:w-22 lg:h-22 rounded-2xl flex items-center justify-center border-2 transition-all duration-300 ${
                          isActive
                            ? "bg-[#38A9E8] border-[#70C9F5] text-white shadow-[0_14px_30px_-8px_rgba(56,169,232,0.55)] scale-105"
                            : isCompleted
                              ? "bg-[#F3F9FD] border-[#38A9E8] text-[#38A9E8]"
                              : "bg-white border-[#DCECF8] text-[#526579] hover:border-[#70C9F5] hover:text-[#102A43]"
                        }`}
                      >
                        <Icon className="w-5 h-5 lg:w-8 lg:h-8" />
                      </div>
                      {isActive && !shouldReduceMotion && (
                        <span
                          aria-hidden="true"
                          className="animate-camai-pulse-ring hidden lg:block absolute inset-0 rounded-2xl border-2 border-[#70C9F5]"
                        />
                      )}
                    </button>

                    {/* Step Card */}
                    <button
                      type="button"
                      onClick={() => {
                        setAutoPlay(false);
                        setActiveStep(index);
                      }}
                      className={`text-left flex-1 p-6 rounded-2xl border transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38A9E8] ${
                        isActive
                          ? "bg-[#F3F9FD] border-[#38A9E8] camai-card-shadow"
                          : "bg-white border-[#DCECF8] hover:border-[#70C9F5] hover:bg-[#F3F9FD]/40"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="text-xs font-bold tracking-wider uppercase text-[#38A9E8]">
                          Step {item.step}
                        </span>
                        <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-white border border-[#DCECF8] text-[#174A70]">
                          {item.code}
                        </span>
                      </div>
                      <h3 className="text-base sm:text-lg font-semibold text-[#102A43] mb-2">
                        {item.title}
                      </h3>
                      <p className="text-sm text-[#526579] leading-relaxed">
                        {item.description}
                      </p>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Interactive Animated Stage Visualizers */}
        <Reveal delay={0.24} className="mt-12">
          <div className="rounded-3xl bg-gradient-to-br from-[#102A43] via-[#174A70] to-[#102A43] p-6 sm:p-8 text-white shadow-[0_24px_48px_-16px_rgba(16,42,67,0.35)] border border-[#174A70]">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-6 border-b border-white/10">
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 rounded-full bg-[#38A9E8]/20 border border-[#70C9F5]/40 text-xs font-semibold text-[#70C9F5]">
                  Live Ecosystem Flow
                </span>
                <span className="text-sm font-medium text-white/90">
                  {WORKFLOW_STEPS[activeStep].title}
                </span>
              </div>
              <div className="flex items-center gap-2">
                {WORKFLOW_STEPS.map((s, idx) => (
                  <button
                    key={s.step}
                    type="button"
                    onClick={() => {
                      setAutoPlay(false);
                      setActiveStep(idx);
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                      activeStep === idx
                        ? "bg-[#38A9E8] text-white"
                        : "bg-white/10 text-white/75 hover:bg-white/20"
                    }`}
                  >
                    {s.step}
                  </button>
                ))}
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep}
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: shouldReduceMotion ? 0 : -12 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
              >
                {/* Visual Diagram for Active Stage */}
                <div className="lg:col-span-7 rounded-2xl bg-[#0B2034]/80 border border-[#70C9F5]/20 p-5 sm:p-6">
                  {activeStep === 0 && (
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-5">
                      <div className="flex items-center gap-4">
                        <div className="w-16 h-16 rounded-2xl bg-[#38A9E8]/20 border border-[#70C9F5] flex items-center justify-center text-[#70C9F5]">
                          <Camera className="w-8 h-8" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-white">Camera Activated</p>
                          <p className="text-xs text-[#70C9F5]">Capturing continuous 1080p stream</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="px-3 py-1.5 rounded-lg bg-[#38A9E8]/25 border border-[#70C9F5]/40 text-xs font-medium">
                          Person Detected
                        </span>
                        <span className="px-3 py-1.5 rounded-lg bg-white/10 border border-white/15 text-xs font-medium">
                          Object Logged
                        </span>
                      </div>
                    </div>
                  )}

                  {activeStep === 1 && (
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center text-[#70C9F5]">
                          <Camera className="w-6 h-6" />
                        </div>
                        <span className="text-[#70C9F5] text-sm font-semibold">→</span>
                        <div className="w-14 h-14 rounded-2xl bg-[#38A9E8]/25 border border-[#70C9F5] flex items-center justify-center text-white">
                          <Cpu className="w-7 h-7" />
                        </div>
                        <span className="text-[#70C9F5] text-sm font-semibold">→</span>
                        <div className="w-12 h-12 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center text-[#70C9F5]">
                          <Database className="w-6 h-6" />
                        </div>
                      </div>
                      <div className="text-xs text-white/85 bg-white/10 px-3.5 py-2 rounded-xl border border-white/10">
                        Labeled Event #408 · Indexed by timestamp &amp; zone
                      </div>
                    </div>
                  )}

                  {activeStep === 2 && (
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-xs font-semibold text-[#70C9F5] uppercase tracking-wider">
                          Mobile Query Example
                        </span>
                        <span className="text-[11px] text-white/70">Natural Language</span>
                      </div>
                      <div className="p-3 rounded-xl bg-[#38A9E8] text-white text-sm font-medium">
                        &ldquo;Show me activity near the main gate this morning.&rdquo;
                      </div>
                      <div className="p-3 rounded-xl bg-white/10 border border-[#70C9F5]/30 text-xs text-white/90">
                        Retrieving 3 tagged clips and recognized visitor logs from secure index...
                      </div>
                    </div>
                  )}

                  {activeStep === 3 && (
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-2xl bg-[#38A9E8] flex items-center justify-center text-white shadow-lg">
                          <BellRing className="w-7 h-7" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-white">
                            Alert Delivered to Security Mobile App
                          </p>
                          <p className="text-xs text-[#70C9F5] mt-0.5">
                            After-hours entry detected · Zone C · Timestamp 22:14
                          </p>
                        </div>
                      </div>
                      <CheckCircle2 className="w-6 h-6 text-[#70C9F5] shrink-0 hidden sm:block" />
                    </div>
                  )}
                </div>

                {/* Stage Explanation */}
                <div className="lg:col-span-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#70C9F5] mb-1.5">
                    Stage {WORKFLOW_STEPS[activeStep].step} Summary
                  </p>
                  <p className="text-base sm:text-lg text-white/95 leading-relaxed">
                    {WORKFLOW_STEPS[activeStep].description}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
