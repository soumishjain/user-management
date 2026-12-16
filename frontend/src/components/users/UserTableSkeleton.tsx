import { Skeleton } from "@/components/ui/skeleton";

export default function UserTableSkeleton() {
  return (
    <div className="space-y-4 rounded-lg border p-4">

      <Skeleton className="h-10 w-full" />

      {Array.from({ length: 5 }).map((_, index) => (
        <div key={index} className="flex items-center gap-4">

          <Skeleton className="h-8 w-[20%]" />
          <Skeleton className="h-8 flex-1" />
          <Skeleton className="h-8 w-[15%]" />
          <Skeleton className="h-8 w-[10%]" />
          <Skeleton className="h-8 w-[10%]" />

        </div>
      ))}

    </div>
  );
}