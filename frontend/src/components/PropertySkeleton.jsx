export default function PropertySkeleton({ layout = 'grid' }) {
  const isList = layout === 'list';

  return (
    <div
      className={`bg-white rounded-2xl overflow-hidden border border-[#101C2C]/8 shadow-sm animate-pulse flex ${
        isList ? 'flex-col md:flex-row' : 'flex-col'
      }`}
    >
      <div
        className={`bg-[#101C2C]/10 ${
          isList ? 'aspect-[16/10] md:w-80 lg:w-96 shrink-0' : 'aspect-[16/10]'
        }`}
      />
      <div className="p-6 flex-1 space-y-4">
        <div className="h-7 w-40 bg-[#101C2C]/10 rounded-md" />
        <div className="h-5 w-3/4 bg-[#101C2C]/10 rounded-md" />
        <div className="h-4 w-1/2 bg-[#101C2C]/8 rounded-md" />
        <div className="pt-4 border-t border-[#101C2C]/8 grid grid-cols-3 gap-3">
          <div className="h-4 bg-[#101C2C]/8 rounded" />
          <div className="h-4 bg-[#101C2C]/8 rounded" />
          <div className="h-4 bg-[#101C2C]/8 rounded" />
        </div>
      </div>
    </div>
  );
}
