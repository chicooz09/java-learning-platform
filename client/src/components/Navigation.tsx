
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

/**
 * Navigation Component
 * 
 * Design Philosophy: Modernismo Corporativo Refinado
 * - Fixed header with glass-morphism effect
 * - Clean, minimal navigation with amber accent for active states
 * - Responsive mobile menu with smooth animations
 * - Professional typography using Playfair Display for brand
 */
export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { label: 'História', href: '#historia' },
    { label: 'Sintaxe', href: '#sintaxe' },
    { label: 'Estrutura', href: '#estrutura' },
    { label: 'Conexões', href: '#conexoes' },
    { label: 'Materiais', href: '#materiais' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-[#E8E4DC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Brand */}
          <a href="/" className="flex items-center gap-2 group cursor-pointer">
            <span className="text-2xl">☕</span>
            <span className="text-xl font-bold text-[#1F3A5F]" style={{ fontFamily: "'Playfair Display', serif" }}>
              Java
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-4 py-2 text-sm font-medium text-[#5A5248] hover:text-[#1F3A5F] hover:bg-[#F8F7F4] rounded-lg transition-all duration-200"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#materiais"
              className="ml-2 px-4 py-2 text-sm font-medium text-[#1F3A5F] border border-[#D4A574] rounded-full hover:bg-[#D4A574] hover:text-white transition-all duration-200"
            >
              Explorar
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-[#1F3A5F] hover:bg-[#F8F7F4] rounded-lg transition-colors"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden pb-4 border-t border-[#E8E4DC] animate-in fade-in slide-in-from-top-2 duration-200">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block px-4 py-2 text-sm font-medium text-[#5A5248] hover:text-[#1F3A5F] hover:bg-[#F8F7F4] rounded-lg transition-all duration-200"
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}
