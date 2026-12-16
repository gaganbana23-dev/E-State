import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  Heart,
  MapPin,
  BedDouble,
  Bath,
  Maximize2,
  ArrowUpRight,
  Clock,
  Scale,
} from 'lucide-react';
import { formatPrice, formatArea } from '../utilities/formatters';
import { useWishlist } from '../utilities/wishlistContext';
import { toggleCompare } from '../store/compareSlice';

export default function PropertyCard({
  property,
  showTimestamp = false,
  layout = 'grid',
  showCompare = false,
}) {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const compareIds = useSelector((state) => state.compare.ids);
  const [popHeart, setPopHeart] = useState(false);

  const saved = isWishlisted(property.id);
  const compared = compareIds.includes(property.id);

  const handleToggleWishlist = (e) => {
    e.stopPropagation();
    toggleWishlist(property.id);
    setPopHeart(true);
    setTimeout(() => setPopHeart(false), 380);
  };

  const handleToggleCompare = (e) => {
    e.stopPropagation();
    dispatch(toggleCompare(property.id));
  };

  const handleOpenDetail = () => {
    navigate(`/property/${property.id}`);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleOpenDetail();
    }
  };

  const isList = layout === 'list';

  return (
    <article
      role="link"
      tabIndex={0}
      onClick={handleOpenDetail}
      onKeyDown={handleKeyDown}
      className={`group bg-white rounded-2xl overflow-hidden border border-[#101C2C]/8 shadow-[0_8px_28px_rgba(16,28,44,0.05)] hover:shadow-[0_20px_48px_rgba(16,28,44,0.12)] hover:-translate-y-1 transition-all duration-400 cursor-pointer flex ${
        isList ? 'flex-col md:flex-row' : 'flex-col'
      } focus:outline-none focus:ring-2 focus:ring-[#C8A96B]`}
    >
      {/* Image Container */}
      <div
        className={`relative overflow-hidden bg-[#101C2C]/10 ${
          isList ? 'aspect-[16/10] md:aspect-auto md:w-80 lg:w-96 shrink-0' : 'aspect-[16/10]'
        }`}
      >
        <img
          src={property.image}
          alt={property.title}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
        />

        {/* Subtle Top/Bottom Gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#101C2C]/55 via-transparent to-[#101C2C]/25 opacity-80 group-hover:opacity-90 transition-opacity" />

        {/* Top Badges Row */}
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="px-3 py-1 rounded-full bg-[#101C2C]/85 backdrop-blur-md text-white text-[11px] font-semibold uppercase tracking-[0.12em] border border-white/15">
              {property.badge || property.propertyType}
            </span>
            <span
              className={`px-2.5 py-1 rounded-full text-[11px] font-semibold uppercase tracking-[0.1em] ${
                property.listingType === 'Rent'
                  ? 'bg-[#C8A96B] text-[#101C2C]'
                  : property.listingType === 'Commercial'
                  ? 'bg-[#101C2C] text-[#C8A96B] border border-[#C8A96B]/40'
                  : 'bg-white/90 text-[#101C2C]'
              }`}
            >
              {property.listingType === 'Rent'
                ? 'For Rent'
                : property.listingType === 'Commercial'
                ? 'Commercial'
                : 'For Sale'}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {showCompare && (
              <button
                type="button"
                onClick={handleToggleCompare}
                title={compared ? 'Remove from comparison' : 'Compare property'}
                aria-label={
                  compared
                    ? `Remove ${property.title} from comparison`
                    : `Add ${property.title} to comparison`
                }
                aria-pressed={compared}
                className={`w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-md transition-all cursor-pointer border ${
                  compared
                    ? 'bg-[#C8A96B] text-[#101C2C] border-[#C8A96B] shadow-md'
                    : 'bg-[#101C2C]/65 text-white border-white/25 hover:bg-white hover:text-[#101C2C]'
                }`}
              >
                <Scale className="w-4 h-4" strokeWidth={2} />
              </button>
            )}

            {/* Interactive Wishlist / Favourite Button */}
            <button
              type="button"
              onClick={handleToggleWishlist}
              aria-label={
                saved
                  ? `Remove ${property.title} from saved properties`
                  : `Save ${property.title} to wishlist`
              }
              aria-pressed={saved}
              className={`w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-md transition-all cursor-pointer border ${
                saved
                  ? 'bg-white text-[#C8A96B] border-[#C8A96B]/40 shadow-md'
                  : 'bg-[#101C2C]/65 text-white border-white/25 hover:bg-white hover:text-[#101C2C]'
              } ${popHeart ? 'animate-heart-pop' : ''}`}
            >
              <Heart
                className={`w-4 h-4 transition-colors ${
                  saved ? 'fill-[#C8A96B] text-[#C8A96B]' : ''
                }`}
                strokeWidth={2}
              />
            </button>
          </div>
        </div>

        {/* Bottom Overlay: Timestamp or Neighborhood */}
        <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-white/95 text-xs">
          <span className="font-medium tracking-wide bg-[#101C2C]/55 backdrop-blur-sm px-2.5 py-1 rounded-md border border-white/10">
            {property.neighborhood}
          </span>
          {showTimestamp && property.listedAgo && (
            <span className="inline-flex items-center gap-1 bg-[#101C2C]/70 backdrop-blur-sm px-2.5 py-1 rounded-md text-[#F7F1E4]">
              <Clock className="w-3 h-3 text-[#C8A96B]" />
              {property.listedAgo}
            </span>
          )}
        </div>
      </div>

      {/* Card Content */}
      <div className="p-6 flex flex-col flex-1 justify-between">
        <div>
          <div className="flex items-baseline justify-between gap-2">
            <p className="text-2xl font-semibold text-[#101C2C] tracking-tight">
              {formatPrice(property.price, property.listingType)}
            </p>
            <span className="inline-flex items-center gap-1 text-xs font-medium text-[#B39252] opacity-0 group-hover:opacity-100 transition-opacity">
              View <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </div>

          <h3 className="mt-1.5 text-lg font-semibold text-[#101C2C] group-hover:text-[#B39252] transition-colors line-clamp-1">
            {property.title}
          </h3>

          <div className="mt-1.5 flex items-center gap-1.5 text-sm text-[#5A6577]">
            <MapPin className="w-4 h-4 text-[#C8A96B] shrink-0" />
            <span className="truncate">{property.location}</span>
          </div>

          {isList && property.description && (
            <p className="mt-3 text-sm text-[#5A6577] line-clamp-2 leading-relaxed">
              {property.description}
            </p>
          )}
        </div>

        {/* Architectural Specs Divider */}
        <div className="mt-5 pt-4 border-t border-[#101C2C]/8 grid grid-cols-3 gap-2 text-xs text-[#5A6577]">
          <div className="flex items-center gap-1.5">
            <BedDouble className="w-4 h-4 text-[#101C2C]/70 shrink-0" />
            <span className="font-medium text-[#101C2C]">
              {property.listingType === 'Commercial'
                ? `${property.bhk} Suites`
                : `${property.bhk} BHK`}
            </span>
          </div>
          <div className="flex items-center gap-1.5 justify-center border-x border-[#101C2C]/8">
            <Bath className="w-4 h-4 text-[#101C2C]/70 shrink-0" />
            <span className="font-medium text-[#101C2C]">{property.baths} Baths</span>
          </div>
          <div className="flex items-center gap-1.5 justify-end">
            <Maximize2 className="w-3.5 h-3.5 text-[#101C2C]/70 shrink-0" />
            <span className="font-medium text-[#101C2C] truncate">{formatArea(property.area)}</span>
          </div>
        </div>
      </div>
    </article>
  );
}
