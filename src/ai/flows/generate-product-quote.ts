'use server';

/**
 * @fileOverview An AI agent for generating product quotes.
 *
 * - generateProductQuote - A function that handles the product quote generation process.
 * - GenerateProductQuoteInput - The input type for the generateProductQuote function.
 * - GenerateProductQuoteOutput - The return type for the generateProductQuote function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateProductQuoteInputSchema = z.object({
  productName: z.string().describe('The name of the product for which the quote is requested.'),
  quantity: z.number().int().min(1).describe('The quantity of the product requested.'),
  customerName: z.string().describe('The name of the customer requesting the quote.'),
  customerEmail: z.string().email().describe('The email address of the customer.'),
  customerPhone: z.string().describe('The phone number of the customer.'),
  additionalRequirements: z.string().optional().describe('Any additional requirements or specifications from the customer.'),
});

export type GenerateProductQuoteInput = z.infer<typeof GenerateProductQuoteInputSchema>;

const GenerateProductQuoteOutputSchema = z.object({
  quoteId: z.string().describe('A unique identifier for the quote.'),
  productName: z.string().describe('The name of the product for which the quote is generated.'),
  quantity: z.number().int().describe('The quantity of the product in the quote.'),
  unitPrice: z.number().describe('The price per unit of the product.'),
  totalPrice: z.number().describe('The total price for the requested quantity of the product.'),
  currency: z.string().describe('The currency of the quote (e.g., USD, EUR).'),
  estimatedDeliveryTime: z.string().describe('The estimated delivery time for the product (e.g., 5-7 business days).'),
  paymentTerms: z.string().describe('The payment terms for the quote (e.g., Net 30, Credit Card).'),
  quoteExpiryDate: z.string().describe('The date on which the quote expires.'),
  additionalNotes: z.string().optional().describe('Any additional notes or terms for the quote.'),
});

export type GenerateProductQuoteOutput = z.infer<typeof GenerateProductQuoteOutputSchema>;

export async function generateProductQuote(input: GenerateProductQuoteInput): Promise<GenerateProductQuoteOutput> {
  return generateProductQuoteFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateProductQuotePrompt',
  input: {schema: GenerateProductQuoteInputSchema},
  output: {schema: GenerateProductQuoteOutputSchema},
  prompt: `You are a sales representative generating quotes for medical equipment.

  Generate a quote for the following product:
  Product Name: {{{productName}}}
  Quantity: {{{quantity}}}

  Customer Information:
  Customer Name: {{{customerName}}}
  Customer Email: {{{customerEmail}}}
  Customer Phone: {{{customerPhone}}}
  Additional Requirements: {{{additionalRequirements}}}

  Include the following information in the quote:
  - Quote ID (a unique identifier)
  - Unit Price
  - Total Price
  - Currency
  - Estimated Delivery Time
  - Payment Terms
  - Quote Expiry Date
  - Additional Notes (if any)
  `,
});

const generateProductQuoteFlow = ai.defineFlow(
  {
    name: 'generateProductQuoteFlow',
    inputSchema: GenerateProductQuoteInputSchema,
    outputSchema: GenerateProductQuoteOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
