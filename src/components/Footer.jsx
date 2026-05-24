import React from 'react';
import { useWallet } from '../context/WalletContext';
import instacoinLogo from '../assets/instacoinLogo.png';

export const Footer = () => {
  const { addToast } = useWallet();

  const handleLinkClick = (name) => {
    addToast(`${name} section loaded (Sandbox Portal).`, 'info');
  };

  return (
    <footer className="bg-[#0b2c5d] border-t border-white/10 pt-16 pb-12 px-4 md:px-8 relative overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col items-center text-center space-y-10 relative">
        
        {/* Logo */}
        <div className="space-y-4">
          <div className="flex items-center justify-center">
            <img
              src={instacoinLogo}
              alt="InstaCoinXPay"
              className="h-21 w-auto object-contain transition-transform duration-200 hover:scale-105"
            />
          </div>
        </div>

        {/* Copyright */}
        <div className="text-[10px] font-mono text-white/70 uppercase tracking-widest leading-relaxed">
          © 2026 instacoinxpay ARCHITECTURE. ALL RIGHTS RESERVED.
        </div>

        {/* Download Button */}
        <div className="w-full max-w-4xl pt-6">
          <button
            onClick={() =>
              window.location.href =
                'https://www.instacoinxpay.com/getstarted'
            }
            className="w-full py-4 rounded-xl font-display font-black text-xs uppercase tracking-widest bg-brand-primary text-white transition-all shadow-md hover:shadow-lg hover:brightness-105 cursor-pointer"
          >
            DOWNLOAD APP NOW
          </button>
        </div>
      </div>
    </footer>
  );
};