import React from 'react';
import { 
  Calendar, Clock, MapPin, ChevronRight, Play, Volume2, ArrowRight, 
  Flame, Camera, BookOpenCheck, HeartHandshake, MessageSquare, Sparkles
} from 'lucide-react';
import { InstagramIcon, YoutubeIcon, TwitterXIcon, WhatsAppIcon } from '../components/SocialIcons';
import { churchInfo, ministries, galleryItems, events as staticEvents, sermons as staticSermons } from '../data/churchData';
import { useLiveContent } from '../lib/api';
import { getMinistryIcon } from '../lib/ministryIcon';

export default function HomePage({ 
  setActivePage, 
  onOpenConnect, 
  onSelectMinistry, 
  onWatchSermon, 
  onListenSermon,
  onOpenLightbox
}) {
  const { items: sermons } = useLiveContent('sermons');
  const { items: events } = useLiveContent('events');
  const latestSermon = sermons[0] || staticSermons[0];
  const upcomingEvents = events.length > 0 ? events.slice(0, 3) : staticEvents.slice(0, 3);
  const previewGallery = galleryItems.slice(0, 6);

  return (
    <div className="space-y-16 sm:space-y-24">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[580px] sm:min-h-[660px] lg:min-h-[720px] flex items-center justify-center text-white overflow-hidden">
        {/* Background Image */}
        <img 
          src="/images/hero-worship.jpg" 
          alt="University students worshipping at EPSU Legon" 
          className="absolute inset-0 w-full h-full object-cover object-center scale-105 transform animate-pulse duration-[10000ms]"
        />

        {/* Subtle Dark Wine Gradient Overlay */}
        <div 
          className="absolute inset-0 bg-gradient-to-r from-[#5A1630]/92 via-[#7A1F3D]/85 to-[#3D0B1C]/92"
        />

        {/* Decorative subtle texture */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.08)_0%,transparent_60%)]" />

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-16 sm:py-24">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-xs sm:text-sm font-semibold tracking-wide text-[#F5E1E8] mb-6 shadow-sm animate-fade-in">
            <span className="w-2 h-2 rounded-full bg-[#E89EAE] animate-ping" />
            <span>Evangelical Presbyterian Students' Union • Legon</span>
          </div>

          {/* Motto Ribbon */}
          <div className="mb-4 text-xs sm:text-sm font-bold tracking-widest uppercase text-white/90">
            {churchInfo.mottoPrimary} <span className="text-[#E89EAE] mx-1">•</span> {churchInfo.mottoSecondary}
          </div>

          {/* Main Headline */}
          <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white mb-6 leading-[1.1] drop-shadow-md">
            WELCOME TO <br className="hidden sm:inline" />
            <span className="text-white underline decoration-[#E89EAE] decoration-wavy decoration-2 underline-offset-8">
              EPSU LEGON
            </span>
          </h1>

          {/* Tagline */}
          <p className="text-lg sm:text-2xl md:text-2xl font-medium text-[#F5E1E8] max-w-2xl mx-auto mb-10 leading-relaxed drop-shadow">
            {churchInfo.tagline}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto">
            <button
              onClick={onOpenConnect}
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-white text-[#5A1630] font-extrabold text-sm sm:text-base hover:bg-[#FAF4F6] hover:scale-105 shadow-xl transition-all"
            >
              Join Us
            </button>
            <button
              onClick={() => {
                setActivePage('about');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#5A1630]/80 hover:bg-[#5A1630] text-white border border-white/30 font-bold text-sm sm:text-base backdrop-blur-sm hover:scale-105 transition-all flex items-center justify-center gap-2"
            >
              <span>Explore Our Church</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Quick campus highlight pills */}
          <div className="mt-12 pt-8 border-t border-white/15 flex flex-wrap items-center justify-center gap-4 sm:gap-8 text-xs sm:text-sm text-[#F5E1E8]/90 font-medium">
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E89EAE]" />
              Mon 8PM: House of Prayer (Sarbah Field / Athletic Oval)
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E89EAE]" />
              Thu 8PM: Midweek (SRC Union / Jean Nelson)
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E89EAE]" />
              Sun 10:30AM: Sunday Worship (Sarbah Chapel)
            </span>
          </div>
        </div>
      </section>

      {/* 2. SERVICE INFORMATION SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 sm:-mt-12 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {churchInfo.services.map((srv) => (
            <div 
              key={srv.id}
              className={`rounded-2xl p-6 sm:p-7 shadow-lg transition-all duration-300 ${
                srv.isMain 
                  ? 'bg-gradient-to-br from-[#7A1F3D] to-[#5A1630] text-white shadow-xl ring-2 ring-[#7A1F3D]/20 transform md:-translate-y-2' 
                  : 'bg-white text-[#1C1518] border border-[#F2DEE4] hover:shadow-md'
              }`}
            >
              <div className="flex items-center justify-between mb-4">
                <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                  srv.isMain ? 'bg-white/20 text-white' : 'bg-[#FAF4F6] text-[#7A1F3D] border border-[#F2DEE4]'
                }`}>
                  {srv.badge}
                </span>
                {srv.badge === 'Prayer' ? (
                  <Flame className="w-5 h-5 text-[#7A1F3D]" />
                ) : srv.badge === 'Discipleship' ? (
                  <BookOpenCheck className="w-5 h-5 text-[#7A1F3D]" />
                ) : (
                  <Clock className={`w-5 h-5 ${srv.isMain ? 'text-[#E89EAE]' : 'text-[#7A1F3D]'}`} />
                )}
              </div>

              <h3 className={`text-xl font-bold mb-2 ${srv.isMain ? 'text-white' : 'text-[#5A1630]'}`}>
                {srv.title}
              </h3>

              <div className="space-y-2 mb-4 text-xs sm:text-sm">
                <div className="flex items-center gap-2">
                  <Calendar className={`w-4 h-4 flex-shrink-0 ${srv.isMain ? 'text-[#E89EAE]' : 'text-[#7A1F3D]'}`} />
                  <span className="font-semibold">{srv.day}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className={`w-4 h-4 flex-shrink-0 ${srv.isMain ? 'text-[#E89EAE]' : 'text-[#7A1F3D]'}`} />
                  <span>{srv.time}</span>
                </div>
                <div className="flex items-start gap-2">
                  <MapPin className={`w-4 h-4 flex-shrink-0 mt-0.5 ${srv.isMain ? 'text-[#E89EAE]' : 'text-[#7A1F3D]'}`} />
                  <span>{srv.location}</span>
                </div>
              </div>

              <p className={`text-xs leading-relaxed ${srv.isMain ? 'text-[#F5E1E8]' : 'text-[#736369]'}`}>
                {srv.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. WELCOME SECTION (Two-column layout) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Authentic Photography */}
          <div className="lg:col-span-6">
            <div className="relative">
              {/* Decorative wine background frame */}
              <div className="absolute -inset-3 bg-gradient-to-tr from-[#7A1F3D]/20 to-[#5A1630]/10 rounded-3xl transform -rotate-1 hidden sm:block" />
              
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white bg-stone-100 aspect-[4/3] sm:aspect-[16/11]">
                <img 
                  src="/images/welcome-fellowship.jpg" 
                  alt="Young university students in Christian fellowship on Legon campus" 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>

              {/* Floating Stat / Quote Tag */}
              <div className="absolute -bottom-5 -right-3 sm:right-6 bg-white p-4 rounded-2xl shadow-xl border border-[#F2DEE4] max-w-[260px] hidden xs:flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#FAF4F6] text-[#7A1F3D] flex items-center justify-center flex-shrink-0 font-bold">
                  <HeartHandshake className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#5A1630]">Campus Fellowship</p>
                  <p className="text-[11px] text-[#736369]">Across all Legon Halls & Hostels</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Introduction */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FAF4F6] border border-[#F2DEE4] text-xs font-bold text-[#7A1F3D]">
              <span>Who We Are</span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#5A1630] leading-tight tracking-tight">
              A vibrant community of students seeking Christ, growing together, and impacting Legon.
            </h2>

            <blockquote className="text-base sm:text-lg text-[#3D0B1C] font-medium border-l-4 border-[#7A1F3D] pl-4 italic">
              "{churchInfo.welcomeStatement}"
            </blockquote>

            <p className="text-sm sm:text-base text-[#524449] leading-relaxed">
              At EPSU Legon, university life is not just about lectures, grades, and exams—it is an incredible opportunity to anchor your identity in Jesus Christ. Led by student leaders and guided by our beloved Patron, we provide a welcoming spiritual home where genuine friendships are forged and faith becomes real.
            </p>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="p-3.5 rounded-xl bg-white border border-[#F2DEE4] shadow-sm">
                <p className="font-bold text-sm text-[#7A1F3D]">One in Christ</p>
                <p className="text-xs text-[#736369] mt-0.5">Unified across diverse backgrounds</p>
              </div>
              <div className="p-3.5 rounded-xl bg-white border border-[#F2DEE4] shadow-sm">
                <p className="font-bold text-sm text-[#7A1F3D]">At Peace With All</p>
                <p className="text-xs text-[#736369] mt-0.5">Walking in Christian love & grace</p>
              </div>
            </div>

            <div className="pt-2 flex items-center gap-4">
              <button
                onClick={() => {
                  setActivePage('about');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="px-6 py-3 rounded-full bg-[#7A1F3D] hover:bg-[#5A1630] text-white text-xs sm:text-sm font-bold shadow-md hover:shadow-lg transition-all flex items-center gap-2"
              >
                <span>Read Our Full Story</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={onOpenConnect}
                className="px-5 py-3 rounded-full bg-white hover:bg-[#FAF4F6] text-[#7A1F3D] text-xs sm:text-sm font-bold border border-[#7A1F3D]/30 transition-colors"
              >
                Connect With Us
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. UPCOMING EVENTS (3-4 programmes) */}
      <section className="bg-[#FAF4F6] py-16 sm:py-20 border-y border-[#F2DEE4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#F2DEE4] text-xs font-bold text-[#7A1F3D] mb-3">
                <Calendar className="w-3.5 h-3.5" />
                <span>Upcoming Gatherings</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-[#5A1630] tracking-tight">
                Mark Your Campus Calendar
              </h2>
              <p className="text-xs sm:text-sm text-[#736369] mt-1">
                Stay engaged with life-giving fellowships, services, and special programmes (special programme dates are communicated on our WhatsApp page).
              </p>
            </div>

            <button
              onClick={() => {
                setActivePage('events');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#7A1F3D] hover:text-[#5A1630] transition-colors"
            >
              <span>View All Events</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {upcomingEvents.map((event) => (
              <div 
                key={event.id}
                className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl border border-[#F2DEE4] transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#FAF4F6] text-[#7A1F3D]">
                      {event.category}
                    </span>
                    <span className="text-[11px] text-[#736369] font-medium">
                      {event.highlight}
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-[#5A1630] group-hover:text-[#7A1F3D] transition-colors mb-3 leading-snug">
                    {event.title}
                  </h3>

                  <div className="space-y-2 mb-4 text-xs text-[#524449]">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-[#7A1F3D] flex-shrink-0" />
                      <span className="font-semibold text-[#1C1518]">{event.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-[#7A1F3D] flex-shrink-0" />
                      <span>{event.time}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-[#7A1F3D] flex-shrink-0" />
                      <span className="truncate">{event.location}</span>
                    </div>
                  </div>

                  <p className="text-xs text-[#736369] leading-relaxed mb-6">
                    {event.shortDesc}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#F2DEE4] flex items-center justify-between">
                  <span className="text-[11px] text-[#7A1F3D] font-bold">
                    Speaker: {(event.speaker || 'EPSU').split(' ')[0]}...
                  </span>
                  <button
                    onClick={() => {
                      setActivePage('events');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="text-xs font-bold text-[#7A1F3D] group-hover:translate-x-1 transition-transform flex items-center gap-1"
                  >
                    <span>Details</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. MINISTRIES OVERVIEW (Cards with simple icons) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FAF4F6] border border-[#F2DEE4] text-xs font-bold text-[#7A1F3D] mb-3">
            <span>Find Your Place to Serve</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#5A1630] tracking-tight">
            Student Ministries & Departments
          </h2>
          <p className="text-xs sm:text-sm text-[#736369] mt-2 leading-relaxed">
            Every student has unique God-given gifts. Explore our active ministries and discover where you can grow, lead, and serve your peers.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {ministries.map((min) => (
            <div 
              key={min.id}
              className="bg-white rounded-2xl p-6 border border-[#F2DEE4] shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between group hover:border-[#7A1F3D]/50"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#FAF4F6] text-[#7A1F3D] group-hover:bg-[#7A1F3D] group-hover:text-white flex items-center justify-center mb-4 transition-colors">
                  {getMinistryIcon(min.icon)}
                </div>

                <h3 className="text-base sm:text-lg font-bold text-[#5A1630] group-hover:text-[#7A1F3D] transition-colors mb-2">
                  {min.name}
                </h3>

                <p className="text-xs text-[#736369] leading-relaxed mb-4">
                  {min.shortDesc}
                </p>
              </div>

              <div className="pt-3 border-t border-stone-100 flex items-center justify-between">
                <span className="text-[11px] font-medium text-[#7A1F3D] bg-[#FAF4F6] px-2 py-0.5 rounded-full">
                  All Students Welcome
                </span>
                <button
                  onClick={() => onSelectMinistry(min)}
                  className="text-xs font-bold text-[#7A1F3D] hover:text-[#5A1630] flex items-center gap-1"
                >
                  <span>Learn More</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}

          {/* Quick link card to Ministries Page */}
          <div className="bg-gradient-to-br from-[#7A1F3D] to-[#5A1630] text-white rounded-2xl p-6 shadow-md flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-white/20 text-white flex items-center justify-center mb-4">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold mb-2 text-white">
                Not sure where to fit in?
              </h3>
              <p className="text-xs text-[#F5E1E8] leading-relaxed">
                Meet our ministry coordinators or attend an orientation session to discover your passion.
              </p>
            </div>

            <button
              onClick={() => {
                setActivePage('ministries');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="mt-4 px-4 py-2.5 rounded-xl bg-white text-[#5A1630] text-xs font-bold hover:bg-[#FAF4F6] transition-colors text-center"
            >
              Explore All Ministries
            </button>
          </div>
        </div>
      </section>

      {/* 6. LATEST SERMON / WORD SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl border border-[#F2DEE4] overflow-hidden shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Image Preview / Watch Banner */}
            <div className="lg:col-span-5 relative min-h-[280px] sm:min-h-[360px] bg-black">
              <img 
                src={latestSermon.image} 
                alt={latestSermon.title}
                className="w-full h-full object-cover opacity-80 hover:opacity-95 transition-opacity"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              
              <div className="absolute inset-0 flex items-center justify-center">
                <button
                  onClick={() => onWatchSermon(latestSermon)}
                  className="w-16 h-16 rounded-full bg-[#7A1F3D]/90 hover:bg-[#7A1F3D] text-white flex items-center justify-center shadow-2xl hover:scale-110 transition-transform group"
                  aria-label="Watch sermon video"
                >
                  <Play className="w-7 h-7 fill-white ml-1" />
                </button>
              </div>

              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-white/90">
                <span className="px-2.5 py-1 rounded-full bg-[#7A1F3D] font-bold">
                  Featured Message
                </span>
                <span>{latestSermon.duration}</span>
              </div>
            </div>

            {/* Sermon Details */}
            <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <span className="text-xs font-bold text-[#7A1F3D] uppercase tracking-wider">
                    Latest Word • {latestSermon.series}
                  </span>
                  <span className="text-xs text-[#736369]">• {latestSermon.date}</span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#5A1630] mb-3 leading-tight">
                  {latestSermon.title}
                </h3>

                <p className="text-xs font-semibold text-[#7A1F3D] mb-4">
                  Speaker: <span className="text-[#1C1518]">{latestSermon.speaker}</span> ({latestSermon.role})
                  <span className="mx-2 text-stone-300">|</span>
                  Scripture: <span className="font-mono text-[#1C1518]">{latestSermon.scripture}</span>
                </p>

                <p className="text-xs sm:text-sm text-[#524449] leading-relaxed mb-6">
                  {latestSermon.description}
                </p>

                {/* Key Insights Preview */}
                <div className="bg-[#FAF4F6] p-4 rounded-xl border border-[#F2DEE4] mb-6">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#7A1F3D] mb-1.5">
                    Core Message Takeaway:
                  </p>
                  <p className="text-xs text-[#4A3E43] italic">
                    "{latestSermon.keyPoints?.[0] || 'One in Christ, at peace with all.'}"
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-stone-100">
                <button
                  onClick={() => onWatchSermon(latestSermon)}
                  className="px-5 py-2.5 rounded-full bg-[#7A1F3D] hover:bg-[#5A1630] text-white text-xs sm:text-sm font-bold shadow transition-all flex items-center gap-2"
                >
                  <Play className="w-4 h-4 fill-white" />
                  <span>Watch Sermon</span>
                </button>

                <button
                  onClick={() => onListenSermon(latestSermon)}
                  className="px-5 py-2.5 rounded-full bg-stone-100 hover:bg-[#FAF4F6] text-[#5A1630] text-xs sm:text-sm font-bold border border-[#F2DEE4] transition-colors flex items-center gap-2"
                >
                  <Volume2 className="w-4 h-4 text-[#7A1F3D]" />
                  <span>Listen to Audio</span>
                </button>

                <button
                  onClick={() => {
                    setActivePage('sermons');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="ml-auto text-xs font-bold text-[#7A1F3D] hover:underline flex items-center gap-1"
                >
                  <span>More Sermons</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. GALLERY PREVIEW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FAF4F6] border border-[#F2DEE4] text-xs font-bold text-[#7A1F3D] mb-2">
              <Camera className="w-3.5 h-3.5" />
              <span>Campus Life in Pictures</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#5A1630] tracking-tight">
              Moments of Worship & Fellowship
            </h2>
          </div>

          <button
            onClick={() => {
              setActivePage('gallery');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="text-xs sm:text-sm font-bold text-[#7A1F3D] hover:text-[#5A1630] transition-colors flex items-center gap-1"
          >
            <span>View Full Gallery ({galleryItems.length} photos)</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Clean Responsive Image Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
          {previewGallery.map((item, index) => (
            <button
              key={item.id}
              onClick={() => onOpenLightbox(index)}
              className="group relative rounded-2xl overflow-hidden shadow-sm aspect-[4/3] cursor-pointer bg-stone-100 border border-[#F2DEE4] text-left w-full"
              aria-label={`Open photo: ${item.title}`}
            >
              <img 
                src={item.image} 
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 text-white">
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#7A1F3D] w-fit mb-1">
                  {item.category}
                </span>
                <p className="text-xs sm:text-sm font-bold truncate">{item.title}</p>
                <p className="text-[11px] text-white/80 line-clamp-1">{item.caption}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 8. SOCIAL MEDIA (Stay Connected With Us) */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="bg-white rounded-3xl p-8 sm:p-10 border border-[#F2DEE4] shadow-sm space-y-4">
          <div className="w-12 h-12 rounded-full bg-[#FAF4F6] text-[#7A1F3D] flex items-center justify-center mx-auto">
            <MessageSquare className="w-6 h-6" />
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#5A1630]">
            Stay Connected With Us
          </h2>

          <p className="text-sm sm:text-base text-[#524449] max-w-md mx-auto">
            Follow <span className="font-bold text-[#7A1F3D]">{churchInfo.contact.socialHandle}</span> for weekly announcements, uplifting devotions, service live streams, and campus event updates.
          </p>

          <div className="pt-3 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <a
              href={churchInfo.contact.socialLinks.instagram}
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 rounded-full bg-[#FAF4F6] hover:bg-[#7A1F3D] text-[#5A1630] hover:text-white text-xs font-bold border border-[#F2DEE4] transition-all flex items-center gap-2"
            >
              <InstagramIcon className="w-4 h-4" />
              <span>Instagram</span>
            </a>

            <a
              href={churchInfo.contact.socialLinks.youtube}
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 rounded-full bg-[#FAF4F6] hover:bg-[#7A1F3D] text-[#5A1630] hover:text-white text-xs font-bold border border-[#F2DEE4] transition-all flex items-center gap-2"
            >
              <YoutubeIcon className="w-4 h-4" />
              <span>YouTube</span>
            </a>

            <a
              href={churchInfo.contact.socialLinks.twitter}
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 rounded-full bg-[#FAF4F6] hover:bg-[#7A1F3D] text-[#5A1630] hover:text-white text-xs font-bold border border-[#F2DEE4] transition-all flex items-center gap-2"
            >
              <TwitterXIcon className="w-4 h-4" />
              <span>Twitter / X</span>
            </a>

            <button
              onClick={onOpenConnect}
              className="px-4 py-2 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs font-bold transition-all flex items-center gap-2"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>WhatsApp Group</span>
            </button>
          </div>
        </div>
      </section>

      {/* 9. FINAL CALL TO ACTION (Strong wine-colored section) */}
      <section className="bg-gradient-to-r from-[#5A1630] via-[#7A1F3D] to-[#3D0B1C] text-white py-16 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 text-xs font-semibold text-white/90 border border-white/20">
            <span>Legon Campus Fellowship</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Come Worship With Us
          </h2>

          <p className="text-base sm:text-xl text-[#F5E1E8] max-w-xl mx-auto leading-relaxed">
            We'd love to have you worship, fellowship and grow with us. You have a family right here on Legon campus.
          </p>

          <div className="pt-2">
            <button
              onClick={onOpenConnect}
              className="px-8 py-4 rounded-full bg-white text-[#5A1630] hover:bg-[#FAF4F6] font-extrabold text-sm sm:text-base shadow-2xl hover:scale-105 transition-all"
            >
              Get Connected
            </button>
          </div>

          <p className="text-xs text-white/70 pt-4">
            Sunday Service: 10:30 AM • Sarbah Chapel (Mensah Sarbah Hall)
          </p>
        </div>
      </section>
    </div>
  );
}
