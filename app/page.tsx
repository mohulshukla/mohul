'use client';

import React, { useState, useEffect } from 'react';

interface App {
  id: string;
  name: string;
  icon: string;
  color: string;
  isOpen: boolean;
}

export default function Home() {
  const [apps, setApps] = useState<App[]>([
    { id: 'world', name: 'World', icon: '🌍', color: 'bg-purple-500', isOpen: false },
    { id: 'photos', name: 'Photos', icon: '🌸', color: 'bg-pink-400', isOpen: false },
    { id: 'notes', name: 'Notes', icon: '📝', color: 'bg-yellow-500', isOpen: false },
    { id: 'contacts', name: 'Contacts', icon: '👤', color: 'bg-gray-500', isOpen: false },
    { id: 'experience', name: 'Experience', icon: '💼', color: 'bg-blue-500', isOpen: false },
    { id: 'selfiestory', name: 'SelfieStory', icon: '😊', color: 'bg-blue-400', isOpen: false },
    { id: 'projects', name: 'Projects', icon: '📱', color: 'bg-blue-600', isOpen: false },
    { id: 'linkedin', name: 'LinkedIn', icon: '💼', color: 'bg-blue-700', isOpen: false },
    { id: 'instagram', name: 'Instagram', icon: '📸', color: 'bg-gradient-to-r from-pink-500 to-orange-500', isOpen: false },
    { id: 'x', name: 'X', icon: '𝕏', color: 'bg-black', isOpen: false },
    { id: 'github', name: 'GitHub', icon: '🐙', color: 'bg-gray-800', isOpen: false },
  ]);

  const [inputText, setInputText] = useState<{ [key: string]: string }>({});

  const openApp = (appId: string) => {
    setApps(apps.map(app => 
      app.id === appId ? { ...app, isOpen: true } : app
    ));
  };

  const closeApp = (appId: string) => {
    setApps(apps.map(app => 
      app.id === appId ? { ...app, isOpen: false } : app
    ));
  };

  const handleInputChange = (appId: string, value: string) => {
    setInputText(prev => ({
      ...prev,
      [appId]: value
    }));
  };

  const getActiveApp = () => apps.find(app => app.isOpen);

  const handleHomeIndicatorClick = () => {
    // Close any open app
    setApps(apps.map(app => ({ ...app, isOpen: false })));
  };

  // Custom cursor functionality
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const iphoneContainer = document.querySelector('.group');
      if (iphoneContainer) {
        const rect = iphoneContainer.getBoundingClientRect();
        const isOverIphone = e.clientX >= rect.left && e.clientX <= rect.right && 
                           e.clientY >= rect.top && e.clientY <= rect.bottom;
        
        document.documentElement.style.setProperty('--mouse-x', `${e.clientX}px`);
        document.documentElement.style.setProperty('--mouse-y', `${e.clientY}px`);
        document.documentElement.style.setProperty('--cursor-visible', isOverIphone ? 'block' : 'none');
      }
    };

    document.addEventListener('mousemove', handleMouseMove);
    return () => document.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <>
      <style jsx global>{`
        .iphone-container:hover {
          cursor: none !important;
        }
        .iphone-container:hover * {
          cursor: none !important;
        }
      `}</style>
      <div className="min-h-screen bg-gradient-to-br from-blue-100 via-purple-50 to-pink-100 flex items-center justify-center p-4">
      {/* iPhone Container */}
      <div className="relative group iphone-container">
        <div 
          className="fixed w-5 h-5 bg-white rounded-full pointer-events-none z-50 shadow-lg border border-gray-200"
          style={{
            left: 'var(--mouse-x, 0px)',
            top: 'var(--mouse-y, 0px)',
            transform: 'translate(-50%, -50%)',
            display: 'var(--cursor-visible, none)'
          }}
        ></div>
        {/* iPhone Frame - iPhone 15 Pro style */}
        <div className="w-96 h-[800px] bg-black rounded-[4rem] p-3 shadow-2xl">
          {/* Screen */}
          <div className="w-full h-full bg-gradient-to-b from-blue-400 via-blue-300 to-blue-200 rounded-[3.5rem] overflow-hidden relative">
            {/* Dynamic Island */}
            <div className="absolute top-3 left-1/2 transform -translate-x-1/2 w-32 h-8 bg-black rounded-full z-30 flex items-center justify-center">
              <div className="w-24 h-4 bg-black rounded-full"></div>
            </div>

            {/* Status Bar */}
            <div className="absolute top-0 left-0 right-0 h-12 bg-transparent z-20 flex justify-between items-center px-8 pt-4 text-white text-sm font-medium">
              <span>02:53</span>
              <div className="flex items-center space-x-1">
                <span>📶</span>
                <span>📶</span>
                <span>📶</span>
                <span>📶</span>
                <span>🔋</span>
              </div>
            </div>

            {/* Home Screen */}
            {!getActiveApp() && (
              <div className="pt-16 pb-24 h-full flex flex-col">
                {/* App Grid - Main Screen */}
                <div className="flex-1 grid grid-cols-4 gap-6 p-8">
                  {apps.slice(0, 8).map((app) => (
                    <button
                      key={app.id}
                      onClick={() => openApp(app.id)}
                      className="flex flex-col items-center space-y-3 group"
                    >
                      <div className={`w-16 h-16 ${app.color} rounded-2xl flex items-center justify-center text-2xl shadow-lg group-hover:scale-110 transition-transform duration-200`}>
                        {app.icon}
                      </div>
                      <span className="text-white text-xs font-medium text-center leading-tight drop-shadow-lg">
                        {app.name}
                      </span>
                    </button>
                  ))}
                </div>

                {/* Dock */}
                <div className="h-24 bg-black/20 backdrop-blur-xl rounded-3xl mx-6 mb-6 flex items-center justify-center space-x-10">
                  {apps.slice(8, 12).map((app) => (
                    <button
                      key={app.id}
                      onClick={() => openApp(app.id)}
                      className="flex flex-col items-center space-y-2 group"
                    >
                      <div className={`w-14 h-14 ${app.color} rounded-2xl flex items-center justify-center text-xl shadow-lg group-hover:scale-110 transition-transform duration-200`}>
                        {app.icon}
                      </div>
                      <span className="text-white text-xs font-medium text-center leading-tight drop-shadow-lg">
                        {app.name}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* App Windows */}
            {apps.map((app) => app.isOpen && (
              <div
                key={app.id}
                className="absolute inset-0 bg-white z-30 flex flex-col"
              >
                {/* App Header */}
                <div className={`${app.color} text-white px-6 py-4 flex items-center justify-between`}>
                  <div className="flex items-center space-x-4">
                    <button
                      onClick={() => closeApp(app.id)}
                      className="text-white text-xl font-semibold"
                    >
                      ←
                    </button>
                    <span className="font-semibold text-lg">{app.name}</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="text-sm">•••</span>
                  </div>
                </div>

                {/* App Content */}
                <div className="flex-1 p-6">
                  <div className="bg-gray-50 rounded-xl p-6 h-full">
                    <textarea
                      value={inputText[app.id] || ''}
                      onChange={(e) => handleInputChange(app.id, e.target.value)}
                      placeholder={`Type something in ${app.name}...`}
                      className="w-full h-full bg-transparent border-none outline-none resize-none text-gray-800 placeholder-gray-500 text-lg"
                      style={{ minHeight: '500px' }}
                    />
                  </div>
                </div>
              </div>
            ))}

            {/* Home Indicator */}
            <div 
              className="absolute bottom-6 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-white rounded-full cursor-pointer hover:bg-gray-200 transition-colors"
              onClick={handleHomeIndicatorClick}
            ></div>
          </div>
        </div>

        {/* Camera Button */}
        <div className="absolute top-1/2 -right-2 transform -translate-y-1/2 w-1 h-16 bg-gray-300 rounded-full"></div>
        
        {/* Volume Buttons */}
        <div className="absolute top-1/3 -left-2 w-1 h-8 bg-gray-300 rounded-full"></div>
        <div className="absolute top-1/2 -left-2 w-1 h-8 bg-gray-300 rounded-full"></div>
      </div>
    </div>
    </>
  );
}
