import { useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import type { Product } from '@shared/types';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { useCartStore } from '@/lib/cart-store';
import { toast } from 'sonner';
import { Minus, Plus, Star } from 'lucide-react';
import { ProductCard } from '@/components/ui/product-card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { useProduct, useProducts } from '@/lib/queries';
import { Skeleton } from '@/components/ui/skeleton';
const ProductDetailSkeleton = () => (
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="py-8 md:py-12">
      <div className="grid md:grid-cols-2 gap-8 lg:gap-16">
        <div className="flex flex-col gap-4">
          <Skeleton className="aspect-square w-full rounded-lg" />
          <div className="grid grid-cols-4 gap-4">
            <Skeleton className="aspect-square w-full rounded-md" />
            <Skeleton className="aspect-square w-full rounded-md" />
            <Skeleton className="aspect-square w-full rounded-md" />
            <Skeleton className="aspect-square w-full rounded-md" />
          </div>
        </div>
        <div className="flex flex-col">
          <Skeleton className="h-10 w-3/4" />
          <Skeleton className="mt-2 h-8 w-1/4" />
          <Skeleton className="mt-4 h-6 w-1/2" />
          <Separator className="my-6" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full mt-2" />
          <Skeleton className="h-4 w-5/6 mt-2" />
          <div className="mt-8 space-y-6">
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
          </div>
          <Skeleton className="mt-8 w-full h-12" />
        </div>
      </div>
    </div>
  </div>
);
export function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { data: product, isLoading, error } = useProduct(id);
  const { data: allProductsData } = useProducts();
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [quantity, setQuantity] = useState(1);
  const [mainImage, setMainImage] = useState('');
  const addItemToCart = useCartStore((state) => state.addItem);
  useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes[0]);
      setMainImage(product.images[0]);
    }
  }, [product]);
  const handleAddToCart = () => {
    if (product && selectedSize) {
      addItemToCart(product, selectedSize, quantity);
      toast.success(`${product.name} added to cart!`, {
        description: `Size: ${selectedSize}, Quantity: ${quantity}`,
      });
    } else {
      toast.error('Please select a size.');
    }
  };
  if (isLoading) {
    return <ProductDetailSkeleton />;
  }
  if (error || !product) {
    return <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
      <h2 className="text-2xl font-bold text-destructive">Product not found.</h2>
      <p className="text-muted-foreground mt-2">{error ? error.message : "The product you are looking for does not exist."}</p>
    </div>;
  }
  const relatedProducts = allProductsData?.items.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4) ?? [];
  return (
    <div className="animate-fade-in">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-8 md:py-12">
          <div className="grid md:grid-cols-2 gap-8 lg:gap-16">
            {/* Image Gallery */}
            <div className="flex flex-col gap-4">
              <div className="aspect-square w-full overflow-hidden rounded-lg border">
                <img src={mainImage} alt={product.name} className="h-full w-full object-cover object-center transition-transform duration-300 hover:scale-105" />
              </div>
              <div className="grid grid-cols-4 gap-4">
                {product.images.map((img, index) => (
                  <button key={index} onClick={() => setMainImage(img)} className={`aspect-square w-full overflow-hidden rounded-md border-2 ${mainImage === img ? 'border-primary' : 'border-transparent'} transition`}>
                    <img src={img} alt={`${product.name} thumbnail ${index + 1}`} className="h-full w-full object-cover object-center" />
                  </button>
                ))}
              </div>
            </div>
            {/* Product Info */}
            <div className="flex flex-col">
              <h1 className="text-3xl lg:text-4xl font-bold tracking-tight text-foreground">{product.name}</h1>
              <p className="mt-2 text-2xl lg:text-3xl text-foreground/90">${product.price.toFixed(2)}</p>
              <div className="mt-4 flex items-center gap-2">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => <Star key={i} className="h-5 w-5 text-yellow-400 fill-yellow-400" />)}
                </div>
                <span className="text-muted-foreground text-sm">(123 reviews)</span>
              </div>
              <Separator className="my-6" />
              <p className="text-base text-muted-foreground leading-relaxed">{product.description}</p>
              <div className="mt-8 space-y-6">
                {/* Size Selector */}
                <div className="grid grid-cols-3 items-center gap-4">
                  <span className="font-medium">Size:</span>
                  <Select value={selectedSize} onValueChange={setSelectedSize}>
                    <SelectTrigger className="col-span-2">
                      <SelectValue placeholder="Select a size" />
                    </SelectTrigger>
                    <SelectContent>
                      {product.sizes.map((size) => (
                        <SelectItem key={size} value={size}>{size}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                {/* Quantity Stepper */}
                <div className="grid grid-cols-3 items-center gap-4">
                  <span className="font-medium">Quantity:</span>
                  <div className="col-span-2 flex items-center border rounded-md">
                    <Button variant="ghost" size="icon" onClick={() => setQuantity(q => Math.max(1, q - 1))}><Minus className="h-4 w-4" /></Button>
                    <span className="w-12 text-center">{quantity}</span>
                    <Button variant="ghost" size="icon" onClick={() => setQuantity(q => q + 1)}><Plus className="h-4 w-4" /></Button>
                  </div>
                </div>
              </div>
              <Button size="lg" className="mt-8 w-full" onClick={handleAddToCart}>Add to Cart</Button>
            </div>
          </div>
        </div>
      </div>
      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="py-16 md:py-24 bg-secondary">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold tracking-tight text-center mb-10">You Might Also Like</h2>
            <Carousel opts={{ align: "start", loop: true }} className="w-full">
              <CarouselContent>
                {relatedProducts.map((p) => (
                  <CarouselItem key={p.id} className="md:basis-1/2 lg:basis-1/4">
                    <div className="p-1">
                      <ProductCard product={p} />
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="hidden sm:flex" />
              <CarouselNext className="hidden sm:flex" />
            </Carousel>
          </div>
        </section>
      )}
    </div>
  );
}