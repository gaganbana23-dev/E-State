import { useState } from 'react';
import { Search, MapPin, Home, IndianRupee, Sparkles } from 'lucide-react';
import heroVillaImg from '../assets/images/hero-villa.jpg';

const BUY_BUDGETS = [
  { label: 'Any Budget', value: 'All' },
  { label: 'Under ₹1 Cr', value: 'under-1cr' },
  { label: '₹1–3 Cr', value: '1cr-3cr' },
  { label: '₹3–5 Cr', value: '3cr-5cr' },
  { label: '₹5 Cr+', value: '5cr-plus' },
];

const RENT_BUDGETS = [
  { label: 'Any Budget', value: 'All' },
  { label: 'Under ₹50,000 / mo', value: 'under-50k' },
  { label: '₹50,000–₹1.5 lakh / mo', value: '50k-150k' },
  { label: '₹1.5 lakh+ / mo', value: '150k-plus' },
];

const COMMERCIAL_BUDGETS = [
  { label: 'Any Asset Price', value: 'All' },
  { label: 'Under ₹5 Cr', value: 'under-5cr' },
  { label: '₹5–15 Cr', value: '5cr-15cr' },
  { label: '₹15 Cr+', value: '15cr-plus' },
];

const ALL_BUDGETS = [{ label: 'Any Budget', value: 'All' }];

const PROPERTY_TYPES = {
  All: ['All', 'Villa', 'Penthouse', 'Townhouse', 'Estate', 'Apartment', 'Office Tower', 'Flagship Retail', 'Mixed-Use', 'Hospitality', 'Commercial'],
  Buy: ['All', 'Villa', 'Penthouse', 'Townhouse', 'Estate', 'Apartment'],
  Rent: ['All', 'Villa', 'Apartment', 'Estate', 'Townhouse'],
  Commercial: ['All', 'Office Tower', 'Flagship Retail', 'Mixed-Use', 'Hospitality', 'Commercial'],
};

