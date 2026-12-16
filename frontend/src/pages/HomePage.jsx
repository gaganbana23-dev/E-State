import { useEffect, useState, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { X, SlidersHorizontal, SearchX } from 'lucide-react';
import HeroSection from '../components/HeroSection';
import FeaturedProperties from '../components/FeaturedProperties';
import PopularLocations from '../components/PopularLocations';
import RecentlyListed from '../components/RecentlyListed';
import WhyChooseSection from '../components/WhyChooseSection';
import CallToActionSection from '../components/CallToActionSection';
import PropertyCard from '../components/PropertyCard';
import { fetchProperties, fetchPublicPropertySummary } from '../store/propertiesSlice';

export default function HomePage() {
  const dispatch = useDispatch();
  const { items: properties, loading, error, total, summary } = useSelector((state) => state.properties);
  const [searchCriteria, setSearchCriteria] = useState(null);
  const resultsRef = useRef(null);

  useEffect(() => {
    dispatch(fetchProperties({ page: 1, limit: 50, sort: 'newest' }));
    dispatch(fetchPublicPropertySummary());
  }, [dispatch]);

  const handleSearch = (criteria) => {
    setSearchCriteria(criteria);
    const budgets = {
      'under-1cr': { maxPrice: 10000000 },
      '1cr-3cr': { minPrice: 10000000, maxPrice: 30000000 },
      '3cr-5cr': { minPrice: 30000000, maxPrice: 50000000 },
      '5cr-plus': { minPrice: 50000000 },
      'under-50k': { maxPrice: 50000 },
      '50k-150k': { minPrice: 50000, maxPrice: 150000 },
      '150k-plus': { minPrice: 150000 },
      'under-5cr': { maxPrice: 50000000 },
      '5cr-15cr': { minPrice: 50000000, maxPrice: 150000000 },
      '15cr-plus': { minPrice: 150000000 },
    };
    dispatch(fetchProperties({
      location: criteria.location || undefined,
      listingType: criteria.listingType,
      propertyType: criteria.propertyType === 'All' ? undefined : criteria.propertyType,
      ...(budgets[criteria.budget] || {}),
      page: 1,
      limit: 50,
    }));
    setTimeout(() => {
      resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  const clearSearch = () => {
    setSearchCriteria(null);
  };

  const filteredResults = searchCriteria ? properties : [];

  return (
    <div>
      <HeroSection
        onSearch={handleSearch}
        approvedListings={summary?.approvedListings ?? 0}
        portfolioValue={summary?.portfolioValue ?? 0}
      />

      {/* Interactive Search Results Panel (shown when user searches from Hero) */}
      {searchCriteria && (
        <section
          ref={resultsRef}
          className="py-14 bg-white border-b border-[#101C2C]/10 scroll-mt-20"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-5 border-b border-[#101C2C]/8">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#B39252]">
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  <span>Search Results</span>
                </div>
                <h2 className="font-serif text-3xl font-semibold text-[#101C2C] mt-1">
                  {loading ? '…' : total}{' '}
                  {filteredResults.length === 1 ? 'Residence' : 'Residences'} Matching Your Criteria
                </h2>
                <p className="text-sm text-[#5A6577] mt-1">
                  Intent: <span className="font-medium text-[#101C2C]">{searchCriteria.listingType}</span>
                  {searchCriteria.location && (
                    <>
                      {' '}· Location:{' '}
                      <span className="font-medium text-[#101C2C]">{searchCriteria.location}</span>
                    </>
                  )}
                  {searchCriteria.propertyType !== 'All' && (
                    <>
                      {' '}· Type:{' '}
                      <span className="font-medium text-[#101C2C]">{searchCriteria.propertyType}</span>
                    </>
                  )}
                </p>
              </div>

              <button
                type="button"
                onClick={clearSearch}
                className="inline-flex items-center gap-2 self-start sm:self-auto px-4 py-2.5 rounded-lg border border-[#101C2C]/15 text-sm font-medium text-[#101C2C] hover:bg-[#F7F8FA] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4 text-[#5A6577]" />
                <span>Clear Search</span>
              </button>
            </div>

            {error ? (
              <p role="alert" className="py-10 text-center text-sm text-red-700">{error}</p>
            ) : loading ? (
              <p className="py-10 text-center text-sm text-[#5A6577]">Searching available properties…</p>
            ) : filteredResults.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                {filteredResults.map((property) => (
                  <PropertyCard key={property.id} property={property} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12 px-4 rounded-2xl bg-[#F7F8FA] border border-[#101C2C]/8">
                <SearchX className="w-10 h-10 text-[#C8A96B] mx-auto mb-3" />
                <h3 className="text-lg font-semibold text-[#101C2C]">
                  No residences match these exact filters
                </h3>
                <p className="text-sm text-[#5A6577] mt-1 max-w-md mx-auto">
                  Try broadening your budget or clearing the location filter to explore our full curated collection below.
                </p>
                <button
                  type="button"
                  onClick={clearSearch}
                  className="mt-5 px-5 py-2.5 rounded-lg bg-[#101C2C] text-white text-sm font-semibold hover:bg-[#182940] transition-colors cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            )}
          </div>
        </section>
      )}

      <FeaturedProperties />
      <PopularLocations />
      <RecentlyListed />
      <WhyChooseSection />
      <CallToActionSection />
    </div>
  );
}
