'use client'
import { useEffect, useState } from "react";
import { ArrowLeft, Edit, Trash2, Package } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ConfirmDialog } from "@/components/ConfirmDialog";
import { mockProducts } from "@/lib/mockData";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { Product } from "@/types/product.type";
import { productService } from "@/api/services/productService";
import { ProductDetailsSkeleton } from "@/components/ProductDetailsSkeleton";

const ProductDetailsPage = () => {
  const [isLoading, setIsLoading] = useState(true);
  const { slug } : any = useParams();
  const navigate = useRouter()
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

   const [product, setProuduct] = useState<Product | null>(null);


  useEffect(() => {
    if (!slug) return; 
  const fetchProductBySlug = async () => {
    setIsLoading(true);
    try {
      const data = await productService.getProductBySlug(slug);
      setProuduct(data || null);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  fetchProductBySlug();
}, [slug]);


  const handleDelete = () => {
    // toast.success("Product deleted successfully");
    navigate.push("/");
  };

  if(isLoading){
    return <ProductDetailsSkeleton/>
  }
  
  if (!product) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Product Not Found</h1>
          <Button asChild>
            <Link href="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Products
            </Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <Button variant="ghost" asChild className="mb-6">
          <Link href="/">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Products
          </Link>
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="aspect-square overflow-hidden rounded-lg bg-muted">
            {product.images?.length > 0 ? (
              <img
                src={product.images[0]}
                alt={product.name}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-muted-foreground">
                <Package className="h-24 w-24" />
              </div>
            )}
          </div>

          <div className="space-y-6">
            <div>
              <div className="flex items-start justify-between mb-3">
                <h1 className="text-4xl font-bold text-foreground">
                  {product.name}
                </h1>
                <Badge variant="secondary" className="text-base px-3 py-1">
                  {product.category.name}
                </Badge>
              </div>
              <p className="text-3xl font-bold text-primary mb-4">
                ${product.price.toFixed(2)}
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed">
                {product.description}
              </p>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Product Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Stock:</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Category:</span>
                  <span className="font-semibold">{product.category.name}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Product ID:</span>
                  <span className="font-mono text-sm">{product.id}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Created:</span>
                  {/* <span className="text-sm">
                    {new Date(product.createdAt).toLocaleDateString()}
                  </span> */}
                </div>
              </CardContent>
            </Card>

            <div className="flex gap-3">
              <Button asChild className="flex-1">
                <Link href={`/products/${product.id}/edit`}>
                  <Edit className="mr-2 h-4 w-4" />
                  Edit Product
                </Link>
              </Button>
              <Button
                variant="destructive"
                onClick={() => setShowDeleteDialog(true)}
                className="flex-1"
              >
                <Trash2 className="mr-2 h-4 w-4" />
                Delete Product
              </Button>
            </div>
          </div>
        </div>
      </div>

      <ConfirmDialog
        open={showDeleteDialog}
        onOpenChange={setShowDeleteDialog}
        onConfirm={handleDelete}
        title="Delete Product"
        description="Are you sure you want to delete this product? This action cannot be undone."
      />
    </div>
  );
};

export default ProductDetailsPage;
