import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Package } from "lucide-react";
import Image from "next/image";
import QuoteRequestDialog from "./_components/quote-request-dialog";

export const products = [
  {
    id: 'P001',
    name: 'HD Laparoscopic Camera',
    description: 'State-of-the-art HD camera for clear, precise surgical imaging. Compatible with all standard systems.',
    imageId: 'camera-product',
    category: 'laparoscopic'
  },
  {
    id: 'P002',
    name: 'Trocar Set',
    description: 'Ergonomically designed trocar set for minimal incision and maximum control. Includes multiple sizes.',
    imageId: 'trocar-product',
    category: 'laparoscopic'
  },
  {
    id: 'P003',
    name: 'Surgical Hand Instruments',
    description: 'A comprehensive set of high-grade stainless steel instruments, including scissors, graspers, and dissectors.',
    imageId: 'instruments-product',
    category: 'laparoscopic'
  },
  {
    id: 'P004',
    name: 'Endoscopy Accessories',
    description: 'Essential accessories for your endoscopy suite, including light cables, cleaning brushes, and adaptors.',
    imageId: 'accessories-product',
    category: 'endoscopy'
  },
  {
    id: 'P005',
    name: 'Veress Needle',
    description: 'High-quality Veress needle for safe and effective pneumoperitoneum creation.',
    imageId: 'hero-image',
    category: 'laparoscopic'
  },
  {
    id: 'P006',
    name: 'Insufflator',
    description: 'Advanced insufflator with real-time pressure monitoring and high flow rates for stable procedures.',
    imageId: 'accessories-product',
    category: 'endoscopy'
  },
];

type ShopPageProps = {
    title?: string;
    description?: string;
    filter?: (product: typeof products[0]) => boolean;
}

export default function ShopPage({ title = "Product Catalog", description = "Browse our selection of high-quality medical instruments.", filter }: ShopPageProps) {
  const displayedProducts = filter ? products.filter(filter) : products;
    
  return (
    <div className="bg-background">
      <div className="container mx-auto py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold tracking-tight text-primary font-headline">{title}</h1>
          <p className="mt-4 text-lg text-muted-foreground">{description}</p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {displayedProducts.map((product) => {
            const image = PlaceHolderImages.find(p => p.id === product.imageId);
            return (
              <Card key={product.id} className="flex flex-col">
                <CardHeader>
                  <div className="relative w-full aspect-square rounded-t-lg overflow-hidden">
                    {image && (
                      <Image
                        src={image.imageUrl}
                        alt={product.name}
                        fill
                        className="object-cover"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                        data-ai-hint={image.imageHint}
                      />
                    )}
                  </div>
                </CardHeader>
                <CardContent className="flex-grow">
                  <CardTitle>{product.name}</CardTitle>
                  <CardDescription className="mt-2 text-sm">{product.description}</CardDescription>
                </CardContent>
                <CardFooter>
                  <QuoteRequestDialog productName={product.name}>
                    <Button className="w-full bg-accent hover:bg-accent/90">
                      <Package className="mr-2 h-4 w-4" /> Request Quote
                    </Button>
                  </QuoteRequestDialog>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
