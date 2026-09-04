import React, { useState } from 'react';
import { Play, Volume2, Search, BookOpen, Calendar, Clock, User, Filter, Disc3 } from 'lucide-react';
import { sermons as staticSermons } from '../data/churchData';
import { useLiveContent } from '../lib/api';

export default function SermonsPage({ onWatchSermon, onListenSermon }) {
  const { items: sermons } = useLiveContent('sermons');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSeries, setSelectedSeries] = useState('All');

  const seriesList = ['All', ...Array.from(new Set(sermons.map((s) => s.series).filter(Boolean)))];
  const featured = sermons[0] || staticSermons[0];

  const filteredSermons = sermons.filter((s) => {
    const matchesSearch = 
      (s.title || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (s.speaker || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (s.scripture || '').toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSeries = selectedSeries === 'All' || s.series === selectedSeries;
    return matchesSearch && matchesSeries;
  });

  return (
    <div className="space-y-12 sm:space-y-16 pb-16">
      {/* Banner */}
      <section className="bg-gradient-to-r from-[#5A1630] via-[#7A1F3D] to-[#3D0B1C] text-white py-16 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 text-xs font-semibold tracking-wide text-white mb-4 border border-white/20">
            <BookOpen className="w-3.5 h-3.5" />
            <span>The Spoken Word</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-4">
            Sermon Library
          </h1>
          <p className="text-base sm:text-xl text-[#F5E1E8] max-w-2xl mx-auto font-medium">
            Biblical messages aimed at equipping university students to live faithfully in Christ.
          </p>
        </div>
      </section>

      {/* Featured Sermon */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl border border-[#F2DEE4] overflow-hidden shadow-lg">
          <div className="grid grid-cols-1 md:grid-cols-12">
            <div className="md:col-span-5 relative min-h-[260px] sm:min-h-[340px] bg-black">
              <img 
                src={featured.image} 
                alt={featured.title} 
                className="w-full h-full object-cover opacity-85"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute inset-0 flex items-center justify-center">
                <button
                  onClick={() => onWatchSermon(featured)}
                  className="w-16 h-16 rounded-full bg-[#7A1F3D] hover:bg-[#96294D] text-white flex items-center justify-center shadow-xl hover:scale-105 transition-transform"
                  aria-label="Play featured sermon"
                >
                  <Play className="w-7 h-7 fill-white ml-1" />
                </button>
              </div>
              <div className="absolute top-4 left-4">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#7A1F3D] text-white">
                  Featured Message
                </span>
              </div>
            </div>

            <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold text-[#7A1F3D] uppercase tracking-wider">
                  {featured.series} • {featured.date}
                </span>
                <h3 className="text-xl sm:text-3xl font-extrabold text-[#5A1630] mt-2 mb-2 leading-tight">
                  {featured.title}
                </h3>
                <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-[#736369] mb-4">
                  <span className="font-semibold text-[#1C1518]">{featured.speaker}</span>
                  <span>•</span>
                  <span className="font-mono text-[#7A1F3D] font-bold">{featured.scripture}</span>
                  <span>•</span>
                  <span>{featured.duration}</span>
                </div>
                <p className="text-xs sm:text-sm text-[#4A3E43] leading-relaxed mb-6">
                  {featured.description}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-stone-100">
                <button
                  onClick={() => onWatchSermon(featured)}
                  className="px-5 py-2.5 rounded-full bg-[#7A1F3D] hover:bg-[#5A1630] text-white text-xs sm:text-sm font-bold shadow transition-all flex items-center gap-2"
                >
                  <Play className="w-4 h-4 fill-white" />
                  <span>Watch</span>
                </button>
                <button
                  onClick={() => onListenSermon(featured)}
                  className="px-5 py-2.5 rounded-full bg-[#FAF4F6] hover:bg-[#F2DEE4] text-[#5A1630] text-xs sm:text-sm font-bold border border-[#F2DEE4] transition-colors flex items-center gap-2"
                >
                  <Volume2 className="w-4 h-4 text-[#7A1F3D]" />
                  <span>Listen</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter and Search Bar */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-[#F2DEE4] shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Search */}
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by title, speaker, or scripture..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-xs sm:text-sm rounded-xl border border-[#EDE5E8] focus:border-[#7A1F3D] focus:ring-1 focus:ring-[#7A1F3D] outline-none"
            />
          </div>

          {/* Series filter — scrollable on mobile */}
          <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto pb-1 md:pb-0 md:flex-wrap">
            <span className="text-xs text-[#736369] font-medium hidden sm:inline flex-shrink-0">Series:</span>
            {seriesList.map((ser) => (
              <button
                key={ser}
                onClick={() => setSelectedSeries(ser)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors flex-shrink-0 ${
                  selectedSeries === ser
                    ? 'bg-[#7A1F3D] text-white'
                    : 'bg-[#FAF4F6] text-[#4A3E43] hover:bg-[#F2DEE4]'
                }`}
              >
                {ser}
              </button>
            ))}
          </div>
        </div>

        {/* Sermon Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          {filteredSermons.map((sermon) => (
            <div 
              key={sermon.id}
              className="bg-white rounded-2xl overflow-hidden border border-[#F2DEE4] shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Thumbnail */}
                <div className="relative aspect-video bg-stone-900 overflow-hidden">
                  <img 
                    src={sermon.image} 
                    alt={sermon.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  
                  <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-xs text-white/90">
                    <span className="px-2 py-0.5 rounded bg-[#7A1F3D] text-[10px] font-bold">
                      {sermon.series}
                    </span>
                    <span className="text-[11px] font-mono">{sermon.duration}</span>
                  </div>
                </div>

                {/* Details */}
                <div className="p-5">
                  <div className="flex items-center gap-1.5 text-xs text-[#736369] mb-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#7A1F3D]" />
                    <span>{sermon.date}</span>
                    <span className="mx-1">•</span>
                    <span className="font-mono text-[#7A1F3D]">{sermon.scripture}</span>
                  </div>

                  <h4 className="text-base sm:text-lg font-bold text-[#5A1630] group-hover:text-[#7A1F3D] transition-colors mb-1.5 leading-snug line-clamp-2">
                    {sermon.title}
                  </h4>

                  <p className="text-xs text-[#524449] font-medium mb-3">
                    By {sermon.speaker} {sermon.role && <span className="text-[#736369]">({sermon.role})</span>}
                  </p>

                  <p className="text-xs text-[#736369] leading-relaxed line-clamp-3">
                    {sermon.description}
                  </p>
                </div>
              </div>

              {/* Card Actions: Watch & Listen */}
              <div className="p-5 pt-0 flex items-center gap-2">
                <button
                  onClick={() => onWatchSermon(sermon)}
                  className="flex-1 py-2 rounded-xl bg-[#7A1F3D] hover:bg-[#5A1630] text-white text-xs font-bold transition-colors flex items-center justify-center gap-1.5 shadow-sm"
                >
                  <Play className="w-3.5 h-3.5 fill-white" />
                  <span>Watch</span>
                </button>

                <button
                  onClick={() => onListenSermon(sermon)}
                  className="flex-1 py-2 rounded-xl bg-[#FAF4F6] hover:bg-[#F2DEE4] text-[#5A1630] text-xs font-bold border border-[#F2DEE4] transition-colors flex items-center justify-center gap-1.5"
                >
                  <Volume2 className="w-3.5 h-3.5 text-[#7A1F3D]" />
                  <span>Listen</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredSermons.length === 0 && (
          <div className="text-center py-12 bg-white rounded-2xl border border-[#F2DEE4] p-8">
            <p className="text-sm font-semibold text-[#5A1630]">No sermons found matching your filter.</p>
            <button
              onClick={() => { setSearchQuery(''); setSelectedSeries('All'); }}
              className="mt-3 text-xs font-bold text-[#7A1F3D] underline"
            >
              Reset Filters
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
