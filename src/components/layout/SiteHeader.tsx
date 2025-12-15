import { Link, NavLink } from 'react-router-dom';
import { Menu, Search, ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { useCartStore } from '@/lib/cart-store';
import { useEffect, useState } from 'react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
const navLinks = [
  { href: '/men', label: 'Men' },
  { href: '/women', label: 'Women' },
  { href: '/size-guide', label: 'Size Guide' },
  { href: '/contact', label: 'Contact' },
];
export function SiteHeader() {
  const [isClient, setIsClient] = useState(false);
  const items = useCartStore((state) => state.items);
  const cartItemCount = items.reduce((acc, item) => acc + item.quantity, 0);
  useEffect(() => {
    setIsClient(true);
  }, []);
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center">
          {/* Mobile Menu */}
          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Open menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-full max-w-xs">
                <div className="flex flex-col h-full">
                  <div className="flex items-center justify-between border-b pb-4">
                     <Link to="/" className="text-2xl font-bold tracking-tighter text-foreground">
                        Dian<span className="text-primary/80">Ero</span>
                     </Link>
                  </div>
                  <nav className="mt-6 flex flex-col space-y-4">
                    {navLinks.map((link) => (
                      <NavLink
                        key={link.href}
                        to={link.href}
                        className={({ isActive }) =>
                          `text-lg font-medium transition-colors hover:text-foreground/80 ${
                            isActive ? 'text-foreground' : 'text-foreground/60'
                          }`
                        }
                      >
                        {link.label}
                      </NavLink>
                    ))}
                  </nav>
                </div>
              </SheetContent>
            </Sheet>
          </div>
          {/* Desktop Logo & Nav */}
          <div className="hidden md:flex md:items-center md:gap-6">
            <Link to="/" className="text-2xl font-bold tracking-tighter text-foreground mr-6">
              Dian<span className="text-primary/80">Ero</span>
            </Link>
            <nav className="flex items-center gap-6 text-sm">
              {navLinks.map((link) => (
                <NavLink
                  key={link.href}
                  to={link.href}
                  className={({ isActive }) =>
                    `transition-colors hover:text-foreground/80 ${
                      isActive ? 'text-foreground font-semibold' : 'text-foreground/60'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>
          </div>
          {/* Centered Logo on Mobile */}
          <div className="flex-1 flex justify-center md:hidden">
             <Link to="/" className="text-2xl font-bold tracking-tighter text-foreground">
                Dian<span className="text-primary/80">Ero</span>
             </Link>
          </div>
          {/* Actions */}
          <div className="flex items-center justify-end gap-2 ml-auto">
            <Button variant="ghost" size="icon">
              <Search className="h-5 w-5" />
              <span className="sr-only">Search</span>
            </Button>
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button asChild variant="ghost" size="icon" className="relative">
                    <Link to="/cart">
                      <ShoppingBag className="h-5 w-5" />
                      {isClient && cartItemCount > 0 && (
                        <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs font-bold">
                          {cartItemCount}
                        </span>
                      )}
                      <span className="sr-only">Shopping Cart</span>
                    </Link>
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>{cartItemCount} item(s) in cart</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
        </div>
      </div>
    </header>
  );
}