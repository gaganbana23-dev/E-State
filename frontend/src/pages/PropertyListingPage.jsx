import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  Search,
  LayoutGrid,
  List,
  SlidersHorizontal,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  SearchX,
  MapPin,
} from 'lucide-react';
import PropertyCard from '../components/PropertyCard';
import PropertySkeleton from '../components/PropertySkeleton';
import { fetchProperties } from '../store/propertiesSlice';

const ITEMS_PER_PAGE = 6;

const PRICE_RANGES_BY_TYPE = {
  Buy: [
    { label: 'Any Price', min: 0, max: Infinity },
    { label: 'Under ₹1 Cr', min: 0, max: 10000000 },
    { label: '₹1–3 Cr', min: 10000000, max: 30000000 },
    { label: '₹3–5 Cr', min: 30000000, max: 50000000 },
    { label: '₹5 Cr+', min: 50000000, max: Infinity },
  ],
  Rent: [
    { label: 'Any Monthly Rent', min: 0, max: Infinity },
    { label: 'Under ₹50,000 / mo', min: 0, max: 50000 },
    { label: '₹50,000–₹1.5 lakh / mo', min: 50000, max: 150000 },
    { label: '₹1.5 lakh+ / mo', min: 150000, max: Infinity },
  ],
  Commercial: [
    { label: 'Any Asset Price', min: 0, max: Infinity },
    { label: 'Under ₹5 Cr', min: 0, max: 50000000 },
    { label: '₹5–15 Cr', min: 50000000, max: 150000000 },
    { label: '₹15 Cr+', min: 150000000, max: Infinity },
  ],
};

const PROPERTY_TYPES_BY_CATEGORY = {
  Buy: ['All', 'Villa', 'Penthouse', 'Townhouse', 'Estate', 'Apartment'],
  Rent: ['All', 'Villa', 'Apartment', 'Estate', 'Townhouse'],
  Commercial: ['All', 'Office Tower', 'Flagship Retail', 'Mixed-Use', 'Hospitality'],
};

const AREA_OPTIONS = [
  { label: 'Any Size', value: 0 },
  { label: '2,500+ sq ft', value: 2500 },
  { label: '4,000+ sq ft', value: 4000 },
  { label: '5,500+ sq ft', value: 5500 },
  { label: '8,000+ sq ft', value: 8000 },
];

