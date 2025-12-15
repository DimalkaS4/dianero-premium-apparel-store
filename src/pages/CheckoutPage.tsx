import { useState, useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useCartStore } from '@/lib/cart-store';
import { useCreateOrder } from '@/lib/queries';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom';
import { Loader2, CheckCircle, Lock } from 'lucide-react';
const STEPS = ['Shipping', 'Payment', 'Review'];
const shippingSchema = z.object({
  email: z.string().email(),
  name: z.string().min(2, 'Name is required'),
  address: z.string().min(5, 'Address is required'),
  city: z.string().min(2, 'City is required'),
  state: z.string().min(2, 'State is required'),
  zip: z.string().min(5, 'ZIP code is required'),
  country: z.string().min(2, 'Country is required'),
});
const paymentSchema = z.object({
  cardNumber: z.string().regex(/^\d{16}$/, 'Invalid card number'),
  expiryDate: z.string().regex(/^(0[1-9]|1[0-2])\/\d{2}$/, 'Invalid expiry date (MM/YY)'),
  cvv: z.string().regex(/^\d{3,4}$/, 'Invalid CVV'),
});
const checkoutSchema = shippingSchema.merge(paymentSchema);
type CheckoutFormValues = z.infer<typeof checkoutSchema>;
export function CheckoutPage() {
  const [step, setStep] = useState(0);
  const navigate = useNavigate();
  const items = useCartStore((state) => state.items);
  const clearCart = useCartStore((state) => state.clearCart);
  const createOrderMutation = useCreateOrder();
  const form = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: { email: '', name: '', address: '', city: '', state: '', zip: '', country: 'USA', cardNumber: '', expiryDate: '', cvv: '' },
  });
  const subtotal = useMemo(() => items.reduce((acc, item) => acc + item.price * item.quantity, 0), [items]);
  const shippingCost = subtotal > 0 ? 5.00 : 0;
  const tax = subtotal * 0.08;
  const total = subtotal + shippingCost + tax;
  const processStep = async () => {
    let isValid = false;
    if (step === 0) isValid = await form.trigger(Object.keys(shippingSchema.shape) as (keyof CheckoutFormValues)[]);
    if (step === 1) isValid = await form.trigger(Object.keys(paymentSchema.shape) as (keyof CheckoutFormValues)[]);
    if (isValid) setStep(s => s + 1);
  };
  const onSubmit = (data: CheckoutFormValues) => {
    const orderData = {
      items: items.map(({ category, description, ...rest }) => rest), // Omit unnecessary fields
      total,
      customer: {
        name: data.name,
        email: data.email,
        address: data.address,
        city: data.city,
        state: data.state,
        zip: data.zip,
        country: data.country,
      },
    };
    createOrderMutation.mutate(orderData, {
      onSuccess: (order) => {
        toast.success('Order Placed!', {
          description: `Your order ID is ${order.id}. A confirmation has been sent to your email.`,
        });
        clearCart();
        navigate('/');
      },
      onError: (error) => {
        toast.error('Order Failed', {
          description: error.message || 'There was an issue placing your order. Please try again.',
        });
      },
    });
  };
  if (items.length === 0 && !createOrderMutation.isSuccess) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
        <h1 className="text-2xl font-bold">Your cart is empty.</h1>
        <Button onClick={() => navigate('/')} className="mt-4">Go Shopping</Button>
      </div>
    );
  }
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-center mb-8">Checkout</h1>
      <div className="grid lg:grid-cols-2 gap-16">
        <div className="lg:order-2">
          <Card>
            <CardHeader><CardTitle>Order Summary</CardTitle></CardHeader>
            <CardContent>
              <ul className="divide-y">
                {items.map(item => (
                  <li key={`${item.id}-${item.selectedSize}`} className="flex items-center py-4">
                    <img src={item.images[0]} alt={item.name} className="h-16 w-16 rounded-md object-cover" />
                    <div className="ml-4 flex-1">
                      <p className="font-medium">{item.name}</p>
                      <p className="text-sm text-muted-foreground">Size: {item.selectedSize} &times; {item.quantity}</p>
                    </div>
                    <p className="font-medium">${(item.price * item.quantity).toFixed(2)}</p>
                  </li>
                ))}
              </ul>
              <Separator className="my-4" />
              <div className="space-y-2">
                <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Shipping</span><span>${shippingCost.toFixed(2)}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Taxes</span><span>${tax.toFixed(2)}</span></div>
                <Separator className="my-2" />
                <div className="flex justify-between font-bold text-lg"><span>Total</span><span>${total.toFixed(2)}</span></div>
              </div>
            </CardContent>
          </Card>
        </div>
        <div className="lg:order-1">
          <div className="mb-8">
            <ol className="flex items-center w-full">
              {STEPS.map((s, i) => (
                <li key={s} className={`flex w-full items-center ${i < STEPS.length - 1 ? "after:content-[''] after:w-full after:h-1 after:border-b after:border-4 after:inline-block" : ''} ${i <= step ? 'text-primary after:border-primary' : 'text-muted-foreground after:border-gray-200'}`}>
                  <span className={`flex items-center justify-center w-10 h-10 rounded-full lg:h-12 lg:w-12 shrink-0 ${i <= step ? 'bg-primary text-primary-foreground' : 'bg-gray-200'}`}>
                    {i < step ? <CheckCircle className="w-5 h-5" /> : i + 1}
                  </span>
                </li>
              ))}
            </ol>
          </div>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              {step === 0 && (
                <Card>
                  <CardHeader><CardTitle>Shipping Information</CardTitle></CardHeader>
                  <CardContent className="space-y-4">
                    <FormField control={form.control} name="email" render={({ field }) => (<FormItem><FormLabel>Email</FormLabel><FormControl><Input {...field} placeholder="you@example.com" /></FormControl><FormMessage /></FormItem>)} />
                    <FormField control={form.control} name="name" render={({ field }) => (<FormItem><FormLabel>Full Name</FormLabel><FormControl><Input {...field} placeholder="John Doe" /></FormControl><FormMessage /></FormItem>)} />
                    <FormField control={form.control} name="address" render={({ field }) => (<FormItem><FormLabel>Address</FormLabel><FormControl><Input {...field} placeholder="123 Main St" /></FormControl><FormMessage /></FormItem>)} />
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <FormField control={form.control} name="city" render={({ field }) => (<FormItem><FormLabel>City</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
                      <FormField control={form.control} name="state" render={({ field }) => (<FormItem><FormLabel>State</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
                      <FormField control={form.control} name="zip" render={({ field }) => (<FormItem><FormLabel>ZIP</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
                    </div>
                    <FormField control={form.control} name="country" render={({ field }) => (<FormItem><FormLabel>Country</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
                  </CardContent>
                </Card>
              )}
              {step === 1 && (
                <Card>
                  <CardHeader><CardTitle>Payment Details</CardTitle></CardHeader>
                  <CardContent className="space-y-4">
                    <FormField control={form.control} name="cardNumber" render={({ field }) => (<FormItem><FormLabel>Card Number</FormLabel><FormControl><Input {...field} placeholder="•••• •••• •••• ••••" /></FormControl><FormMessage /></FormItem>)} />
                    <div className="grid grid-cols-2 gap-4">
                      <FormField control={form.control} name="expiryDate" render={({ field }) => (<FormItem><FormLabel>Expiry (MM/YY)</FormLabel><FormControl><Input {...field} placeholder="MM/YY" /></FormControl><FormMessage /></FormItem>)} />
                      <FormField control={form.control} name="cvv" render={({ field }) => (<FormItem><FormLabel>CVV</FormLabel><FormControl><Input {...field} placeholder="123" /></FormControl><FormMessage /></FormItem>)} />
                    </div>
                    <div className="flex items-center text-sm text-muted-foreground pt-4"><Lock className="h-4 w-4 mr-2" /> All transactions are secure and encrypted.</div>
                  </CardContent>
                </Card>
              )}
              {step === 2 && (
                <Card>
                  <CardHeader><CardTitle>Review Your Order</CardTitle></CardHeader>
                  <CardContent className="space-y-4">
                    <div><h4 className="font-semibold">Shipping To:</h4><p className="text-muted-foreground">{form.getValues('name')}, {form.getValues('address')}, {form.getValues('city')}</p></div>
                    <div><h4 className="font-semibold">Payment Method:</h4><p className="text-muted-foreground">Card ending in ••••{form.getValues('cardNumber').slice(-4)}</p></div>
                    <p className="text-sm text-muted-foreground">By clicking "Place Order", you agree to our Terms of Service.</p>
                  </CardContent>
                </Card>
              )}
              <div className="flex justify-between mt-8">
                <Button type="button" variant="outline" onClick={() => setStep(s => s - 1)} disabled={step === 0}>Back</Button>
                {step < STEPS.length - 1 && <Button type="button" onClick={processStep}>Next</Button>}
                {step === STEPS.length - 1 && <Button type="submit" disabled={createOrderMutation.isPending}>{createOrderMutation.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}Place Order</Button>}
              </div>
            </form>
          </Form>
        </div>
      </div>
    </div>
  );
}