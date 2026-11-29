import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  CheckCircle2,
  ArrowUpRight,
  X,
  Maximize2,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
  Layers,
  Sparkles,
  Award,
} from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import {
  ALL_PRODUCTS,
  PRODUCT_CATEGORIES,
  type ProductItem,
} from '../../data/productsData';
import SkewButton from '../ui/SkewButton';

export const PartsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [featuredOnly, setFeaturedOnly] = useState<boolean>(false);
  const [activeModalProduct, setActiveModalProduct] = useState<ProductItem | null>(null);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const itemsPerPage = 9;

  // Filter products based on category, search, and featured toggle
  const filteredProducts = useMemo(() => {
    let list = ALL_PRODUCTS;

    if (selectedCategory !== 'all') {
      list = list.filter((p) => p.category === selectedCategory);
    }

    if (featuredOnly) {
      list = list.filter((p) => p.isFeatured);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.code.toLowerCase().includes(q) ||
          p.application.toLowerCase().includes(q) ||
          p.material.toLowerCase().includes(q) ||
          p.process.toLowerCase().includes(q) ||
          p.standard.toLowerCase().includes(q)
      );
    }

    return list;
  }, [selectedCategory, searchQuery, featuredOnly]);

  // Reset to first page when filters change
  const handleCategoryChange = (catId: string) => {
    setSelectedCategory(catId);
    setCurrentPage(1);
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    setCurrentPage(1);
  };

  // Pagination calculations
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const paginatedProducts = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredProducts.slice(start, start + itemsPerPage);
  }, [filteredProducts, currentPage, itemsPerPage]);

  const activeCategoryMeta = useMemo(() => {
    return PRODUCT_CATEGORIES.find((c) => c.id === selectedCategory) || PRODUCT_CATEGORIES[0];
  }, [selectedCategory]);

  return (
    <section id="parts" className="scroll-mt-28 py-20 sm:py-28 bg-[#F7FAFC] relative overflow-hidden">
      {/* Blueprint grid background */}
      <div className="absolute inset-0 blueprint-grid opacity-60 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <SectionHeading
          badge="Manufactured Components • 52 Verified Parts"
          title="TYPES OF PARTS & PRODUCTS"
          subtitle="Commercial vehicle crash safety systems, chassis structural fabrications, battery frameworks, and precision stamped components manufactured at Qualitech Hosur Works."
          align="center"
          className="mb-10 sm:mb-12"
        />

        {/* Category Filter Tabs Bar with Horizontal Scroll for Mobile */}
        <div className="mb-8">
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-slate-300">
            {PRODUCT_CATEGORIES.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleCategoryChange(cat.id)}
                  className={`shrink-0 inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-mono font-bold transition-all cursor-pointer border ${
                    isSelected
                      ? 'bg-[#017AC3] text-white border-[#017AC3] shadow-md shadow-[#017AC3]/20'
                      : 'bg-white text-slate-700 hover:text-[#017AC3] hover:border-[#017AC3]/40 border-slate-200/90'
                  }`}
                >
                  <span>{cat.name}</span>
                  <span
                    className={`px-1.5 py-0.2 rounded-md text-[10px] font-bold ${
                      isSelected
                        ? 'bg-white/20 text-white'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {cat.count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Category Meta Description Banner */}
          <div className="mt-3 px-4 py-3 rounded-xl bg-white border border-slate-200/80 shadow-2xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs sm:text-sm">
            <div className="flex items-center gap-2 text-slate-700">
              <span className="w-2 h-2 rounded-full bg-[#017AC3] shrink-0" />
              <span className="font-bold text-[#061522]">{activeCategoryMeta.name}:</span>
              <span className="text-slate-600">{activeCategoryMeta.description}</span>
            </div>
            <span className="shrink-0 px-2.5 py-0.5 rounded-full bg-[#017AC3]/10 text-[#017AC3] font-mono text-xs font-bold">
              {activeCategoryMeta.badge}
            </span>
          </div>
        </div>

        {/* Search & Quick Filter Controls */}
        <div className="mb-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          {/* Search Box */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={handleSearchChange}
              placeholder="Search by part name, Ashok Leyland, Ecomet, Boss, material, code..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-slate-200/90 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#017AC3] focus:ring-2 focus:ring-[#017AC3]/20 shadow-2xs transition-all"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                aria-label="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Right Toggles */}
          <div className="flex items-center gap-3 self-end sm:self-auto">
            <button
              type="button"
              onClick={() => {
                setFeaturedOnly(!featuredOnly);
                setCurrentPage(1);
              }}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-mono font-bold transition-all border cursor-pointer ${
                featuredOnly
                  ? 'bg-amber-50 text-amber-800 border-amber-300'
                  : 'bg-white text-slate-600 border-slate-200/90 hover:border-slate-300'
              }`}
            >
              <Sparkles className={`w-3.5 h-3.5 ${featuredOnly ? 'text-amber-500' : 'text-slate-400'}`} />
              <span>Flagship Only</span>
            </button>

            <span className="text-xs font-mono text-slate-500">
              Showing <strong className="text-[#061522]">{filteredProducts.length}</strong> parts
            </span>
          </div>
        </div>

        {/* Product Cards Grid - Perfectly Aligned Containers */}
        {paginatedProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 items-stretch">
            {paginatedProducts.map((product) => (
              <div
                key={product.id}
                className="rounded-2xl sm:rounded-3xl bg-white border border-slate-200/90 shadow-md hover:shadow-xl transition-all duration-300 p-5 sm:p-6 flex flex-col justify-between group overflow-hidden relative"
              >
                {/* Top: Image & Header Info */}
                <div>
                  {/* Category & Code Badges */}
                  <div className="flex items-center justify-between gap-2 text-xs font-mono mb-3">
                    <span className="px-2.5 py-0.5 rounded-md bg-[#017AC3]/10 text-[#017AC3] font-bold text-[11px] truncate">
                      {product.categoryName}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-600 text-[10px] font-semibold tracking-wider shrink-0">
                      {product.code}
                    </span>
                  </div>

                  {/* Clean White Studio Image Container with Hover Zoom */}
                  <div
                    onClick={() => setActiveModalProduct(product)}
                    className="relative w-full h-52 sm:h-56 rounded-xl sm:rounded-2xl bg-white border border-slate-100 flex items-center justify-center p-4 overflow-hidden mb-4 shadow-2xs group cursor-pointer"
                  >
                    <div className="absolute inset-0 blueprint-grid opacity-15 pointer-events-none" />

                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-contain filter drop-shadow-sm transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />

                    {/* Quick Inspect Pill */}
                    <div className="absolute bottom-2.5 right-2.5 opacity-0 group-hover:opacity-100 transition-opacity bg-[#061522]/85 text-white px-2.5 py-1 rounded-lg text-[11px] font-mono font-medium flex items-center gap-1.5 shadow-md">
                      <Maximize2 className="w-3 h-3 text-[#017AC3]" />
                      <span>Inspect</span>
                    </div>

                    {product.isFeatured && (
                      <div className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-md bg-amber-500 text-white text-[10px] font-mono font-bold uppercase tracking-wider shadow-xs flex items-center gap-1">
                        <Award className="w-3 h-3" />
                        <span>Key Part</span>
                      </div>
                    )}
                  </div>

                  {/* Vehicle Application Line */}
                  <div className="flex items-center gap-1.5 text-xs font-mono text-[#017AC3] font-bold mb-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#017AC3]" />
                    <span className="truncate">{product.application}</span>
                  </div>

                  {/* Product Title */}
                  <h3
                    onClick={() => setActiveModalProduct(product)}
                    className="text-base sm:text-lg font-extrabold text-[#061522] group-hover:text-[#017AC3] transition-colors leading-snug cursor-pointer line-clamp-2"
                  >
                    {product.name}
                  </h3>

                  {/* Engineering Description */}
                  <p className="mt-2 text-xs sm:text-sm text-slate-600 line-clamp-2 leading-relaxed">
                    {product.description}
                  </p>

                  {/* Specifications Pills */}
                  <div className="mt-3.5 pt-3 border-t border-slate-100 space-y-1.5 text-xs">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-mono text-[10px] uppercase text-slate-400 font-semibold shrink-0">Material</span>
                      <span className="font-medium text-slate-800 text-right truncate text-[11px]">{product.material}</span>
                    </div>
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-mono text-[10px] uppercase text-slate-400 font-semibold shrink-0">Process</span>
                      <span className="font-medium text-slate-800 text-right truncate text-[11px]">{product.process}</span>
                    </div>
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-mono text-[10px] uppercase text-slate-400 font-semibold shrink-0">Finish</span>
                      <span className="font-medium text-slate-800 text-right truncate text-[11px]">{product.finish}</span>
                    </div>
                  </div>
                </div>

                {/* Bottom Action Footer */}
                <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveModalProduct(product)}
                    className="text-xs font-mono font-bold text-[#017AC3] hover:text-[#061522] transition-colors inline-flex items-center gap-1 cursor-pointer"
                  >
                    <span>Full Specs</span>
                    <Maximize2 className="w-3 h-3" />
                  </button>

                  <a
                    href={`#contact?part=${encodeURIComponent(product.name)}`}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#017AC3]/10 hover:bg-[#017AC3] text-[#017AC3] hover:text-white transition-all text-xs font-mono font-bold"
                  >
                    <span>RFQ Enquire</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl bg-white border border-slate-200/90 p-12 text-center max-w-lg mx-auto">
            <Layers className="w-10 h-10 text-slate-400 mx-auto mb-3" />
            <h4 className="text-base font-extrabold text-[#061522]">No components match your search</h4>
            <p className="mt-1 text-xs text-slate-500">
              Try adjusting your query or resetting category filters to see more parts.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
                setFeaturedOnly(false);
              }}
              className="mt-4 px-4 py-2 rounded-xl bg-[#017AC3] text-white text-xs font-mono font-bold shadow-sm cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div className="mt-10 flex items-center justify-between border-t border-slate-200/90 pt-6">
            <span className="text-xs font-mono text-slate-500">
              Page <strong className="text-[#061522]">{currentPage}</strong> of{' '}
              <strong className="text-[#061522]">{totalPages}</strong> ({filteredProducts.length} components)
            </span>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="w-9 h-9 rounded-xl bg-white border border-slate-200/90 text-slate-700 hover:text-[#017AC3] hover:border-[#017AC3]/50 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center transition-all cursor-pointer shadow-2xs"
                aria-label="Previous page"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              {Array.from({ length: totalPages }).map((_, idx) => {
                const pageNum = idx + 1;
                const isCurrent = pageNum === currentPage;
                return (
                  <button
                    key={pageNum}
                    type="button"
                    onClick={() => setCurrentPage(pageNum)}
                    className={`w-9 h-9 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer ${
                      isCurrent
                        ? 'bg-[#017AC3] text-white shadow-sm'
                        : 'bg-white border border-slate-200/90 text-slate-700 hover:text-[#017AC3]'
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="w-9 h-9 rounded-xl bg-white border border-slate-200/90 text-slate-700 hover:text-[#017AC3] hover:border-[#017AC3]/50 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center transition-all cursor-pointer shadow-2xs"
                aria-label="Next page"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Global Component Inquiries Banner */}
        <div className="mt-14 rounded-2xl sm:rounded-3xl bg-gradient-to-r from-[#061522] to-[#0c2438] text-white p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl border border-white/10">
          <div>
            <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-[#017AC3]/30 text-[#017AC3] font-mono text-xs font-bold mb-2">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Custom Automotive & Industrial Tooling</span>
            </div>
            <h4 className="text-xl sm:text-2xl font-extrabold text-white">
              Need custom sheet metal stampings, brackets, or chassis weldments?
            </h4>
            <p className="mt-1 text-slate-300 text-xs sm:text-sm max-w-2xl">
              We design in-house press tooling, progressive dies, and robotic welding fixtures tailored to your engineering drawings and OEM fitment tolerances.
            </p>
          </div>

          <div className="shrink-0">
            <SkewButton
              href="#contact"
              variant="white"
              className="!py-3 !px-7 shadow-lg"
              icon={<ArrowUpRight className="w-4 h-4 text-[#017AC3]" />}
            >
              Submit Drawing / RFQ
            </SkewButton>
          </div>
        </div>
      </div>

      {/* High-Resolution Component Inspection Modal */}
      <AnimatePresence>
        {activeModalProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#061522]/80 backdrop-blur-sm overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="relative w-full max-w-3xl rounded-3xl bg-white border border-slate-200/90 shadow-2xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setActiveModalProduct(null)}
                className="absolute top-5 right-5 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Modal Content */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                {/* Large Image Showcase */}
                <div className="md:col-span-6 rounded-2xl bg-white border border-slate-200 p-4 flex items-center justify-center h-64 sm:h-80 relative overflow-hidden shadow-2xs">
                  <div className="absolute inset-0 blueprint-grid opacity-20 pointer-events-none" />
                  <img
                    src={activeModalProduct.image}
                    alt={activeModalProduct.name}
                    className="w-full h-full object-contain filter drop-shadow-md"
                  />
                </div>

                {/* Details */}
                <div className="md:col-span-6 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-mono text-[#017AC3] font-bold mb-1">
                      <span className="px-2 py-0.5 rounded bg-[#017AC3]/10">
                        {activeModalProduct.categoryName}
                      </span>
                      <span className="text-slate-400">•</span>
                      <span className="text-slate-600">{activeModalProduct.code}</span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-extrabold text-[#061522] leading-tight">
                      {activeModalProduct.name}
                    </h3>

                    <div className="mt-2 text-xs font-mono text-slate-600 font-semibold bg-slate-50 p-2 rounded-lg border border-slate-200/80">
                      Application: {activeModalProduct.application}
                    </div>

                    <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {activeModalProduct.description}
                    </p>
                  </div>

                  {/* Detailed Specs Grid */}
                  <div className="mt-4 pt-3 border-t border-slate-200 grid grid-cols-2 gap-2 text-xs">
                    <div className="p-2 rounded-lg bg-slate-50 border border-slate-200/70">
                      <span className="font-mono text-[9px] uppercase text-slate-400 block font-semibold">Material Grade</span>
                      <strong className="text-slate-800 text-[11px] block mt-0.5">{activeModalProduct.material}</strong>
                    </div>
                    <div className="p-2 rounded-lg bg-slate-50 border border-slate-200/70">
                      <span className="font-mono text-[9px] uppercase text-slate-400 block font-semibold">Manufacturing Process</span>
                      <strong className="text-slate-800 text-[11px] block mt-0.5">{activeModalProduct.process}</strong>
                    </div>
                    <div className="p-2 rounded-lg bg-slate-50 border border-slate-200/70">
                      <span className="font-mono text-[9px] uppercase text-slate-400 block font-semibold">Surface Finish</span>
                      <strong className="text-slate-800 text-[11px] block mt-0.5">{activeModalProduct.finish}</strong>
                    </div>
                    <div className="p-2 rounded-lg bg-slate-50 border border-slate-200/70">
                      <span className="font-mono text-[9px] uppercase text-slate-400 block font-semibold">Safety / Testing Norm</span>
                      <strong className="text-slate-800 text-[11px] block mt-0.5">{activeModalProduct.standard}</strong>
                    </div>
                  </div>

                  {/* Highlights */}
                  <div className="mt-3 space-y-1">
                    {activeModalProduct.highlights.map((h, i) => (
                      <div key={i} className="flex items-center gap-1.5 text-xs text-slate-700">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>

                  {/* CTA */}
                  <div className="mt-5 pt-3 border-t border-slate-200 flex items-center justify-between gap-3">
                    <span className="text-[11px] font-mono text-slate-400">Hosur Plant Production</span>
                    <a
                      href={`#contact?part=${encodeURIComponent(activeModalProduct.name)}`}
                      onClick={() => setActiveModalProduct(null)}
                      className="px-4 py-2 rounded-xl bg-[#017AC3] hover:bg-[#075985] text-white text-xs font-mono font-bold transition-all shadow-md inline-flex items-center gap-1.5"
                    >
                      <span>Request Quote for this Part</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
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

export default PartsSection;
