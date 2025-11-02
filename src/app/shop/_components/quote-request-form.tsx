'use client';

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import { handleQuoteRequest } from "@/app/actions";
import type { GenerateProductQuoteOutput } from "@/ai/flows/generate-product-quote";
import { Loader2, CheckCircle, AlertCircle, RefreshCw } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const formSchema = z.object({
  productName: z.string(),
  quantity: z.coerce.number().int().min(1, "Quantity must be at least 1."),
  customerName: z.string().min(2, "Name is required."),
  customerEmail: z.string().email("Invalid email address."),
  customerPhone: z.string().min(10, "A valid phone number is required."),
  additionalRequirements: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

export default function QuoteRequestForm({ productName }: { productName: string }) {
  const [submissionState, setSubmissionState] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [quote, setQuote] = useState<GenerateProductQuoteOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      productName,
      quantity: 1,
      customerName: "",
      customerEmail: "",
      customerPhone: "",
      additionalRequirements: "",
    },
  });

  async function onSubmit(values: FormValues) {
    setSubmissionState('loading');
    setQuote(null);
    try {
      const result = await handleQuoteRequest(values);
      if (result) {
        setQuote(result);
        setSubmissionState('success');
      } else {
        throw new Error("Failed to generate quote. The AI model did not return a valid response.");
      }
    } catch (error) {
      console.error(error);
      setSubmissionState('error');
      toast({
        variant: "destructive",
        title: "Quote Generation Failed",
        description: "An unexpected error occurred. Please try again later.",
      });
    }
  }

  const resetForm = () => {
    setSubmissionState('idle');
    setQuote(null);
    form.reset();
  }

  if (submissionState === 'loading') {
    return (
      <div className="flex flex-col items-center justify-center text-center p-8 space-y-4">
        <Loader2 className="h-12 w-12 animate-spin text-accent" />
        <p className="text-muted-foreground">Generating your personalized quote...</p>
      </div>
    );
  }
  
  if (submissionState === 'success' && quote) {
    return (
      <Card className="w-full border-0 shadow-none">
        <CardHeader className="text-center p-4">
          <CheckCircle className="h-12 w-12 text-green-500 mx-auto" />
          <CardTitle className="mt-4 text-2xl">Quote Generated Successfully!</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-sm">
          <div className="p-4 bg-muted rounded-lg space-y-2">
            <div><strong>Quote ID:</strong> {quote.quoteId}</div>
            <div><strong>Product:</strong> {quote.productName}</div>
            <div><strong>Quantity:</strong> {quote.quantity}</div>
            <div className="font-bold text-lg">Total Price: {new Intl.NumberFormat('en-IN', { style: 'currency', currency: quote.currency || 'USD' }).format(quote.totalPrice)}</div>
          </div>
          <div className="text-xs text-muted-foreground">
            A detailed copy of your quote has been sent to your email.
            <br />
            <strong>Unit Price:</strong> {new Intl.NumberFormat('en-IN', { style: 'currency', currency: quote.currency || 'USD' }).format(quote.unitPrice)}
            <br />
            <strong>Delivery:</strong> {quote.estimatedDeliveryTime}
            <br />
            <strong>Expires:</strong> {new Date(quote.quoteExpiryDate).toLocaleDateString()}
          </div>
          <Button onClick={resetForm} className="w-full mt-4">
            <RefreshCw className="mr-2 h-4 w-4" /> Request Another Quote
          </Button>
        </CardContent>
      </Card>
    );
  }

  if (submissionState === 'error') {
     return (
      <div className="flex flex-col items-center justify-center text-center p-8 space-y-4">
        <AlertCircle className="h-12 w-12 text-destructive mx-auto" />
        <p className="font-semibold text-lg">Something went wrong.</p>
        <p className="text-muted-foreground">We couldn't generate your quote. Please try again.</p>
        <Button onClick={resetForm}>
          <RefreshCw className="mr-2 h-4 w-4" /> Try Again
        </Button>
      </div>
    );
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <div className="p-2 bg-muted rounded-md text-sm font-semibold">{productName}</div>
        <FormField
          control={form.control}
          name="quantity"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Quantity</FormLabel>
              <FormControl>
                <Input type="number" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="customerName"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Full Name</FormLabel>
              <FormControl>
                <Input placeholder="John Doe" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="customerEmail"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email Address</FormLabel>
              <FormControl>
                <Input placeholder="you@example.com" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="customerPhone"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Phone Number</FormLabel>
              <FormControl>
                <Input placeholder="123-456-7890" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="additionalRequirements"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Additional Requirements</FormLabel>
              <FormControl>
                <Textarea placeholder="Any specific needs or questions..." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" className="w-full" disabled={submissionState === 'loading'}>
          {submissionState === 'loading' ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Generating...
            </>
          ) : 'Get Quote'}
        </Button>
      </form>
    </Form>
  );
}
