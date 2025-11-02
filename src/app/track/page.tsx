'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Loader2, PackageSearch, Truck, CheckCircle, Package } from 'lucide-react';

const formSchema = z.object({
  orderId: z.string().min(5, 'Order ID must be at least 5 characters.'),
});

type OrderStatus = 'pending' | 'shipped' | 'out_for_delivery' | 'delivered';

interface TrackingResult {
  orderId: string;
  status: OrderStatus;
  estimatedDelivery: string;
  updates: { time: string; message: string }[];
}

const statusInfo = {
  pending: { icon: Package, text: 'Order Placed', color: 'text-gray-500' },
  shipped: { icon: Truck, text: 'Shipped', color: 'text-blue-500' },
  out_for_delivery: { icon: PackageSearch, text: 'Out for Delivery', color: 'text-orange-500' },
  delivered: { icon: CheckCircle, text: 'Delivered', color: 'text-green-500' },
};

export default function TrackPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [trackingResult, setTrackingResult] = useState<TrackingResult | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { orderId: '' },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setTrackingResult(null);

    // Simulate API call
    setTimeout(() => {
      setTrackingResult({
        orderId: values.orderId,
        status: 'shipped',
        estimatedDelivery: '3 days',
        updates: [
          { time: '2 days ago', message: 'Package has left the warehouse.' },
          { time: '1 day ago', message: 'Package is in transit.' },
        ],
      });
      setIsLoading(false);
    }, 1500);
  }

  return (
    <div className="bg-background min-h-[calc(100vh-10rem)]">
      <div className="container mx-auto py-16 px-4">
        <div className="max-w-xl mx-auto">
          <Card>
            <CardHeader className="text-center">
              <CardTitle className="text-3xl font-extrabold tracking-tight text-primary font-headline">
                Track Your Order
              </CardTitle>
              <CardDescription>Enter your order ID to see the latest shipment updates.</CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                  <FormField
                    control={form.control}
                    name="orderId"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Order ID</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g., IG-12345" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" disabled={isLoading} className="w-full">
                    {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Track Order'}
                  </Button>
                </form>
              </Form>

              {isLoading && (
                <div className="text-center mt-8">
                  <Loader2 className="h-8 w-8 mx-auto animate-spin text-accent" />
                  <p className="mt-2 text-muted-foreground">Searching for your order...</p>
                </div>
              )}

              {trackingResult && (
                <div className="mt-8 border-t pt-6">
                  <h3 className="font-bold text-lg">Tracking for Order: {trackingResult.orderId}</h3>
                  <div className="mt-4 p-4 bg-muted rounded-lg flex items-center justify-between">
                    <div>
                        <p className="text-sm text-muted-foreground">Current Status</p>
                        <p className={`font-bold text-lg ${statusInfo[trackingResult.status].color}`}>{statusInfo[trackingResult.status].text}</p>
                    </div>
                    <div>
                        <p className="text-sm text-muted-foreground">Est. Delivery</p>
                        <p className="font-bold text-lg">{trackingResult.estimatedDelivery}</p>
                    </div>
                  </div>
                  <div className="mt-4">
                    <h4 className="font-semibold mb-2">History</h4>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      {trackingResult.updates.map((update, index) => (
                        <li key={index} className="flex gap-4">
                          <span className="text-right w-20 flex-shrink-0">{update.time}</span>
                          <span>{update.message}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
