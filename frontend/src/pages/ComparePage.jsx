import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  Scale,
  X,
  Plus,
  Check,
  Minus,
  ArrowRight,
  Trash2,
  MapPin,
} from 'lucide-react';
import {
  addToCompare,
  removeFromCompare,
  clearCompare,
} from '../store/compareSlice';
import { formatPrice, formatArea } from '../utilities/formatters';
import { fetchProperties } from '../store/propertiesSlice';

export default function ComparePage() {
  const dispatch = useDispatch();
  const compareIds = useSelector((state) => state.compare.ids);
  const allProperties = useSelector((state) => state.properties.items);

  useEffect(() => {
    if (!allProperties.length) dispatch(fetchProperties({ page: 1, limit: 50 }));
  }, [allProperties.length, dispatch]);

  const selectedProperties = compareIds
    .map((id) => allProperties.find((p) => p.id === id))
    .filter(Boolean)
    .slice(0, 3);

  const availableToAdd = allProperties.filter((p) => !compareIds.includes(p.id));

  // Union of top amenities across selected properties
  const allAmenities = Array.from(
    new Set(selectedProperties.flatMap((p) => p.amenities || []))
  ).slice(0, 10);

  return (
    <div className="bg-[#F7F8FA] min-h-screen">
      <section className="bg-[#101C2C] text-white py-14 border-b border-[#C8A96B]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C8A96B]">
              Side-by-Side Evaluation
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold mt-2">
              Compare Properties
            </h1>
            <p className="mt-2 text-sm sm:text-base text-white/75 max-w-xl">
              Evaluate up to three residences side by side across pricing, architectural dimensions, and signature amenities.
            </p>
          </div>

          {selectedProperties.length > 0 && (
            <button
              type="button"
              onClick={() => dispatch(clearCompare())}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/20 text-sm font-medium text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer self-start sm:self-auto"
            >
              <Trash2 className="w-4 h-4" />
              <span>Clear Comparison</span>
            </button>
          )}
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {selectedProperties.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-[#101C2C]/8 shadow-sm max-w-2xl mx-auto">
            <div className="w-16 h-16 rounded-2xl bg-[#F7F1E4] flex items-center justify-center mx-auto mb-5">
              <Scale className="w-8 h-8 text-[#B39252]" />
            </div>
            <h2 className="font-serif text-3xl font-semibold text-[#101C2C]">
              No Properties Selected to Compare
            </h2>
            <p className="mt-3 text-sm text-[#5A6577] leading-relaxed">
              Select up to three properties from our listings—or add one directly below—to view a side-by-side architectural comparison.
            </p>

            {availableToAdd.length > 0 && (
              <div className="mt-6 max-w-sm mx-auto">
                <select
                  defaultValue=""
                  onChange={(e) => {
                    if (e.target.value) dispatch(addToCompare(e.target.value));
                  }}
                  className="w-full px-4 py-3 rounded-xl bg-[#F7F8FA] border border-[#101C2C]/15 text-sm font-medium text-[#101C2C] focus:outline-none focus:border-[#C8A96B]"
                >
                  <option value="" disabled>
                    + Select a property to compare...
                  </option>
                  {availableToAdd.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.title} ({p.location})
                    </option>
                  ))}
                </select>
              </div>
            )}

            <Link
              to="/buy"
              className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#101C2C] text-white text-sm font-semibold hover:bg-[#182940] transition-colors"
            >
              <span>Browse Properties</span>
              <ArrowRight className="w-4 h-4 text-[#C8A96B]" />
            </Link>
          </div>
        ) : (
          <div className="bg-white rounded-3xl border border-[#101C2C]/10 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#101C2C]/10 bg-[#F7F8FA]/60">
                    <th className="w-56 p-6 align-top">
                      <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B39252]">
                        Comparison Matrix
                      </span>
                      <p className="font-serif text-2xl font-semibold text-[#101C2C] mt-1">
                        {selectedProperties.length} of 3 Selected
                      </p>
                      {selectedProperties.length < 3 && availableToAdd.length > 0 && (
                        <div className="mt-4">
                          <label htmlFor="add-compare" className="sr-only">
                            Add property to compare
                          </label>
                          <div className="relative">
                            <Plus className="w-4 h-4 text-[#C8A96B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                            <select
                              id="add-compare"
                              value=""
                              onChange={(e) => {
                                if (e.target.value) dispatch(addToCompare(e.target.value));
                              }}
                              className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-white border border-[#101C2C]/15 text-xs font-semibold text-[#101C2C] focus:outline-none focus:border-[#C8A96B] cursor-pointer"
                            >
                              <option value="" disabled>
                                Add Property...
                              </option>
                              {availableToAdd.map((p) => (
                                <option key={p.id} value={p.id}>
                                  {p.title}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>
                      )}
                    </th>

                    {selectedProperties.map((prop) => (
                      <th key={prop.id} className="p-6 align-top border-l border-[#101C2C]/8 min-w-[240px]">
                        <div className="relative aspect-[16/10] rounded-xl overflow-hidden mb-4 bg-[#101C2C]/10">
                          <img
                            src={prop.image}
                            alt={prop.title}
                            className="w-full h-full object-cover"
                          />
                          <button
                            type="button"
                            onClick={() => dispatch(removeFromCompare(prop.id))}
                            aria-label={`Remove ${prop.title}`}
                            className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-[#101C2C]/80 text-white hover:bg-white hover:text-[#101C2C] flex items-center justify-center transition-colors cursor-pointer"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>

                        <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#F7F1E4] text-[#101C2C] text-[10px] font-semibold uppercase tracking-wider mb-1.5">
                          {prop.listingType} · {prop.propertyType}
                        </span>
                        <h2 className="font-serif text-xl font-semibold text-[#101C2C]">
                          {prop.title}
                        </h2>
                        <p className="mt-1 flex items-center gap-1 text-xs font-normal text-[#5A6577]">
                          <MapPin className="w-3.5 h-3.5 text-[#C8A96B]" />
                          {prop.location}
                        </p>
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody className="divide-y divide-[#101C2C]/8 text-sm">
                  <tr>
                    <td className="p-5 font-semibold text-[#5A6577] bg-[#F7F8FA]/40">Price</td>
                    {selectedProperties.map((prop) => (
                      <td key={prop.id} className="p-5 border-l border-[#101C2C]/8 font-semibold text-lg text-[#101C2C]">
                        {formatPrice(prop.price, prop.listingType)}
                      </td>
                    ))}
                  </tr>

                  <tr>
                    <td className="p-5 font-semibold text-[#5A6577] bg-[#F7F8FA]/40">Price / Sq Ft</td>
                    {selectedProperties.map((prop) => (
                      <td key={prop.id} className="p-5 border-l border-[#101C2C]/8 text-[#101C2C]">
                        {formatPrice(Math.round(prop.price / Math.max(prop.area || 1, 1)))} / sq ft
                      </td>
                    ))}
                  </tr>

                  <tr>
                    <td className="p-5 font-semibold text-[#5A6577] bg-[#F7F8FA]/40">Neighborhood</td>
                    {selectedProperties.map((prop) => (
                      <td key={prop.id} className="p-5 border-l border-[#101C2C]/8 text-[#101C2C]">
                        {prop.neighborhood}
                      </td>
                    ))}
                  </tr>

                  <tr>
                    <td className="p-5 font-semibold text-[#5A6577] bg-[#F7F8FA]/40">Bedrooms / Suites</td>
                    {selectedProperties.map((prop) => (
                      <td key={prop.id} className="p-5 border-l border-[#101C2C]/8 font-medium text-[#101C2C]">
                        {prop.bhk} {prop.listingType === 'Commercial' ? 'Suites' : 'BHK'}
                      </td>
                    ))}
                  </tr>

                  <tr>
                    <td className="p-5 font-semibold text-[#5A6577] bg-[#F7F8FA]/40">Bathrooms</td>
                    {selectedProperties.map((prop) => (
                      <td key={prop.id} className="p-5 border-l border-[#101C2C]/8 text-[#101C2C]">
                        {prop.baths} Baths
                      </td>
                    ))}
                  </tr>

                  <tr>
                    <td className="p-5 font-semibold text-[#5A6577] bg-[#F7F8FA]/40">Interior Area</td>
                    {selectedProperties.map((prop) => (
                      <td key={prop.id} className="p-5 border-l border-[#101C2C]/8 font-medium text-[#101C2C]">
                        {formatArea(prop.area)}
                      </td>
                    ))}
                  </tr>

                  <tr>
                    <td className="p-5 font-semibold text-[#5A6577] bg-[#F7F8FA]/40">Year Built</td>
                    {selectedProperties.map((prop) => (
                      <td key={prop.id} className="p-5 border-l border-[#101C2C]/8 text-[#101C2C]">
                        {prop.yearBuilt || '—'}
                      </td>
                    ))}
                  </tr>

                  <tr>
                    <td className="p-5 font-semibold text-[#5A6577] bg-[#F7F8FA]/40">Parking</td>
                    {selectedProperties.map((prop) => (
                      <td key={prop.id} className="p-5 border-l border-[#101C2C]/8 text-[#101C2C]">
                        {prop.parking || '—'}
                      </td>
                    ))}
                  </tr>

                  <tr>
                    <td className="p-5 font-semibold text-[#5A6577] bg-[#F7F8FA]/40">Furnishing</td>
                    {selectedProperties.map((prop) => (
                      <td key={prop.id} className="p-5 border-l border-[#101C2C]/8 text-[#101C2C]">
                        {prop.furnishing || '—'}
                      </td>
                    ))}
                  </tr>

                  {/* Amenities Matrix */}
                  <tr className="bg-[#101C2C]/[0.03]">
                    <td colSpan={selectedProperties.length + 1} className="px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#B39252]">
                      Amenities Breakdown
                    </td>
                  </tr>

                  {allAmenities.map((amenity) => (
                    <tr key={amenity}>
                      <td className="p-4 pl-5 text-xs font-medium text-[#5A6577] bg-[#F7F8FA]/40">
                        {amenity}
                      </td>
                      {selectedProperties.map((prop) => {
                        const hasIt = (prop.amenities || []).includes(amenity);
                        return (
                          <td key={prop.id} className="p-4 border-l border-[#101C2C]/8">
                            {hasIt ? (
                              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#101C2C]">
                                <Check className="w-4 h-4 text-[#B39252]" /> Included
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1.5 text-xs text-[#5A6577]/60">
                                <Minus className="w-4 h-4" /> —
                              </span>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))}

                  {/* Action Row */}
                  <tr>
                    <td className="p-5 bg-[#F7F8FA]/40" />
                    {selectedProperties.map((prop) => (
                      <td key={prop.id} className="p-5 border-l border-[#101C2C]/8">
                        <Link
                          to={`/property/${prop.id}`}
                          className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#101C2C] hover:bg-[#182940] text-white text-xs font-semibold transition-colors"
                        >
                          <span>View Full Details</span>
                          <ArrowRight className="w-3.5 h-3.5 text-[#C8A96B]" />
                        </Link>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