export default function HeroSection({ onSearch, approvedListings = 0, portfolioValue = 0 }) {
  const [location, setLocation] = useState('');
  const [listingType, setListingType] = useState('All');
  const [propertyType, setPropertyType] = useState('All');
  const [budget, setBudget] = useState('All');

  const budgetOptions = listingType === 'All'
    ? ALL_BUDGETS
    : listingType === 'Rent'
      ? RENT_BUDGETS
      : listingType === 'Commercial'
        ? COMMERCIAL_BUDGETS
        : BUY_BUDGETS;
  const propertyTypes = PROPERTY_TYPES[listingType] || PROPERTY_TYPES.All;
  const formattedPortfolioValue = `₹${new Intl.NumberFormat('en-IN', {
    maximumFractionDigits: 1,
  }).format(portfolioValue / 10000000)} Cr`;

  const handleListingTypeChange = (nextType) => {
    setListingType(nextType);
    setPropertyType('All');
    setBudget('All');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch({
      location,
      listingType,
      propertyType,
      budget,
    });
  };

  return (
    <section className="relative min-h-[640px] lg:min-h-[720px] flex items-center overflow-hidden bg-[#101C2C]">
      {/* Full-bleed Architectural Background Image */}
      <img
        src={heroVillaImg}
        alt="Luxury glass and limestone villa at twilight with infinity pool"
        className="absolute inset-0 w-full h-full object-cover object-center scale-[1.02]"
      />

      {/* Multi-layered Deep Navy Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#101C2C]/75 via-[#101C2C]/55 to-[#101C2C]/88" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#101C2C]/75 via-transparent to-[#101C2C]/35" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
        <div className="max-w-3xl animate-fade-slide-up">
          {/* Eyebrow Pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-[#C8A96B]/40 text-[#F7F1E4] text-xs font-medium uppercase tracking-[0.2em] mb-6">
            <Sparkles className="w-3.5 h-3.5 text-[#C8A96B]" />
            <span>Curated Luxury Residences</span>
          </div>

          {/* Primary Headline */}
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-white leading-[1.08] tracking-tight">
            Find Your Perfect Place to Call Home.
          </h1>

          {/* Subtitle */}
          <p className="mt-5 text-base sm:text-lg text-white/85 max-w-2xl leading-relaxed font-normal">
            Explore verified homes, apartments, and commercial properties across India's leading cities and neighbourhoods.
          </p>
        </div>

        {/* Interactive Search Panel */}
        <form
          onSubmit={handleSubmit}
          className="mt-10 bg-white rounded-2xl p-3 sm:p-4 shadow-[0_24px_60px_rgba(16,28,44,0.35)] border border-white/60 animate-fade-slide-up"
        >
          {/* Top Buy / Rent Segmented Switch */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-2 pb-3 mb-3 border-b border-[#101C2C]/8">
            <div className="inline-flex p-1 rounded-xl bg-[#F7F8FA] border border-[#101C2C]/8">
              {['All', 'Buy', 'Rent', 'Commercial'].map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => handleListingTypeChange(mode)}
                  className={`px-5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    listingType === mode
                      ? 'bg-[#101C2C] text-white shadow-sm'
                      : 'text-[#5A6577] hover:text-[#101C2C]'
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>

            <div className="hidden sm:flex items-center gap-2 text-xs text-[#5A6577]">
              <span>Popular:</span>
              {['Mumbai', 'Bengaluru', 'Delhi', 'Hyderabad'].map((city) => (
                <button
                  key={city}
                  type="button"
                  onClick={() => setLocation(city)}
                  className="px-2.5 py-1 rounded-md bg-[#F7F8FA] hover:bg-[#F7F1E4] hover:text-[#101C2C] transition-colors font-medium cursor-pointer"
                >
                  {city}
                </button>
              ))}
            </div>
          </div>

          {/* Search Fields Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-center">
            {/* Location Input */}
            <div className="lg:col-span-4 flex items-center gap-3 px-3.5 py-2.5 rounded-xl bg-[#F7F8FA] border border-transparent focus-within:border-[#C8A96B] focus-within:bg-white transition-all">
              <MapPin className="w-5 h-5 text-[#C8A96B] shrink-0" />
              <div className="flex-1 min-w-0">
                <label
                  htmlFor="hero-location"
                  className="block text-[10px] font-semibold uppercase tracking-[0.15em] text-[#5A6577]"
                >
                  Location
                </label>
                <input
                  id="hero-location"
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="City, neighborhood, or estate..."
                  className="w-full bg-transparent text-sm font-medium text-[#101C2C] placeholder:text-[#5A6577]/65 focus:outline-none"
                />
              </div>
            </div>

            {/* Buy / Rent Selector */}
            <div className="lg:col-span-2 flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-[#F7F8FA] border border-transparent focus-within:border-[#C8A96B] focus-within:bg-white transition-all">
              <div className="flex-1 min-w-0">
                <label
                  htmlFor="hero-intent"
                  className="block text-[10px] font-semibold uppercase tracking-[0.15em] text-[#5A6577]"
                >
                  Listing Type
                </label>
                <select
                  id="hero-intent"
                  value={listingType}
                  onChange={(e) => handleListingTypeChange(e.target.value)}
                  className="w-full bg-transparent text-sm font-medium text-[#101C2C] focus:outline-none cursor-pointer"
                >
                  <option value="All">All Properties</option>
                  <option value="Buy">Buy Property</option>
                  <option value="Rent">Rent Residence</option>
                  <option value="Commercial">Commercial Property</option>
                </select>
              </div>
            </div>

            {/* Property Type */}
            <div className="lg:col-span-2 flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-[#F7F8FA] border border-transparent focus-within:border-[#C8A96B] focus-within:bg-white transition-all">
              <Home className="w-4 h-4 text-[#C8A96B] shrink-0" />
              <div className="flex-1 min-w-0">
                <label
                  htmlFor="hero-property-type"
                  className="block text-[10px] font-semibold uppercase tracking-[0.15em] text-[#5A6577]"
                >
                  Property Type
                </label>
                <select
                  id="hero-property-type"
                  value={propertyType}
                  onChange={(e) => setPropertyType(e.target.value)}
                  className="w-full bg-transparent text-sm font-medium text-[#101C2C] focus:outline-none cursor-pointer"
                >
                  {propertyTypes.map((type) => (
                    <option key={type} value={type}>
                      {type === 'All' ? 'All Types' : type}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Budget */}
            <div className="lg:col-span-2 flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-[#F7F8FA] border border-transparent focus-within:border-[#C8A96B] focus-within:bg-white transition-all">
              <IndianRupee className="w-4 h-4 text-[#C8A96B] shrink-0" />
              <div className="flex-1 min-w-0">
                <label
                  htmlFor="hero-budget"
                  className="block text-[10px] font-semibold uppercase tracking-[0.15em] text-[#5A6577]"
                >
                  Budget
                </label>
                <select
                  id="hero-budget"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="w-full bg-transparent text-sm font-medium text-[#101C2C] focus:outline-none cursor-pointer"
                >
                  {budgetOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Search Button */}
            <div className="lg:col-span-2 sm:col-span-2">
              <button
                type="submit"
                className="w-full h-[54px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#101C2C] hover:bg-[#182940] text-white text-sm font-semibold tracking-wide shadow-md hover:shadow-lg transition-all cursor-pointer border border-[#C8A96B]/40"
              >
                <Search className="w-4 h-4 text-[#C8A96B]" />
                <span>Search</span>
              </button>
            </div>
          </div>
        </form>

        <div className="mt-8 flex flex-wrap items-center gap-x-10 gap-y-4 text-white/85">
          <div>
            <p className="font-serif text-2xl sm:text-3xl font-semibold text-white">{approvedListings.toLocaleString()}</p>
            <p className="text-xs uppercase tracking-[0.15em] text-white/65">Approved Listings</p>
          </div>
          <div className="h-8 w-px bg-white/20 hidden sm:block" />
          <div>
            <p className="font-serif text-2xl sm:text-3xl font-semibold text-[#C8A96B]">{formattedPortfolioValue}</p>
            <p className="text-xs uppercase tracking-[0.15em] text-white/65">Approved Portfolio Value</p>
          </div>
        </div>
      </div>
    </section>
  );
}
