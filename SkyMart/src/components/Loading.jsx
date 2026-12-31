
const LoadingState = () => {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
      {Array.from({ length: 10 }).map((_, index) => (
        <div
          key={index}
          className="overflow-hidden rounded-2xl border border-[#292929] bg-[#151515] animate-pulse"
        >
          {/* Image Skeleton */}
          <div className="h-[165px] bg-[#252525]" />

          {/* Details Skeleton */}
          <div className="space-y-3 p-3">
            <div className="h-3 w-1/3 rounded bg-[#303030]" />
            <div className="h-4 w-full rounded bg-[#303030]" />
            <div className="h-4 w-2/3 rounded bg-[#303030]" />
            <div className="h-3 w-1/2 rounded bg-[#303030]" />

            <div className="border-t border-[#393939]" />

            <div className="flex justify-between">
              <div className="h-4 w-12 rounded bg-[#303030]" />
              <div className="h-7 w-16 rounded-full bg-[#303030]" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default LoadingState;
