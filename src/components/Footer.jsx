import React from 'react';
import { Church, MapPin, Clock, Mail, Phone, Send, ChevronRight, Heart } from 'lucide-react';
import { InstagramIcon, YoutubeIcon, TikTokIcon, WhatsAppIcon } from './SocialIcons';
import { churchInfo } from '../data/churchData';

export default function Footer({ setActivePage, onOpenConnect }) {
  const handleNav = (page) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#3D0B1C] text-white pt-16 pb-12 border-t border-[#5A1630]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Brand & Motto */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="/images/epsu-logo.png"
                alt="EPSU Legon Logo"
                className="w-12 h-12 rounded-full object-contain bg-white p-0.5 shadow-md flex-shrink-0"
              />
              <div>
                <h3 className="text-xl font-bold tracking-tight text-white leading-none">EPSU LEGON</h3>
                <p className="text-xs text-[#E8D5DC]/75 mt-1">University of Ghana Campus</p>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-[#E8D5DC]/80 leading-relaxed">
              A vibrant university Christian fellowship where students gather to worship passionately, grow deeply in Christ, and serve the campus with humility and love.
            </p>

            {/* Motto Callout */}
            <div className="p-3.5 rounded-xl bg-[#5A1630] border border-[#7A1F3D] space-y-1">
              <span className="text-[10px] uppercase font-bold tracking-widest text-[#E89EAE]">Our Motto</span>
              <p className="text-sm font-extrabold text-white">
                "{churchInfo.mottoPrimary}"
              </p>
              <p className="text-xs text-[#E8D5DC] italic">
                "{churchInfo.mottoSecondary}"
              </p>
            </div>
          </div>

          {/* Service Times & Venue */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-[#E89EAE]">
              Weekly Gatherings
            </h4>
            <div className="space-y-3 text-xs sm:text-sm">
              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#E89EAE] flex-shrink-0 mt-1" />
                <div>
                  <p className="font-bold text-white">House of Prayer</p>
                  <p className="text-[#E8D5DC]/80 text-xs">Mondays • 8:00 PM</p>
                  <p className="text-white/60 text-[11px] mt-0.5">Sarbah Field / Athletic Oval</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#E89EAE] flex-shrink-0 mt-1" />
                <div>
                  <p className="font-bold text-white">Midweek</p>
                  <p className="text-[#E8D5DC]/80 text-xs">Thursdays • 8:00 PM – 9:30 PM</p>
                  <p className="text-white/60 text-[11px] mt-0.5">SRC Union Building / Jean Nelson TV Room</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#E89EAE] flex-shrink-0 mt-1" />
                <div>
                  <p className="font-bold text-white">Sunday Worship Gathering</p>
                  <p className="text-[#E8D5DC]/80 text-xs">Sundays • 10:30 AM</p>
                  <p className="text-white/60 text-[11px] mt-0.5">Sarbah Chapel, Mensah Sarbah Hall</p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-[#E89EAE]">
              Explore
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <button onClick={() => handleNav('home')} className="hover:text-[#E89EAE] text-[#E8D5DC]/80 transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-[#E89EAE]" />
                  <span>Home</span>
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('about')} className="hover:text-[#E89EAE] text-[#E8D5DC]/80 transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-[#E89EAE]" />
                  <span>About Us & Patron</span>
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('ministries')} className="hover:text-[#E89EAE] text-[#E8D5DC]/80 transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-[#E89EAE]" />
                  <span>Student Ministries</span>
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('events')} className="hover:text-[#E89EAE] text-[#E8D5DC]/80 transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-[#E89EAE]" />
                  <span>Upcoming Events</span>
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('sermons')} className="hover:text-[#E89EAE] text-[#E8D5DC]/80 transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-[#E89EAE]" />
                  <span>Sermons & Media</span>
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('gallery')} className="hover:text-[#E89EAE] text-[#E8D5DC]/80 transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-[#E89EAE]" />
                  <span>Campus Photo Gallery</span>
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('contact')} className="hover:text-[#E89EAE] text-[#E8D5DC]/80 transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-[#E89EAE]" />
                  <span>Contact & Directions</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Connect & Social */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-[#E89EAE]">
              Stay Connected
            </h4>
            <p className="text-xs text-[#E8D5DC]/80">
              Follow our campus ministry online for daily devotionals, weekly notices, and livestream alerts:
            </p>
            
            <p className="text-base font-extrabold text-white tracking-wide">
              {churchInfo.contact.socialHandle}
            </p>

            <div className="flex items-center gap-3">
              <a
                href={churchInfo.contact.socialLinks.instagram}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-xl bg-white/10 hover:bg-[#7A1F3D] flex items-center justify-center transition-colors border border-white/15"
                title="Instagram @epsulegonofficial"
                aria-label="Instagram"
              >
                <InstagramIcon className="w-4 h-4 text-white" />
              </a>
              <a
                href={churchInfo.contact.socialLinks.youtube}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-xl bg-white/10 hover:bg-[#7A1F3D] flex items-center justify-center transition-colors border border-white/15"
                title="YouTube @epsulegonofficial"
                aria-label="YouTube"
              >
                <YoutubeIcon className="w-4 h-4 text-white" />
              </a>
              <a
                href={churchInfo.contact.socialLinks.tiktok}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-xl bg-white/10 hover:bg-[#7A1F3D] flex items-center justify-center transition-colors border border-white/15"
                title="TikTok @epsulegonofficial"
                aria-label="TikTok"
              >
                <TikTokIcon className="w-4 h-4 text-white" />
              </a>
              <button
                onClick={onOpenConnect}
                className="px-3 py-1.5 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-[11px] font-bold text-white transition-colors flex items-center gap-1"
                title="Join WhatsApp Group"
              >
                <WhatsAppIcon className="w-3.5 h-3.5" />
                <span>WhatsApp</span>
              </button>
            </div>

            <div className="pt-2">
              <button
                onClick={onOpenConnect}
                className="w-full py-2 px-3 rounded-xl bg-[#7A1F3D] hover:bg-[#96294D] text-white text-xs font-bold transition-colors shadow flex items-center justify-center gap-1.5"
              >
                <span>New Student? Connect With Us</span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#E8D5DC]/60">
          <p>
            © {new Date().getFullYear()} Evangelical Presbyterian Students' Union (EPSU) – Legon. All rights reserved.
          </p>
          <p className="flex items-center gap-1 text-[11px]">
            <span>University of Ghana, Legon Campus</span>
            <span>•</span>
            <span className="text-white/80">One in Christ • At peace with all</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
