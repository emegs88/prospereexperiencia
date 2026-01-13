"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { Menu, X, ChevronDown, Building2, Music, Building, Zap } from "lucide-react";
import { usePathname } from "next/navigation";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [venueMenuOpen, setVenueMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Detectar venue atual baseado na rota
  const getCurrentVenue = () => {
    if (pathname?.startsWith('/rodeio')) return 'rodeio';
    if (pathname?.startsWith('/neo-quimica')) return 'neo-quimica';
    if (pathname?.startsWith('/interlagos')) return 'interlagos';
    return 'allianz';
  };

  const venues = [
    {
      id: 'allianz',
      name: 'Allianz Parque',
      href: '/',
      icon: Building2,
      color: 'text-blue-400',
      description: 'Futebol e Shows',
    },
    {
      id: 'rodeio',
      name: 'Rodeio Hortolândia',
      href: '/rodeio',
      icon: Music,
      color: 'text-amber-400',
      description: 'Festival Sertanejo',
    },
    {
      id: 'interlagos',
      name: 'Interlagos',
      href: '/interlagos',
      icon: Zap,
      color: 'text-purple-400',
      description: 'Automobilismo',
    },
    {
      id: 'neo-quimica',
      name: 'Neo Química Arena',
      href: '/neo-quimica',
      icon: Building,
      color: 'text-green-400',
      description: 'Em breve',
    },
  ];

  const currentVenue = venues.find(v => v.id === getCurrentVenue()) || venues[0];

  const navLinks = [
    { href: "/", label: "Home", showIn: ['allianz'] },
    { href: "/projeto", label: "O Projeto", showIn: ['allianz'] },
    { href: "/agenda", label: "Agenda 2026", showIn: ['allianz'] },
    { href: "/rodeio", label: "Home", showIn: ['rodeio'] },
    { href: "/rodeio/agenda", label: "Agenda", showIn: ['rodeio'] },
    { href: "/rodeio/mapa", label: "Camarotes", showIn: ['rodeio'] },
    { href: "/interlagos", label: "Home", showIn: ['interlagos'] },
    { href: "/videos", label: "Vídeos", showIn: ['allianz', 'rodeio', 'interlagos'] },
    { href: "/monetizacao", label: "Monetização", showIn: ['allianz'] },
    { href: "/parceiros", label: "Parceiros", showIn: ['allianz', 'rodeio', 'interlagos'] },
    { href: "/hub", label: "Prospere Hub", showIn: ['allianz', 'rodeio', 'interlagos'] },
    { href: "/convidados", label: "Convidados", showIn: ['allianz', 'rodeio', 'interlagos'] },
    { href: "/admin", label: "Admin", showIn: ['allianz', 'rodeio', 'interlagos'] },
  ];

  const filteredNavLinks = navLinks.filter(link => 
    link.showIn.includes(getCurrentVenue())
  );

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-prospere-black/95 backdrop-blur-md border-b border-gray-800"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Venue Selector Bar */}
        <div className="border-b border-gray-800/50 py-2">
          <div className="flex items-center justify-between">
            <div className="text-xs text-gray-400">Selecione o evento:</div>
            <div className="flex items-center gap-2 flex-wrap">
              {venues.map((venue) => {
                const Icon = venue.icon;
                const isActive = getCurrentVenue() === venue.id;
                const colorMap: Record<string, { bg: string; border: string; text: string }> = {
                  'text-blue-400': { bg: 'bg-blue-500/20', border: 'border-blue-500/50', text: 'text-blue-400' },
                  'text-amber-400': { bg: 'bg-amber-500/20', border: 'border-amber-500/50', text: 'text-amber-400' },
                  'text-purple-400': { bg: 'bg-purple-500/20', border: 'border-purple-500/50', text: 'text-purple-400' },
                  'text-green-400': { bg: 'bg-green-500/20', border: 'border-green-500/50', text: 'text-green-400' },
                };
                const colors = colorMap[venue.color] || { bg: 'bg-gray-500/20', border: 'border-gray-500/50', text: 'text-gray-400' };
                return (
                  <Link
                    key={venue.id}
                    href={venue.href}
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                      isActive
                        ? `${colors.bg} border ${colors.border} ${colors.text}`
                        : "text-gray-400 hover:text-gray-300 hover:bg-gray-800/50"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span>{venue.name}</span>
                    {venue.id === 'neo-quimica' && (
                      <span className="text-[10px] opacity-70">Em breve</span>
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        </div>

        {/* Main Navbar */}
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3">
            <div className="text-xl font-bold text-prospere-white">
              Prospere
            </div>
            <div className="h-6 w-px bg-gray-700" />
            <div className="relative h-8 w-32 hidden sm:block">
              <Image
                src="/logos/allianz-parque/IMG_AE69826B8DA2-1 - Editado.png"
                alt="Allianz Parque"
                fill
                className="object-contain object-left"
                sizes="(max-width: 768px) 100px, 120px"
                priority
              />
            </div>
            <div className="text-sm text-gray-400 sm:hidden">Allianz Parque</div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {filteredNavLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors ${
                  pathname === link.href
                    ? "text-prospere-red"
                    : "text-gray-300 hover:text-prospere-white"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Button
              variant="default"
              className="ml-4"
              asChild
            >
              <Link href="/reservas">Reservar Experiência</Link>
            </Button>
          </div>

          {/* Mobile/Tablet Menu Button */}
          <button
            className="lg:hidden text-prospere-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-prospere-black/98 backdrop-blur-md border-t border-gray-800">
          {/* Venue Selector Mobile */}
          <div className="px-4 py-3 border-b border-gray-800">
            <div className="text-xs text-gray-400 mb-2">Selecione o evento:</div>
            <div className="flex flex-col gap-2">
              {venues.map((venue) => {
                const Icon = venue.icon;
                const isActive = getCurrentVenue() === venue.id;
                const colorMap: Record<string, { bg: string; border: string; text: string }> = {
                  'text-blue-400': { bg: 'bg-blue-500/20', border: 'border-blue-500/50', text: 'text-blue-400' },
                  'text-amber-400': { bg: 'bg-amber-500/20', border: 'border-amber-500/50', text: 'text-amber-400' },
                  'text-purple-400': { bg: 'bg-purple-500/20', border: 'border-purple-500/50', text: 'text-purple-400' },
                  'text-green-400': { bg: 'bg-green-500/20', border: 'border-green-500/50', text: 'text-green-400' },
                };
                const colors = colorMap[venue.color] || { bg: 'bg-gray-500/20', border: 'border-gray-500/50', text: 'text-gray-400' };
                return (
                  <Link
                    key={venue.id}
                    href={venue.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                      isActive
                        ? `${colors.bg} border ${colors.border} ${colors.text}`
                        : "text-gray-400 hover:text-gray-300 hover:bg-gray-800/50"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{venue.name}</span>
                    {venue.id === 'neo-quimica' && (
                      <span className="text-xs opacity-70 ml-auto">Em breve</span>
                    )}
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Navigation Links Mobile */}
          <div className="px-4 py-4 space-y-4">
            {filteredNavLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`block transition-colors ${
                  pathname === link.href
                    ? "text-prospere-red font-semibold"
                    : "text-gray-300 hover:text-prospere-white"
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Button variant="default" className="w-full" asChild>
              <Link href="/reservas" onClick={() => setMobileMenuOpen(false)}>
                Reservar Experiência
              </Link>
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
}
