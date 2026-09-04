import React, { useState, useEffect } from 'react';
import { X, Play, Share2, Calendar, User, BookOpen, Clock } from 'lucide-react';

// ---------------------------------------------------------------------------
// Helper – turn a plain YouTube or Vimeo URL into an embeddable src
// Supported formats:
//   https://youtu.be/VIDEO_ID
//   https://www.youtube.com/watch?v=VIDEO_ID
//   https://www.youtube.com/live/VIDEO_ID
//   https://vimeo.com/VIDEO_ID
// Returns null if the URL is not recognisable.
// ---------------------------------------------------------------------------
function getEmbedUrl(url) {
  if (!url) return null;

  // YouTube short-link  youtu.be/ID
  const ytShort = url.match(/youtu\.be\/([^?&#]+)/);
  if (ytShort) return `https://www.youtube-nocookie.com/embed/${ytShort[1]}?autoplay=1&rel=0`;

  // YouTube standard  youtube.com/watch?v=ID  or  youtube.com/live/ID
  const ytWatch = url.match(/youtube\.com\/(?:watch\?v=|live\/)([^?&#/]+)/);
  if (ytWatch) return `https://www.youtube-nocookie.com/embed/${ytWatch[1]}?autoplay=1&rel=0`;

  // Vimeo  vimeo.com/ID
  const vimeo = url.match(/vimeo\.com\/(\d+)/);
  if (vimeo) return `https://player.vimeo.com/video/${vimeo[1]}?autoplay=1`;

  return null;
}

export default function VideoModal({ sermon, onClose, onListenInstead }) {
  const [playing, setPlaying] = useState(false);

  // Reset play state whenever a different sermon is opened
  useEffect(() => {
    setPlaying(false);
  }, [sermon?.id]);

  // Guard after hooks
  if (!sermon) return null;

  const embedUrl = getEmbedUrl(sermon.videoUrl);
  const showIframe = playing && embedUrl;

  const handlePlay = () => {
    if (embedUrl) {
      setPlaying(true);
    } else {
      // No video URL configured — inform the admin gracefully
      alert(
        'No video URL is linked to this sermon yet.\n\n' +
        'To add one, open the Admin Panel → Sermons → Edit, and paste a YouTube or Vimeo link into the Video URL field.'
      );
    }
  };

  const handleClose = () => {
    setPlaying(false);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in"
      onClick={handleClose}
    >
      <div
        className="bg-[#1C1518] text-white w-full max-w-3xl rounded-2xl overflow-hidden shadow-2xl border border-white/10 relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-black/60 hover:bg-black/90 text-white flex items-center justify-center transition-colors border border-white/20"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Video area */}
        <div className="relative aspect-video w-full bg-black overflow-hidden">
          {showIframe ? (
            /* ── Real embed ── */
            <iframe
              src={embedUrl}
              title={sermon.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="absolute inset-0 w-full h-full border-0"
            />
          ) : (
            /* ── Thumbnail / play-button overlay ── */
            <>
              <img
                src={sermon.image || '/images/latest-sermon.jpg'}
                alt={sermon.title}
                className="w-full h-full object-cover opacity-70"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                <button
                  onClick={handlePlay}
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#7A1F3D] hover:bg-[#96294D] text-white flex items-center justify-center shadow-xl hover:scale-105 transition-all group"
                  aria-label="Play video"
                >
                  <Play className="w-8 h-8 fill-white ml-1 group-hover:scale-110 transition-transform" />
                </button>
                {!embedUrl && (
                  <p className="mt-4 text-xs text-white/60 max-w-xs">
                    No video URL linked yet. Add a YouTube or Vimeo link via the Admin Panel.
                  </p>
                )}
                <span className="mt-4 px-3 py-1 bg-black/70 backdrop-blur-sm rounded-full text-xs text-white/90 font-medium border border-white/20">
                  Campus Service Recording • {sermon.duration}
                </span>
              </div>

              <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-white/70">
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  EPSU Legon Media Archives
                </span>
                <span>HD 1080p</span>
              </div>
            </>
          )}
        </div>

        {/* Sermon details */}
        <div className="p-6 sm:p-7 space-y-4 max-h-[45vh] overflow-y-auto">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-[#7A1F3D] text-white">
              {sermon.series || 'Sunday Service'}
            </span>
            <span className="text-xs text-white/60 flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              {sermon.date}
            </span>
            <span className="text-xs text-white/60 flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {sermon.duration}
            </span>
          </div>

          <div>
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-2 leading-tight">
              {sermon.title}
            </h3>
            <div className="flex items-center gap-2 text-sm text-[#E8D5DC]">
              <User className="w-4 h-4 text-[#C46887]" />
              <span className="font-semibold text-white">{sermon.speaker}</span>
              {sermon.role && <span className="text-white/60">({sermon.role})</span>}
            </div>
            {sermon.scripture && (
              <div className="flex items-center gap-2 text-sm text-[#E8D5DC] mt-1">
                <BookOpen className="w-4 h-4 text-[#C46887]" />
                <span className="font-mono text-white/90">{sermon.scripture}</span>
              </div>
            )}
          </div>

          <p className="text-sm text-white/80 leading-relaxed">{sermon.description}</p>

          {sermon.keyPoints && sermon.keyPoints.length > 0 && (
            <div className="pt-2 border-t border-white/10">
              <h5 className="text-xs font-bold uppercase tracking-wider text-[#C46887] mb-2">
                Key Campus Insights
              </h5>
              <ul className="space-y-1.5 text-xs sm:text-sm text-white/75">
                {sermon.keyPoints.map((pt, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-[#C46887] font-bold">•</span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="pt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/10">
            <button
              onClick={() => { handleClose(); if (onListenInstead) onListenInstead(sermon); }}
              className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-colors"
            >
              Switch to Audio Player
            </button>
            <button
              onClick={() => {
                navigator.clipboard?.writeText?.(window.location.href);
                alert('Sermon link copied to clipboard!');
              }}
              className="flex items-center gap-1.5 text-xs text-white/70 hover:text-white transition-colors"
            >
              <Share2 className="w-4 h-4" />
              Share Sermon
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
