import { Link } from 'react-router-dom';
import { ArrowRight, PlusCircle } from 'lucide-react';

export default function CallToActionSection() {
  return (
    <section className="py-20 lg:py-24 bg-[#F7F8FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden bg-[#101C2C] px-6 py-14 sm:px-12 sm:py-16 lg:px-16 lg:py-20 shadow-[0_24px_60px_rgba(16,28,44,0.18)] border border-[#C8A96B]/25">
          {/* Decorative Gold Accent Gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#182940] via-[#101C2C] to-[#0B1420]" />
          <div className="absolute -right-24 -top-24 w-80 h-80 rounded-full bg-[#C8A96B]/15 blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-10">
            <div className="max-w-2xl">
              <span className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-[#C8A96B] mb-3">
                Begin Your Next Chapter
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-white leading-tight tracking-tight">
                Ready to Find Your Dream Residence or Showcase Your Property?
              </h2>
              <p className="mt-4 text-base text-white/75 leading-relaxed">
                Connect with an EstateHub private advisor for bespoke viewings, off-market access, or tailored property representation.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-stretch sm:items-center gap-4 shrink-0">
              <Link
                to="/buy"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-[#C8A96B] hover:bg-[#B39252] text-[#101C2C] text-sm font-semibold tracking-wide shadow-lg transition-all"
              >
                <span>Explore Properties</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                to="/list-property"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-white/10 hover:bg-white/18 text-white border border-white/25 text-sm font-semibold tracking-wide transition-all"
              >
                <PlusCircle className="w-4 h-4 text-[#C8A96B]" />
                <span>List Your Property</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
