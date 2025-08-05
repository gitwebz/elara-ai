'use client';

import React, { useEffect, useState } from 'react';
import { AppLogo } from './app-logo';
import { Button } from './ui/button';
import { Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useIsMobile } from '@/hooks/use-mobile';

const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#introduction', label: 'Introduction' },
  { href: '#generator', label: 'Generator' },
  { href: '#documentation', label: 'How It Works' },
  { href: '#team', label: 'Team' },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const isMobile = useIsMobile();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <header className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
      isScrolled ? "bg-background/80 backdrop-blur-lg border-b border-border" : "bg-transparent"
    )}>
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-20">
        <a href="#home" className="flex items-center">
          <AppLogo />
        </a>
        
        {isMobile ? (
          <Button variant="ghost" size="icon" onClick={toggleMenu}>
            {isMenuOpen ? <X /> : <Menu />}
          </Button>
        ) : (
          <ul className="flex items-center gap-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href}>
                  <Button variant="ghost" className="text-base font-semibold text-muted-foreground hover:text-foreground">
                    {link.label}
                  </Button>
                </a>
              </li>
            ))}
          </ul>
        )}
      </nav>
      {isMobile && isMenuOpen && (
        <div className="bg-background/95 backdrop-blur-lg pb-4">
          <ul className="flex flex-col items-center gap-4">
             {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={() => setIsMenuOpen(false)}>
                   <Button variant="ghost" className="text-lg w-full text-muted-foreground">
                     {link.label}
                   </Button>
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
