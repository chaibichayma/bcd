
import { RefreshCw } from "lucide-react";

// ==========================================
// SKELETON BLOCK
// ==========================================

function SkeletonBlock({
  className = "",
}: {
  className?: string;
}) {
  return (
    <div
      className={`animate-pulse rounded-lg bg-[#E5EAF1] ${className}`}
    />
  );
}

// ==========================================
// STATISTICS SKELETON
// ==========================================

function StatsSkeleton() {
  return (
    <div className="grid grid-cols-2 overflow-hidden rounded-2xl border border-gray-200 bg-white sm:grid-cols-3 xl:grid-cols-6">
      {Array.from({ length: 6 }).map((_, index) => (
        <div
          key={index}
          className="space-y-3 border-b border-r border-gray-200 p-6"
        >
          <SkeletonBlock className="h-5 w-3/4" />
          <SkeletonBlock className="h-9 w-1/2" />
        </div>
      ))}
    </div>
  );
}

// ==========================================
// CHART SKELETON
// ==========================================

function ChartSkeleton() {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-7">
      <SkeletonBlock className="mb-5 h-8 w-2/5" />

      <div className="space-y-3">
        <SkeletonBlock className="h-4 w-full" />
        <SkeletonBlock className="h-4 w-5/6" />
        <SkeletonBlock className="h-4 w-4/6" />
      </div>
    </div>
  );
}

// ==========================================
// LIST SKELETON
// ==========================================

function ListSkeleton({
  rows = 4,
}: {
  rows?: number;
}) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-7">
      <SkeletonBlock className="mb-6 h-8 w-1/2" />

      <div className="space-y-5">
        {Array.from({ length: rows }).map((_, index) => (
          <div
            key={index}
            className="flex items-center gap-4 border-b border-gray-100 pb-4 last:border-0 last:pb-0"
          >
            <SkeletonBlock className="size-12 shrink-0 rounded-full" />

            <div className="flex-1 space-y-3">
              <SkeletonBlock className="h-5 w-3/4" />
              <SkeletonBlock className="h-5 w-1/2" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ==========================================
// DASHBOARD SKELETON
// ==========================================

export default function DashboardSkeleton() {
  return (
    <div className="space-y-6">
      {/* Loading message */}
      <div className="flex items-center gap-3 text-lg font-semibold text-gray-600">
        <RefreshCw size={23} className="animate-spin" />
        <span>Calcul des indicateurs...</span>
      </div>

      {/* Statistics */}
      <StatsSkeleton />

      {/* Main content */}
      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[1.6fr_1fr]">
        {/* Left column */}
        <div className="space-y-6">
          <ChartSkeleton />
          <ListSkeleton rows={4} />
          <ChartSkeleton />
        </div>

        {/* Right column */}
        <div className="space-y-6">
          <ListSkeleton rows={3} />
          <ChartSkeleton />
          <ListSkeleton rows={3} />
        </div>
      </div>
    </div>
  );
}
