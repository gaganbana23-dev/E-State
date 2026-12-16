import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Award, ShieldCheck, Globe2, Building2, ArrowRight, MapPin } from 'lucide-react';
import { fetchPopularLocations, fetchPublicPropertySummary } from '../store/propertiesSlice';
import { formatPrice } from '../utilities/formatters';
import heroVillaImg from '../assets/images/hero-villa.jpg';
import loc1Img from '../assets/images/loc-1.jpg';
import loc2Img from '../assets/images/loc-2.jpg';
import loc3Img from '../assets/images/loc-3.jpg';
import loc4Img from '../assets/images/loc-4.jpg';

const marketImages = [loc1Img, loc2Img, loc3Img, loc4Img];

export default function AboutPage() {
  const dispatch = useDispatch();
  const locations = useSelector((state) => state.properties.locations);
  const summary = useSelector((state) => state.properties.summary);

  useEffect(() => {
    dispatch(fetchPopularLocations());
    dispatch(fetchPublicPropertySummary());
  }, [dispatch]);

  return (
    <div className="bg-[#F7F8FA] min-h-screen">
      {/* Editorial Hero */}
      <section className="relative bg-[#101C2C] text-white py-20 lg:py-28 overflow-hidden">
        <img
          src={heroVillaImg}
          alt="EstateHub Architectural Heritage"
          className="absolute inset-0 w-full h-full object-cover opacity-25"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-[#C8A96B] mb-3">
            Our Heritage & Mission
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold max-w-3xl leading-tight">
            Curating exceptional homes across India.
          </h1>
          <p className="mt-5 text-base sm:text-lg text-white/80 max-w-2xl leading-relaxed">
            EstateHub helps Indian buyers, tenants, and property owners discover and manage distinctive homes through one verified, searchable portfolio.
          </p>
        </div>
      </section>

      {/* Brand Pillars */}
      <section className="py-16 lg:py-20 bg-white border-b border-[#101C2C]/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-8 rounded-2xl bg-[#F7F8FA] border border-[#101C2C]/8">
            <ShieldCheck className="w-7 h-7 text-[#C8A96B] mb-4" />
            <h2 className="font-serif text-2xl font-semibold text-[#101C2C]">
              Verified Provenance
            </h2>
            <p className="mt-3 text-sm text-[#5A6577] leading-relaxed">
              Every listing undergoes ownership verification, architectural review, and transparent comparable valuation before publication.
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-[#F7F8FA] border border-[#101C2C]/8">
            <Award className="w-7 h-7 text-[#C8A96B] mb-4" />
            <h2 className="font-serif text-2xl font-semibold text-[#101C2C]">
              Bespoke Advisory
            </h2>
            <p className="mt-3 text-sm text-[#5A6577] leading-relaxed">
              Our senior partners provide discreet sourcing, private viewing coordination, and transaction support across India.
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-[#F7F8FA] border border-[#101C2C]/8">
            <Globe2 className="w-7 h-7 text-[#C8A96B] mb-4" />
            <h2 className="font-serif text-2xl font-semibold text-[#101C2C]">
              Across India
            </h2>
            <p className="mt-3 text-sm text-[#5A6577] leading-relaxed">
              Explore residential and commercial listings across India's major property markets.
            </p>
          </div>
        </div>
      </section>

      {/* Metrics Strip */}
      <section className="py-14 bg-[#101C2C] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 gap-8 text-center">
          {[
            { value: summary ? formatPrice(summary.portfolioValue) : '—', label: 'Approved Portfolio Value' },
            { value: summary?.approvedListings ?? '—', label: 'Approved Indian Listings' },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="font-serif text-4xl sm:text-5xl font-semibold text-[#C8A96B]">
                {stat.value}
              </p>
              <p className="mt-2 text-xs uppercase tracking-[0.16em] text-white/70">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Regional Flagship Offices */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#B39252]">
                Indian Markets
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#101C2C] mt-1">
                Explore Active Locations
              </h2>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#101C2C] text-white text-sm font-semibold hover:bg-[#182940] transition-colors self-start md:self-auto"
            >
              <span>Schedule a Consultation</span>
              <ArrowRight className="w-4 h-4 text-[#C8A96B]" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {locations.map((market, index) => {
              const city = market.location.split(',')[0];
              return (
              <div
                key={market.location}
                className="bg-white rounded-2xl overflow-hidden border border-[#101C2C]/8 shadow-sm"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={marketImages[index % marketImages.length]}
                    alt={market.location}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#B39252]">
                    <Building2 className="w-3.5 h-3.5" />
                    <span>Active Market</span>
                  </div>
                  <h3 className="font-serif text-2xl font-semibold text-[#101C2C] mt-1">
                    {city}
                  </h3>
                  <p className="mt-1.5 flex items-start gap-1.5 text-xs text-[#5A6577]">
                    <MapPin className="w-3.5 h-3.5 text-[#C8A96B] shrink-0 mt-0.5" />
                    <span>{market.location} · {market.listingsCount} approved listings</span>
                  </p>
                </div>
              </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
