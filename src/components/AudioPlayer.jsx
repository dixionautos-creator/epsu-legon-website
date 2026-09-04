import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, Volume2, VolumeX, X, SkipBack, SkipForward, Disc3 } from 'lucide-react';

export default function AudioPlayer({ sermon, onClose }) {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying]       = useState(false);
  const [currentTime, setCurrentTime]   = useState(0);
  const [duration, setDuration]         = useState(0);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [isMuted, setIsMuted]           = useState(false);
  const [hasError, setHasError]         = useState(false);

  // When the sermon changes, reset state
  useEffect(() => {
    setCurrentTime(0);
    setDuration(0);
    setIsPlaying(false);
    setHasError(false);
  }, [sermon?.audioUrl]);

  // Sync playback rate with the audio element
  useEffect(() => {
    if (audioRef.current) audioRef.current.playbackRate = playbackRate;
  }, [playbackRate]);

  // Sync mute with the audio element
  useEffect(() => {
    if (audioRef.current) audioRef.current.muted = isMuted;
  }, [isMuted]);

  // Play / pause
  useEffect(() => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.play().catch(() => setIsPlaying(false));
    } else {
      audioRef.current.pause();
    }
  }, [isPlaying]);

  const formatTime = (secs) => {
    if (!secs || isNaN(secs)) return '0:00';
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const toggleRate = () => {
    const rates = [1, 1.25, 1.5, 2];
    setPlaybackRate((r) => rates[(rates.indexOf(r) + 1) % rates.length]);
  };

  const skip = (seconds) => {
    if (!audioRef.current) return;
    audioRef.current.currentTime = Math.max(
      0,
      Math.min(audioRef.current.duration || 0, audioRef.current.currentTime + seconds)
    );
  };

  if (!sermon) return null;

  const hasAudio = Boolean(sermon.audioUrl);

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-[#3D0B1C]/95 backdrop-blur-md border-t border-[#7A1F3D] text-white shadow-2xl transition-all duration-300">
      {/* Hidden native audio element — does the actual work */}
      {hasAudio && (
        <audio
          ref={audioRef}
          src={sermon.audioUrl}
          preload="metadata"
          onLoadedMetadata={() => setDuration(audioRef.current?.duration || 0)}
          onTimeUpdate={() => setCurrentTime(audioRef.current?.currentTime || 0)}
          onEnded={() => { setIsPlaying(false); setCurrentTime(0); }}
          onError={() => { setHasError(true); setIsPlaying(false); }}
          aria-hidden="true"
        />
      )}

      <div className="max-w-6xl mx-auto px-4 py-3 sm:py-4">
        {/* Progress bar */}
        <div className="relative mb-2">
          <input
            type="range"
            min="0"
            max={duration || 1}
            value={currentTime}
            onChange={(e) => {
              const val = Number(e.target.value);
              setCurrentTime(val);
              if (audioRef.current) audioRef.current.currentTime = val;
            }}
            disabled={!hasAudio || hasError}
            className="w-full h-1.5 bg-[#5A1630] rounded-lg appearance-none cursor-pointer accent-white hover:h-2 transition-all disabled:opacity-40"
            aria-label="Sermon audio progress"
          />
          <div className="flex justify-between text-[11px] text-[#EDE4E7]/70 font-mono mt-1">
            <span>{formatTime(currentTime)}</span>
            <span>
              {duration ? formatTime(duration) : sermon.duration ? sermon.duration : '--:--'}
            </span>
          </div>
        </div>

        {/* Error notice */}
        {hasError && (
          <p className="text-xs text-red-400 text-center mb-2 font-medium">
            Audio could not be loaded. Check the audio URL for this sermon.
          </p>
        )}

        {/* No audio URL notice */}
        {!hasAudio && !hasError && (
          <p className="text-xs text-[#E8D5DC]/70 text-center mb-2">
            No audio file is linked to this sermon yet.
          </p>
        )}

        <div className="flex items-center justify-between gap-3 sm:gap-6">
          {/* Sermon info */}
          <div className="flex items-center gap-3 min-w-0 flex-1">
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl overflow-hidden bg-[#5A1630] flex-shrink-0 border border-white/10 hidden xs:block">
              {sermon.image ? (
                <img src={sermon.image} alt={sermon.title} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-white/50">
                  <Disc3 className="w-6 h-6 animate-spin" style={{ animationDuration: '4s' }} />
                </div>
              )}
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="inline-block px-1.5 py-0.5 rounded text-[10px] font-semibold bg-[#7A1F3D] text-white uppercase tracking-wider">
                  Listening
                </span>
                <span className="text-xs text-[#E8D5DC]/70 truncate hidden sm:inline">
                  {sermon.scripture}
                </span>
              </div>
              <h4 className="text-sm sm:text-base font-semibold text-white truncate leading-snug">
                {sermon.title}
              </h4>
              <p className="text-xs text-[#E8D5DC]/80 truncate">
                {sermon.speaker} • <span className="italic">{sermon.date}</span>
              </p>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-2 sm:gap-4 flex-shrink-0">
            {/* Skip back 15s */}
            <button
              onClick={() => skip(-15)}
              title="Skip back 15s"
              disabled={!hasAudio || hasError}
              className="p-2 text-white/70 hover:text-white rounded-full hover:bg-white/10 transition-colors text-xs hidden sm:flex items-center gap-0.5 disabled:opacity-40"
            >
              <SkipBack className="w-4 h-4" />
              <span className="text-[10px]">15s</span>
            </button>

            {/* Play / Pause */}
            <button
              onClick={() => setIsPlaying((p) => !p)}
              disabled={!hasAudio || hasError}
              className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white text-[#5A1630] flex items-center justify-center shadow-lg hover:scale-105 transition-transform disabled:opacity-40"
              aria-label={isPlaying ? 'Pause sermon' : 'Play sermon'}
            >
              {isPlaying
                ? <Pause className="w-5 h-5 fill-[#5A1630]" />
                : <Play className="w-5 h-5 fill-[#5A1630] ml-0.5" />}
            </button>

            {/* Skip forward 30s */}
            <button
              onClick={() => skip(30)}
              title="Skip forward 30s"
              disabled={!hasAudio || hasError}
              className="p-2 text-white/70 hover:text-white rounded-full hover:bg-white/10 transition-colors text-xs hidden sm:flex items-center gap-0.5 disabled:opacity-40"
            >
              <span className="text-[10px]">30s</span>
              <SkipForward className="w-4 h-4" />
            </button>

            {/* Playback speed */}
            <button
              onClick={toggleRate}
              disabled={!hasAudio || hasError}
              className="px-2 py-1 rounded text-xs font-mono font-bold bg-[#5A1630] hover:bg-[#7A1F3D] text-white border border-white/20 transition-colors disabled:opacity-40"
              title="Playback speed"
            >
              {playbackRate}x
            </button>

            {/* Mute */}
            <button
              onClick={() => setIsMuted((m) => !m)}
              disabled={!hasAudio || hasError}
              className="p-2 text-white/70 hover:text-white rounded-full hover:bg-white/10 transition-colors hidden md:block disabled:opacity-40"
              aria-label={isMuted ? 'Unmute' : 'Mute'}
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>

            {/* Close */}
            <button
              onClick={onClose}
              className="p-2 text-white/60 hover:text-white rounded-full hover:bg-white/10 transition-colors ml-1"
              aria-label="Close audio player"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
