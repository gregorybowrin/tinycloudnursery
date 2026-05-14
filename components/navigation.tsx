'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Cloud } from 'lucide-react';
import { motion } from 'framer-motion';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/inquiries', label: 'Inquiries' },
  { href: '/contact', label: 'Contact' },
  { href: '/registration', label: 'Registration' },
];

export function Navigation() {
  const pathname = usePathname();
  
  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-blue-100 shadow-sm"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="p-2.5 bg-sky-100 rounded-full group-hover:bg-sky-200 transition-colors">
              <Cloud className="w-8 h-8 text-sky-500" />
            </div>
            <span className="text-2xl font-bold text-gray-800">
              Tiny Cloud <span className="text-sky-500">Nursery</span>
            </span>
          </Link>
          
          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              const isRegistration = link.href === '/registration';
              
              if (isRegistration) {
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`ml-2 px-6 py-2.5 rounded-full text-sm font-bold transition-all shadow-lg ${
                      isActive
                        ? 'bg-green-600 text-white shadow-green-200'
                        : 'bg-gradient-to-r from-green-500 to-emerald-600 text-white hover:from-green-600 hover:to-emerald-700 hover:shadow-xl'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              }
              
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-sky-500 text-white shadow-md'
                      : 'text-gray-700 hover:bg-sky-50 hover:text-sky-600'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
          
          {/* Mobile menu button */}
          <div className="md:hidden">
            <select
              value={pathname ?? '/'}
              onChange={(e) => {
                const href = e.target.value;
                if (href && typeof window !== 'undefined') {
                  window.location.href = href;
                }
              }}
              className="px-3 py-2 rounded-lg border border-gray-300 text-sm font-medium"
            >
              {navLinks.map((link) => (
                <option key={link.href} value={link.href}>
                  {link.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </motion.nav>
  );
}