import React, { useState } from 'react';
import { Calendar, Clock, MapPin, Sparkles, ChevronRight, Share2, Check, ExternalLink, MessageSquare, Bell } from 'lucide-react';
import { WhatsAppIcon } from '../components/SocialIcons';
import { useLiveContent } from '../lib/api';
import { churchInfo } from '../data/churchData';

export default function EventsPage({ onOpenConnect }) {
  const { items: events } = useLiveContent('events');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [copiedId, setCopiedId] = useState(null);

  const categories = ['All', 'Prayer', 'Discipleship', 'Regular Services', 'Special Programmes'];

  const filteredEvents = selectedCategory === 'All' 
    ? events 
    : events.filter(e => e.category === selectedCategory);

  const handleShare = (event) => {
    const isSpecial = event.category === 'Special Programmes' || event.isWhatsAppNotice;
    const text = isSpecial
      ? `EPSU Legon Special Programme: "${event.title}". Date, venue, and details will be communicated on the WhatsApp page. Join here: ${churchInfo.contact.socialLinks.whatsapp}`
      : `Join EPSU Legon for "${event.title}" on ${event.date} at ${event.time}, venue: ${event.location}. Motto: One in Christ, At peace with all!`;

    if (navigator.clipboard) {
      navigator.clipboard.writeText(text);
      setCopiedId(event.id);
      setTimeout(() => setCopiedId(null), 2000);
    }
  };

  const generateGoogleCalendarLink = (event) => {
    const title = encodeURIComponent(`EPSU Legon: ${event.title}`);
    const details = encodeURIComponent(`${event.shortDesc}\n\nVenue: ${event.location}\nEvangelical Presbyterian Students' Union - Legon`);
    const location = encodeURIComponent(event.location);
    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&details=${details}&location=${location}`;
  };

  return (
    <div className="space-y-12 sm:space-y-16 pb-16">
      {/* Banner */}
      <section className="bg-gradient-to-r from-[#5A1630] via-[#7A1F3D] to-[#3D0B1C] text-white py-16 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 text-xs font-semibold tracking-wide text-white mb-4 border border-white/20">
            <Calendar className="w-3.5 h-3.5" />
            <span>Campus Gatherings & Programmes</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-4">
            Upcoming Events
          </h1>
          <p className="text-base sm:text-xl text-[#F5E1E8] max-w-2xl mx-auto font-medium">
            Join us as we worship, fellowship, pray, and grow in Christ on Legon campus.
          </p>
        </div>
      </section>

      {/* Category Filter Pills */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                selectedCategory === cat
                  ? 'bg-[#7A1F3D] text-white shadow-md'
                  : 'bg-white text-[#4A3E43] hover:bg-[#FAF4F6] border border-[#F2DEE4]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Special Programmes Notice Banner (shown whenever viewing Special Programmes or All) */}
        {(selectedCategory === 'Special Programmes' || selectedCategory === 'All') && (
          <div className="mb-8 p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-[#FAF4F6] via-[#FBF5F7] to-[#F5EBEF] border border-[#E8CCD5] shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-[#25D366] text-white flex items-center justify-center flex-shrink-0 mt-0.5 shadow-sm">
                <WhatsAppIcon className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#7A1F3D] text-white uppercase tracking-wider">
                    Notice
                  </span>
                  <h4 className="text-sm sm:text-base font-bold text-[#5A1630]">
                    Special Programmes Communication
                  </h4>
                </div>
                <p className="text-xs sm:text-sm text-[#524449] mt-1 leading-relaxed">
                  For all <strong>Special Programmes</strong> (Orientation summits, semester retreats, evangelism blitzes, and all-nights), exact dates, venues, flyers, and transport convergence points <strong>will be communicated on our WhatsApp page</strong>.
                </p>
              </div>
            </div>
            <a
              href={churchInfo.contact.socialLinks.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs font-bold transition-all shadow flex items-center justify-center gap-2 flex-shrink-0"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>Join WhatsApp Page</span>
            </a>
          </div>
        )}

        {/* Events Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredEvents.map((event) => {
            const isSpecial = event.category === 'Special Programmes' || event.isWhatsAppNotice;

            return (
              <div 
                key={event.id}
                className={`rounded-2xl p-6 sm:p-7 border shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between group ${
                  isSpecial ? 'bg-white border-[#E8CCD5]' : 'bg-white border-[#F2DEE4]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                      isSpecial 
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' 
                        : 'bg-[#FAF4F6] text-[#7A1F3D] border border-[#F2DEE4]'
                    }`}>
                      {event.category}
                    </span>

                    {isSpecial ? (
                      <span className="text-xs text-emerald-700 font-bold flex items-center gap-1">
                        <WhatsAppIcon className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Communicated on WhatsApp</span>
                      </span>
                    ) : (
                      <span className="text-xs text-[#7A1F3D] font-bold">
                        {event.highlight}
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-[#5A1630] group-hover:text-[#7A1F3D] transition-colors mb-3 leading-snug">
                    {event.title}
                  </h3>

                  {/* Schedule Details Box */}
                  <div className={`space-y-2.5 mb-5 p-3.5 rounded-xl border text-xs sm:text-sm ${
                    isSpecial 
                      ? 'bg-emerald-50/40 border-emerald-100 text-[#4A3E43]' 
                      : 'bg-[#FAF4F6] border-[#F2DEE4] text-[#4A3E43]'
                  }`}>
                    <div className="flex items-center gap-2.5">
                      <Calendar className={`w-4 h-4 flex-shrink-0 ${isSpecial ? 'text-emerald-700' : 'text-[#7A1F3D]'}`} />
                      <span className="font-bold text-[#1C1518]">
                        {event.date}
                      </span>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <Clock className={`w-4 h-4 flex-shrink-0 ${isSpecial ? 'text-emerald-700' : 'text-[#7A1F3D]'}`} />
                      <span>{event.time}</span>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <MapPin className={`w-4 h-4 flex-shrink-0 mt-0.5 ${isSpecial ? 'text-emerald-700' : 'text-[#7A1F3D]'}`} />
                      <span className="leading-snug">{event.location}</span>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-[#524449] leading-relaxed mb-6">
                    {event.shortDesc}
                  </p>
                </div>

                {/* Card Footer Actions */}
                <div className="pt-4 border-t border-stone-100 flex flex-wrap items-center justify-between gap-3">
                  {isSpecial ? (
                    <a
                      href={churchInfo.contact.socialLinks.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs font-bold transition-all flex items-center gap-1.5 shadow-sm"
                      title="Get updates on WhatsApp"
                    >
                      <WhatsAppIcon className="w-3.5 h-3.5" />
                      <span>Join WhatsApp Page for Updates</span>
                    </a>
                  ) : (
                    <a
                      href={generateGoogleCalendarLink(event)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3.5 py-2 rounded-xl bg-stone-100 hover:bg-[#FAF4F6] text-[#5A1630] text-xs font-bold transition-colors flex items-center gap-1.5 border border-[#F2DEE4]"
                      title="Add to Google Calendar"
                    >
                      <Calendar className="w-3.5 h-3.5 text-[#7A1F3D]" />
                      <span>Add to Calendar</span>
                      <ExternalLink className="w-3 h-3 opacity-60" />
                    </a>
                  )}

                  <button
                    onClick={() => handleShare(event)}
                    className="px-3.5 py-2 rounded-xl text-xs font-semibold text-[#736369] hover:text-[#7A1F3D] hover:bg-stone-50 transition-colors flex items-center gap-1.5"
                  >
                    {copiedId === event.id ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        <span className="text-emerald-600 font-bold">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Share2 className="w-3.5 h-3.5" />
                        <span>Share</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Campus Schedule Summary Card */}
      <section className="max-w-4xl mx-auto px-4">
        <div className="bg-[#FAF4F6] rounded-3xl p-6 sm:p-8 border border-[#F2DEE4] flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center sm:text-left">
            <h4 className="text-lg font-bold text-[#5A1630]">
              Regular Weekly Campus Schedule
            </h4>
            <p className="text-xs sm:text-sm text-[#736369]">
              • <strong>Mondays 8:00 PM:</strong> House of Prayer (Sarbah Field / Athletic Oval)<br />
              • <strong>Thursdays 8:00 PM:</strong> Midweek (SRC Union / Jean Nelson TV Room)<br />
              • <strong>Sundays 10:30 AM:</strong> Sunday Worship (Sarbah Chapel)
            </p>
          </div>
          <button
            onClick={onOpenConnect}
            className="px-6 py-3 rounded-full bg-[#7A1F3D] hover:bg-[#5A1630] text-white text-xs sm:text-sm font-bold shadow-md transition-all flex-shrink-0"
          >
            Connect With Fellowship
          </button>
        </div>
      </section>
    </div>
  );
}
