import { Link } from 'react-router-dom';
import { Home, Search, Compass } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <section className="py-24 lg:py-32 bg-[#F7F8FA] px-4">
      <div className="max-w-2xl mx-auto text-center bg-white rounded-3xl p-10 sm:p-14 border border-[#101C2C]/8 shadow-[0_20px_50px_rgba(16,28,44,0.08)]">
        <div className="w-16 h-16 rounded-2xl bg-[#101C2C] text-[#C8A96B] flex items-center justify-center mx-auto mb-6 border border-[#C8A96B]/40">
          <Compass className="w-8 h-8" />
        </div>

        <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#B39252]">
          Error 404
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#101C2C] mt-2">
          Residence Not Found
        </h1>
        <p className="mt-4 text-base text-[#5A6577] leading-relaxed">
          The page or estate listing you requested could not be found. Return to our curated portfolio to continue exploring.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3.5">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#101C2C] text-white text-sm font-semibold hover:bg-[#182940] transition-colors"
          >
            <Home className="w-4 h-4 text-[#C8A96B]" />
            <span>Back to Homepage</span>
          </Link>
          <Link
            to="/buy"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-[#101C2C]/20 text-sm font-semibold text-[#101C2C] hover:bg-[#F7F8FA] transition-colors"
          >
            <Search className="w-4 h-4 text-[#C8A96B]" />
            <span>Browse Homes</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
