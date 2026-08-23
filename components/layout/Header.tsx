'use client';

import { useState } from 'react';
import Link from 'next/link';
import Logo from './Logo';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-[var(--line)]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
        <Logo />
        
        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          <Link href="/products" className="text-[var(--ink)] hover:text-[var(--terracotta)] font-medium text-sm">Products</Link>
          <Link href="/quality" className="text-[var(--ink)] hover:text-[var(--terracotta)] font-medium text-sm">Quality</Link>
          <Link href="/about" className="text-[var(--ink)] hover:text-[var(--terracotta)] font-medium text-sm">About</Link>
          <Link href="/contact" className="btn-flat btn-dark text-sm">Request a quote</Link>
        </nav>

        {/* Mobile Hamburger */}
        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden p-2 text-[var(--ink)]">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-[var(--line)] px-4 py-4 space-y-4">
          <Link href="/products" onClick={() => setIsOpen(false)} className="block font-medium">Products</Link>
          <Link href="/quality" onClick={() => setIsOpen(false)} className="block font-medium">Quality</Link>
          <Link href="/about" onClick={() => setIsOpen(false)} className="block font-medium">About</Link>
          <Link href="/contact" onClick={() => setIsOpen(false)} className="block btn-flat btn-primary text-center w-full mt-4">Request a quote</Link>
        </div>
      )}
    </header>
  );
}