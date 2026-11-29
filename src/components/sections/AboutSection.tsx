import React from 'react';
import { CheckCircle2, Calendar, MapPin, Building2, ShieldCheck } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import GlassCard from '../ui/GlassCard';
import SkewButton from '../ui/SkewButton';
import ThreeDotVisual from '../ui/ThreeDotVisual';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="scroll-mt-28 py-24 sm:py-32 relative overflow-hidden bg-white">
      {/* Subtle blueprint grid background */}
      <div className="absolute inset-0 blueprint-grid opacity-60 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge="Company Heritage &bull; Hosur"
          title="BUILT ON ENGINEERING SINCE 2003"
          subtitle="Founded in Hosur, Tamil Nadu, Qualitech Industries was established to engineer components and work closely with customers on new product development."
          align="center"
          className="mb-16"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Authoritative Chronological Origin */}
          <div className="lg:col-span-6 flex flex-col space-y-6">
            <div className="flex items-center gap-3">
              <ThreeDotVisual />
              <span className="text-xs font-mono font-bold tracking-widest text-[#017AC3] uppercase">
                EST. AUGUST 2003 &bull; BAGALUR ROAD, ELUVAPALLI, HOSUR
              </span>
            </div>

            <h3 className="text-3xl sm:text-4xl font-extrabold text-[#061522] leading-tight">
              Two decades of engineering practical solutions, custom tooling, and quality components.
            </h3>

            {/* Authoritative Paragraph 1 */}
            <p className="text-slate-700 leading-relaxed text-base sm:text-lg font-medium">
              QUALITECH INDUSTRIES was started in August 2003 with a focus on developing the manufacture of machined and sheet metal fabricated components.
            </p>

            {/* Authoritative Paragraph 2 */}
            <p className="text-slate-600 leading-relaxed text-base">
              Today, the company’s capabilities extend across laser cutting, turret punching, press and stamping, welding, and surface finishing — supporting customers in developing new products and engineering requirements from concept through completed parts.
            </p>

            <div className="pt-2">
              <SkewButton href="#capabilities" variant="white" className="!py-3 !px-7">
                View Core Capabilities
              </SkewButton>
            </div>
          </div>

          {/* Right Column: Frosted Glass Information Card featuring EST. 2003 */}
          <div className="lg:col-span-6">
            <GlassCard variant="interactive" hasCrosshairs className="border-slate-300/80 bg-white/90 shadow-2xl">
              {/* Top EST. 2003 Banner */}
              <div className="flex items-center justify-between border-b border-slate-200/80 pb-5 mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-[#017AC3]/10 text-[#017AC3] flex items-center justify-center font-bold text-lg">
                    <Calendar className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-lg font-extrabold text-[#061522]">Qualitech Industries</h4>
                    <p className="text-xs font-mono text-slate-500">Hosur Works &bull; Tamil Nadu</p>
                  </div>
                </div>
                <div className="px-3 py-1.5 rounded-lg bg-[#061522] text-white font-mono text-xs font-bold border border-white/10">
                  EST. 2003
                </div>
              </div>

              {/* Core Focus Pillars Checklist */}
              <div className="space-y-3.5">
                {[
                  {
                    title: 'Machined Components',
                    desc: 'Machined component development tailored to engineering drawings and fitment criteria.',
                  },
                  {
                    title: 'Sheet Metal Fabrication',
                    desc: 'Forming, bending, and structural assembly for diverse product lines.',
                  },
                  {
                    title: 'In-House Tooling & Die Making',
                    desc: 'Jigs, fixtures, and press tooling designed for reliable, repeatable manufacturing.',
                  },
                  {
                    title: 'Laser Cutting & Hydraulic Engineering',
                    desc: 'Clean profile cutting and turret punching paired with a full press and stamping shop.',
                  },
                  {
                    title: 'Powder Coating & Phosphating',
                    desc: 'Complete surface treatment and pre-treatment finishing under one roof.',
                  },
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
                    <CheckCircle2 className="w-4 h-4 text-[#017AC3] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs font-bold text-[#061522]">{item.title}</div>
                      <div className="text-[11px] text-slate-500 mt-0.5 leading-normal">{item.desc}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-4 border-t border-slate-200/80 flex items-center justify-between text-xs font-mono text-slate-500">
                <span>NEW PRODUCT DEVELOPMENT FOCUS</span>
                <span className="text-[#017AC3] font-bold">CUSTOMER COLLABORATION</span>
              </div>
            </GlassCard>
          </div>
        </div>

        {/* Plant Infrastructure & Facility Showcase */}
        <div className="mt-16 sm:mt-20 pt-12 border-t border-slate-200/90">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#017AC3]/10 border border-[#017AC3]/20 text-[11px] sm:text-xs font-mono font-bold text-[#017AC3] uppercase mb-2">
                <Building2 className="w-3.5 h-3.5" />
                <span>Manufacturing Hub • Hosur Industrial Corridor</span>
              </div>
              <h4 className="text-2xl sm:text-3xl font-extrabold text-[#061522]">
                Hosur Production Plant & Quality Testing Center
              </h4>
            </div>
            <div className="flex items-center gap-2 text-xs font-mono text-slate-500">
              <MapPin className="w-4 h-4 text-[#017AC3]" />
              <span>Bagalur Road, Eluvapalli, Hosur, Tamil Nadu</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Aerial View Feature Card (7 cols) */}
            <div className="lg:col-span-7 rounded-2xl sm:rounded-3xl bg-white border border-slate-200/90 shadow-md overflow-hidden flex flex-col justify-between group">
              <div className="relative h-64 sm:h-80 overflow-hidden bg-slate-100">
                <img
                  src="/images/facility/aerial-view-plant.png"
                  alt="Aerial View of Qualitech Industries Warehouse and Plant in Hosur"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute top-3 left-3 px-3 py-1 rounded-lg bg-[#061522]/80 backdrop-blur-md text-white text-xs font-mono font-bold flex items-center gap-1.5 shadow-md">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>Hosur Works Aerial View</span>
                </div>
              </div>
              <div className="p-5 sm:p-6">
                <h5 className="text-lg font-extrabold text-[#061522]">
                  Qualitech Industries Main Manufacturing Facility
                </h5>
                <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Spanning high-bay fabrication bays, press stamping shops, automated 180-meter conveyor powder coating lines, and dedicated toolrooms engineered for high-volume commercial vehicle production.
                </p>
              </div>
            </div>

            {/* Entrance & Lab Cards (5 cols) */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              {/* Entrance Card */}
              <div className="flex-1 rounded-2xl sm:rounded-3xl bg-white border border-slate-200/90 shadow-md overflow-hidden flex flex-col justify-between group">
                <div className="relative h-36 sm:h-44 overflow-hidden bg-slate-100">
                  <img
                    src="/images/facility/qualitech-entrance.png"
                    alt="Qualitech Industries Reception & Engineering Facility"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-md bg-[#061522]/80 backdrop-blur-md text-white text-[11px] font-mono font-bold">
                    Reception & Works Entrance
                  </div>
                </div>
                <div className="p-4 sm:p-5">
                  <h5 className="text-sm sm:text-base font-extrabold text-[#061522]">
                    Works Engineering Center & Reception
                  </h5>
                  <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                    Customer engineering collaboration center, tool design studio, and administrative offices on Bagalur Road.
                  </p>
                </div>
              </div>

              {/* Lab Card */}
              <div className="flex-1 rounded-2xl sm:rounded-3xl bg-white border border-slate-200/90 shadow-md overflow-hidden flex flex-col justify-between group">
                <div className="relative h-36 sm:h-44 overflow-hidden bg-slate-100 flex items-center justify-center p-2">
                  <img
                    src="/images/facility/cme-salt-spray-testing-machine.png"
                    alt="CME Salt Spray Corrosion Testing Chamber"
                    className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-md bg-[#017AC3] text-white text-[11px] font-mono font-bold flex items-center gap-1">
                    <ShieldCheck className="w-3 h-3" />
                    <span>ASTM B117 Testing</span>
                  </div>
                </div>
                <div className="p-4 sm:p-5">
                  <h5 className="text-sm sm:text-base font-extrabold text-[#061522]">
                    In-House Salt Spray Corrosion Testing Lab
                  </h5>
                  <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                    CME environmental testing chamber ensuring all powder-coated and phosphated automotive components withstand over 500 hours of continuous salt spray.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
