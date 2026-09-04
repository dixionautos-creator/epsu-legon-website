import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import MinistriesPage from './pages/MinistriesPage';
import EventsPage from './pages/EventsPage';
import SermonsPage from './pages/SermonsPage';
import GalleryPage from './pages/GalleryPage';
import ContactPage from './pages/ContactPage';

import GetConnectedModal from './components/GetConnectedModal';
import MinistryModal from './components/MinistryModal';
import VideoModal from './components/VideoModal';
import AudioPlayer from './components/AudioPlayer';
import LightboxModal from './components/LightboxModal';
import { galleryItems } from './data/churchData';

export default function App() {
  const [activePage, setActivePage] = useState('home');
  const [isConnectOpen, setIsConnectOpen] = useState(false);
  const [selectedMinistry, setSelectedMinistry] = useState(null);
  const [videoSermon, setVideoSermon] = useState(null);
  const [audioSermon, setAudioSermon] = useState(null);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  // Hash routing synchronization
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '').toLowerCase();
      if (['home', 'about', 'ministries', 'events', 'sermons', 'gallery', 'contact'].includes(hash)) {
        setActivePage(hash);
      }
    };

    if (window.location.hash) {
      handleHashChange();
    }

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handlePageChange = (pageId) => {
    setActivePage(pageId);
    window.location.hash = pageId === 'home' ? '' : pageId;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FDFBFB] text-[#1C1518] selection:bg-[#7A1F3D] selection:text-white font-sans antialiased">
      {/* Top Navbar */}
      <Navbar 
        activePage={activePage} 
        setActivePage={handlePageChange} 
        onOpenConnect={() => setIsConnectOpen(true)} 
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {activePage === 'home' && (
          <HomePage 
            setActivePage={handlePageChange}
            onOpenConnect={() => setIsConnectOpen(true)}
            onSelectMinistry={(m) => setSelectedMinistry(m)}
            onWatchSermon={(s) => setVideoSermon(s)}
            onListenSermon={(s) => setAudioSermon(s)}
            onOpenLightbox={(idx) => setLightboxIndex(idx)}
          />
        )}

        {activePage === 'about' && (
          <AboutPage 
            onOpenConnect={() => setIsConnectOpen(true)} 
          />
        )}

        {activePage === 'ministries' && (
          <MinistriesPage 
            onSelectMinistry={(m) => setSelectedMinistry(m)}
            onOpenConnect={() => setIsConnectOpen(true)}
          />
        )}

        {activePage === 'events' && (
          <EventsPage 
            onOpenConnect={() => setIsConnectOpen(true)} 
          />
        )}

        {activePage === 'sermons' && (
          <SermonsPage 
            onWatchSermon={(s) => setVideoSermon(s)}
            onListenSermon={(s) => setAudioSermon(s)}
          />
        )}

        {activePage === 'gallery' && (
          <GalleryPage 
            onOpenLightbox={(idx) => setLightboxIndex(idx)}
          />
        )}

        {activePage === 'contact' && (
          <ContactPage />
        )}
      </main>

      {/* Footer */}
      <Footer 
        setActivePage={handlePageChange}
        onOpenConnect={() => setIsConnectOpen(true)}
      />

      {/* Modals & Persistent Audio Player */}
      <GetConnectedModal 
        isOpen={isConnectOpen} 
        onClose={() => setIsConnectOpen(false)} 
      />

      <MinistryModal 
        ministry={selectedMinistry} 
        onClose={() => setSelectedMinistry(null)} 
      />

      <VideoModal 
        sermon={videoSermon} 
        onClose={() => setVideoSermon(null)}
        onListenInstead={(s) => setAudioSermon(s)}
      />

      <LightboxModal 
        images={galleryItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onIndexChange={(idx) => setLightboxIndex(idx)}
      />

      {audioSermon && (
        <AudioPlayer 
          sermon={audioSermon} 
          onClose={() => setAudioSermon(null)} 
        />
      )}
    </div>
  );
}
