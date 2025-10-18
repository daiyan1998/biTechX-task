import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { Button } from "@/components/ui/button"

export const ProductCardSkeleton = () => {
  return (
    <Card className="overflow-hidden">
      {/* Image Placeholder */}
      <div className="aspect-square overflow-hidden bg-muted">
        <Skeleton className="h-full w-full" />
      </div>

      <CardContent className="p-4">
        {/* Title and Badge Row */}
        <div className="mb-2 flex items-start justify-between">
          <Skeleton className="h-5 w-2/3 rounded-md" />
          <Skeleton className="h-5 w-12 rounded-full" />
        </div>

        {/* Description */}
        <div className="space-y-2 mb-3">
          <Skeleton className="h-3 w-full" />
          <Skeleton className="h-3 w-5/6" />
        </div>

        {/* Price */}
        <div className="flex items-center justify-between">
          <Skeleton className="h-6 w-20 rounded-md" />
          {/* Optional: placeholder for stock */}
          {/* <Skeleton className="h-4 w-12 rounded-md" /> */}
        </div>
      </CardContent>

      <CardFooter className="p-4 pt-0 gap-2">
        <Button disabled className="flex-1">
          <Skeleton className="h-4 w-12" />
        </Button>
        <Button disabled variant="destructive" size="icon">
          <Skeleton className="h-4 w-4 rounded-full" />
        </Button>
      </CardFooter>
    </Card>
  )
}
