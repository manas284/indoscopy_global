import { Button } from '@/components/ui/button';
import { Card, CardContent, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight, ShieldCheck, CircleDollarSign, Truck, Users } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-image');
  const shopPreviewItems = [
    {
      id: 'camera-product',
      title: 'HD Laparoscopic Camera',
      href: '/shop/laparoscopic',
    },
    {
      id: 'trocar-product',
      title: 'Trocar Set',
      href: '/shop/laparoscopic',
    },
    {
      id: 'instruments-product',
      title: 'Surgical Hand Instruments',
      href: '/shop/laparoscopic',
    },
    {
      id: 'accessories-product',
      title: 'Endoscopy Accessories',
      href: '/shop/endoscopy',
    },
  ];

  const trustSignals = [
    {
      icon: <ShieldCheck className="w-16 h-16 text-accent" />,
      title: 'Medical-Grade Quality',
      description: 'Reliable instruments for precision surgery.',
    },
    {
      icon: <CircleDollarSign className="w-16 h-16 text-accent" />,
      title: 'Competitive Pricing',
      description: 'Top-tier quality without the premium price tag.',
    },
    {
      icon: <Users className="w-16 h-16 text-accent" />,
      title: 'Local Support',
      description: 'Dedicated assistance from our local experts.',
    },
    {
      icon: <Truck className="w-16 h-16 text-accent" />,
      title: 'Fast Delivery',
      description: 'Rapid, reliable shipping in Mumbai/Thane.',
    },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-50/50 to-gray-100/50 via-white dark:from-blue-950/20 dark:to-gray-900/20">
        <div className="container mx-auto grid md:grid-cols-2 gap-8 items-center py-16 md:py-24">
          <div className="flex flex-col items-start space-y-6">
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-primary font-headline uppercase">
              Precision Meets Performance
            </h1>
            <p className="text-2xl md:text-3xl text-primary/80">
              Laparoscopic Instruments
            </p>
            <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground rounded-full shadow-lg transition-transform duration-300 hover:scale-105">
              <Link href="/shop">
                Shop Now <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
          <div className="relative w-full h-64 md:h-96 rounded-lg overflow-hidden shadow-2xl">
            {heroImage && (
              <Image
                src={heroImage.imageUrl}
                alt={heroImage.description}
                fill
                className="object-cover"
                data-ai-hint={heroImage.imageHint}
                priority
              />
            )}
          </div>
        </div>
      </section>

      {/* Shop Section Preview */}
      <section className="py-16 md:py-24 bg-card">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-12 font-headline">Shop by Category</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {shopPreviewItems.map((item) => {
              const image = PlaceHolderImages.find(img => img.id === item.id);
              return (
                <Link href={item.href} key={item.id} className="group">
                  <Card className="overflow-hidden h-full transition-all duration-300 hover:shadow-xl hover:-translate-y-2">
                    <CardContent className="p-0 flex flex-col h-full">
                      <div className="relative w-full aspect-square">
                        {image && (
                          <Image
                            src={image.imageUrl}
                            alt={image.description}
                            fill
                            className="object-cover"
                            data-ai-hint={image.imageHint}
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                          />
                        )}
                      </div>
                      <div className="p-6 flex-grow flex items-center justify-center">
                         <CardTitle className="text-lg font-semibold text-primary">{item.title}</CardTitle>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Trust Signals Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-12 font-headline">Quality Instruments You Can Trust</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {trustSignals.map((signal) => (
              <div key={signal.title} className="flex flex-col items-center space-y-4 p-6 bg-card rounded-lg shadow-md">
                {signal.icon}
                <h3 className="text-xl font-semibold text-primary">{signal.title}</h3>
                <p className="text-muted-foreground text-center">{signal.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
