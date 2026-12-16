import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Building2, Mail, Phone, MapPin, ArrowRight, CheckCircle2 } from 'lucide-react';
import api from '../services/api';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState('');

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setIsSending(true);
    setError('');
    try {
      await api.post('/contact/newsletter', { email: email.trim() });
      setSubscribed(true);
      setEmail('');
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Unable to save your subscription. Please try again.');
    } finally {
      setIsSending(false);
    }
  };

  return (
    <footer className="bg-[#101C2C] text-white border-t border-[#C8A96B]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-14 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-lg bg-white/5 border border-[#C8A96B]/40 flex items-center justify-center">
                <Building2 className="w-5 h-5 text-[#C8A96B]" strokeWidth={1.8} />
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-serif text-2xl font-semibold tracking-tight text-white">
                  Estate<span className="text-[#C8A96B]">Hub</span>
                </span>
                <span className="text-[10px] uppercase tracking-[0.22em] text-white/60 font-medium mt-0.5">
                  Private Realty
                </span>
              </div>
            </Link>

            <p className="text-sm text-white/70 leading-relaxed max-w-sm">
              Helping Indian buyers, tenants, and investors find architecturally distinctive homes across the country's leading markets.
            </p>

            <div className="space-y-2.5 text-sm text-white/75 pt-1">
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-[#C8A96B] shrink-0" />
                <span>Bandra Kurla Complex, Mumbai, Maharashtra</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#C8A96B] shrink-0" />
                <span>+91 22 4000 1234</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#C8A96B] shrink-0" />
                <span>concierge@estatehub.in</span>
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C8A96B]">
              Marketplace
            </h3>
            <ul className="space-y-3 text-sm text-white/70">
              <li>
                <Link to="/buy" className="hover:text-white transition-colors">
                  Homes for Sale
                </Link>
              </li>
              <li>
                <Link to="/rent" className="hover:text-white transition-colors">
                  Luxury Rentals
                </Link>
              </li>
              <li>
                <Link to="/commercial" className="hover:text-white transition-colors">
                  Commercial Spaces
                </Link>
              </li>
              <li>
                <Link to="/list-property" className="hover:text-white transition-colors">
                  List a Residence
                </Link>
              </li>
            </ul>
          </div>

          {/* Company Links */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C8A96B]">
              Portals & Tools
            </h3>
            <ul className="space-y-3 text-sm text-white/70">
              <li>
                <Link to="/wishlist" className="hover:text-white transition-colors">
                  Saved Wishlist
                </Link>
              </li>
              <li>
                <Link to="/compare" className="hover:text-white transition-colors">
                  Compare Properties
                </Link>
              </li>
              <li>
                <Link to="/dashboard/user" className="hover:text-white transition-colors">
                  User Dashboard
                </Link>
              </li>
              <li>
                <Link to="/dashboard/owner" className="hover:text-white transition-colors">
                  Owner Dashboard
                </Link>
              </li>
              <li>
                <Link to="/dashboard/admin" className="hover:text-white transition-colors">
                  Admin Console
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About EstateHub
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact Advisory
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter Column */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C8A96B]">
              Private Dispatch
            </h3>
            <p className="text-sm text-white/70 leading-relaxed">
                Join the EstateHub updates list for future property and market announcements.
            </p>

            {subscribed ? (
              <div className="flex items-center gap-2.5 p-3.5 rounded-lg bg-white/5 border border-[#C8A96B]/40 text-sm text-[#F7F1E4]">
                <CheckCircle2 className="w-5 h-5 text-[#C8A96B] shrink-0" />
                <span>Your email is on the EstateHub updates list.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2.5">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  aria-label="Email address for newsletter"
                  className="flex-1 px-4 py-3 rounded-lg bg-white/8 border border-white/15 text-sm text-white placeholder:text-white/45 focus:outline-none focus:border-[#C8A96B] transition-colors"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#C8A96B] text-[#101C2C] text-sm font-semibold hover:bg-[#B39252] transition-colors shrink-0 cursor-pointer"
                >
                  <span>{isSending ? 'Saving...' : 'Join'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
            {error && <p role="alert" className="text-xs text-red-300">{error}</p>}
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/55">
          <p>© {new Date().getFullYear()} EstateHub Realty Group. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/about" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/about" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
            <Link to="/contact" className="hover:text-white transition-colors">
              Fair Housing Notice
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
