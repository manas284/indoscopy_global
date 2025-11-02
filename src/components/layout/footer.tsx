import { Facebook, Linkedin, Mail, Phone } from 'lucide-react';
import Link from 'next/link';
import Logo from '../logo';

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1 space-y-4">
            <Logo />
            <p className="text-sm text-primary-foreground/70">
              Your trusted partner for high-quality medical instruments.
            </p>
          </div>

          <div className="md:col-span-3 grid grid-cols-1 sm:grid-cols-3 gap-8">
            <div>
              <h3 className="text-sm font-semibold tracking-wider uppercase">Quick Links</h3>
              <ul className="mt-4 space-y-2">
                <li><Link href="/" className="text-base text-primary-foreground/70 hover:text-accent hover:underline">Home</Link></li>
                <li><Link href="/shop" className="text-base text-primary-foreground/70 hover:text-accent hover:underline">Shop</Link></li>
                <li><Link href="/about" className="text-base text-primary-foreground/70 hover:text-accent hover:underline">About Us</Link></li>
                <li><Link href="/contact" className="text-base text-primary-foreground/70 hover:text-accent hover:underline">Contact</Link></li>
                <li><Link href="/track" className="text-base text-primary-foreground/70 hover:text-accent hover:underline">Track Order</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold tracking-wider uppercase">Contact Info</h3>
              <ul className="mt-4 space-y-3">
                <li className="flex items-center">
                  <Mail className="h-5 w-5 mr-3 text-accent" />
                  <a href="mailto:info@indoscopyglobal.com" className="text-base text-primary-foreground/70 hover:text-accent hover:underline">info@indoscopyglobal.com</a>
                </li>
                <li className="flex items-center">
                  <Phone className="h-5 w-5 mr-3 text-accent" />
                  <a href="tel:123-456-7890" className="text-base text-primary-foreground/70 hover:text-accent hover:underline">123-456-7890</a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold tracking-wider uppercase">Follow Us</h3>
              <div className="mt-4 flex space-x-4">
                <a href="#" className="text-primary-foreground/70 hover:text-accent">
                  <Facebook className="h-6 w-6" />
                  <span className="sr-only">Facebook</span>
                </a>
                <a href="#" className="text-primary-foreground/70 hover:text-accent">
                  <Linkedin className="h-6 w-6" />
                  <span className="sr-only">LinkedIn</span>
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t border-primary-foreground/20 pt-8 text-center">
          <p className="text-sm text-primary-foreground/70">&copy; 2024 Indoscopy Global. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
