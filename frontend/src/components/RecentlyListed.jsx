import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { Sparkles, ArrowRight } from 'lucide-react';
import PropertyCard from './PropertyCard';

export default function RecentlyListed() {
  const properties = useSelector((state) => state.properties.items);
  const recentlyListed = properties
    .filter((property) => property.status === 'Approved')
    .sort((left, right) => right.createdOrder - left.createdOrder)
    .slice(0, 3);

  return (
    <section className="py-20 lg:py-24 bg-[#F7F8FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#B39252] mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Fresh to Market</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#101C2C] tracking-tight">
              Recently Listed Properties
            </h2>
            <p className="mt-3 text-base text-[#5A6577] max-w-xl">
              Be the first to preview newly onboarded estates, private leases, and skyline residences.
            </p>
          </div>

          <Link
            to="/rent"
            className="inline-flex items-center gap-2 self-start md:self-auto px-5 py-3 rounded-xl bg-white border border-[#101C2C]/12 text-sm font-semibold text-[#101C2C] hover:border-[#C8A96B] hover:text-[#B39252] shadow-sm transition-all"
          >
            <span>Browse New Arrivals</span>
            <ArrowRight className="w-4 h-4 text-[#C8A96B]" />
          </Link>
        </div>

        {/* 3 Recent Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
          {recentlyListed.map((property) => (
            <PropertyCard key={property.id} property={property} showTimestamp />
          ))}
          {!recentlyListed.length && (
            <p className="md:col-span-2 lg:col-span-3 py-8 text-center text-sm text-[#5A6577]">
              New listings will appear here when approved.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
