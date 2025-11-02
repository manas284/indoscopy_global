import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Eye, Handshake, Target } from 'lucide-react';
import Image from 'next/image';

export default function AboutPage() {
  const teamImage = PlaceHolderImages.find(img => img.id === 'about-team');

  const values = [
    {
      icon: <Target className="h-10 w-10 text-accent" />,
      title: 'Our Mission',
      description: 'To empower medical professionals with superior instruments that enhance surgical precision and improve patient outcomes.'
    },
    {
      icon: <Eye className="h-10 w-10 text-accent" />,
      title: 'Our Vision',
      description: 'To be the leading provider of innovative and accessible medical equipment, globally recognized for quality and reliability.'
    },
    {
      icon: <Handshake className="h-10 w-10 text-accent" />,
      title: 'Our Values',
      description: 'We are committed to quality, dedicated to service, and driven by innovation to meet the evolving needs of the healthcare industry.'
    }
  ];

  return (
    <div className="bg-background">
      <div className="container mx-auto py-16 px-4">
        {/* Page Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-extrabold tracking-tight text-primary font-headline lg:text-5xl">
            About Indoscopy Global
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Pioneering the future of medical instrumentation with a focus on quality and innovation.
          </p>
        </div>

        {/* Company Story Section */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-24">
          <div className="relative w-full h-80 rounded-lg overflow-hidden shadow-lg">
            {teamImage && (
               <Image
                src={teamImage.imageUrl}
                alt={teamImage.description}
                fill
                className="object-cover"
                data-ai-hint={teamImage.imageHint}
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            )}
          </div>
          <div className="space-y-4">
            <h2 className="text-3xl font-bold text-primary font-headline">Our Story</h2>
            <p className="text-muted-foreground leading-relaxed">
              Founded with the goal of revolutionizing the medical device industry, Indoscopy Global has grown from a small startup into a trusted name for surgical instruments. Our journey is one of passion for precision and a relentless pursuit of excellence. We believe that every surgeon deserves the best tools, and we work tirelessly to design, develop, and deliver equipment that meets the highest standards of performance and safety.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Based in the bustling hub of Mumbai, we are proud to serve the local and national medical community, providing not just products, but partnerships built on trust and support.
            </p>
          </div>
        </div>

        {/* Values Section */}
        <div className="mb-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value) => (
              <Card key={value.title} className="text-center">
                <CardHeader>
                  <div className="mx-auto bg-accent/10 p-4 rounded-full w-fit">
                    {value.icon}
                  </div>
                </CardHeader>
                <CardContent>
                  <CardTitle className="mb-2 text-xl">{value.title}</CardTitle>
                  <p className="text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
