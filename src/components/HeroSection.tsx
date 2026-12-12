import { useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Mail } from 'lucide-react';
import { FOCUS_RIBBON_ITEMS, HERO_HIGHLIGHTS, PROFILE } from '../data/portfolioData';
import { Reveal } from './Reveal';

export function HeroSection() {
  const [portraitFailed, setPortraitFailed] = useState(false);

  return (
    <section id="top" className="pt-10 sm:pt-14 pb-16 sm:pb-20 bg-[#F8FAFC]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <Reveal immediate className="lg:col-span-7 flex flex-col justify-center py-2 lg:py-6">
            <p className="text-sm font-medium text-blue-700 mb-4 flex flex-wrap items-center gap-x-2 gap-y-1">
              <span>{PROFILE.role}</span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span className="text-slate-600">{PROFILE.studyLocation}</span>
            </p>

            <h1 className="font-display text-[clamp(2.25rem,4.1vw,3.65rem)] font-bold tracking-tight text-slate-900 leading-[1.08] [text-wrap:balance] max-w-2xl">
              {PROFILE.headline}
            </h1>

            <p className="mt-6 text-base sm:text-[17px] leading-[1.68] text-slate-600 max-w-[62ch]">
              {PROFILE.subheadline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 active:scale-[0.98] transition-[background-color,transform] duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
              >
                Explore Projects
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-slate-700 bg-white border border-slate-200 rounded-lg hover:border-slate-300 hover:text-slate-900 active:scale-[0.98] transition-[border-color,color,transform] duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
              >
                <Mail className="w-4 h-4 text-slate-500" aria-hidden="true" />
                Get in Touch
              </a>
            </div>

            <div className="mt-9 pt-6 border-t border-slate-200/80 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-600">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-blue-700 transition-colors duration-150 whitespace-nowrap"
              >
                GitHub
                <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
              </a>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-blue-700 transition-colors duration-150 whitespace-nowrap"
              >
                LinkedIn
                <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
              </a>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <a
                href={PROFILE.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-blue-700 transition-colors duration-150 whitespace-nowrap"
              >
                {PROFILE.websiteLabel}
                <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
              </a>
            </div>
          </Reveal>

          <Reveal immediate delayMs={60} className="lg:col-span-5 flex">
            <div className="w-full rounded-2xl bg-white border border-slate-200/90 p-3 sm:p-4 flex flex-col">
              <div className="relative w-full aspect-[4/4.6] lg:aspect-auto lg:flex-1 lg:min-h-[430px] rounded-xl overflow-hidden bg-slate-100">
                {!portraitFailed ? (
                  <img
                    src={PROFILE.portraitPath}
                    alt={`Studio portrait of ${PROFILE.fullName}`}
                    referrerPolicy="no-referrer"
                    onError={() => setPortraitFailed(true)}
                    className="w-full h-full object-cover object-[50%_18%]"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-slate-100 to-blue-50 p-6 text-center">
                    <span className="font-display text-4xl font-bold text-blue-800">PCM</span>
                    <span className="mt-2 text-sm text-slate-600">{PROFILE.fullName}</span>
                  </div>
                )}
              </div>

              <div className="pt-3.5 px-1 flex items-center justify-between gap-4 text-xs text-slate-500">
                <span className="font-medium text-slate-800">{PROFILE.fullName}</span>
                <span className="font-mono tabular-nums text-slate-500">B.Tech AI &amp; ML &apos;28</span>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Full-width 4-column Highlights Strip below Hero Split */}
        <Reveal
          immediate
          delayMs={100}
          className="mt-12 sm:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 bg-white border border-slate-200/90 rounded-2xl divide-y sm:divide-y-0 sm:divide-x divide-slate-200/80"
        >
          {HERO_HIGHLIGHTS.map((item) => (
            <div key={item.label} className="p-6">
              <p className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tabular-nums tracking-tight">
                {item.value}
              </p>
              <p className="mt-1.5 text-sm font-semibold text-slate-800">{item.label}</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-500">{item.detail}</p>
            </div>
          ))}
        </Reveal>
      </div>

      {/* Subtle architectural section divider ribbon */}
      <div
        aria-hidden="true"
        className="mt-14 sm:mt-16 border-y border-slate-200/80 bg-white overflow-hidden py-3.5 select-none"
      >
        <div className="flex w-max animate-marquee">
          {[0, 1].map((loopIndex) => (
            <div key={loopIndex} className="flex items-center shrink-0">
              {FOCUS_RIBBON_ITEMS.map((item) => (
                <span
                  key={`${loopIndex}-${item}`}
                  className="inline-flex items-center text-xs sm:text-sm font-medium text-slate-500 whitespace-nowrap"
                >
                  <span className="px-6">{item}</span>
                  <span className="text-slate-300">·</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
