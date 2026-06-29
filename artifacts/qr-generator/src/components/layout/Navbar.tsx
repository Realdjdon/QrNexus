import { useState, useEffect, useCallback } from 'react';
import { Link, useLocation } from 'wouter';
import { QrCode, Menu, X, Sun, Moon } from 'lucide-react';
import { useTheme } from 'next-themes';
import { Button } from '@/components/ui/button';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [location] = useLocation();
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  const toggleTheme = useCallback(
    (e: React.MouseEvent<HTMLButtonElement>) => {
      const newTheme = theme === 'dark' ? 'light' : 'dark';

      // Set CSS variables for ripple origin
      const x = `${e.clientX}px`;
      const y = `${e.clientY}px`;
      document.documentElement.style.setProperty('--theme-toggle-x', x);
      document.documentElement.style.setProperty('--theme-toggle-y', y);

      // Use View Transitions API if available for circular ripple
      if (!document.startViewTransition) {
        setTheme(newTheme);
        return;
      }

      document.startViewTransition(() => {
        setTheme(newTheme);
      });
    },
    [theme, setTheme]
  );

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-background/80 backdrop-blur-xl border-b border-border/50 shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center glow-violet transition-transform group-hover:scale-105">
            <QrCode className="w-5 h-5 text-primary-foreground" />
          </div>
          <span className="font-bold text-lg tracking-tight">NexusQR</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          <Link href="/generator" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Generator</Link>
          <Link href="/features" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Features</Link>
          <Link href="/blog" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Blog</Link>
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            className="rounded-full"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </Button>
          <Link href="/generator">
            <Button className="rounded-full glow-violet hover-elevate">Create QR Code</Button>
          </Link>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            className="rounded-full"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </Button>
          <Button variant="ghost" size="icon" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </Button>
        </div>
      </div>

      {/* Mobile Nav */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-16 left-0 right-0 glass border-b p-4 flex flex-col gap-4 animate-in slide-in-from-top-2">
          <Link href="/generator" className="text-sm font-medium p-2 rounded-md hover:bg-muted">Generator</Link>
          <Link href="/features" className="text-sm font-medium p-2 rounded-md hover:bg-muted">Features</Link>
          <Link href="/blog" className="text-sm font-medium p-2 rounded-md hover:bg-muted">Blog</Link>
          <div className="h-px bg-border my-2" />
          <Link href="/generator">
            <Button className="w-full">Create QR Code</Button>
          </Link>
        </div>
      )}
    </header>
  );
}
