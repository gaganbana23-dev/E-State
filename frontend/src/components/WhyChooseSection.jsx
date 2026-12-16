import { ShieldCheck, Award, TrendingUp, KeyRound } from 'lucide-react';
import { WHY_CHOOSE_ITEMS } from '../utilities/contentData';

const ICON_MAP = {
  ShieldCheck,
  Award,
  TrendingUp,
  KeyRound,
};

export default function WhyChooseSection() {
  return (
    <section className="py-20 lg:py-24 bg-[#101C2C] text-white relative overflow-hidden">
      {/* Subtle Decorative Radial Glow */}
      <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-[#C8A96B]/10 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-[#C8A96B]/8 blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-[#C8A96B] mb-3">
            The EstateHub Standard
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-white tracking-tight">
            Why Discerning Clients Choose EstateHub
          </h2>
          <p className="mt-4 text-base text-white/75 leading-relaxed">
            We combine architectural expertise, verified market intelligence, and discreet concierge advisory to elevate every property transaction.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {WHY_CHOOSE_ITEMS.map((item) => {
            const Icon = ICON_MAP[item.iconName] || ShieldCheck;
            return (
              <div
                key={item.id}
                className="group p-7 rounded-2xl bg-white/[0.04] border border-white/10 hover:border-[#C8A96B]/50 hover:bg-white/[0.07] transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-[#C8A96B]/15 border border-[#C8A96B]/30 flex items-center justify-center mb-6 group-hover:scale-105 transition-transform">
                    <Icon className="w-6 h-6 text-[#C8A96B]" strokeWidth={1.7} />
                  </div>

                  <h3 className="text-lg font-semibold text-white tracking-tight">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm text-white/70 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10">
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C8A96B]">
                    {item.stat}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
