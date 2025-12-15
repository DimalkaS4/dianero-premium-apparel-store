import { useMemo, useState } from 'react';
import { ProductCard } from '@/components/ui/product-card';
import type { ProductCategory, Product } from '@shared/types';
import { useProducts } from '@/lib/queries';
import { Skeleton } from '@/components/ui/skeleton';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Filter } from 'lucide-react';
interface CatalogPageProps {
  category: ProductCategory;
}
const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
const MAX_PRICE = 100;
const ProductGridSkeleton = () => (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
    {Array.from({ length: 6 }).map((_, i) => (
      <div key={i} className="group relative">
        <Skeleton className="aspect-[3/4] w-full rounded-md" />
        <div className="mt-4 flex justify-between">
          <div>
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="mt-1 h-4 w-1/2" />
          </div>
          <Skeleton className="h-4 w-1/4" />
        </div>
      </div>
    ))}
  </div>
);
function FilterControls({
  selectedSizes,
  setSelectedSizes,
  priceRange,
  setPriceRange,
  sortBy,
  setSortBy,
}: {
  selectedSizes: string[];
  setSelectedSizes: (sizes: string[]) => void;
  priceRange: [number, number];
  setPriceRange: (range: [number, number]) => void;
  sortBy: string;
  setSortBy: (sort: string) => void;
}) {
  const handleSizeChange = (size: string) => {
    setSelectedSizes(
      selectedSizes.includes(size)
        ? selectedSizes.filter((s) => s !== size)
        : [...selectedSizes, size]
    );
  };
  return (
    <div className="space-y-8">
      <div>
        <h3 className="text-lg font-semibold mb-4">Sort By</h3>
        <Select value={sortBy} onValueChange={setSortBy}>
          <SelectTrigger>
            <SelectValue placeholder="Sort products" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="newest">Newest</SelectItem>
            <SelectItem value="price-asc">Price: Low to High</SelectItem>
            <SelectItem value="price-desc">Price: High to Low</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div>
        <h3 className="text-lg font-semibold mb-4">Price Range</h3>
        <Slider
          value={priceRange}
          onValueChange={(value) => setPriceRange(value as [number, number])}
          max={MAX_PRICE}
          step={5}
        />
        <div className="flex justify-between text-sm text-muted-foreground mt-2">
          <span>${priceRange[0]}</span>
          <span>${priceRange[1]}</span>
        </div>
      </div>
      <div>
        <h3 className="text-lg font-semibold mb-4">Sizes</h3>
        <div className="grid grid-cols-3 gap-2">
          {SIZES.map((size) => (
            <div key={size} className="flex items-center space-x-2">
              <Checkbox
                id={`size-${size}`}
                checked={selectedSizes.includes(size)}
                onCheckedChange={() => handleSizeChange(size)}
              />
              <label htmlFor={`size-${size}`} className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                {size}
              </label>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
export function CatalogPage({ category }: CatalogPageProps) {
  const { data: productsData, isLoading, error } = useProducts({ category });
  const [sortBy, setSortBy] = useState('newest');
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, MAX_PRICE]);
  const filteredAndSortedProducts = useMemo(() => {
    let products = productsData?.items ?? [];
    // Filter by size
    if (selectedSizes.length > 0) {
      products = products.filter((p) =>
        p.sizes.some((size) => selectedSizes.includes(size))
      );
    }
    // Filter by price
    products = products.filter(
      (p) => p.price >= priceRange[0] && p.price <= priceRange[1]
    );
    // Sort
    if (sortBy === 'price-asc') {
      products.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      products.sort((a, b) => b.price - a.price);
    }
    // 'newest' is default, no sort needed as API returns in order
    return products;
  }, [productsData, sortBy, selectedSizes, priceRange]);
  const title = category === 'men' ? "Men's Collection" : "Women's Collection";
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="py-8 md:py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold tracking-tight text-foreground">{title}</h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Discover our latest selection of premium t-shirts, designed for comfort and style.
          </p>
        </div>
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Desktop Filters */}
          <aside className="hidden lg:block lg:col-span-1">
            <FilterControls
              selectedSizes={selectedSizes}
              setSelectedSizes={setSelectedSizes}
              priceRange={priceRange}
              setPriceRange={setPriceRange}
              sortBy={sortBy}
              setSortBy={setSortBy}
            />
          </aside>
          {/* Mobile Filter Button & Product Grid */}
          <main className="lg:col-span-3">
            <div className="flex justify-end mb-4 lg:hidden">
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline">
                    <Filter className="mr-2 h-4 w-4" />
                    Filter & Sort
                  </Button>
                </SheetTrigger>
                <SheetContent>
                  <FilterControls
                    selectedSizes={selectedSizes}
                    setSelectedSizes={setSelectedSizes}
                    priceRange={priceRange}
                    setPriceRange={setPriceRange}
                    sortBy={sortBy}
                    setSortBy={setSortBy}
                  />
                </SheetContent>
              </Sheet>
            </div>
            {isLoading ? (
              <ProductGridSkeleton />
            ) : error ? (
              <div className="text-center py-20 border-2 border-dashed rounded-lg">
                <h2 className="text-xl font-semibold text-destructive">Failed to load products</h2>
                <p className="mt-2 text-muted-foreground">{error.message}</p>
              </div>
            ) : filteredAndSortedProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
                {filteredAndSortedProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20 border-2 border-dashed rounded-lg">
                <h2 className="text-xl font-semibold">No products found</h2>
                <p className="mt-2 text-muted-foreground">Try adjusting your filters.</p>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}