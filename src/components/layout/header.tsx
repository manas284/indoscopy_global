'use client';

import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Menu } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

import Logo from '@/components/logo';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/shop', label: 'Shop' },
  { href: '/about', label: 'About Us' },
  { href: '/contact', label: 'Contact' },
  { href: '/track', label: 'Track' },
];

const secondaryNavLinks = [
  { href: '/shop/laparoscopic', label: 'Laparoscopic' },
  { href: '/shop/endoscopy', label: 'Endoscopy' },
];

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const NavLink = ({ href, label, isMobile = false }: { href: string; label: string, isMobile?: boolean }) => {
    const isActive = pathname === href || (href !== '/' && pathname.startsWith(href));
    return (
      <Link
        href={href}
        onClick={() => isMobile && setIsOpen(false)}
        className={cn(
          'text-sm font-medium transition-colors hover:text-accent',
          isActive ? 'text-accent' : 'text-primary/80',
          isMobile && 'text-lg p-2'
        )}
      >
        {label}
      </Link>
    );
  };
  
  const SecondaryNavLink = ({ href, label }: { href: string; label: string }) => {
    const isActive = pathname.startsWith(href);
    return (
      <Link
        href={href}
        className={cn(
          'text-sm font-medium transition-colors px-3 py-1 rounded-full',
          isActive ? 'bg-accent/10 text-accent' : 'text-primary/60 hover:text-primary'
        )}
      >
        {label}
      </Link>
    );
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-card/95 backdrop-blur-sm">
      <div className="container mx-auto flex h-20 items-center justify-between">
        <Link href="/" aria-label="Navigate home">
          <Logo />
        </Link>
        <nav className="hidden md:flex items-center space-x-6">
          {navLinks.map((link) => (
            <NavLink key={link.href} {...link} />
          ))}
        </nav>
        <div className="md:hidden">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Open Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-full sm:w-3/4 bg-card">
              <div className="p-4">
                <Logo />
              </div>
              <nav className="flex flex-col space-y-4 p-4">
                {navLinks.map((link) => (
                  <NavLink key={link.href} {...link} isMobile />
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
      <div className="hidden md:block border-t">
        <div className="container mx-auto flex h-12 items-center justify-center space-x-4">
          {secondaryNavLinks.map((link) => (
            <SecondaryNavLink key={link.href} {...link} />
          ))}
        </div>
      </div>
    </header>
  );
};

export default Header;
