import React, { useState } from 'react';
import { useWallet } from '../context/WalletContext';
import { Apple, CheckCircle2 } from 'lucide-react';

export const DownloadCTA = () => {
  const { addToast } = useWallet();
  const [phoneNumber, setPhoneNumber] = useState('');
  const [sentSMS, setSentSMS] = useState(false);

  const handleSendLink = (e) => {
    e.preventDefault();

    if (!phoneNumber || phoneNumber.length < 7) {
      addToast('Please enter a valid phone number.', 'error');
      return;
    }

    setSentSMS(true);
    addToast('SMS download link sent successfully (Simulated)!', 'success');
  };

  const handleAppRedirect = () => {
    window.open('https://www.instacoinxpay.com/getstarted', '_blank');
  };

  return (
    <section className="py-28 max-w-7xl mx-auto px-4 md:px-8 relative">
      <div className="absolute bottom-1/4 left-1/2 -translate-x-1/2 w-[380px] h-[380px] radial-glow-primary opacity-20 pointer-events-none -z-10" />

      <div className="glass-panel rounded-3xl p-8 md:p-14 border border-white/10 hover:border-white/15 transition-all text-center max-w-5xl mx-auto overflow-hidden relative">
        <div className="absolute -top-24 left-1/4 w-48 h-48 bg-brand-primary/10 rounded-full blur-[80px]" />
        <div className="absolute -bottom-24 right-1/4 w-48 h-48 bg-brand-secondary/10 rounded-full blur-[80px]" />

        <div className="relative space-y-6">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-brand-secondary">
            MOBILE COMPATIBILITY
          </span>

          <h2 className="font-display font-black text-4xl md:text-6xl text-white tracking-widest leading-none">
            Download Now & Start Earning
          </h2>

          <p className="font-sans text-slate-300 text-sm md:text-base max-w-lg mx-auto leading-relaxed">
            Get instant price alerts, speed up spins with widget shortcuts, and enjoy contactless payments with the mobile app.
          </p>

          {/* Download Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-center pt-8">
            
            {/* App Store Button */}
            <button
              onClick={handleAppRedirect}
              className="w-full sm:w-auto min-w-[220px] bg-white border border-black hover:bg-gray-100 text-black rounded-2xl py-3.5 px-6 flex items-center gap-3 text-left transition-all hover:scale-105 duration-200 cursor-pointer"
            >
              <Apple className="w-8 h-8 text-black" />
              <div>
                <span className="block font-mono text-[9px] uppercase text-gray-500 tracking-wider font-semibold">
                  DOWNLOAD ON
                </span>
                <span className="block font-sans text-lg font-bold">
                  App Store
                </span>
              </div>
            </button>

            {/* Google Play Button */}
            <button
              onClick={handleAppRedirect}
              className="w-full sm:w-auto min-w-[220px] bg-white border border-black hover:bg-gray-100 text-black rounded-2xl py-3.5 px-6 flex items-center gap-3 text-left transition-all hover:scale-105 duration-200 cursor-pointer"
            >
              <svg
                className="w-8 h-8 text-black"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M3.609 1.814L13.792 12L3.609 22.186C3.234 22.561 3 22.25 3 21.688V2.312C3 1.75 3.234 1.439 3.609 1.814Z"
                  fill="currentColor"
                />
                <path
                  d="M20.391 10.375L16.297 8.016L13.793 12L16.297 15.984L20.391 13.625C21.141 13.203 21.141 12.797 20.391 12.375Z"
                  fill="currentColor"
                  fillOpacity="0.8"
                />
                <path
                  d="M13.793 12L3.609 1.814C3.891 1.531 4.391 1.609 4.828 1.859L16.297 8.016L13.793 12Z"
                  fill="currentColor"
                  fillOpacity="0.9"
                />
                <path
                  d="M13.793 12L16.297 15.984L4.828 22.141C4.391 22.391 3.891 22.469 3.609 22.186L13.793 12Z"
                  fill="currentColor"
                  fillOpacity="0.6"
                />
              </svg>

              <div>
                <span className="block font-mono text-[9px] uppercase text-gray-500 tracking-wider font-semibold">
                  ANDROID APP ON
                </span>
                <span className="block font-sans text-lg font-bold">
                  Google Play
                </span>
              </div>
            </button>
          </div>

          {/* SMS Link Form */}
          <div className="max-w-md mx-auto pt-8">
            {sentSMS ? (
              <div className="p-4 rounded-xl border border-brand-primary/20 bg-brand-primary/5 text-xs text-brand-primary font-mono flex items-center justify-center gap-2 animate-in fade-in">
                <CheckCircle2 className="w-4 h-4" />
                Download Link Sent to {phoneNumber}! Check your messages.
              </div>
            ) : (
              <form onSubmit={handleSendLink} className="flex gap-2">
                <input
                  type="text"
                  required
                  placeholder="Enter Mobile (+1 555-0199)"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  className="flex-1 bg-brand-background border border-white/10 rounded-xl py-3 px-4 text-xs text-white focus:outline-none focus:border-brand-primary font-mono"
                />
                <button
                  type="submit"
                  className="px-6 py-3 rounded-xl bg-brand-primary text-brand-background font-bold text-xs hover:brightness-105 transition-colors cursor-pointer"
                >
                  Text Link
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};