import React, { useEffect, useState, useRef, useCallback } from 'react';
import SectionHeading from '../ui/SectionHeading';
import ThreeDotVisual from '../ui/ThreeDotVisual';
import {
  Calendar,
  Cpu,
  Users,
  Layers,
  Trophy,
  Award,
  Medal,
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { OEM_ACHIEVEMENTS, type AchievementItem } from '../../data/achievementsData';

export const OurAchievementsSection: React.FC = () => {
  const [animatedYear, setAnimatedYear] = useState(1998);
  const [activeModalAchievement, setActiveModalAchievement] = useState<AchievementItem | null>(null);
  const [activeFilter, setActiveFilter] = useState<'all' | 'quality' | 'agility_growth'>('all');
  const sectionRef = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          let current = 1998;
          const target = 2003;
          const interval = setInterval(() => {
            current += 1;
            setAnimatedYear(current);
            if (current >= target) {
              clearInterval(interval);
            }
          }, 120);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Filtered achievements
  const filteredAchievements = OEM_ACHIEVEMENTS.filter((item) => {
    if (activeFilter === 'quality') {
      return item.id.includes('bps');
    }
    if (activeFilter === 'agility_growth') {
      return item.id.includes('agility') || item.id.includes('samrat') || item.id.includes('elevate');
    }
    return true;
  });

  // Modal navigation handlers
  const handlePrevModal = useCallback(() => {
    if (!activeModalAchievement) return;
    const currentIndex = OEM_ACHIEVEMENTS.findIndex((a) => a.id === activeModalAchievement.id);
    const prevIndex = (currentIndex - 1 + OEM_ACHIEVEMENTS.length) % OEM_ACHIEVEMENTS.length;
    setActiveModalAchievement(OEM_ACHIEVEMENTS[prevIndex]);
  }, [activeModalAchievement]);

  const handleNextModal = useCallback(() => {
    if (!activeModalAchievement) return;
    const currentIndex = OEM_ACHIEVEMENTS.findIndex((a) => a.id === activeModalAchievement.id);
    const nextIndex = (currentIndex + 1) % OEM_ACHIEVEMENTS.length;
    setActiveModalAchievement(OEM_ACHIEVEMENTS[nextIndex]);
  }, [activeModalAchievement]);

  // Keyboard navigation for modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!activeModalAchievement) return;
      if (e.key === 'Escape') {
        setActiveModalAchievement(null);
      } else if (e.key === 'ArrowLeft') {
        handlePrevModal();
      } else if (e.key === 'ArrowRight') {
        handleNextModal();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeModalAchievement, handlePrevModal, handleNextModal]);

  const qualitativeMilestones = [
    {
      number: '02',
      title: 'MACHINED COMPONENTS',
      category: 'Component Manufacturing',
      description:
        'Dedicated machining, turning, and component manufacturing engineered to customer drawing specifications.',
      icon: <Cpu className="w-5 h-5 text-[#017AC3]" />,
    },
    {
      number: '03',
      title: 'PRODUCT DEVELOPMENT',
      category: 'Customer Collaborative Focus',
      description:
        'Focused on developing new products with our customers, translating design concepts and prototypes into reliable production components.',
      icon: <Users className="w-5 h-5 text-[#017AC3]" />,
    },
    {
      number: '04',
      title: 'INTEGRATED CAPABILITIES',
      category: 'Complete Technical Continuum',
      description:
        'Laser Cutting \u2022 Turret Punching \u2022 Press & Stamping \u2022 Welding \u2022 Finishing (Powder Coating & Phosphating Pre-Treatment).',
      icon: <Layers className="w-5 h-5 text-[#017AC3]" />,
    },
  ];

  return (
    <section
      id="achievements"
      ref={sectionRef}
      className="scroll-mt-28 py-24 sm:py-32 bg-[#F7FAFC] relative overflow-hidden"
    >
      {/* Target anchor for certifications */}
      <div id="certifications" className="absolute -top-28 pointer-events-none" />

      {/* Background blueprint grid & subtle QTI blue lighting */}
      <div className="absolute inset-0 blueprint-grid opacity-60 pointer-events-none" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[800px] h-[450px] bg-[#017AC3]/7 rounded-full blur-3xl pointer-events-none -z-10" />

      {/* Technical coordinate accent lines */}
      <div className="absolute top-12 left-10 right-10 h-px bg-gradient-to-r from-transparent via-[#017AC3]/20 to-transparent pointer-events-none" />
      <div className="absolute bottom-12 left-10 right-10 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge="Company Milestones & Quality Certifications"
          title="OUR ACHIEVEMENTS & CERTIFICATIONS"
          subtitle="Built through two decades of engineering discipline, certified quality excellence, and customer-driven product development — recognized by Tier-1 automotive leaders."
          align="center"
          className="mb-12"
        />

        {/* Quick Highlights Metrics Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-14">
          <div className="p-4 rounded-2xl bg-white/80 border border-slate-200/80 shadow-2xs backdrop-blur-sm flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#017AC3]/10 flex items-center justify-center text-[#017AC3] shrink-0">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xl font-mono font-extrabold text-[#061522]">20+ Years</div>
              <div className="text-xs text-slate-500 font-medium">Est. Aug 2003 (Hosur)</div>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white/80 border border-slate-200/80 shadow-2xs backdrop-blur-sm flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#017AC3]/10 flex items-center justify-center text-[#017AC3] shrink-0">
              <Trophy className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xl font-mono font-extrabold text-[#061522]">5 OEM Honors</div>
              <div className="text-xs text-slate-500 font-medium">Ashok Leyland Awards</div>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white/80 border border-slate-200/80 shadow-2xs backdrop-blur-sm flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#017AC3]/10 flex items-center justify-center text-[#017AC3] shrink-0">
              <Medal className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xl font-mono font-extrabold text-[#061522]">Runner-Up MSME</div>
              <div className="text-xs text-slate-500 font-medium">Supplier Samrat FY26</div>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white/80 border border-slate-200/80 shadow-2xs backdrop-blur-sm flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#017AC3]/10 flex items-center justify-center text-[#017AC3] shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xl font-mono font-extrabold text-[#061522]">Best BPS Quality</div>
              <div className="text-xs text-slate-500 font-medium">ALPS & Zero Defect</div>
            </div>
          </div>
        </div>

        {/* Featured Foundation Milestone: ESTABLISHED 2003 */}
        <div
          className="relative rounded-3xl p-8 sm:p-12 mb-16 overflow-hidden group hover:border-[#017AC3]/50 transition-all duration-300"
          style={{
            background: 'rgba(255, 255, 255, 0.90)',
            backdropFilter: 'blur(24px)',
            WebkitBackdropFilter: 'blur(24px)',
            border: '1px solid rgba(1, 122, 195, 0.15)',
            boxShadow:
              '0 20px 45px -12px rgba(1, 122, 195, 0.08), 0 0 1px 1px rgba(255, 255, 255, 0.90) inset',
          }}
        >
          {/* Subtle blue light illumination */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#017AC3]/8 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            {/* Left: Large Editorial Animated 2003 Number */}
            <div className="lg:col-span-5 flex flex-col items-start">
              <div className="flex items-center gap-2 mb-3">
                <span className="w-2 h-2 rounded-full bg-[#D71920]" />
                <span className="text-xs font-mono font-bold tracking-widest text-[#017AC3] uppercase">
                  MILESTONE 01 &bull; FOUNDATIONAL HERITAGE
                </span>
              </div>

              {/* Large Animated Year */}
              <div className="flex items-baseline gap-2">
                <span className="text-6xl sm:text-7xl lg:text-8xl font-extrabold tracking-tight text-[#061522] font-mono leading-none">
                  {animatedYear}
                </span>
                <span className="text-xs font-mono font-bold text-[#017AC3] uppercase px-2.5 py-1 rounded bg-[#017AC3]/10 border border-[#017AC3]/20">
                  ESTABLISHED
                </span>
              </div>

              <div className="mt-3 text-sm font-mono font-semibold text-slate-500 uppercase tracking-wider">
                Aug 2003 &bull; Hosur, Tamil Nadu
              </div>
            </div>

            {/* Right: Authoritative Narrative quoting company brief */}
            <div className="lg:col-span-7 flex flex-col justify-center border-t lg:border-t-0 lg:border-l border-slate-200/80 pt-6 lg:pt-0 lg:pl-10">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#061522] leading-snug">
                Engineering grounded in customer partnerships.
              </h3>
              <p className="mt-3 text-slate-700 text-sm sm:text-base leading-relaxed font-normal bg-[#017AC3]/5 border-l-2 border-[#017AC3] p-4 rounded-r-xl">
                &ldquo;QUALITECH INDUSTRIES was started in Aug 2003 and established to develop manufacturing of machined and Sheet Metal Fabricated Components. We are focused on developing new products with our customers.&rdquo;
              </p>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-mono text-slate-500">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[#017AC3]" />
                  <span>Hosur Works Industrial Heritage</span>
                </div>
                <span className="text-[#017AC3] font-bold">2003 &rarr; Present</span>
              </div>
            </div>
          </div>
        </div>

        {/* SECTION: TIER-1 OEM RECOGNITIONS & AWARDS (CHRONOLOGICAL ORDER) */}
        <div className="mb-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#017AC3]/10 border border-[#017AC3]/20 text-[#017AC3] font-mono text-xs font-bold mb-3">
                <Trophy className="w-3.5 h-3.5" />
                <span>Tier-1 OEM Recognition Ceremonies</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#061522] tracking-tight">
                Ashok Leyland Excellence Awards & Milestones
              </h3>
              <p className="mt-2 text-sm text-slate-600 max-w-2xl">
                Official ceremony recognitions awarded to Qualitech Industries in chronological order, honoring our consistent performance in quality, manufacturing agility, lean systems, and enterprise growth.
              </p>
            </div>

            {/* Filter Pills */}
            <div className="flex items-center gap-2 bg-white/80 p-1.5 rounded-xl border border-slate-200/90 shadow-2xs self-start md:self-auto">
              <button
                type="button"
                onClick={() => setActiveFilter('all')}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                  activeFilter === 'all'
                    ? 'bg-[#017AC3] text-white shadow-2xs'
                    : 'text-slate-600 hover:text-[#017AC3]'
                }`}
              >
                All Awards ({OEM_ACHIEVEMENTS.length})
              </button>
              <button
                type="button"
                onClick={() => setActiveFilter('quality')}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                  activeFilter === 'quality'
                    ? 'bg-[#017AC3] text-white shadow-2xs'
                    : 'text-slate-600 hover:text-[#017AC3]'
                }`}
              >
                Quality & BPS
              </button>
              <button
                type="button"
                onClick={() => setActiveFilter('agility_growth')}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                  activeFilter === 'agility_growth'
                    ? 'bg-[#017AC3] text-white shadow-2xs'
                    : 'text-slate-600 hover:text-[#017AC3]'
                }`}
              >
                Agility & Growth
              </button>
            </div>
          </div>

          {/* Awards Grid - Ordered 01 to 05 */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredAchievements.map((achievement) => (
              <div
                key={achievement.id}
                className="rounded-3xl overflow-hidden flex flex-col justify-between group hover:-translate-y-1.5 transition-all duration-300"
                style={{
                  background: 'rgba(255, 255, 255, 0.92)',
                  backdropFilter: 'blur(20px)',
                  WebkitBackdropFilter: 'blur(20px)',
                  border: '1px solid rgba(1, 122, 195, 0.16)',
                  boxShadow:
                    '0 15px 35px -10px rgba(1, 122, 195, 0.07), 0 0 1px 1px rgba(255, 255, 255, 0.95) inset',
                }}
              >
                {/* Image Showcase Container with Inspection Trigger */}
                <div
                  className="relative h-56 sm:h-64 overflow-hidden bg-slate-900 cursor-pointer"
                  onClick={() => setActiveModalAchievement(achievement)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      setActiveModalAchievement(achievement);
                    }
                  }}
                  aria-label={`Inspect ${achievement.awardTitle}`}
                >
                  <img
                    src={achievement.image}
                    alt={achievement.awardTitle}
                    loading="lazy"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#061522]/85 via-black/20 to-transparent pointer-events-none" />

                  {/* Top Floating Badges */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-10 pointer-events-none">
                    <span className="font-mono text-[11px] font-extrabold px-2.5 py-1 rounded-lg bg-black/60 text-white backdrop-blur-md border border-white/20 shadow-xs flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#017AC3]" />
                      AWARD {achievement.orderNumber}
                    </span>
                    <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-[#017AC3] text-white shadow-xs">
                      {achievement.year}
                    </span>
                  </div>

                  {/* Bottom Hover Inspection Pill */}
                  <div className="absolute bottom-3 right-3 z-10">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/95 text-[#061522] hover:bg-[#017AC3] hover:text-white text-xs font-mono font-bold shadow-md backdrop-blur-sm transition-all duration-200">
                      <Maximize2 className="w-3.5 h-3.5" />
                      Inspect Ceremony
                    </span>
                  </div>

                  {/* Issuer Emblem Overlay */}
                  <div className="absolute bottom-3 left-3 z-10 pointer-events-none">
                    <span className="text-[11px] font-mono font-bold text-slate-200 uppercase tracking-wider flex items-center gap-1.5">
                      <Award className="w-3.5 h-3.5 text-[#017AC3]" />
                      {achievement.issuer}
                    </span>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Category & Badge */}
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <span className="text-[11px] font-mono text-[#017AC3] font-bold uppercase tracking-wider truncate">
                        {achievement.category}
                      </span>
                      <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-md bg-[#D71920]/10 text-[#D71920] border border-[#D71920]/20 shrink-0">
                        {achievement.badge}
                      </span>
                    </div>

                    {/* Award Title */}
                    <h4
                      className="text-lg sm:text-xl font-extrabold text-[#061522] leading-snug group-hover:text-[#017AC3] transition-colors cursor-pointer"
                      onClick={() => setActiveModalAchievement(achievement)}
                    >
                      {achievement.awardTitle}
                    </h4>

                    {/* Ceremony Context */}
                    <div className="mt-1 text-xs font-mono font-medium text-slate-500">
                      Presented at {achievement.event}
                    </div>

                    {/* Narrative Description */}
                    <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                      {achievement.description}
                    </p>

                    {/* Bullet Highlights */}
                    <ul className="mt-4 space-y-1.5 pt-3 border-t border-slate-100">
                      {achievement.highlights.map((highlight, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#017AC3] shrink-0 mt-0.5" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Card Footer */}
                  <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                    <div className="flex items-center gap-1 text-[11px] font-mono text-slate-500">
                      <span>Honoring</span>
                      <strong className="text-slate-800 font-semibold">{achievement.recipient}</strong>
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveModalAchievement(achievement)}
                      className="text-xs font-mono font-bold text-[#017AC3] hover:text-[#061522] flex items-center gap-1 transition-colors cursor-pointer"
                    >
                      <span>View Trophy</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* SECTION: FOUNDATIONAL OPERATIONAL PILLARS (02, 03, 04) */}
        <div className="border-t border-slate-200/80 pt-16">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#017AC3]/10 border border-[#017AC3]/20 text-[#017AC3] font-mono text-xs font-bold mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Core Manufacturing Continuum</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#061522] tracking-tight">
              Operational Pillars Behind Our Industry Track Record
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              The core technical capabilities and customer-focused engineering principles that power our award-winning component production.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {qualitativeMilestones.map((item) => (
              <div
                key={item.number}
                className="rounded-2xl p-7 transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1"
                style={{
                  background: 'rgba(255, 255, 255, 0.90)',
                  backdropFilter: 'blur(20px)',
                  WebkitBackdropFilter: 'blur(20px)',
                  border: '1px solid rgba(1, 122, 195, 0.15)',
                  boxShadow:
                    '0 15px 35px -10px rgba(1, 122, 195, 0.06), 0 0 1px 1px rgba(255, 255, 255, 0.90) inset',
                }}
              >
                <div>
                  {/* Header with Number and Red Accent Dot */}
                  <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-100">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold text-[#017AC3] px-2 py-0.5 rounded bg-[#017AC3]/10">
                        {item.number}
                      </span>
                      <span className="w-1.5 h-1.5 rounded-full bg-[#D71920]" />
                    </div>
                    <ThreeDotVisual />
                  </div>

                  {/* Icon & Category */}
                  <div className="w-10 h-10 rounded-xl bg-[#017AC3]/10 flex items-center justify-center mb-4 text-[#017AC3]">
                    {item.icon}
                  </div>

                  <div className="text-[11px] font-mono text-[#017AC3] font-bold uppercase tracking-wider">
                    {item.category}
                  </div>

                  <h4 className="text-xl font-extrabold text-[#061522] mt-1 group-hover:text-[#017AC3] transition-colors">
                    {item.title}
                  </h4>

                  <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-[11px] font-mono text-slate-500">
                  <span>ESTABLISHED STRENGTH</span>
                  <span className="text-[#017AC3] font-bold group-hover:translate-x-1 transition-transform">
                    &bull; Active
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* High-Resolution Award Ceremony Inspection Lightbox Modal */}
      <AnimatePresence>
        {activeModalAchievement && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#061522]/85 backdrop-blur-md overflow-y-auto"
            onClick={() => setActiveModalAchievement(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="relative w-full max-w-4xl rounded-3xl bg-white border border-slate-200/90 shadow-2xl p-6 sm:p-8 max-h-[92vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setActiveModalAchievement(null)}
                className="absolute top-5 right-5 w-10 h-10 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center transition-colors cursor-pointer z-20"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Prev / Next Navigation Floating Controls */}
              <div className="absolute top-5 left-5 flex items-center gap-2 z-20">
                <button
                  type="button"
                  onClick={handlePrevModal}
                  className="w-10 h-10 rounded-full bg-slate-100 hover:bg-[#017AC3] hover:text-white text-slate-700 flex items-center justify-center transition-all cursor-pointer shadow-2xs"
                  aria-label="Previous achievement"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={handleNextModal}
                  className="w-10 h-10 rounded-full bg-slate-100 hover:bg-[#017AC3] hover:text-white text-slate-700 flex items-center justify-center transition-all cursor-pointer shadow-2xs"
                  aria-label="Next achievement"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
                <span className="font-mono text-xs font-bold text-slate-500 ml-2">
                  {activeModalAchievement.orderNumber} / 05
                </span>
              </div>

              {/* Modal Body */}
              <div className="pt-12 sm:pt-10">
                {/* Large Ceremony Image View */}
                <div className="rounded-2xl bg-slate-900 border border-slate-200/80 overflow-hidden relative shadow-lg mb-6">
                  <picture>
                    <source srcSet={activeModalAchievement.image} type="image/webp" />
                    <img
                      src={activeModalAchievement.imageFull}
                      alt={activeModalAchievement.awardTitle}
                      className="w-full max-h-[500px] object-contain mx-auto"
                    />
                  </picture>

                  <div className="absolute bottom-3 left-3 bg-black/70 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10 text-white font-mono text-xs font-bold flex items-center gap-2">
                    <Trophy className="w-4 h-4 text-[#017AC3]" />
                    <span>Official OEM Ceremony Photo</span>
                  </div>
                </div>

                {/* Metadata & Narrative */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                  <div className="md:col-span-8">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-md bg-[#017AC3]/10 text-[#017AC3] border border-[#017AC3]/20">
                        {activeModalAchievement.year}
                      </span>
                      <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-md bg-[#D71920]/10 text-[#D71920] border border-[#D71920]/20">
                        {activeModalAchievement.badge}
                      </span>
                      <span className="text-xs font-mono text-slate-500">
                        &bull; {activeModalAchievement.category}
                      </span>
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-extrabold text-[#061522] leading-tight">
                      {activeModalAchievement.awardTitle}
                    </h3>

                    <div className="mt-2 text-sm font-mono font-medium text-slate-600">
                      Presented by <strong className="text-slate-900">{activeModalAchievement.issuer}</strong> at{' '}
                      {activeModalAchievement.event}
                    </div>

                    <p className="mt-4 text-sm sm:text-base text-slate-700 leading-relaxed font-normal bg-slate-50 p-4 rounded-xl border border-slate-200/60">
                      {activeModalAchievement.description}
                    </p>
                  </div>

                  <div className="md:col-span-4 bg-[#F7FAFC] rounded-2xl p-5 border border-slate-200/80">
                    <h5 className="font-mono text-xs font-bold text-[#017AC3] uppercase tracking-wider mb-3">
                      Key Highlights & Impact
                    </h5>
                    <ul className="space-y-2.5">
                      {activeModalAchievement.highlights.map((h, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs text-slate-700">
                          <CheckCircle2 className="w-4 h-4 text-[#017AC3] shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 pt-4 border-t border-slate-200 text-xs font-mono text-slate-500 flex flex-col gap-1">
                      <div>Recipient: <strong className="text-slate-800">{activeModalAchievement.recipient}</strong></div>
                      <div>Status: <span className="text-emerald-600 font-bold">&bull; Verified Industry Award</span></div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default OurAchievementsSection;
