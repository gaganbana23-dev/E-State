import { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  Heart,
  Menu,
  X,
  PlusCircle,
  Building2,
  Scale,
  User,
  LogOut,
  LayoutDashboard,
  ChevronDown,
} from 'lucide-react';
import { useWishlist } from '../utilities/wishlistContext';
import { logoutUser } from '../store/authSlice';
import { resetWishlist } from '../store/wishlistSlice';
import { resetInquiries } from '../store/inquiriesSlice';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Buy', to: '/buy' },
  { label: 'Rent', to: '/rent' },
  { label: 'Commercial', to: '/commercial' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { wishlistCount } = useWishlist();
  const compareCount = useSelector((state) => state.compare.ids.length);
  const currentUser = useSelector((state) => state.auth.user);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMobile = () => setMobileOpen(false);

  const dashboardPath = currentUser
    ? `/dashboard/${currentUser.role}`
    : '/dashboard/user';

  const handleLogout = async () => {
    await dispatch(logoutUser());
    dispatch(resetWishlist());
    dispatch(resetInquiries());
    setAccountMenuOpen(false);
    closeMobile();
    navigate('/');
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-[0_8px_30px_rgba(16,28,44,0.08)] border-b border-[#101C2C]/8'
          : 'bg-white border-b border-[#101C2C]/8'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Brand Logo */}
          <Link
            to="/"
            onClick={closeMobile}
            className="flex items-center gap-2.5 group focus:outline-none"
          >
            <div className="w-10 h-10 rounded-lg bg-[#101C2C] flex items-center justify-center border border-[#C8A96B]/40 shadow-sm group-hover:bg-[#182940] transition-colors">
              <Building2 className="w-5 h-5 text-[#C8A96B]" strokeWidth={1.8} />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-serif text-2xl font-semibold tracking-tight text-[#101C2C]">
                Estate<span className="text-[#C8A96B]">Hub</span>
              </span>
              <span className="text-[10px] uppercase tracking-[0.22em] text-[#5A6577] font-medium mt-0.5">
                Private Realty
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Primary Navigation">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative text-sm font-medium tracking-wide transition-colors py-1.5 ${
                    isActive
                      ? 'text-[#101C2C]'
                      : 'text-[#5A6577] hover:text-[#101C2C]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    <span
                      className={`absolute left-0 right-0 -bottom-0.5 h-0.5 bg-[#C8A96B] transition-transform duration-300 origin-left ${
                        isActive ? 'scale-x-100' : 'scale-x-0'
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Desktop Right Actions */}
          <div className="hidden lg:flex items-center gap-2.5">
            <Link
              to="/compare"
              title="Compare Properties"
              className="relative p-2.5 rounded-full text-[#101C2C] hover:bg-[#F7F8FA] transition-colors"
              aria-label={`Compare properties (${compareCount})`}
            >
              <Scale
                className={`w-5 h-5 ${
                  compareCount > 0 ? 'text-[#101C2C]' : 'text-[#5A6577]'
                }`}
                strokeWidth={1.8}
              />
              {compareCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#C8A96B] text-[#101C2C] text-[10px] font-bold flex items-center justify-center">
                  {compareCount}
                </span>
              )}
            </Link>

            <Link
              to="/wishlist"
              title="Saved Wishlist"
              className="relative p-2.5 rounded-full text-[#101C2C] hover:bg-[#F7F8FA] transition-colors"
              aria-label={`Saved properties (${wishlistCount})`}
            >
              <Heart
                className={`w-5 h-5 ${
                  wishlistCount > 0 ? 'text-[#C8A96B] fill-[#C8A96B]' : 'text-[#5A6577]'
                }`}
                strokeWidth={1.8}
              />
              {wishlistCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#101C2C] text-white text-[10px] font-semibold flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </Link>

            {currentUser ? (
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setAccountMenuOpen((o) => !o)}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-[#101C2C]/15 hover:border-[#C8A96B] text-sm font-medium text-[#101C2C] bg-[#F7F8FA] transition-all cursor-pointer"
                >
                  <User className="w-4 h-4 text-[#C8A96B]" />
                  <span className="max-w-[110px] truncate">{currentUser.name}</span>
                  <ChevronDown className="w-3.5 h-3.5 text-[#5A6577]" />
                </button>

                {accountMenuOpen && (
                  <div className="absolute right-0 mt-2 w-56 rounded-xl bg-white shadow-xl border border-[#101C2C]/10 py-2 z-50">
                    <div className="px-4 py-2 border-b border-[#101C2C]/8">
                      <p className="text-xs font-semibold text-[#101C2C] truncate">
                        {currentUser.name}
                      </p>
                      <p className="text-[11px] uppercase tracking-wider text-[#B39252]">
                        {currentUser.role} Account
                      </p>
                    </div>
                    <Link
                      to={dashboardPath}
                      onClick={() => setAccountMenuOpen(false)}
                      className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-[#101C2C] hover:bg-[#F7F8FA]"
                    >
                      <LayoutDashboard className="w-4 h-4 text-[#C8A96B]" />
                      <span>My Dashboard</span>
                    </Link>
                    <Link
                      to={dashboardPath}
                      onClick={() => setAccountMenuOpen(false)}
                      className="block px-4 py-2 text-xs text-[#5A6577] hover:bg-[#F7F8FA] hover:text-[#101C2C]"
                    >
                      {currentUser.role === 'user' ? 'Buyer Dashboard' : `${currentUser.role} Dashboard`}
                    </Link>
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="w-full flex items-center gap-2.5 px-4 py-2.5 mt-1 border-t border-[#101C2C]/8 text-sm text-red-600 hover:bg-red-50 cursor-pointer"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <>
                <Link
                  to="/login"
                  className="px-3.5 py-2 text-sm font-medium text-[#101C2C] hover:text-[#B39252] transition-colors"
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  className="px-4 py-2 text-sm font-medium text-[#101C2C] border border-[#101C2C]/20 rounded-lg hover:border-[#101C2C] hover:bg-[#F7F8FA] transition-all"
                >
                  Register
                </Link>
              </>
            )}

            {currentUser?.role === 'owner' && (
              <Link
                to="/list-property"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#101C2C] rounded-lg hover:bg-[#182940] shadow-sm hover:shadow transition-all border border-[#C8A96B]/30"
              >
                <PlusCircle className="w-4 h-4 text-[#C8A96B]" />
                <span>List Property</span>
              </Link>
            )}
          </div>

          {/* Mobile Compare + Wishlist + Hamburger */}
          <div className="flex lg:hidden items-center gap-1.5">
            <Link
              to="/compare"
              className="relative p-2 rounded-full text-[#101C2C]"
              aria-label={`Compare properties (${compareCount})`}
            >
              <Scale className="w-5 h-5 text-[#101C2C]" />
              {compareCount > 0 && (
                <span className="absolute top-0 right-0 min-w-[16px] h-[16px] px-1 rounded-full bg-[#C8A96B] text-[#101C2C] text-[10px] font-bold flex items-center justify-center">
                  {compareCount}
                </span>
              )}
            </Link>

            <Link
              to="/wishlist"
              className="relative p-2 rounded-full text-[#101C2C]"
              aria-label={`Saved properties (${wishlistCount})`}
            >
              <Heart
                className={`w-5 h-5 ${
                  wishlistCount > 0 ? 'text-[#C8A96B] fill-[#C8A96B]' : 'text-[#5A6577]'
                }`}
              />
              {wishlistCount > 0 && (
                <span className="absolute top-0 right-0 min-w-[16px] h-[16px] px-1 rounded-full bg-[#101C2C] text-white text-[10px] font-semibold flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="p-2 rounded-lg text-[#101C2C] hover:bg-[#F7F8FA] transition-colors focus:outline-none focus:ring-2 focus:ring-[#C8A96B]"
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-[#101C2C]/10 shadow-xl">
          <div className="max-w-7xl mx-auto px-4 py-5 space-y-4">
            <nav className="flex flex-col space-y-1" aria-label="Mobile Navigation">
              {NAV_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={closeMobile}
                  className={({ isActive }) =>
                    `px-3.5 py-2.5 rounded-lg text-base font-medium transition-colors ${
                      isActive
                        ? 'bg-[#101C2C] text-white'
                        : 'text-[#101C2C] hover:bg-[#F7F8FA]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <NavLink
                to="/wishlist"
                onClick={closeMobile}
                className={({ isActive }) =>
                  `px-3.5 py-2.5 rounded-lg text-base font-medium transition-colors ${
                    isActive ? 'bg-[#101C2C] text-white' : 'text-[#101C2C] hover:bg-[#F7F8FA]'
                  }`
                }
              >
                Saved Wishlist ({wishlistCount})
              </NavLink>
              <NavLink
                to="/compare"
                onClick={closeMobile}
                className={({ isActive }) =>
                  `px-3.5 py-2.5 rounded-lg text-base font-medium transition-colors ${
                    isActive ? 'bg-[#101C2C] text-white' : 'text-[#101C2C] hover:bg-[#F7F8FA]'
                  }`
                }
              >
                Compare Properties ({compareCount}/3)
              </NavLink>
            </nav>

            <div className="pt-4 border-t border-[#101C2C]/10 grid grid-cols-2 gap-3">
              {currentUser ? (
                <>
                  <Link
                    to={dashboardPath}
                    onClick={closeMobile}
                    className="text-center py-2.5 px-4 rounded-lg border border-[#101C2C]/20 text-sm font-semibold text-[#101C2C] hover:bg-[#F7F8FA]"
                  >
                    Dashboard
                  </Link>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="text-center py-2.5 px-4 rounded-lg border border-red-200 text-sm font-semibold text-red-600 hover:bg-red-50 cursor-pointer"
                  >
                    Sign Out
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    onClick={closeMobile}
                    className="text-center py-2.5 px-4 rounded-lg border border-[#101C2C]/20 text-sm font-semibold text-[#101C2C] hover:bg-[#F7F8FA] transition-colors"
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    onClick={closeMobile}
                    className="text-center py-2.5 px-4 rounded-lg border border-[#101C2C] text-sm font-semibold text-[#101C2C] hover:bg-[#F7F8FA] transition-colors"
                  >
                    Register
                  </Link>
                </>
              )}
              {currentUser?.role === 'owner' && (
                <Link
                  to="/list-property"
                  onClick={closeMobile}
                  className="col-span-2 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-[#101C2C] text-white text-sm font-semibold hover:bg-[#182940] transition-colors"
                >
                  <PlusCircle className="w-4 h-4 text-[#C8A96B]" />
                  <span>List Property</span>
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
