import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { Button } from "@/components/ui/button"

export const ProductDetailsSkeleton = () => {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Back Button Placeholder */}
        <div className="mb-6">
          <Skeleton className="h-9 w-40 rounded-md" />
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Image Skeleton */}
          <div className="aspect-square overflow-hidden rounded-lg bg-muted">
            <Skeleton className="h-full w-full" />
          </div>

          {/* Right Content */}
          <div className="space-y-6">
            {/* Product Header */}
            <div>
              <div className="flex items-start justify-between mb-3">
                <Skeleton className="h-10 w-2/3 rounded-md" /> {/* Product name */}
                <Skeleton className="h-7 w-20 rounded-full" /> {/* Badge */}
              </div>
              <Skeleton className="h-8 w-32 mb-4" /> {/* Price */}
              <div className="space-y-2">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-5/6" />
                <Skeleton className="h-4 w-4/6" />
              </div>
            </div>

            {/* Product Info Card */}
            <Card>
              <CardHeader>
                <CardTitle>
                  <Skeleton className="h-6 w-40" />
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between items-center">
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-4 w-16" />
                </div>
                <div className="flex justify-between items-center">
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-4 w-16" />
                </div>
                <div className="flex justify-between items-center">
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-4 w-40" />
                </div>
                <div className="flex justify-between items-center">
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-4 w-28" />
                </div>
              </CardContent>
            </Card>

            {/* Buttons */}
            <div className="flex gap-3">
              <Button disabled className="flex-1 h-10">
                <Skeleton className="h-4 w-20" />
              </Button>
              <Button disabled variant="destructive" className="flex-1 h-10">
                <Skeleton className="h-4 w-20" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
