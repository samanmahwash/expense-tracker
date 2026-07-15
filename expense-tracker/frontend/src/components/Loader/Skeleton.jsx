export const SkeletonCard = () => (
  <div className="card animate-in">
    <div className="skeleton h-4 w-24 rounded mb-4" />
    <div className="skeleton h-8 w-32 rounded" />
  </div>
);

export const SkeletonRow = () => (
  <div className="flex items-center justify-between py-3 border-b border-slate-100 dark:border-slate-700">
    <div className="flex items-center gap-3">
      <div className="skeleton h-10 w-10 rounded-full" />
      <div>
        <div className="skeleton h-3 w-32 rounded mb-2" />
        <div className="skeleton h-2.5 w-20 rounded" />
      </div>
    </div>
    <div className="skeleton h-4 w-16 rounded" />
  </div>
);

export const SkeletonChart = () => (
  <div className="card animate-in">
    <div className="skeleton h-4 w-40 rounded mb-4" />
    <div className="skeleton h-56 w-full rounded" />
  </div>
);
