"use client";

import { MapPin } from "lucide-react";
import RollingText from "@/components/ui/rolling-text";

export default function GraduationInvitation() {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-[#050505] px-5 py-10 text-[#f1f4f7] flex items-center justify-center">
      <div
        className="pointer-events-none fixed left-1/2 top-1/2 z-0 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2"
        style={{ background: "radial-gradient(ellipse, rgba(199,205,211,0.14) 0%, transparent 70%)" }}
      />

      <div className="relative z-10 w-full max-w-[520px]">
        <div className="invite-border animate-fade-up rounded-sm p-[3px]">
          <section className="invite-card relative overflow-hidden px-8 pb-10 pt-12 sm:px-12 sm:pt-14 sm:pb-12">
            <div className="invite-grain" />

            <div className="pointer-events-none absolute inset-[14px] border border-[#c7cdd3]/25">
              <div className="absolute inset-[4px] border border-[#c7cdd3]/10" />
            </div>

            <div className="corner tl" />
            <div className="corner tr" />
            <div className="corner bl" />
            <div className="corner br" />

            <div className="relative z-10 flex flex-col items-center text-center">
              <p className="animate-fade-up mb-5 font-cinzel text-[15px] font-semibold uppercase tracking-[0.35em] text-[#c7cdd3] [animation-delay:280ms]">
                Invitation
              </p>

              <div className="animate-fade-up mb-5 flex w-4/5 items-center gap-2.5 [animation-delay:360ms]">
                <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#c7cdd3] to-transparent" />
                <div className="h-[5px] w-[5px] rotate-45 bg-[#c7cdd3]" />
                <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#c7cdd3] to-transparent" />
              </div>

              <div className="animate-fade-up mb-8 [animation-delay:420ms]">
                <div className="min-h-[1.15em]">
                  <RollingText
                    text="Nardos Assefa"
                    className="font-cinzel text-3xl sm:text-4xl md:text-5xl font-semibold text-[#f1f4f7]"
                    textColor="#f1f4f7"
                    spaceWidth="0.4em"
                    letterGap="0.04em"
                    duplicateCount={8}
                    rollDuration={1.9}
                    staggerDelay={0.08}
                    blurIntensity={7}
                    animationPattern="sequential"
                  />
                </div>
              </div>

              <p className="animate-fade-up mb-8 font-cinzel text-[14px] font-semibold uppercase tracking-[0.3em] text-[#c7cdd3] [animation-delay:600ms]">
                Graduation Ceremony - 2026
              </p>

              <div className="animate-fade-up mb-7 grid w-[85%] grid-cols-2 border-y border-[#c7cdd3]/20 py-5 [animation-delay:700ms]">
                <div className="flex flex-col items-center gap-1.5 px-2.5">
                  <div className="mb-0.5 text-base text-[#c7cdd3]">*</div>
                  <p className="font-cinzel text-[9px] uppercase tracking-[0.25em] text-[#c7cdd3] opacity-70">Date</p>
                  <p className="font-cormorant text-center text-[16px] leading-tight text-[#f1f4f7]">
                    May 3
                  </p>
                </div>

                <div className="flex flex-col items-center gap-1.5 border-l border-[#c7cdd3]/15 px-2.5">
                  <div className="mb-0.5 text-base text-[#c7cdd3]">*</div>
                  <p className="font-cinzel text-[9px] uppercase tracking-[0.25em] text-[#c7cdd3] opacity-70">Time</p>
                  <p className="font-cormorant text-center text-[16px] leading-tight text-[#f1f4f7]">
                    7 o'clock local time
                  </p>
                </div>
              </div>

              <a
                href="https://www.google.com/maps?q=8.94219,38.72570"
                target="_blank"
                rel="noopener noreferrer"
                className="animate-fade-up font-cormorant text-[18px] italic tracking-wide text-[#d6dce1] transition-all duration-200 hover:text-[#f1f4f7] hover:opacity-85 [animation-delay:760ms] invite-bounce mb-1 flex items-center gap-3"
              >
                <MapPin className="h-6 w-6" />
                lebu varnero
              </a>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
