import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  ArrowLeft,
  Heart,
  MapPin,
  BedDouble,
  Bath,
  Maximize2,
  ShieldCheck,
  PhoneCall,
  Calendar,
  Scale,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Car,
  Building,
  Compass,
  Mail,
  Clock,
  Send,
} from 'lucide-react';
import { formatPrice, formatArea } from '../utilities/formatters';
import { useWishlist } from '../utilities/wishlistContext';
import { toggleCompare } from '../store/compareSlice';
import { createInquiry } from '../store/inquiriesSlice';
import { fetchPropertyById } from '../store/propertiesSlice';
import PropertyCard from '../components/PropertyCard';

export default function PropertyDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { items: properties, current, loading: propertiesLoading } = useSelector((state) => state.properties);
  const inquiryError = useSelector((state) => state.inquiries.error);
  const compareIds = useSelector((state) => state.compare.ids);
  const currentUser = useSelector((state) => state.auth.user);
  const { isWishlisted, toggleWishlist } = useWishlist();

  const property = properties.find((item) => item.id === id) || (current?.id === id ? current : null);

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [formData, setFormData] = useState({
    name: currentUser?.name || '',
    email: currentUser?.email || '',
    phone: '',
    visitDate: '',
    message: '',
  });
  const [formErrors, setFormErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedSuccess, setSubmittedSuccess] = useState(false);

  useEffect(() => {
    if (!property) dispatch(fetchPropertyById(id));
  }, [dispatch, id, property]);

  useEffect(() => {
    setActiveImageIdx(0);
    setSubmittedSuccess(false);
    setFormErrors({});
  }, [id]);

  if (!property) {
    return (
      <section className="py-24 px-4 text-center max-w-2xl mx-auto">
        {propertiesLoading && <p role="status" className="mb-5 text-sm text-[#5A6577]">Loading property…</p>}
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B39252]">
          Residence Not Found
        </span>
        <h1 className="font-serif text-4xl font-semibold text-[#101C2C] mt-3">
          This listing is no longer available.
        </h1>
        <p className="mt-3 text-[#5A6577]">
          Explore our active portfolio of verified estates and penthouses.
        </p>
        <Link
          to="/buy"
          className="mt-8 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#101C2C] text-white text-sm font-semibold hover:bg-[#182940] transition-colors"
        >
          <ArrowLeft className="w-4 h-4 text-[#C8A96B]" />
          <span>Browse Available Properties</span>
        </Link>
      </section>
    );
  }

  const gallery = property.gallery?.length ? property.gallery : property.image ? [property.image] : [];
  const saved = isWishlisted(property.id);
  const compared = compareIds.includes(property.id);
  const pricePerSqft = Math.round(property.price / Math.max(property.area || 1, 1));

  const similarProperties = properties
    .filter((p) => p.id !== property.id && p.listingType === property.listingType)
    .slice(0, 3);

  const handleNextImg = () => setActiveImageIdx((prev) => (prev + 1) % gallery.length);
  const handlePrevImg = () =>
    setActiveImageIdx((prev) => (prev - 1 + gallery.length) % gallery.length);

  const validateInquiry = () => {
    const errors = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      errors.name = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    if (!formData.phone.trim() || formData.phone.trim().length < 7) {
      errors.phone = 'Please enter a valid contact phone number.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      errors.message = 'Please include a brief note (at least 10 characters).';
    }
    return errors;
  };

  const handleInquirySubmit = async (e) => {
    e.preventDefault();
    const errors = validateInquiry();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }
    setFormErrors({});
    setIsSubmitting(true);
    if (!currentUser) {
      setIsSubmitting(false);
      navigate('/login', { state: { from: { pathname: `/property/${property.id}` } } });
      return;
    }

    try {
      await dispatch(createInquiry({
        property: property.id,
        message: formData.message.trim(),
        contactDetails: {
          name: formData.name.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim(),
          preferredDate: formData.visitDate || 'Flexible',
        },
      })).unwrap();
      setIsSubmitting(false);
      setSubmittedSuccess(true);
      setFormData((prev) => ({ ...prev, phone: '', visitDate: '', message: '' }));
    } catch (error) {
      setIsSubmitting(false);
      setFormErrors((current) => ({ ...current, submit: error }));
    }
  };

  const backRoute =
    property.listingType === 'Rent'
      ? '/rent'
      : property.listingType === 'Commercial'
      ? '/commercial'
      : '/buy';

  return (
    <div className="py-10 lg:py-14 bg-[#F7F8FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Navigation Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <Link
            to={backRoute}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#5A6577] hover:text-[#101C2C] transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-[#C8A96B]" />
            <span>Back to {property.listingType} Listings</span>
          </Link>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => dispatch(toggleCompare(property.id))}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold border transition-all cursor-pointer ${
                compared
                  ? 'bg-[#C8A96B] text-[#101C2C] border-[#C8A96B]'
                  : 'bg-white text-[#101C2C] border-[#101C2C]/15 hover:border-[#C8A96B]'
              }`}
            >
              <Scale className="w-4 h-4" />
              <span>{compared ? 'In Compare' : 'Compare'}</span>
            </button>

            <button
              type="button"
              onClick={() => toggleWishlist(property.id)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold border transition-all cursor-pointer ${
                saved
                  ? 'bg-[#101C2C] text-white border-[#101C2C]'
                  : 'bg-white text-[#101C2C] border-[#101C2C]/15 hover:border-[#C8A96B]'
              }`}
            >
              <Heart className={`w-4 h-4 ${saved ? 'fill-[#C8A96B] text-[#C8A96B]' : ''}`} />
              <span>{saved ? 'Saved' : 'Save'}</span>
            </button>
          </div>
        </div>

        {/* Large Image Gallery */}
        <div className="space-y-4">
          <div className="relative rounded-3xl overflow-hidden bg-[#101C2C] aspect-[16/9] max-h-[560px] shadow-[0_24px_56px_rgba(16,28,44,0.16)]">
            <img
              src={gallery[activeImageIdx]}
              alt={`${property.title} — View ${activeImageIdx + 1}`}
              className="w-full h-full object-cover transition-all duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#101C2C]/75 via-transparent to-[#101C2C]/20" />

            {/* Gallery Prev/Next Controls */}
            {gallery.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={handlePrevImg}
                  aria-label="Previous property image"
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#101C2C]/75 hover:bg-[#101C2C] text-white border border-white/20 flex items-center justify-center backdrop-blur-md transition-all cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={handleNextImg}
                  aria-label="Next property image"
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#101C2C]/75 hover:bg-[#101C2C] text-white border border-white/20 flex items-center justify-center backdrop-blur-md transition-all cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}

            {/* Overlay Title & Price */}
            <div className="absolute bottom-6 left-6 right-6 flex flex-col md:flex-row md:items-end justify-between gap-4 text-white">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-2.5">
                  <span className="px-3 py-1 rounded-full bg-[#C8A96B] text-[#101C2C] text-xs font-semibold uppercase tracking-[0.12em]">
                    {property.listingType === 'Rent'
                      ? 'For Rent'
                      : property.listingType === 'Commercial'
                      ? 'Commercial'
                      : 'For Sale'}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-xs font-medium">
                    {property.propertyType}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-[#101C2C]/70 backdrop-blur-md border border-white/15 text-xs">
                    {activeImageIdx + 1} / {gallery.length} Photos
                  </span>
                </div>
                <h1 className="font-serif text-3xl sm:text-5xl font-semibold leading-tight">
                  {property.title}
                </h1>
                <p className="mt-2 flex items-center gap-2 text-sm sm:text-base text-white/85">
                  <MapPin className="w-4 h-4 text-[#C8A96B]" />
                  <span>
                    {property.neighborhood}, {property.location}
                  </span>
                </p>
              </div>

              <div className="bg-[#101C2C]/85 backdrop-blur-md px-6 py-4 rounded-2xl border border-[#C8A96B]/30 shrink-0">
                <p className="text-[11px] uppercase tracking-[0.16em] text-white/65">Guide Price</p>
                <p className="text-2xl sm:text-3xl font-semibold text-white mt-0.5">
                  {formatPrice(property.price, property.listingType)}
                </p>
                <p className="text-xs text-[#C8A96B] mt-0.5">
                  ~{formatPrice(pricePerSqft)} / sq ft
                </p>
              </div>
            </div>
          </div>

          {/* Thumbnail Strip */}
          {gallery.length > 1 && (
            <div className="grid grid-cols-4 sm:grid-cols-6 gap-3">
              {gallery.map((imgUrl, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveImageIdx(idx)}
                  aria-label={`View gallery photo ${idx + 1}`}
                  className={`relative aspect-[16/10] rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                    activeImageIdx === idx
                      ? 'border-[#C8A96B] shadow-md scale-[1.02]'
                      : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={imgUrl} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Main Content & Sidebar Grid */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left 8 Columns */}
          <div className="lg:col-span-8 space-y-8">
            {/* Key Specs Strip */}
            <div className="bg-white rounded-2xl p-6 border border-[#101C2C]/8 shadow-sm grid grid-cols-2 sm:grid-cols-4 gap-5">
              <div>
                <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#5A6577]">
                  <BedDouble className="w-4 h-4 text-[#C8A96B]" />
                  <span>{property.listingType === 'Commercial' ? 'Suites' : 'Bedrooms'}</span>
                </div>
                <p className="mt-1.5 text-xl font-semibold text-[#101C2C]">
                  {property.bhk} {property.listingType === 'Commercial' ? 'Suites' : 'BHK'}
                </p>
              </div>
              <div>
                <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#5A6577]">
                  <Bath className="w-4 h-4 text-[#C8A96B]" />
                  <span>Bathrooms</span>
                </div>
                <p className="mt-1.5 text-xl font-semibold text-[#101C2C]">{property.baths} Baths</p>
              </div>
              <div>
                <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#5A6577]">
                  <Maximize2 className="w-4 h-4 text-[#C8A96B]" />
                  <span>Interior Area</span>
                </div>
                <p className="mt-1.5 text-xl font-semibold text-[#101C2C]">
                  {formatArea(property.area)}
                </p>
              </div>
              <div>
                <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#5A6577]">
                  <Building className="w-4 h-4 text-[#C8A96B]" />
                  <span>Year Built</span>
                </div>
                <p className="mt-1.5 text-xl font-semibold text-[#101C2C]">
                  {property.yearBuilt || 'Not provided'}
                </p>
              </div>
            </div>

            {/* Description & Residence Facts */}
            <div className="bg-white rounded-2xl p-7 sm:p-8 border border-[#101C2C]/8 shadow-sm">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B39252]">
                Architectural Narrative
              </span>
              <h2 className="font-serif text-3xl font-semibold text-[#101C2C] mt-1">
                About This Property
              </h2>
              <p className="mt-4 text-base text-[#5A6577] leading-relaxed">
                {property.description}
              </p>

              <div className="mt-7 pt-6 border-t border-[#101C2C]/8 grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                <div className="flex items-center gap-3 p-3.5 rounded-xl bg-[#F7F8FA]">
                  <Car className="w-5 h-5 text-[#C8A96B] shrink-0" />
                  <div>
                    <p className="text-xs text-[#5A6577]">Parking</p>
                    <p className="font-semibold text-[#101C2C]">{property.parking || 'Not provided'}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3.5 rounded-xl bg-[#F7F8FA]">
                  <Sparkles className="w-5 h-5 text-[#C8A96B] shrink-0" />
                  <div>
                    <p className="text-xs text-[#5A6577]">Furnishing</p>
                    <p className="font-semibold text-[#101C2C]">
                      {property.furnishing || 'Not provided'}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3.5 rounded-xl bg-[#F7F8FA]">
                  <Clock className="w-5 h-5 text-[#C8A96B] shrink-0" />
                  <div>
                    <p className="text-xs text-[#5A6577]">Listed</p>
                    <p className="font-semibold text-[#101C2C]">{property.listedAgo}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Amenities */}
            <div className="bg-white rounded-2xl p-7 sm:p-8 border border-[#101C2C]/8 shadow-sm">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B39252]">
                Curated Comforts
              </span>
              <h2 className="font-serif text-3xl font-semibold text-[#101C2C] mt-1 mb-6">
                Signature Amenities
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5">
                {(property.amenities || []).map((amenity) => (
                  <div
                    key={amenity}
                    className="flex items-center gap-3 p-3.5 rounded-xl bg-[#F7F8FA] border border-[#101C2C]/6"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#C8A96B] shrink-0" />
                    <span className="text-sm font-medium text-[#101C2C]">{amenity}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Location & Stylized Map Section */}
            <div className="bg-white rounded-2xl p-7 sm:p-8 border border-[#101C2C]/8 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B39252]">
                    Neighborhood Intelligence
                  </span>
                  <h2 className="font-serif text-3xl font-semibold text-[#101C2C] mt-1">
                    Location & Nearby Landmarks
                  </h2>
                </div>
                <span className="text-xs font-medium text-[#5A6577] bg-[#F7F8FA] px-3 py-1.5 rounded-lg border border-[#101C2C]/8">
                  {property.location}
                </span>
              </div>

              {/* Stylized Architectural Map Card */}
              <div className="relative h-64 rounded-2xl overflow-hidden bg-[#101C2C] border border-[#C8A96B]/30 flex items-center justify-center p-6">
                <div
                  className="absolute inset-0 opacity-20"
                  style={{
                    backgroundImage:
                      'linear-gradient(to right, #C8A96B 1px, transparent 1px), linear-gradient(to bottom, #C8A96B 1px, transparent 1px)',
                    backgroundSize: '36px 36px',
                  }}
                />
                <div className="absolute inset-0 bg-radial from-[#C8A96B]/20 via-transparent to-[#101C2C]/90" />

                <div className="relative z-10 text-center">
                  <div className="w-12 h-12 rounded-full bg-[#C8A96B] text-[#101C2C] flex items-center justify-center mx-auto shadow-[0_0_0_8px_rgba(200,169,107,0.22)]">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <p className="mt-4 font-serif text-2xl font-semibold text-white">
                    {property.neighborhood}
                  </p>
                  <p className="text-sm text-[#F7F1E4]/80 mt-0.5">
                    {property.neighborhood || property.location}
                  </p>
                </div>
              </div>

              {property.nearby?.length > 0 && (
                <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                  {property.nearby.map((place) => (
                    <div
                      key={place.label}
                      className="flex items-center justify-between p-3.5 rounded-xl bg-[#F7F8FA] border border-[#101C2C]/6 text-sm"
                    >
                      <span className="flex items-center gap-2 font-medium text-[#101C2C]">
                        <Compass className="w-4 h-4 text-[#C8A96B]" />
                        {place.label}
                      </span>
                      <span className="text-xs font-semibold text-[#B39252]">{place.distance}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right 4 Columns: Owner Details & Inquiry Form */}
          <aside className="lg:col-span-4 space-y-6">
            {/* Owner / Representation Card */}
            <div className="bg-[#101C2C] text-white rounded-2xl p-7 border border-[#C8A96B]/30 shadow-lg">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C8A96B]">
                  Verified Owner / Advisor
                </span>
                <ShieldCheck className="w-5 h-5 text-[#C8A96B]" />
              </div>

              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-[#C8A96B] text-[#101C2C] font-serif text-xl font-bold flex items-center justify-center shrink-0">
                  {(property.owner?.name || property.agent || 'EH')
                    .split(' ')
                    .map((n) => n[0])
                    .join('')
                    .slice(0, 2)}
                </div>
                <div>
                  <h3 className="font-serif text-2xl font-semibold text-white">
                    {property.owner?.name || property.agent}
                  </h3>
                  <p className="text-xs text-white/70">
                    {property.owner?.role || 'Luxury Portfolio Advisor'}
                  </p>
                </div>
              </div>

              <div className="mt-5 pt-5 border-t border-white/12 space-y-2.5 text-sm text-white/80">
                <p className="flex items-center gap-2.5">
                  <PhoneCall className="w-4 h-4 text-[#C8A96B]" />
                  <span>{property.owner?.phone || '+91 22 4000 1234'}</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#C8A96B]" />
                  <span>{property.owner?.email || 'concierge@estatehub.in'}</span>
                </p>
                <p className="text-xs text-[#F7F1E4]/75 pt-1">
                  {property.owner?.responseTime || 'Typically responds within 2 hours'}
                </p>
              </div>
            </div>

            {/* Interactive Inquiry Form */}
            <div className="bg-white rounded-2xl p-7 border border-[#101C2C]/8 shadow-sm sticky top-24">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B39252]">
                Private Viewing
              </span>
              <h3 className="font-serif text-2xl font-semibold text-[#101C2C] mt-1">
                Request Dossier or Tour
              </h3>

              {submittedSuccess ? (
                <div className="mt-5 p-5 rounded-xl bg-[#F7F1E4]/70 border border-[#C8A96B]/40 space-y-3">
                  <div className="flex items-center gap-2.5 text-[#101C2C] font-semibold">
                    <CheckCircle2 className="w-5 h-5 text-[#B39252]" />
                    <span>Inquiry Sent Successfully</span>
                  </div>
                  <p className="text-sm text-[#5A6577] leading-relaxed">
                    Your inquiry for <strong>{property.title}</strong> has been logged. Our advisor will reach out shortly, and you can track it in your User Dashboard.
                  </p>
                  <div className="flex gap-2.5 pt-1">
                    <button
                      type="button"
                      onClick={() => setSubmittedSuccess(false)}
                      className="text-xs font-semibold text-[#101C2C] underline cursor-pointer"
                    >
                      Send Another Note
                    </button>
                    <Link
                      to="/dashboard/user"
                      className="text-xs font-semibold text-[#B39252] underline"
                    >
                      View in Dashboard
                    </Link>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleInquirySubmit} noValidate className="mt-5 space-y-4">
                  <div>
                    <label htmlFor="inq-name" className="block text-xs font-semibold text-[#101C2C] mb-1">
                      Full Name *
                    </label>
                    <input
                      id="inq-name"
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Your name"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F8FA] border border-[#101C2C]/12 text-sm focus:outline-none focus:border-[#C8A96B] focus:bg-white"
                    />
                    {formErrors.name && (
                      <p className="mt-1 text-xs text-red-600">{formErrors.name}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="inq-email" className="block text-xs font-semibold text-[#101C2C] mb-1">
                      Email Address *
                    </label>
                    <input
                      id="inq-email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="you@domain.com"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F8FA] border border-[#101C2C]/12 text-sm focus:outline-none focus:border-[#C8A96B] focus:bg-white"
                    />
                    {formErrors.email && (
                      <p className="mt-1 text-xs text-red-600">{formErrors.email}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="inq-phone" className="block text-xs font-semibold text-[#101C2C] mb-1">
                        Phone *
                      </label>
                      <input
                        id="inq-phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+1 (555) 000-0000"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F8FA] border border-[#101C2C]/12 text-sm focus:outline-none focus:border-[#C8A96B] focus:bg-white"
                      />
                      {formErrors.phone && (
                        <p className="mt-1 text-xs text-red-600">{formErrors.phone}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="inq-date" className="block text-xs font-semibold text-[#101C2C] mb-1">
                        Preferred Date
                      </label>
                      <div className="relative">
                        <Calendar className="w-4 h-4 text-[#C8A96B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          id="inq-date"
                          type="date"
                          value={formData.visitDate}
                          onChange={(e) => setFormData({ ...formData, visitDate: e.target.value })}
                          className="w-full pl-9 pr-2.5 py-2.5 rounded-xl bg-[#F7F8FA] border border-[#101C2C]/12 text-sm focus:outline-none focus:border-[#C8A96B] focus:bg-white"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="inq-message" className="block text-xs font-semibold text-[#101C2C] mb-1">
                      Message *
                    </label>
                    <textarea
                      id="inq-message"
                      rows={3}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="I would like to schedule a private viewing..."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F8FA] border border-[#101C2C]/12 text-sm focus:outline-none focus:border-[#C8A96B] focus:bg-white resize-none"
                    />
                    {formErrors.message && (
                      <p className="mt-1 text-xs text-red-600">{formErrors.message}</p>
                    )}
                  </div>

                  {inquiryError && <p role="alert" className="text-sm text-red-700">{inquiryError}</p>}
                  {formErrors.submit && <p role="alert" className="text-sm text-red-700">{formErrors.submit}</p>}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl bg-[#101C2C] hover:bg-[#182940] text-white text-sm font-semibold transition-all disabled:opacity-60 cursor-pointer border border-[#C8A96B]/40"
                  >
                    <Send className="w-4 h-4 text-[#C8A96B]" />
                    <span>{isSubmitting ? 'Submitting Inquiry...' : 'Submit Private Inquiry'}</span>
                  </button>
                </form>
              )}
            </div>
          </aside>
        </div>

        {/* Similar Properties */}
        {similarProperties.length > 0 && (
          <section className="mt-16 pt-12 border-t border-[#101C2C]/10">
            <div className="flex items-end justify-between gap-4 mb-8">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B39252]">
                  Curated Alternatives
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#101C2C] mt-1">
                  Similar Properties
                </h2>
              </div>
              <Link
                to={backRoute}
                className="text-sm font-semibold text-[#101C2C] hover:text-[#B39252] transition-colors"
              >
                Explore All →
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
              {similarProperties.map((sim) => (
                <PropertyCard key={sim.id} property={sim} showCompare />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
