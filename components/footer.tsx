'use client';

import Link from 'next/link';
import { Cloud, Phone, Mail, MapPin, Facebook, Instagram, Twitter } from 'lucide-react';
import { useState, useEffect } from 'react';

export function Footer() {
  const [settings, setSettings] = useState<any>(null);

  useEffect(() => {
    fetch('/api/settings')
      .then(res => res.json())
      .then(data => setSettings(data.settings))
      .catch(err => console.error('Failed to fetch settings:', err));
  }, []);

  const email = settings?.email || 'tinycloudnursery@gmail.com';
  const phone = settings?.phone || '869-660-5499';
  const address = settings?.address || '119 Gillard Meadows, St. Peters - St.Kitts';

  return (
    <footer className="relative bg-white overflow-hidden">
      {/* Main Content Section */}
      <div className="relative z-10 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            {/* Brand */}
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="p-2.5 bg-gradient-to-br from-sky-400 to-blue-500 rounded-full shadow-lg">
                  <Cloud className="w-8 h-8 text-white" />
                </div>
                <span className="text-2xl font-bold text-gray-800">
                  Tiny Cloud <span className="text-sky-500">Nursery</span>
                </span>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed mb-4">
                A safe, nurturing place where little learners grow and thrive.
              </p>
              {/* Social Media Icons */}
              <div className="flex space-x-3">
                <a 
                  href="#" 
                  className="p-2 bg-blue-100 hover:bg-blue-200 text-blue-600 rounded-full transition-colors"
                  aria-label="Facebook"
                >
                  <Facebook className="w-4 h-4" />
                </a>
                <a 
                  href="#" 
                  className="p-2 bg-pink-100 hover:bg-pink-200 text-pink-600 rounded-full transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a 
                  href="#" 
                  className="p-2 bg-sky-100 hover:bg-sky-200 text-sky-600 rounded-full transition-colors"
                  aria-label="Twitter"
                >
                  <Twitter className="w-4 h-4" />
                </a>
              </div>
            </div>
            
            {/* Quick Links */}
            <div>
              <h3 className="font-bold text-gray-800 mb-4 text-lg">Quick Links</h3>
              <ul className="space-y-2">
                <li>
                  <Link href="/about" className="text-gray-600 hover:text-sky-600 transition-colors text-sm font-medium">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/services" className="text-gray-600 hover:text-sky-600 transition-colors text-sm font-medium">
                    Our Services
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="text-gray-600 hover:text-sky-600 transition-colors text-sm font-medium">
                    Contact Us
                  </Link>
                </li>
                <li>
                  <Link href="/inquiries" className="text-gray-600 hover:text-sky-600 transition-colors text-sm font-medium">
                    Make an Inquiry
                  </Link>
                </li>
              </ul>
            </div>
            
            {/* Programs */}
            <div>
              <h3 className="font-bold text-gray-800 mb-4 text-lg">Our Programs</h3>
              <ul className="space-y-2">
                <li className="text-gray-600 text-sm font-medium">Infant Care (0-1 year)</li>
                <li className="text-gray-600 text-sm font-medium">Toddler Program (1-2 years)</li>
              </ul>
            </div>
            
            {/* Contact Info */}
            <div>
              <h3 className="font-bold text-gray-800 mb-4 text-lg">Get in Touch</h3>
              <ul className="space-y-3">
                <li className="flex items-center space-x-2 text-sm text-gray-600">
                  <div className="p-1.5 bg-sky-100 rounded-full">
                    <Phone className="w-3.5 h-3.5 text-sky-600" />
                  </div>
                  <span className="font-medium">{phone}</span>
                </li>
                <li className="flex items-center space-x-2 text-sm text-gray-600">
                  <div className="p-1.5 bg-sky-100 rounded-full">
                    <Mail className="w-3.5 h-3.5 text-sky-600" />
                  </div>
                  <span className="font-medium">{email}</span>
                </li>
                <li className="flex items-start space-x-2 text-sm text-gray-600">
                  <div className="p-1.5 bg-sky-100 rounded-full mt-0.5">
                    <MapPin className="w-3.5 h-3.5 text-sky-600" />
                  </div>
                  <span className="font-medium">{address}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Bottom Section with Green Hills */}
      <div className="relative h-80">
        {/* Wavy Green Hills Background */}
        <svg 
          className="absolute bottom-0 left-0 right-0 w-full h-full" 
          viewBox="0 0 1440 320" 
          preserveAspectRatio="none"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Back Hill */}
          <path 
            d="M0,160 C240,200 480,200 720,160 C960,120 1200,120 1440,160 L1440,320 L0,320 Z" 
            fill="#86EFAC"
            opacity="0.6"
          />
          {/* Middle Hill */}
          <path 
            d="M0,200 C180,240 360,240 540,200 C720,160 900,160 1080,200 C1260,240 1380,240 1440,220 L1440,320 L0,320 Z" 
            fill="#4ADE80"
            opacity="0.8"
          />
          {/* Front Hill */}
          <path 
            d="M0,240 C160,280 320,280 480,240 C640,200 800,200 960,240 C1120,280 1280,280 1440,260 L1440,320 L0,320 Z" 
            fill="#22C55E"
          />
        </svg>

        {/* Cute Cloud Character (Left Side) */}
        <div className="absolute bottom-16 left-8 z-10 animate-bounce" style={{ animationDuration: '3s' }}>
          <div className="relative">
            {/* Cloud Body */}
            <div className="w-24 h-24 bg-white rounded-full shadow-xl relative">
              {/* Cloud Bubbles */}
              <div className="absolute -top-4 left-4 w-16 h-16 bg-white rounded-full"></div>
              <div className="absolute -top-2 right-4 w-12 h-12 bg-white rounded-full"></div>
              
              {/* Face */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="space-y-2">
                  {/* Eyes */}
                  <div className="flex space-x-3 justify-center">
                    <div className="w-2 h-2 bg-gray-800 rounded-full"></div>
                    <div className="w-2 h-2 bg-gray-800 rounded-full"></div>
                  </div>
                  {/* Smile */}
                  <svg className="w-8 h-4 mx-auto" viewBox="0 0 32 16">
                    <path d="M4,4 Q16,12 28,4" stroke="#FCD34D" strokeWidth="2" fill="none" strokeLinecap="round" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tree (Left) */}
        <div className="absolute bottom-0 left-32 z-10">
          <div className="relative">
            {/* Trunk */}
            <div className="w-4 h-16 bg-amber-700 mx-auto rounded-t-sm"></div>
            {/* Leaves */}
            <div className="absolute -top-12 left-1/2 -translate-x-1/2">
              <div className="w-16 h-16 bg-green-500 rounded-full"></div>
              <div className="absolute -top-4 left-2 w-12 h-12 bg-green-600 rounded-full"></div>
              <div className="absolute -top-2 right-2 w-10 h-10 bg-green-400 rounded-full"></div>
            </div>
          </div>
        </div>

        {/* Tree (Right) */}
        <div className="absolute bottom-0 right-16 z-10">
          <div className="relative">
            {/* Trunk */}
            <div className="w-5 h-20 bg-amber-800 mx-auto rounded-t-sm"></div>
            {/* Leaves */}
            <div className="absolute -top-16 left-1/2 -translate-x-1/2">
              <div className="w-20 h-20 bg-green-600 rounded-full"></div>
              <div className="absolute -top-6 left-3 w-14 h-14 bg-green-700 rounded-full"></div>
              <div className="absolute -top-4 right-3 w-12 h-12 bg-green-500 rounded-full"></div>
            </div>
          </div>
        </div>

        {/* Sun */}
        <div className="absolute top-8 right-24 z-10">
          <div className="w-12 h-12 bg-yellow-300 rounded-full shadow-lg animate-pulse" style={{ animationDuration: '4s' }}>
            {/* Sun Rays */}
            <div className="absolute inset-0">
              {[...Array(8)].map((_, i) => (
                <div
                  key={i}
                  className="absolute w-1 h-4 bg-yellow-300 rounded-full"
                  style={{
                    top: '50%',
                    left: '50%',
                    transform: `rotate(${i * 45}deg) translate(-50%, -200%)`,
                    transformOrigin: '0 0',
                  }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Copyright Section on Green Background */}
        <div className="absolute bottom-0 left-0 right-0 z-20 py-6">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <p className="text-sm text-white font-medium drop-shadow-md">
              © {new Date().getFullYear()} Tiny Cloud Nursery. All rights reserved. Made with 💙 for little learners
            </p>
            <p className="text-xs text-white/90 mt-2 drop-shadow-md">
              Web Development: <a 
                href="https://genesiscreatives.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="font-semibold hover:text-yellow-200 transition-colors underline decoration-white/50 hover:decoration-yellow-200"
              >
                Genesis Creatives
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}