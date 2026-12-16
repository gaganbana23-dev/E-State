import { Search, ShieldCheck, MessageCircle } from 'lucide-react';

export default function TestimonialsSection() {
  return (
    <section className="py-20 lg:py-24 bg-white border-b border-[#101C2C]/6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-[#B39252] mb-3">
            EstateHub
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#101C2C] tracking-tight">
            A clearer property search
          </h2>
          <p className="mt-3 text-base text-[#5A6577]">
            Search approved listings, save the properties that matter, and follow each inquiry from your account.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-8">
          {[
            { icon: Search, title: 'Search', text: 'Filter live property records by price, location, type, and size.' },
            { icon: ShieldCheck, title: 'Save', text: 'Keep an account-backed shortlist that follows you between sessions.' },
            { icon: MessageCircle, title: 'Connect', text: 'Send property inquiries and follow their status from your dashboard.' },
          ].map(({ icon: Icon, title, text }) => (
            <div key={title} className="p-8 bg-[#F7F8FA] border border-[#101C2C]/8">
              <Icon className="w-6 h-6 text-[#B39252]" />
              <h3 className="mt-5 font-serif text-2xl font-semibold text-[#101C2C]">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5A6577]">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
