import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronRight, Church, Sparkles, Heart } from 'lucide-react';
import { churchInfo } from '../data/churchData';

export default function Navbar({ activePage, setActivePage, onOpenConnect }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'ministries', label: 'Ministries' },
    { id: 'events', label: 'Events' },
    { id: 'sermons', label: 'Sermons' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleNavClick = (pageId) => {
    setActivePage(pageId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <header 
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          scrolled 
            ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-[#F2DEE4]' 
            : 'bg-white border-b border-[#F2DEE4]'
        }`}
      >
        {/* Top mini-bar for campus motto */}
        <div className="bg-[#5A1630] text-white py-1.5 px-4 text-center text-[11px] sm:text-xs tracking-wider flex items-center justify-center gap-2 font-medium overflow-hidden">
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#E89EAE] flex-shrink-0"></span>
          <span className="truncate">{churchInfo.mottoPrimary}</span>
          <span className="text-white/40">•</span>
          <span className="truncate">{churchInfo.mottoSecondary}</span>
          <span className="text-white/40 hidden sm:inline">•</span>
          <span className="hidden sm:inline text-white/80 truncate">University of Ghana, Legon</span>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <button 
              onClick={() => handleNavClick('home')}
              className="flex items-center gap-3 text-left group"
              aria-label="EPSU Legon Home"
            >
              {/* Distinctive Wine & White Crest */}
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-[#7A1F3D] to-[#5A1630] text-white flex items-center justify-center shadow-md group-hover:scale-105 transition-transform flex-shrink-0 border border-[#96294D]">
                <div className="relative flex flex-col items-center justify-center">
                  <span className="text-[13px] font-black tracking-tight leading-none">EPSU</span>
                  <span className="text-[8px] font-bold tracking-widest uppercase text-[#F5E1E8] leading-none mt-0.5">LEGON</span>
                </div>
              </div>

              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-extrabold text-lg sm:text-xl text-[#5A1630] tracking-tight group-hover:text-[#7A1F3D] transition-colors">
                    EPSU LEGON
                  </span>
                  <span className="hidden lg:inline-block px-1.5 py-0.5 rounded text-[10px] font-bold bg-[#FAF4F6] text-[#7A1F3D] border border-[#F2DEE4]">
                    CAMPUS CHURCH
                  </span>
                </div>
                <p className="text-[11px] text-[#736369] tracking-wide font-medium leading-none hidden xs:block">
                  Evangelical Presbyterian Students' Union
                </p>
              </div>
            </button>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
              {navItems.map((item) => {
                const isActive = activePage === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-all relative ${
                      isActive
                        ? 'text-[#7A1F3D] bg-[#FAF4F6]'
                        : 'text-[#4A3E43] hover:text-[#7A1F3D] hover:bg-stone-50'
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-[#7A1F3D] rounded-full" />
                    )}
                  </button>
                );
              })}
            </nav>

            {/* CTA Button & Mobile Toggle */}
            <div className="flex items-center gap-3">
              <button
                onClick={onOpenConnect}
                className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold bg-[#7A1F3D] hover:bg-[#5A1630] text-white shadow-sm hover:shadow-md hover:scale-[1.02] transition-all"
              >
                <span>Join Us / Get Connected</span>
                <ChevronRight className="w-4 h-4" />
              </button>

              {/* Mobile hamburger button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2.5 rounded-xl text-[#5A1630] hover:bg-[#FAF4F6] transition-colors"
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-[#F2DEE4] shadow-xl animate-fade-in">
            <div className="px-4 pt-3 pb-6 space-y-1.5">
              {navItems.map((item) => {
                const isActive = activePage === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-left text-sm font-semibold transition-colors ${
                      isActive
                        ? 'bg-[#FAF4F6] text-[#7A1F3D] font-bold border-l-4 border-[#7A1F3D]'
                        : 'text-[#4A3E43] hover:bg-stone-50'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && <ChevronRight className="w-4 h-4 text-[#7A1F3D]" />}
                  </button>
                );
              })}

              <div className="pt-4 mt-2 border-t border-[#F2DEE4]">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenConnect();
                  }}
                  className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-bold bg-[#7A1F3D] hover:bg-[#5A1630] text-white shadow-md transition-colors"
                >
                  <span>Join Us / Get Connected</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
                <div className="mt-3 text-center text-xs text-[#736369] space-y-0.5">
                  <p className="font-semibold text-[#5A1630]">Mon: House of Prayer (8PM) • Thu: Midweek (8PM)</p>
                  <p>Sun: Worship Gathering (10:30AM @ Sarbah Chapel)</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
