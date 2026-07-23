import { Skeleton } from "@/components/ui/Skeleton";

/**
 * Route loading state — design.md §6: skeleton blocks in `surface`,
 * pulsing 1200ms; never spinners alone.
 */
export default function Loading() {
  return (
    <div className="mx-auto max-w-site px-5 py-24 md:px-8" aria-busy="true">
      <div className="space-y-4">
        <Skeleton className="h-4 w-32" />
        <Skeleton className="h-12 w-2/3 max-w-xl" />
        <Skeleton className="h-5 w-1/2 max-w-md" />
      </div>
      <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }, (_, i) => (
          <div key={i} className="space-y-4">
            <Skeleton className="aspect-[4/3] w-full rounded-media" />
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
          </div>
        ))}
      </div>
    </div>
  );
}
