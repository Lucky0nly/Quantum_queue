"use client";
import React, { useState } from 'react';
import LinkedListVisualizer from '../components/LinkedListVisualizer';

export default function Home() {
  const [activeTab, setActiveTab] = useState<'sll' | 'dll' | 'cll'>('sll');

  return (
    <main className="flex min-h-screen flex-col items-center p-4 bg-black text-white selection:bg-neon-pink selection:text-white">
      <header className="w-full max-w-6xl flex justify-between items-center py-8 border-b border-gray-800 mb-8">
        <h1 className="text-4xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-purple">
          DS SIMULATOR
        </h1>
        <div className="flex gap-4">
          {['sll', 'dll', 'cll'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              className={`
                px-6 py-2 rounded-full font-bold transition-all duration-300
                ${activeTab === tab
                  ? 'bg-neon-blue text-black shadow-[0_0_15px_#00f3ff]'
                  : 'bg-gray-900 text-gray-400 hover:text-white hover:bg-gray-800'
                }
              `}
            >
              {tab.toUpperCase()}
            </button>
          ))}
        </div>
      </header>

      <div className="w-full max-w-6xl">
        <LinkedListVisualizer type={activeTab} />
      </div>
    </main>
  );
}
