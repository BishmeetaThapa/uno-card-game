'use client';

import React from 'react';

interface SettingsModalProps {
    onClose: () => void;
    soundEnabled: boolean;
    toggleSound: () => void;
}

const SettingsModal: React.FC<SettingsModalProps> = ({ onClose, soundEnabled, toggleSound }) => {
    return (
        <div className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-center justify-center animate-fadeIn">
            <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-8 rounded-3xl w-full max-w-sm shadow-2xl transform transition-all animate-scaleFade">
                <div className="flex justify-between items-center mb-8">
                    <h2 className="text-2xl font-[900] italic text-white uppercase tracking-widest">Settings</h2>
                    <button onClick={onClose} className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-all">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                    </button>
                </div>

                <div className="space-y-6">
                    {/* Sound Toggle */}
                    <div className="flex justify-between items-center p-4 bg-black/40 rounded-2xl border border-white/5">
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-[#F9D71C] rounded-xl text-black">
                                {soundEnabled ? (
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 5L6 9H2v6h4l5 4V5z"></path><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path></svg>
                                ) : (
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 5L6 9H2v6h4l5 4V5z"></path><line x1="23" y1="9" x2="17" y2="15"></line><line x1="17" y1="9" x2="23" y2="15"></line></svg>
                                )}
                            </div>
                            <span className="text-white font-bold tracking-wider">Sound Effects</span>
                        </div>
                        <button
                            onClick={toggleSound}
                            className={`w-14 h-8 rounded-full p-1 transition-all duration-300 ${soundEnabled ? 'bg-[#F9D71C]' : 'bg-white/20'}`}
                        >
                            <div className={`w-6 h-6 bg-white rounded-full shadow-md transform transition-transform duration-300 ${soundEnabled ? 'translate-x-6' : 'translate-x-0'}`}></div>
                        </button>
                    </div>

                    {/* Difficulty (Placeholder) */}
                    <div className="flex justify-between items-center p-4 bg-black/40 rounded-2xl border border-white/5 opacity-50 cursor-not-allowed">
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-blue-500 rounded-xl text-white">
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path></svg>
                            </div>
                            <span className="text-white font-bold tracking-wider">Difficulty</span>
                        </div>
                        <span className="text-xs font-black bg-white/10 px-2 py-1 rounded text-white/60">Coming Soon</span>
                    </div>
                </div>

                <div className="mt-8 text-center">
                    <p className="text-[10px] text-white/30 font-mono tracking-widest uppercase">Version 1.2.0 • Elite Series</p>
                </div>
            </div>
        </div>
    );
};

export default SettingsModal;
