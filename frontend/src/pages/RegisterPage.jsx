import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Building2, User, Mail, Lock, ArrowRight, CheckCircle2 } from 'lucide-react';
import { registerUser } from '../store/authSlice';

export default function RegisterPage() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const isLoading = useSelector((state) => state.auth.loading);

  const [form, setForm] = useState({
    name: '',
    email: '',
    role: 'user',
    password: '',
    confirmPassword: '',
    acceptTerms: false,
  });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const next = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'Full name must be at least 2 characters.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.password || form.password.length < 6) {
      next.password = 'Password must be at least 6 characters.';
    }
    if (form.password !== form.confirmPassword) {
      next.confirmPassword = 'Passwords do not match.';
    }
    if (!form.acceptTerms) {
      next.acceptTerms = 'Please agree to the EstateHub Terms & Privacy Policy.';
    }
    return next;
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
      const user = await dispatch(registerUser({
        name: form.name.trim(),
        email: form.email.trim(),
        role: form.role,
        password: form.password,
      })).unwrap();
      navigate(`/dashboard/${user.role}`, { replace: true });
    } catch (error) {
      setErrors({ form: error });
    }
  };

  return (
    <section className="py-14 lg:py-20 bg-[#F7F8FA] min-h-[calc(100vh-80px)] flex items-center">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 rounded-3xl overflow-hidden bg-white shadow-[0_24px_60px_rgba(16,28,44,0.12)] border border-[#101C2C]/8">
          {/* Left Luxury Benefits Panel */}
          <div className="lg:col-span-5 bg-[#101C2C] text-white p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-[#C8A96B]/15 blur-3xl pointer-events-none" />

            <div className="relative z-10">
              <div className="w-11 h-11 rounded-xl bg-white/10 border border-[#C8A96B]/40 flex items-center justify-center mb-6">
                <Building2 className="w-6 h-6 text-[#C8A96B]" />
              </div>
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C8A96B]">
                Private Membership
              </span>
              <h1 className="font-serif text-3xl sm:text-4xl font-semibold mt-2 leading-tight">
                Join EstateHub
              </h1>
              <p className="mt-4 text-sm text-white/75 leading-relaxed">
                Unlock curated residence alerts, private architectural dossiers, and direct owner representation tools.
              </p>

              <ul className="mt-8 space-y-3.5 text-sm text-white/85">
                {[
                  'Save & compare up to 3 properties side by side',
                  'Schedule private tours with verified owners',
                  'Publish and manage luxury listings as an Owner',
                ].map((benefit) => (
                  <li key={benefit} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#C8A96B] shrink-0 mt-0.5" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="relative z-10 mt-10 text-xs text-white/55">
              Protected by EstateHub Private Client Confidentiality.
            </p>
          </div>

          {/* Right Form Panel */}
          <div className="lg:col-span-7 p-8 sm:p-12">
            <h2 className="font-serif text-3xl font-semibold text-[#101C2C]">
              Create Account
            </h2>
            <p className="mt-1.5 text-sm text-[#5A6577]">
              Already have an account?{' '}
              <Link to="/login" className="font-semibold text-[#B39252] hover:underline">
                Sign in here
              </Link>
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-4">
              <div>
                <span className="block text-xs font-semibold uppercase tracking-wider text-[#5A6577] mb-1.5">
                  I am joining as a
                </span>
                <div className="grid grid-cols-2 gap-2.5">
                  {[
                    { id: 'user', label: 'Buyer / Tenant' },
                    { id: 'owner', label: 'Property Owner' },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setForm({ ...form, role: opt.id })}
                      className={`py-2.5 px-4 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                        form.role === opt.id
                          ? 'bg-[#101C2C] text-white border-[#101C2C]'
                          : 'bg-[#F7F8FA] text-[#5A6577] border-[#101C2C]/10 hover:text-[#101C2C]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="reg-name" className="block text-xs font-semibold uppercase tracking-wider text-[#5A6577] mb-1">
                  Full Name
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-[#C8A96B] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    id="reg-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Jane Sterling"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#F7F8FA] border border-[#101C2C]/12 text-sm focus:outline-none focus:border-[#C8A96B] focus:bg-white"
                  />
                </div>
                {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
              </div>

              <div>
                <label htmlFor="reg-email" className="block text-xs font-semibold uppercase tracking-wider text-[#5A6577] mb-1">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#C8A96B] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    id="reg-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="jane@domain.com"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#F7F8FA] border border-[#101C2C]/12 text-sm focus:outline-none focus:border-[#C8A96B] focus:bg-white"
                  />
                </div>
                {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label htmlFor="reg-pass" className="block text-xs font-semibold uppercase tracking-wider text-[#5A6577] mb-1">
                    Password
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-[#C8A96B] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      id="reg-pass"
                      type="password"
                      value={form.password}
                      onChange={(e) => setForm({ ...form, password: e.target.value })}
                      placeholder="6+ characters"
                      className="w-full pl-10 pr-3 py-2.5 rounded-xl bg-[#F7F8FA] border border-[#101C2C]/12 text-sm focus:outline-none focus:border-[#C8A96B] focus:bg-white"
                    />
                  </div>
                  {errors.password && <p className="mt-1 text-xs text-red-600">{errors.password}</p>}
                </div>

                <div>
                  <label htmlFor="reg-confirm" className="block text-xs font-semibold uppercase tracking-wider text-[#5A6577] mb-1">
                    Confirm Password
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-[#C8A96B] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      id="reg-confirm"
                      type="password"
                      value={form.confirmPassword}
                      onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
                      placeholder="Repeat password"
                      className="w-full pl-10 pr-3 py-2.5 rounded-xl bg-[#F7F8FA] border border-[#101C2C]/12 text-sm focus:outline-none focus:border-[#C8A96B] focus:bg-white"
                    />
                  </div>
                  {errors.confirmPassword && (
                    <p className="mt-1 text-xs text-red-600">{errors.confirmPassword}</p>
                  )}
                </div>
              </div>

              <div>
                <label className="flex items-start gap-2.5 text-xs text-[#5A6577] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.acceptTerms}
                    onChange={(e) => setForm({ ...form, acceptTerms: e.target.checked })}
                    className="mt-0.5 accent-[#101C2C]"
                  />
                  <span>
                    I agree to the EstateHub Terms of Service and Private Client Privacy Notice.
                  </span>
                </label>
                {errors.acceptTerms && (
                  <p className="mt-1 text-xs text-red-600">{errors.acceptTerms}</p>
                )}
              </div>

              {errors.form && <p role="alert" className="text-sm text-red-600">{errors.form}</p>}

              <button
                type="submit"
                disabled={isLoading}
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-[#101C2C] hover:bg-[#182940] text-white text-sm font-semibold shadow-md transition-all disabled:opacity-60 cursor-pointer border border-[#C8A96B]/40"
              >
                <span>{isLoading ? 'Creating Account...' : 'Create EstateHub Account'}</span>
                <ArrowRight className="w-4 h-4 text-[#C8A96B]" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
