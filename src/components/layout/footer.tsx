import Link from 'next/link';
import { Github, Twitter, Linkedin } from 'lucide-react';
import { Logo } from '@/components/logo';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/notes', label: 'Notes' },
  { href: '/#services', label: 'Services' },
  { href: '/#contact', label: 'Contact' },
];

const socialLinks = [
    { icon: Github, href: '#', name: 'GitHub' },
    { icon: Twitter, href: '#', name: 'Twitter' },
    { icon: Linkedin, href: '#', name: 'LinkedIn' },
];

export default function Footer() {
  return (
    <footer className="bg-black relative border-t border-transparent">
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-[#923FFF] via-[#583FFF] to-[#7DBFFF]"></div>
        <div className="container mx-auto px-4 py-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="flex flex-col items-start">
                    <Logo />
                    <p className="mt-4 text-muted-foreground">Your source for Bsc.Csit notes and resources.</p>
                </div>
                <div>
                    <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
                    <ul className="space-y-2">
                        {navLinks.map(({ href, label }) => (
                          <li key={href}>
                              <Link href={href} className="text-muted-foreground hover:text-foreground transition-colors">
                                  {label}
                              </Link>
                          </li>
                        ))}
                    </ul>
                </div>
                <div>
                    <h3 className="text-lg font-semibold mb-4">Connect with me</h3>
                    <div className="flex space-x-4">
                        {socialLinks.map(({ icon: Icon, href, name }) => (
                          <Link key={name} href={href} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                              <Icon className="h-6 w-6 transition-all duration-300 hover:drop-shadow-[0_0_8px_hsl(var(--primary))]"/>
                              <span className="sr-only">{name}</span>
                          </Link>
                        ))}
                    </div>
                </div>
            </div>
            <div className="mt-12 border-t border-border pt-8 text-center text-muted-foreground">
                <p>© 2024 Nabin Rawat. All rights reserved.</p>
            </div>
        </div>
    </footer>
  );
}
