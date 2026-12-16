import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Heart, Trash2, ArrowRight, Scale } from 'lucide-react';
import PropertyCard from '../components/PropertyCard';
import { clearWishlist } from '../store/wishlistSlice';

export default function WishlistPage() {
  const dispatch = useDispatch();
  const { properties: savedProperties, loading, error } = useSelector((state) => state.wishlist);
  const isLoading = loading && savedProperties.length === 0;

  return (
    <div className="bg-[#F7F8FA] min-h-screen">
      <section className="bg-[#101C2C] text-white py-14 border-b border-[#C8A96B]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C8A96B]">
              Saved Collection
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold mt-2">
              Your Wishlist
            </h1>
            <p className="mt-2 text-sm sm:text-base text-white/75 max-w-xl">
              Review shortlisted residences, compare up to three side by side, or schedule private viewings.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/compare"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/18 border border-white/20 text-sm font-semibold text-white transition-colors"
            >
              <Scale className="w-4 h-4 text-[#C8A96B]" />
              <span>Compare Properties</span>
            </Link>

            {savedProperties.length > 0 && (
              <button
                type="button"
                onClick={() => dispatch(clearWishlist())}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/20 text-sm font-medium text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
                <span>Clear All</span>
              </button>
            )}
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {error ? (
          <p role="alert" className="py-10 text-center text-sm text-red-700">{error}</p>
        ) : isLoading ? (
          <p role="status" className="py-10 text-center text-sm text-[#5A6577]">Loading saved properties…</p>
        ) : savedProperties.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {savedProperties.map((property) => (
              <PropertyCard key={property.id} property={property} showTimestamp showCompare />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-3xl p-12 text-center border border-[#101C2C]/8 shadow-sm max-w-2xl mx-auto">
            <div className="w-16 h-16 rounded-2xl bg-[#F7F1E4] flex items-center justify-center mx-auto mb-5">
              <Heart className="w-8 h-8 text-[#B39252]" />
            </div>
            <h2 className="font-serif text-3xl font-semibold text-[#101C2C]">
              Your Wishlist Is Currently Empty
            </h2>
            <p className="mt-3 text-sm text-[#5A6577] leading-relaxed">
              Tap the heart icon on any residence across EstateHub to curate your personal shortlist here.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link
                to="/buy"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#101C2C] text-white text-sm font-semibold hover:bg-[#182940] transition-colors"
              >
                <span>Explore Homes for Sale</span>
                <ArrowRight className="w-4 h-4 text-[#C8A96B]" />
              </Link>
              <Link
                to="/rent"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-[#101C2C]/20 text-sm font-semibold text-[#101C2C] hover:bg-[#F7F8FA] transition-colors"
              >
                <span>Browse Luxury Rentals</span>
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
