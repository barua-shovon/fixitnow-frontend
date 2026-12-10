import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";


export function ServiceCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-xl shadow-lg">
      {/* same fixed image height as the real card */}
      <Skeleton className="h-60 w-full rounded-none" />

      <Card className="ring-0">
        <CardHeader>
          <Skeleton className="h-5 w-3/4" />            {/* title */}
          <div className="flex gap-2">                   {/* badges row */}
            <Skeleton className="h-5 w-12" />
            <Skeleton className="h-5 w-20" />
          </div>
        </CardHeader>

        <CardContent className="space-y-2">              {/* description */}
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
        </CardContent>

        <CardFooter className="justify-between gap-3 max-sm:flex-col max-sm:items-stretch">
          <div className="space-y-1">                    {/* price block */}
            <Skeleton className="h-4 w-12" />
            <Skeleton className="h-6 w-20" />
          </div>
          <Skeleton className="h-10 w-24" />             {/* button */}
        </CardFooter>
      </Card>
    </div>
  );
}

export function ServiceGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }).map((_, i) => (
        <ServiceCardSkeleton key={i} />
      ))}
    </div>
  );
}