export default function PropertyListingPage({ listingType, eyebrow, title, description }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const dispatch = useDispatch();
  const { items: paginatedItems, total, totalPages: apiTotalPages, loading: isLoading, error } = useSelector((state) => state.properties);

  const [locationQuery, setLocationQuery] = useState(searchParams.get('location') || '');
  const [priceRangeIdx, setPriceRangeIdx] = useState(0);
  const [minBhk, setMinBhk] = useState('All');
  const [propertyType, setPropertyType] = useState('All');
  const [minArea, setMinArea] = useState(0);
  const [sortBy, setSortBy] = useState('newest');
  const [viewMode, setViewMode] = useState('grid');
  const [currentPage, setCurrentPage] = useState(1);
  const priceRanges = PRICE_RANGES_BY_TYPE[listingType] || PRICE_RANGES_BY_TYPE.Buy;
  const propertyTypes = PROPERTY_TYPES_BY_CATEGORY[listingType] || PROPERTY_TYPES_BY_CATEGORY.Buy;

  // Sync URL query param ?location= when navigating between routes
  useEffect(() => {
    const paramLoc = searchParams.get('location') || '';
    setLocationQuery(paramLoc);
    setPriceRangeIdx(0);
    setMinBhk('All');
    setPropertyType('All');
    setMinArea(0);
    setCurrentPage(1);
  }, [listingType, searchParams]);

  useEffect(() => {
    const selectedRange = priceRanges[priceRangeIdx] || priceRanges[0];
    const timer = setTimeout(() => {
      dispatch(fetchProperties({
        listingType,
        location: locationQuery.trim() || undefined,
        minPrice: selectedRange.min > 0 ? selectedRange.min : undefined,
        maxPrice: Number.isFinite(selectedRange.max) ? selectedRange.max : undefined,
        bedrooms: minBhk === 'All' ? undefined : minBhk,
        propertyType: propertyType === 'All' ? undefined : propertyType,
        minArea: Number(minArea) > 0 ? minArea : undefined,
        sort: sortBy,
        page: currentPage,
        limit: ITEMS_PER_PAGE,
      }));
    }, 250);
    return () => clearTimeout(timer);
  }, [dispatch, listingType, locationQuery, priceRangeIdx, priceRanges, minBhk, propertyType, minArea, sortBy, currentPage]);

  const totalPages = Math.max(1, apiTotalPages);
  const safePage = Math.min(currentPage, totalPages);

  const handleReset = () => {
    setLocationQuery('');
    setPriceRangeIdx(0);
    setMinBhk('All');
    setPropertyType('All');
    setMinArea(0);
    setSortBy('newest');
    setCurrentPage(1);
    if (searchParams.has('location')) {
      setSearchParams({});
    }
  };

  const handleFilterChange = (setter) => (value) => {
    setter(value);
    setCurrentPage(1);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 220, behavior: 'smooth' });
  };

  return (
    <div className="bg-[#F7F8FA] min-h-screen">
      {/* Page Header Banner */}
      <section className="bg-[#101C2C] text-white py-14 lg:py-16 border-b border-[#C8A96B]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-[#C8A96B] mb-2.5">
            {eyebrow}
          </span>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h1 className="font-serif text-4xl sm:text-5xl font-semibold tracking-tight text-white">
                {title}
              </h1>
              <p className="mt-3 text-base text-white/75 max-w-2xl leading-relaxed">
                {description}
              </p>
            </div>
            <div className="px-5 py-3 rounded-xl bg-white/8 border border-white/15 text-sm shrink-0">
              <span className="text-white/65">Available Portfolio: </span>
              <span className="font-semibold text-[#C8A96B]">
                {total} {total === 1 ? 'Listing' : 'Listings'}
              </span>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12">
        {/* Filter Bar */}
        <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-[0_8px_30px_rgba(16,28,44,0.06)] border border-[#101C2C]/8 mb-8">
          <div className="flex items-center justify-between gap-3 mb-4 pb-3 border-b border-[#101C2C]/8">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#101C2C]">
              <SlidersHorizontal className="w-4 h-4 text-[#C8A96B]" />
              <span>Filter & Refine</span>
            </div>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5A6577] hover:text-[#101C2C] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5 text-[#C8A96B]" />
              <span>Reset Filters</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3.5">
            {/* Location Search */}
            <div className="lg:col-span-2">
              <label
                htmlFor="filter-location"
                className="block text-[11px] font-semibold uppercase tracking-wider text-[#5A6577] mb-1.5"
              >
                Location or Name
              </label>
              <div className="relative">
                <MapPin className="w-4 h-4 text-[#C8A96B] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="filter-location"
                  type="text"
                  value={locationQuery}
                  onChange={(e) => {
                    setLocationQuery(e.target.value);
                    setCurrentPage(1);
                  }}
                  placeholder="Mumbai, Bengaluru, Delhi..."
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-[#F7F8FA] border border-[#101C2C]/10 text-sm text-[#101C2C] focus:outline-none focus:border-[#C8A96B] focus:bg-white transition-all"
                />
              </div>
            </div>

            {/* Price Range */}
            <div>
              <label
                htmlFor="filter-price"
                className="block text-[11px] font-semibold uppercase tracking-wider text-[#5A6577] mb-1.5"
              >
                Price Range
              </label>
              <select
                id="filter-price"
                value={priceRangeIdx}
                onChange={(e) => handleFilterChange(setPriceRangeIdx)(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F8FA] border border-[#101C2C]/10 text-sm text-[#101C2C] focus:outline-none focus:border-[#C8A96B] cursor-pointer"
              >
                {priceRanges.map((range, idx) => (
                  <option key={range.label} value={idx}>
                    {range.label}
                  </option>
                ))}
              </select>
            </div>

            {/* BHK / Suites */}
            <div>
              <label
                htmlFor="filter-bhk"
                className="block text-[11px] font-semibold uppercase tracking-wider text-[#5A6577] mb-1.5"
              >
                {listingType === 'Commercial' ? 'Min Suites' : 'Bedrooms (BHK)'}
              </label>
              <select
                id="filter-bhk"
                value={minBhk}
                onChange={(e) => handleFilterChange(setMinBhk)(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F8FA] border border-[#101C2C]/10 text-sm text-[#101C2C] focus:outline-none focus:border-[#C8A96B] cursor-pointer"
              >
                <option value="All">Any</option>
                <option value="2">2+ {listingType === 'Commercial' ? 'Suites' : 'BHK'}</option>
                <option value="3">3+ {listingType === 'Commercial' ? 'Suites' : 'BHK'}</option>
                <option value="4">4+ {listingType === 'Commercial' ? 'Suites' : 'BHK'}</option>
                <option value="5">5+ {listingType === 'Commercial' ? 'Suites' : 'BHK'}</option>
              </select>
            </div>

            {/* Property Type */}
            <div>
              <label
                htmlFor="filter-type"
                className="block text-[11px] font-semibold uppercase tracking-wider text-[#5A6577] mb-1.5"
              >
                Property Type
              </label>
              <select
                id="filter-type"
                value={propertyType}
                onChange={(e) => handleFilterChange(setPropertyType)(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F8FA] border border-[#101C2C]/10 text-sm text-[#101C2C] focus:outline-none focus:border-[#C8A96B] cursor-pointer"
              >
                {propertyTypes.map((type) => (
                  <option key={type} value={type}>
                    {type === 'All' ? 'All Types' : type}
                  </option>
                ))}
              </select>
            </div>

            {/* Area */}
            <div>
              <label
                htmlFor="filter-area"
                className="block text-[11px] font-semibold uppercase tracking-wider text-[#5A6577] mb-1.5"
              >
                Minimum Area
              </label>
              <select
                id="filter-area"
                value={minArea}
                onChange={(e) => handleFilterChange(setMinArea)(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F8FA] border border-[#101C2C]/10 text-sm text-[#101C2C] focus:outline-none focus:border-[#C8A96B] cursor-pointer"
              >
                {AREA_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Sort & View Controls Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-7">
          <p className="text-sm text-[#5A6577]">
            Showing{' '}
            <span className="font-semibold text-[#101C2C]">
              {total === 0 ? 0 : (safePage - 1) * ITEMS_PER_PAGE + 1}–
              {Math.min(safePage * ITEMS_PER_PAGE, total)}
            </span>{' '}
            of <span className="font-semibold text-[#101C2C]">{total}</span>{' '}
            properties
            {locationQuery && (
              <span>
                {' '}
                matching <span className="font-semibold text-[#B39252]">“{locationQuery}”</span>
              </span>
            )}
          </p>

          <div className="flex items-center gap-3 self-start sm:self-auto">
            <div className="flex items-center gap-2">
              <label htmlFor="sort-select" className="text-xs font-semibold uppercase tracking-wider text-[#5A6577]">
                Sort:
              </label>
              <select
                id="sort-select"
                value={sortBy}
                onChange={(e) => handleFilterChange(setSortBy)(e.target.value)}
                className="px-3.5 py-2 rounded-xl bg-white border border-[#101C2C]/12 text-sm font-medium text-[#101C2C] focus:outline-none focus:border-[#C8A96B] cursor-pointer"
              >
                <option value="newest">Newest Listed</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>

            {/* Grid / List Toggle */}
            <div className="inline-flex p-1 rounded-xl bg-white border border-[#101C2C]/12">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                aria-label="Grid view"
                aria-pressed={viewMode === 'grid'}
                className={`p-2 rounded-lg transition-colors cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-[#101C2C] text-[#C8A96B]'
                    : 'text-[#5A6577] hover:text-[#101C2C]'
                }`}
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode('list')}
                aria-label="List view"
                aria-pressed={viewMode === 'list'}
                className={`p-2 rounded-lg transition-colors cursor-pointer ${
                  viewMode === 'list'
                    ? 'bg-[#101C2C] text-[#C8A96B]'
                    : 'text-[#5A6577] hover:text-[#101C2C]'
                }`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Listings Area: Loading / Empty / Results */}
        {isLoading ? (
          <div
            className={
              viewMode === 'grid'
                ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7'
                : 'space-y-6'
            }
          >
            {Array.from({ length: 3 }).map((_, idx) => (
              <PropertySkeleton key={idx} layout={viewMode} />
            ))}
          </div>
        ) : error ? (
          <p role="alert" className="py-10 text-center text-sm text-red-700">{error}</p>
        ) : paginatedItems.length > 0 ? (
          <>
            <div
              className={
                viewMode === 'grid'
                  ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7'
                  : 'space-y-6'
              }
            >
              {paginatedItems.map((property) => (
                <PropertyCard
                  key={property.id}
                  property={property}
                  layout={viewMode}
                  showTimestamp
                  showCompare
                />
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <nav
                aria-label="Pagination"
                className="mt-12 flex items-center justify-center gap-2"
              >
                <button
                  type="button"
                  disabled={safePage === 1}
                  onClick={() => handlePageChange(safePage - 1)}
                  className="inline-flex items-center gap-1 px-3.5 py-2.5 rounded-xl bg-white border border-[#101C2C]/12 text-sm font-medium text-[#101C2C] disabled:opacity-40 disabled:cursor-not-allowed hover:border-[#C8A96B] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Prev</span>
                </button>

                {Array.from({ length: totalPages }).map((_, idx) => {
                  const page = idx + 1;
                  return (
                    <button
                      key={page}
                      type="button"
                      onClick={() => handlePageChange(page)}
                      aria-current={safePage === page ? 'page' : undefined}
                      className={`w-10 h-10 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                        safePage === page
                          ? 'bg-[#101C2C] text-white border border-[#C8A96B]/40 shadow-sm'
                          : 'bg-white text-[#101C2C] border border-[#101C2C]/12 hover:border-[#C8A96B]'
                      }`}
                    >
                      {page}
                    </button>
                  );
                })}

                <button
                  type="button"
                  disabled={safePage === totalPages}
                  onClick={() => handlePageChange(safePage + 1)}
                  className="inline-flex items-center gap-1 px-3.5 py-2.5 rounded-xl bg-white border border-[#101C2C]/12 text-sm font-medium text-[#101C2C] disabled:opacity-40 disabled:cursor-not-allowed hover:border-[#C8A96B] transition-colors cursor-pointer"
                >
                  <span>Next</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </nav>
            )}
          </>
        ) : (
          <div className="bg-white rounded-3xl p-12 text-center border border-[#101C2C]/10 shadow-sm max-w-2xl mx-auto my-8">
            <div className="w-16 h-16 rounded-2xl bg-[#F7F1E4] flex items-center justify-center mx-auto mb-5">
              <SearchX className="w-8 h-8 text-[#B39252]" />
            </div>
            <h2 className="font-serif text-3xl font-semibold text-[#101C2C]">
              No Properties Match Your Filters
            </h2>
            <p className="mt-3 text-sm text-[#5A6577] leading-relaxed">
              We could not find any {listingType.toLowerCase()} listings matching your current location, budget, or area criteria. Reset your filters to explore our full portfolio.
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#101C2C] text-white text-sm font-semibold hover:bg-[#182940] transition-colors cursor-pointer"
            >
              <Search className="w-4 h-4 text-[#C8A96B]" />
              <span>View All {listingType} Listings</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
