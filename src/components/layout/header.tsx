import Link from 'next/link';
import { Logo } from '@/components/logo';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/notes', label: 'Notes' },
  { href: '/#services', label: 'Services' },
  { href: '/#contact', label: 'Contact' },
];

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-black/30 backdrop-blur-lg">
      <div className="container mx-auto flex h-20 items-center justify-between px-4">
        <Link href="/">
          <Logo />
        </Link>
        <nav className="hidden md:flex">
          <ul className="flex items-center space-x-8">
            {navLinks.map(({ href, label }) => (
              <li key={href}>
                  <Link href={href} className="text-base font-medium text-foreground/80 transition-colors hover:text-primary">
                    {label}
                  </Link>
              </li>
            ))}
          </ul>
        </nav>
        {/* A mobile menu trigger could be added here */}
      </div>
    </header>
  );
}
