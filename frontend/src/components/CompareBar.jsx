import { Link, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Scale, X, ArrowRight, AlertCircle } from 'lucide-react';
import { clearCompare, dismissLimitNotice, removeFromCompare } from '../store/compareSlice';

export default function CompareBar() {
  const { pathname } = useLocation();
  const dispatch = useDispatch();
  const compareIds = useSelector((state) => state.compare.ids);
  const limitNotice = useSelector((state) => state.compare.limitNotice);
  const properties = useSelector((state) => state.properties.items);

  if (pathname === '/compare' || (compareIds.length === 0 && !limitNotice)) {
    return null;
  }

  const selectedProps = compareIds
    .map((id) => properties.find((p) => p.id === id))
    .filter(Boolean);

  return (
    <div className="fixed bottom-4 inset-x-0 z-40 px-4 pointer-events-none">
      <div className="max-w-4xl mx-auto pointer-events-auto bg-[#101C2C] text-white rounded-2xl shadow-[0_20px_50px_rgba(16,28,44,0.35)] border border-[#C8A96B]/40 p-3.5 sm:px-5 sm:py-3.5">
        {limitNotice && (
          <div className="mb-2.5 px-3 py-2 rounded-lg bg-[#C8A96B]/20 border border-[#C8A96B]/50 flex items-center justify-between gap-2 text-xs text-[#F7F1E4]">
            <span className="flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-[#C8A96B] shrink-0" />
              {limitNotice}
            </span>
            <button
              type="button"
              onClick={() => dispatch(dismissLimitNotice())}
              className="text-white/75 hover:text-white cursor-pointer"
              aria-label="Dismiss notice"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3 flex-wrap">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#C8A96B]">
              <Scale className="w-4 h-4" />
              <span>Compare ({selectedProps.length}/3)</span>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              {selectedProps.map((prop) => (
                <div
                  key={prop.id}
                  className="inline-flex items-center gap-2 pl-2 pr-1.5 py-1 rounded-lg bg-white/10 border border-white/15 text-xs"
                >
                  <img
                    src={prop.image}
                    alt=""
                    className="w-5 h-5 rounded object-cover"
                  />
                  <span className="max-w-[120px] truncate font-medium">{prop.title}</span>
                  <button
                    type="button"
                    onClick={() => dispatch(removeFromCompare(prop.id))}
                    className="p-0.5 rounded hover:bg-white/15 text-white/70 hover:text-white cursor-pointer"
                    aria-label={`Remove ${prop.title} from comparison`}
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => dispatch(clearCompare())}
              className="px-3 py-2 rounded-lg text-xs font-medium text-white/70 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              Clear
            </button>
            <Link
              to="/compare"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#C8A96B] hover:bg-[#B39252] text-[#101C2C] text-xs font-semibold transition-colors"
            >
              <span>Compare Now</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
