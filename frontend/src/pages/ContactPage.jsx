import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2 } from 'lucide-react';
import api from '../services/api';

export default function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    department: 'Private Acquisitions',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [isSending, setIsSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const validate = () => {
    const next = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'Please enter your name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 12) {
      next.message = 'Please share a brief message (12+ characters).';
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
    setIsSending(true);
    setSubmitError('');
    try {
      await api.post('/contact', {
        name: form.name.trim(),
        email: form.email.trim(),
        department: form.department,
        message: form.message.trim(),
      });
      setIsSending(false);
      setSent(true);
      setForm({ name: '', email: '', department: 'Private Acquisitions', message: '' });
    } catch (error) {
      setIsSending(false);
      setSubmitError(error.response?.data?.message || 'Unable to record your message. Please try again.');
    }
  };

  return (
    <div className="bg-[#F7F8FA] min-h-screen">
      <section className="bg-[#101C2C] text-white py-14 lg:py-16 border-b border-[#C8A96B]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C8A96B]">
            Private Advisory
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold mt-2">
            Contact EstateHub
          </h1>
          <p className="mt-3 text-base text-white/75 max-w-2xl">
            Connect directly with our acquisition specialists, leasing directors, or seller representation desk.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Office Info */}
          <div className="lg:col-span-5 space-y-5">
            <div className="bg-[#101C2C] text-white rounded-2xl p-8 border border-[#C8A96B]/30 space-y-6">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C8A96B]">
                  India Headquarters
                </span>
                <h2 className="font-serif text-3xl font-semibold mt-1">
                  Mumbai Flagship
                </h2>
              </div>

              <div className="space-y-4 text-sm text-white/80">
                <p className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#C8A96B] shrink-0" />
                  <span>Bandra Kurla Complex, Mumbai, Maharashtra 400051</span>
                </p>
                <p className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-[#C8A96B] shrink-0" />
                  <span>+91 22 4000 1234</span>
                </p>
                <p className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-[#C8A96B] shrink-0" />
                  <span>concierge@estatehub.in</span>
                </p>
                <p className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-[#C8A96B] shrink-0" />
                  <span>Mon – Sat: 9:00 AM – 7:00 PM IST</span>
                </p>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-7 border border-[#101C2C]/8 shadow-sm">
              <h3 className="font-serif text-2xl font-semibold text-[#101C2C]">
                Regional Advisory Desks
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-[#5A6577]">
                <li>
                  <strong className="text-[#101C2C]">Bengaluru:</strong> +91 80 4000 1234
                </li>
                <li>
                  <strong className="text-[#101C2C]">Hyderabad:</strong> +91 40 4000 1234
                </li>
                <li>
                  <strong className="text-[#101C2C]">Goa:</strong> +91 832 400 1234
                </li>
              </ul>
            </div>
          </div>

          {/* Right Contact Form */}
          <div className="lg:col-span-7 bg-white rounded-2xl p-8 sm:p-10 border border-[#101C2C]/8 shadow-sm">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B39252]">
              Direct Concierge
            </span>
            <h2 className="font-serif text-3xl font-semibold text-[#101C2C] mt-1">
              Send Us a Message
            </h2>

            {sent ? (
              <div className="mt-8 p-6 rounded-2xl bg-[#F7F1E4]/70 border border-[#C8A96B]/40 space-y-3">
                <div className="flex items-center gap-2.5 text-[#101C2C] font-semibold">
                  <CheckCircle2 className="w-5 h-5 text-[#B39252]" />
                  <span>Message Received</span>
                </div>
                <p className="text-sm text-[#5A6577] leading-relaxed">
                  Your message has been recorded for the selected advisory department.
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="text-xs font-semibold text-[#101C2C] underline cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
                {submitError && <p role="alert" className="text-sm text-red-700">{submitError}</p>}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-semibold text-[#101C2C] mb-1.5">
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your name"
                      className="w-full px-4 py-3 rounded-xl bg-[#F7F8FA] border border-[#101C2C]/12 text-sm focus:outline-none focus:border-[#C8A96B] focus:bg-white"
                    />
                    {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-semibold text-[#101C2C] mb-1.5">
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@domain.com"
                      className="w-full px-4 py-3 rounded-xl bg-[#F7F8FA] border border-[#101C2C]/12 text-sm focus:outline-none focus:border-[#C8A96B] focus:bg-white"
                    />
                    {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-dept" className="block text-xs font-semibold text-[#101C2C] mb-1.5">
                    Advisory Department
                  </label>
                  <select
                    id="contact-dept"
                    value={form.department}
                    onChange={(e) => setForm({ ...form, department: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#F7F8FA] border border-[#101C2C]/12 text-sm focus:outline-none focus:border-[#C8A96B]"
                  >
                    <option value="Private Acquisitions">Private Acquisitions (Buy)</option>
                    <option value="Executive Leasing">Executive Leasing (Rent)</option>
                    <option value="Commercial Advisory">Commercial & Family Office</option>
                    <option value="Seller Representation">List a Property</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-msg" className="block text-xs font-semibold text-[#101C2C] mb-1.5">
                    Message *
                  </label>
                  <textarea
                    id="contact-msg"
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Share your preferred neighborhoods, timeline, or property details..."
                    className="w-full px-4 py-3 rounded-xl bg-[#F7F8FA] border border-[#101C2C]/12 text-sm focus:outline-none focus:border-[#C8A96B] focus:bg-white resize-none"
                  />
                  {errors.message && <p className="mt-1 text-xs text-red-600">{errors.message}</p>}
                </div>

                <button
                  type="submit"
                  disabled={isSending}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#101C2C] hover:bg-[#182940] text-white text-sm font-semibold transition-all disabled:opacity-60 cursor-pointer border border-[#C8A96B]/40"
                >
                  <Send className="w-4 h-4 text-[#C8A96B]" />
                  <span>{isSending ? 'Sending...' : 'Send Inquiry'}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
