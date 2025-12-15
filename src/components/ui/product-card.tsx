import { Link } from 'react-router-dom';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import type { Product } from '@shared/types';
import { Button } from './button';
import { Minus, Plus } from 'lucide-react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger, SheetFooter, SheetDescription } from '@/components/ui/sheet';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useCartStore } from '@/lib/cart-store';
import { toast } from 'sonner';
interface ProductCardProps {
  product: Product;
  className?: string;
}
export function ProductCard({ product, className }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [quantity, setQuantity] = useState(1);
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const addItemToCart = useCartStore((state) => state.addItem);
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(price);
  };
  const handleQuickAddToCart = () => {
    addItemToCart(product, selectedSize, quantity);
    toast.success(`${product.name} added to cart!`, {
      description: `Size: ${selectedSize}, Quantity: ${quantity}`,
    });
    setIsSheetOpen(false);
    setQuantity(1); // Reset quantity for next time
  };
  return (
    <div className={cn('group relative', className)}>
      <div className="aspect-[3/4] w-full overflow-hidden rounded-md bg-secondary" onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)}>
        <Link to={`/product/${product.id}`} className="block w-full h-full">
          <motion.img
            src={product.images[0]}
            alt={product.name}
            className="h-full w-full object-cover object-center absolute inset-0 transition-opacity duration-300"
            animate={{ opacity: isHovered && product.images[1] ? 0 : 1 }}
          />
          {product.images[1] && (
            <motion.img
              src={product.images[1]}
              alt={`${product.name} (hover view)`}
              className="h-full w-full object-cover object-center absolute inset-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: isHovered ? 1 : 0 }}
              transition={{ duration: 0.3 }}
            />
          )}
        </Link>
        <div className="absolute bottom-2 left-2 right-2 transition-opacity duration-300 opacity-0 group-hover:opacity-100">
          <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
            <SheetTrigger asChild>
              <Button className="w-full" variant="default">
                <Plus className="mr-2 h-4 w-4" /> Quick Add
              </Button>
            </SheetTrigger>
            <SheetContent>
              <SheetHeader>
                <SheetTitle>{product.name}</SheetTitle>
                <SheetDescription>{formatPrice(product.price)}</SheetDescription>
              </SheetHeader>
              <div className="py-8 space-y-6">
                <div className="flex items-center gap-4">
                  <span className="font-medium w-1/4">Size:</span>
                  <Select defaultValue={selectedSize} onValueChange={setSelectedSize}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a size" />
                    </SelectTrigger>
                    <SelectContent>
                      {product.sizes.map((size) => (
                        <SelectItem key={size} value={size}>{size}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-center gap-4">
                  <span className="font-medium w-1/4">Quantity:</span>
                  <div className="flex items-center border rounded-md">
                    <Button variant="ghost" size="icon" onClick={() => setQuantity(q => Math.max(1, q - 1))}><Minus className="h-4 w-4" /></Button>
                    <span className="w-12 text-center">{quantity}</span>
                    <Button variant="ghost" size="icon" onClick={() => setQuantity(q => q + 1)}><Plus className="h-4 w-4" /></Button>
                  </div>
                </div>
              </div>
              <SheetFooter>
                <Button onClick={handleQuickAddToCart} className="w-full">Add to Cart</Button>
              </SheetFooter>
            </SheetContent>
          </Sheet>
        </div>
      </div>
      <div className="mt-4 flex justify-between">
        <div>
          <h3 className="text-sm text-foreground">
            <Link to={`/product/${product.id}`}>
              <span aria-hidden="true" className="absolute inset-0" />
              {product.name}
            </Link>
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">{product.category === 'men' ? "Men's" : "Women's"} T-Shirt</p>
        </div>
        <p className="text-sm font-medium text-foreground">{formatPrice(product.price)}</p>
      </div>
    </div>
  );
}