
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { CheckCircle, Package, XCircle } from "lucide-react";
import Image from "next/image";
import QuoteRequestDialog from "./_components/quote-request-dialog";

export const products = [
  {
    id: 'P001',
    name: 'HD Laparoscopic Camera',
    description: 'State-of-the-art HD camera for clear, precise surgical imaging. Compatible with all standard systems.',
    imageId: 'camera-product',
    category: 'laparoscopic',
    keyFeatures: [
        'Full HD 1080p resolution for crystal-clear images',
        'Advanced anti-fog system for uninterrupted visuals',
        'Lightweight and ergonomic design for surgeon comfort',
    ],
    specifications: {
        Resolution: '1920x1080 pixels',
        Sensor: '1/3" CMOS',
        Output: 'HDMI, DVI, SDI',
    },
    availability: 'In Stock' as const,
  },
  {
    id: 'P002',
    name: 'Trocar Set',
    description: 'Ergonomically designed trocar set for minimal incision and maximum control. Includes multiple sizes.',
    imageId: 'trocar-product',
    category: 'laparoscopic',
    keyFeatures: [
        'Sharp pyramidal tip for easy and safe insertion',
        'Secure sealing mechanism to maintain pneumoperitoneum',
        'Includes both 5mm and 12mm trocars for versatility',
    ],
    specifications: {
        Material: 'Medical-grade stainless steel & polymer',
        Sizes: '5mm, 12mm',
        Quantity: '3 trocars per set (1x 12mm, 2x 5mm)',
    },
    availability: 'In Stock' as const,
  },
  {
    id: 'P003',
    name: 'Surgical Hand Instruments',
    description: 'A comprehensive set of high-grade stainless steel instruments, including scissors, graspers, and dissectors.',
    imageId: 'instruments-product',
    category: 'laparoscopic',
    keyFeatures: [
        'Made from high-grade 420 stainless steel',
        'Non-slip, ergonomic handles for precision and control',
        'Fully autoclavable for sterile reprocessing',
    ],
    specifications: {
        Includes: 'Maryland Dissector, Kelly Grasper, Metzenbaum Scissors',
        Material: '420 Stainless Steel',
        Length: '33cm standard length',
    },
    availability: 'On Backorder' as const,
  },
  {
    id: 'P004',
    name: 'Endoscopy Accessories',
    description: 'Essential accessories for your endoscopy suite, including light cables, cleaning brushes, and adaptors.',
    imageId: 'accessories-product',
    category: 'endoscopy',
    keyFeatures: [
        'Universal compatibility with major brands',
        'Durable materials for long-lasting use',
        'Complete kit for setup and maintenance',
    ],
    specifications: {
        'Kit Includes': 'Fiber optic light cable, assorted cleaning brushes, universal adaptors',
        'Cable Length': '3 meters',
    },
    availability: 'In Stock' as const,
  },
  {
    id: 'P005',
    name: 'Veress Needle',
    description: 'High-quality Veress needle for safe and effective pneumoperitoneum creation.',
    imageId: 'hero-image',
    category: 'laparoscopic',
    keyFeatures: [
        'Sharp beveled tip for minimal tissue trauma',
        'Spring-loaded safety mechanism',
        'Luer lock connection for secure attachment',
    ],
    specifications: {
        Length: '120mm, 150mm',
        Gauge: '14G',
        Material: 'Stainless Steel',
    },
    availability: 'In Stock' as const,
  },
  {
    id: 'P006',
    name: 'Insufflator',
    description: 'Advanced insufflator with real-time pressure monitoring and high flow rates for stable procedures.',
    imageId: 'insufflator-product',
    category: 'endoscopy',
    keyFeatures: [
        'High flow rate up to 45L/min',
        'Real-time intra-abdominal pressure monitoring',
        'Heated gas for reduced lens fogging',
    ],
    specifications: {
        'Flow Rate': 'Up to 45 L/min',
        'Pressure Control': '0-30 mmHg',
        Display: 'Large LCD Touchscreen',
    },
    availability: 'Out of Stock' as const,
  },
];

type ShopPageProps = {
    title?: string;
    description?: string;
    filter?: (product: typeof products[0]) => boolean;
}

const AvailabilityBadge = ({ availability }: { availability: typeof products[0]['availability'] }) => {
    switch (availability) {
        case 'In Stock':
            return <Badge variant="default" className="bg-green-600 hover:bg-green-700"><CheckCircle className="mr-1.5" /> {availability}</Badge>;
        case 'Out of Stock':
            return <Badge variant="destructive"><XCircle className="mr-1.5" /> {availability}</Badge>;
        case 'On Backorder':
            return <Badge variant="secondary" className="bg-yellow-500 text-black hover:bg-yellow-600"><Package className="mr-1.5" /> {availability}</Badge>;
        default:
            return null;
    }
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
                <CardContent className="flex-grow flex flex-col">
                  <CardTitle>{product.name}</CardTitle>
                  <div className="my-2">
                    <AvailabilityBadge availability={product.availability} />
                  </div>
                  <CardDescription className="mt-2 text-sm">{product.description}</CardDescription>
                  <Accordion type="single" collapsible className="w-full mt-4">
                    <AccordionItem value="key-features">
                      <AccordionTrigger className="text-sm font-medium">Key Features</AccordionTrigger>
                      <AccordionContent>
                        <ul className="list-disc pl-5 space-y-1 text-sm text-muted-foreground">
                          {product.keyFeatures.map((feature, i) => <li key={i}>{feature}</li>)}
                        </ul>
                      </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="specifications">
                      <AccordionTrigger className="text-sm font-medium">Specifications</AccordionTrigger>
                      <AccordionContent>
                        <ul className="space-y-1 text-sm text-muted-foreground">
                          {Object.entries(product.specifications).map(([key, value]) => (
                            <li key={key} className="flex justify-between">
                              <span className="font-semibold">{key}:</span>
                              <span>{value}</span>
                            </li>
                          ))}
                        </ul>
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                </CardContent>
                <CardFooter>
                  <QuoteRequestDialog productName={product.name}>
                    <Button className="w-full bg-accent hover:bg-accent/90" disabled={product.availability === 'Out of Stock'}>
                      <Package className="mr-2 h-4 w-4" /> 
                      {product.availability === 'Out of Stock' ? 'Unavailable' : 'Request Quote'}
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
