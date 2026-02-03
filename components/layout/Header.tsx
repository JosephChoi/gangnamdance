'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';

const navigation = [
  { name: '홈', href: '/' },
  { name: '수업 안내', href: '/classes' },
  { name: '강사 소개', href: '/instructors' },
  { name: '갤러리', href: '/gallery' },
  { name: '예약', href: '/booking' },
  { name: '오시는 길', href: '/contact' },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled
          ? 'bg-white shadow-md'
          : 'bg-transparent'
      )}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <span
              className={cn(
                'font-display text-2xl font-bold transition-colors',
                isScrolled ? 'text-black' : 'text-white'
              )}
            >
              DANCE
            </span>
            <span
              className={cn(
                'font-display text-2xl font-light transition-colors',
                isScrolled ? 'text-gray-600' : 'text-white/90'
              )}
            >
              STUDIO
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  'font-body text-sm font-medium transition-colors hover:text-[#d4af37]',
                  isScrolled ? 'text-gray-700' : 'text-white'
                )}
              >
                {item.name}
              </Link>
            ))}
            <Link
              href="/booking"
              className={cn(
                'px-6 py-2.5 rounded-full font-body text-sm font-semibold transition-all',
                'bg-gradient-to-r from-[#d4af37] to-[#c19b2b] text-white hover:shadow-lg hover:shadow-[#d4af37]/30 hover:scale-105'
              )}
            >
              수업 예약
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={cn(
              'md:hidden p-2 rounded-md transition-colors',
              isScrolled ? 'text-gray-700' : 'text-white'
            )}
            aria-label="메뉴 열기"
          >
            {isMobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <div className="px-4 py-6 space-y-4">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="block font-body text-base font-medium text-gray-700 hover:text-[#d4af37] transition-colors"
              >
                {item.name}
              </Link>
            ))}
            <Link
              href="/booking"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block w-full px-6 py-3 text-center rounded-full font-body text-sm font-medium bg-[#d4af37] text-white hover:bg-[#c19b2b] transition-colors"
            >
              수업 예약
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
