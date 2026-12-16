import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import {
  Heart,
  Scale,
  Calendar,
  ArrowRight,
  User,
  MessageSquare,
  CheckCircle2,
  Clock,
} from 'lucide-react';
import PropertyCard from '../components/PropertyCard';

export default function UserDashboardPage() {
  const user = useSelector((state) => state.auth.user);
  const savedProperties = useSelector((state) => state.wishlist.properties);
  const wishlistLoading = useSelector((state) => state.wishlist.loading);
  const compareIds = useSelector((state) => state.compare.ids);
  const inquiries = useSelector((state) => state.inquiries.buyerItems);
  const inquiryLoading = useSelector((state) => state.inquiries.loading);

  return (
    <div className="bg-[#F7F8FA] min-h-screen">
      {/* Dashboard Top Banner */}
      <section className="bg-[#101C2C] text-white py-12 border-b border-[#C8A96B]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C8A96B]">
              User Dashboard
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl font-semibold mt-1.5">
              Welcome, {user?.name}
            </h1>
            <p className="mt-1.5 text-sm text-white/75">
              Manage your shortlisted homes, property comparisons, and scheduled private viewings.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1.5 rounded-lg bg-[#C8A96B] text-[#101C2C] text-xs font-bold">
              User Portal
            </span>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        {/* KPI Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="bg-white p-6 rounded-2xl border border-[#101C2C]/8 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#5A6577]">
                Saved Wishlist
              </span>
              <Heart className="w-5 h-5 text-[#C8A96B]" />
            </div>
            <p className="font-serif text-4xl font-semibold text-[#101C2C] mt-3">
              {savedProperties.length}
            </p>
            <Link to="/wishlist" className="mt-2 inline-block text-xs font-semibold text-[#B39252] hover:underline">
              Open Wishlist →
            </Link>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-[#101C2C]/8 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#5A6577]">
                Compare Queue
              </span>
              <Scale className="w-5 h-5 text-[#C8A96B]" />
            </div>
            <p className="font-serif text-4xl font-semibold text-[#101C2C] mt-3">
              {compareIds.length}/3
            </p>
            <Link to="/compare" className="mt-2 inline-block text-xs font-semibold text-[#B39252] hover:underline">
              Compare Side-by-Side →
            </Link>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-[#101C2C]/8 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#5A6577]">
                Tour Inquiries
              </span>
              <MessageSquare className="w-5 h-5 text-[#C8A96B]" />
            </div>
            <p className="font-serif text-4xl font-semibold text-[#101C2C] mt-3">
              {inquiries.length}
            </p>
            <span className="mt-2 inline-block text-xs text-[#5A6577]">
              Active advisor threads
            </span>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-[#101C2C]/8 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#5A6577]">
                Membership
              </span>
              <User className="w-5 h-5 text-[#C8A96B]" />
            </div>
            <p className="font-serif text-3xl font-semibold text-[#101C2C] mt-3">
              Private Client
            </p>
            <span className="mt-2 inline-block text-xs text-[#5A6577]">
              {user?.email}
            </span>
            {user?.phone && <span className="block mt-1 text-xs text-[#5A6577]">{user.phone}</span>}
          </div>
        </div>

        {/* Scheduled Tours & Inquiries */}
        <div className="bg-white rounded-2xl p-7 border border-[#101C2C]/8 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
            <div>
              <h2 className="font-serif text-2xl font-semibold text-[#101C2C]">
                Your Inquiries & Viewing Requests
              </h2>
              <p className="text-sm text-[#5A6577]">
                Track private tour confirmations and advisor responses.
              </p>
            </div>
            <Link
              to="/buy"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#B39252] hover:underline"
            >
              <span>Browse More Homes</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {inquiryLoading && inquiries.length === 0 ? (
            <p role="status" className="text-sm text-[#5A6577] py-8 text-center">Loading your inquiries…</p>
          ) : inquiries.length === 0 ? (
            <p className="text-sm text-[#5A6577] py-8 text-center bg-[#F7F8FA] rounded-xl">
              You have not submitted any property inquiries yet.
            </p>
          ) : (
            <div className="divide-y divide-[#101C2C]/8">
              {inquiries.map((inq) => (
                <div
                  key={inq.id}
                  className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div>
                    <Link
                      to={`/property/${inq.propertyId}`}
                      className="font-semibold text-[#101C2C] hover:text-[#B39252] transition-colors"
                    >
                      {inq.propertyTitle}
                    </Link>
                    <p className="text-sm text-[#5A6577] mt-1 line-clamp-1">{inq.message}</p>
                    <div className="mt-1.5 flex items-center gap-4 text-xs text-[#5A6577]">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-[#C8A96B]" />
                        Visit: {inq.visitDate}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-[#C8A96B]" />
                        {inq.createdAt}
                      </span>
                    </div>
                  </div>

                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold shrink-0 self-start sm:self-center ${
                      inq.status === 'Scheduled'
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : 'bg-[#F7F1E4] text-[#101C2C] border border-[#C8A96B]/40'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {inq.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Shortlisted Homes Preview */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-serif text-3xl font-semibold text-[#101C2C]">
              Saved Residences
            </h2>
            <Link
              to="/wishlist"
              className="text-sm font-semibold text-[#B39252] hover:underline"
            >
              Manage Wishlist →
            </Link>
          </div>

          {wishlistLoading && savedProperties.length === 0 ? (
            <p role="status" className="py-8 text-center text-sm text-[#5A6577]">Loading saved properties…</p>
          ) : savedProperties.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {savedProperties.slice(0, 3).map((prop) => (
                <PropertyCard key={prop.id} property={prop} showCompare />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-2xl p-10 text-center border border-[#101C2C]/8">
              <p className="text-sm text-[#5A6577]">
                No saved properties yet. Tap the heart icon on any listing to save it here.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
