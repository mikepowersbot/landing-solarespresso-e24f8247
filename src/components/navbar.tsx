'use client';

import { Button } from '@/components/ui/button';
import Link from 'next/link';
import content from '@/data/content.json';
import { ThemeToggle } from '@/components/theme-toggle';

export default function Navbar() {
  const business = content.businessName;

  return (
    <nav className="sticky top-0 z-50 border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 max-w-7xl items-center px-4">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <span className="font-bold text-xl">{business}</span>
        </Link>
        <div className="flex flex-1 items-center justify-end space-x-4">
          <nav className="flex items-center space-x-2">
            <Button variant="ghost" asChild>
              <Link href="/about">About</Link>
            </Button>
            <Button variant="ghost" asChild>
              <Link href="/brand-guidelines">Brand</Link>
            </Button>
            <Button variant="ghost" asChild>
              <Link href="/terms">Terms</Link>
            </Button>
            <Button variant="ghost" asChild>
              <Link href="/privacy">Privacy</Link>
            </Button>
            <Button variant="ghost" asChild>
              <Link href="/login">Login</Link>
            </Button>
            <Button variant="ghost" asChild>
              <Link href="/signup">Sign Up</Link>
            </Button>
            <ThemeToggle />
          </nav>
        </div>
      </div>
    </nav>
  );
}
