import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { fetchPopularLocations } from '../store/propertiesSlice';
import loc1Img from '../assets/images/loc-1.jpg';
import loc2Img from '../assets/images/loc-2.jpg';
import loc3Img from '../assets/images/loc-3.jpg';
import loc4Img from '../assets/images/loc-4.jpg';

const locationImages = [loc1Img, loc2Img, loc3Img, loc4Img];

export default function PopularLocations() {
  const dispatch = useDispatch();
  const locations = useSelector((state) => state.properties.locations);

  useEffect(() => {
    dispatch(fetchPopularLocations());
  }, [dispatch]);

  return (
    <section className="py-20 lg:py-24 bg-white border-y border-[#101C2C]/6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-[#B39252] mb-3">
              Premier Destinations
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#101C2C] tracking-tight">
              Popular Locations
            </h2>
            <p className="mt-3 text-base text-[#5A6577] max-w-xl">
              Explore sought-after neighborhoods where architectural prestige meets enduring lifestyle value.
            </p>
          </div>

          <Link
            to="/buy"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#101C2C] hover:text-[#B39252] transition-colors"
          >
            <span>Explore All Markets</span>
            <ArrowUpRight className="w-4 h-4 text-[#C8A96B]" />
          </Link>
        </div>

        {/* 4 Destination Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {locations.map((loc, index) => {
            const [name, ...regionParts] = loc.location.split(',');
            const region = regionParts.join(',').trim();
            return (
            <Link
              key={loc.location}
              to={`/buy?location=${encodeURIComponent(loc.location)}`}
              className="group relative aspect-[4/5] rounded-2xl overflow-hidden bg-[#101C2C] shadow-[0_12px_36px_rgba(16,28,44,0.1)] hover:shadow-[0_24px_54px_rgba(16,28,44,0.2)] transition-all duration-500"
            >
              <img
                src={locationImages[index % locationImages.length]}
                alt={`${name}, ${region}`}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
              />

              {/* Rich Dark Navy Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#101C2C] via-[#101C2C]/30 to-transparent opacity-85 group-hover:opacity-90 transition-opacity" />

              {/* Top Right Listing Count Pill */}
              <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-white text-xs font-medium">
                {loc.listingsCount} Listings
              </div>

              {/* Bottom Destination Copy */}
              <div className="absolute bottom-0 inset-x-0 p-6 text-white">
                <div className="flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-[#C8A96B] font-semibold mb-1.5">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{region || 'EstateHub market'}</span>
                </div>

                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-white group-hover:text-[#F7F1E4] transition-colors">
                  {name}
                </h3>

                <div className="mt-4 pt-3 border-t border-white/15 flex items-center justify-between text-xs">
                  <span className="text-white/70">Approved properties</span>
                  <span className="inline-flex items-center gap-1 font-semibold text-[#C8A96B] group-hover:translate-x-1 transition-transform">
                    Explore <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </Link>
            );
          })}
          {!locations.length && (
            <p className="sm:col-span-2 lg:col-span-4 py-8 text-center text-sm text-[#5A6577]">
              Location markets will appear as approved properties are added.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
