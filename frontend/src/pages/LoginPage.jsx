import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Building2, Mail, Lock, Eye, EyeOff, ArrowRight } from 'lucide-react';
import { loginUser, logoutUser } from '../store/authSlice';

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const isLoading = useSelector((state) => state.auth.loading);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('user');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const nextErrors = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!password || password.length < 6) {
      nextErrors.password = 'Password must be at least 6 characters.';
    }
    return nextErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validation = validate();
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }
    setErrors({});
    try {
      const user = await dispatch(loginUser({ email: email.trim(), password })).unwrap();
      if (user.role !== role) {
        await dispatch(logoutUser());
        setErrors({ form: `This account belongs to the ${user.role} portal.` });
        return;
      }
      navigate(location.state?.from?.pathname || `/dashboard/${user.role}`, { replace: true });
    } catch (error) {
      setErrors({ form: error });
    }
  };

  return (
    <section className="py-14 lg:py-20 bg-[#F7F8FA] min-h-[calc(100vh-80px)] flex items-center">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 rounded-3xl overflow-hidden bg-white shadow-[0_24px_60px_rgba(16,28,44,0.12)] border border-[#101C2C]/8">
          {/* Left Navy Editorial Panel */}
          <div className="lg:col-span-5 bg-[#101C2C] text-white p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute -bottom-24 -right-24 w-72 h-72 rounded-full bg-[#C8A96B]/15 blur-3xl pointer-events-none" />

            <div className="relative z-10">
              <div className="w-11 h-11 rounded-xl bg-white/10 border border-[#C8A96B]/40 flex items-center justify-center mb-6">
                <Building2 className="w-6 h-6 text-[#C8A96B]" />
              </div>
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C8A96B]">
                Client Portal
              </span>
              <h1 className="font-serif text-3xl sm:text-4xl font-semibold mt-2 leading-tight">
                Welcome Back to EstateHub
              </h1>
              <p className="mt-4 text-sm text-white/75 leading-relaxed">
                Access your saved residences, private tour schedules, owner listing tools, or administrative console.
              </p>
            </div>

            <p className="relative z-10 mt-10 pt-6 border-t border-white/12 text-sm text-white/70">
              Your account role determines which private tools and dashboard you can access.
            </p>
          </div>

          {/* Right Form Panel */}
          <div className="lg:col-span-7 p-8 sm:p-12">
            <h2 className="font-serif text-3xl font-semibold text-[#101C2C]">Sign In</h2>
            <p className="mt-1.5 text-sm text-[#5A6577]">
              New to EstateHub?{' '}
              <Link to="/register" className="font-semibold text-[#B39252] hover:underline">
                Create an account
              </Link>
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
              <div>
                <label htmlFor="login-role" className="block text-xs font-semibold uppercase tracking-wider text-[#5A6577] mb-1.5">
                  Account Portal
                </label>
                <div className="grid grid-cols-3 gap-2 p-1 rounded-xl bg-[#F7F8FA] border border-[#101C2C]/10">
                  {[
                    { id: 'user', label: 'Buyer / User' },
                    { id: 'owner', label: 'Owner' },
                    { id: 'admin', label: 'Admin' },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setRole(opt.id)}
                      className={`py-2 px-3 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                        role === opt.id
                          ? 'bg-[#101C2C] text-white shadow-sm'
                          : 'text-[#5A6577] hover:text-[#101C2C]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="login-email" className="block text-xs font-semibold uppercase tracking-wider text-[#5A6577] mb-1.5">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#C8A96B] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    id="login-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@domain.com"
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#F7F8FA] border border-[#101C2C]/12 text-sm text-[#101C2C] focus:outline-none focus:border-[#C8A96B] focus:bg-white transition-all"
                  />
                </div>
                {errors.email && <p className="mt-1.5 text-xs text-red-600">{errors.email}</p>}
              </div>

              <div>
                <label htmlFor="login-password" className="block text-xs font-semibold uppercase tracking-wider text-[#5A6577] mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#C8A96B] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    id="login-password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter at least 6 characters"
                    className="w-full pl-10 pr-11 py-3 rounded-xl bg-[#F7F8FA] border border-[#101C2C]/12 text-sm text-[#101C2C] focus:outline-none focus:border-[#C8A96B] focus:bg-white transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((s) => !s)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#5A6577] hover:text-[#101C2C] cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {errors.password && <p className="mt-1.5 text-xs text-red-600">{errors.password}</p>}
              </div>

              {errors.form && <p role="alert" className="text-sm text-red-600">{errors.form}</p>}

              <button
                type="submit"
                disabled={isLoading}
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-[#101C2C] hover:bg-[#182940] text-white text-sm font-semibold shadow-md transition-all disabled:opacity-60 cursor-pointer border border-[#C8A96B]/40"
              >
                <span>{isLoading ? 'Signing In...' : 'Sign In to Portal'}</span>
                <ArrowRight className="w-4 h-4 text-[#C8A96B]" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
