'use server';

import { generateProductQuote, type GenerateProductQuoteInput } from "@/ai/flows/generate-product-quote";

export async function handleQuoteRequest(input: GenerateProductQuoteInput) {
  try {
    const quote = await generateProductQuote(input);
    return quote;
  } catch (error) {
    console.error("Error generating product quote:", error);
    // In a real app, you might want to re-throw a more user-friendly error
    // or return a specific error object.
    return null;
  }
}
