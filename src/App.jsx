import React, { useState } from 'react';
import { WalletProvider, useWallet } from './context/WalletContext';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { RewardsCampaign } from './components/RewardsCampaign';
import { SpinWheel } from './components/SpinWheel';
import { WithdrawalOffRamp } from './components/WithdrawalOffRamp';
import { InviteSystem } from './components/InviteSystem';
import { LiveTicker } from './components/LiveTicker';
import { DownloadCTA } from './components/DownloadCTA';
import { Footer } from './components/Footer';
import { Smartphone, X, Download, Loader2 } from 'lucide-react';

function AppContent() {
  const { state, toasts, removeToast, addToast } = useWallet();
  const [downloadModalOpen, setDownloadModalOpen] = useState(false);
  const [withdrawModalOpen, setWithdrawModalOpen] = useState(false);
  const [downloadProgress, setDownloadProgress] = useState(null);

  const handleClaimScroll = () => {
    const el = document.getElementById('campaign');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSimulateDownload = () => {
    if (downloadProgress !== null) return;
    setDownloadProgress(0);
    const interval = setInterval(() => {
      setDownloadProgress((prev) => {
        if (prev === null) {
          clearInterval(interval);
          return null;
        }
        if (prev >= 100) {
          clearInterval(interval);
          addToast('Neon Vault iOS/Android App simulation installed successfully!', 'success');
          setTimeout(() => {
            setDownloadProgress(null);
            setDownloadModalOpen(false);
          }, 800);
          return 100;
        }
        return prev + 10;
      });
    }, 150);
  };

  return (
    <div className="bg-white min-h-screen text-gray-900 flex flex-col relative selection:bg-brand-primary/30">
      <Header
        onOpenDownloadModal={() => setDownloadModalOpen(true)}
        onOpenWithdrawModal={() => setWithdrawModalOpen(true)}
      />

      <main className="flex-1 w-full relative z-10">
        <Hero onOpenDownloadModal={() => setDownloadModalOpen(true)} onClaimScroll={handleClaimScroll} />
        <RewardsCampaign />
        <SpinWheel />
        <WithdrawalOffRamp isOpenModal={withdrawModalOpen} onCloseModal={() => setWithdrawModalOpen(false)} />
        <InviteSystem />
        <LiveTicker />
        <DownloadCTA onOpenModal={() => setDownloadModalOpen(true)} />
      </main>

      <Footer onOpenDownloadModal={() => setDownloadModalOpen(true)} />

      {/* Toast notifications - light theme version */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 max-w-sm w-full pointer-events-none">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-center justify-between p-4 rounded-xl border shadow-lg backdrop-blur-md animate-in slide-in-from-right-4 duration-200 ${
              toast.type === 'success'
                ? 'bg-white/90 border-brand-primary/40 text-brand-primary'
                : toast.type === 'error'
                ? 'bg-white/90 border-red-400/40 text-red-500'
                : 'bg-white/90 border-brand-secondary/40 text-brand-secondary'
            }`}
          >
            <div className="flex items-center gap-2.5 text-xs font-semibold">
              <span className={`w-1.5 h-1.5 rounded-full ${toast.type === 'success' ? 'bg-brand-primary' : toast.type === 'error' ? 'bg-red-500' : 'bg-brand-secondary'}`} />
              <p className="text-gray-800 font-medium">{toast.message}</p>
            </div>
            <button onClick={() => removeToast(toast.id)} className="p-1 text-gray-500 hover:text-gray-800 transition-colors ml-4 cursor-pointer">
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>

      {/* Download Modal - light theme */}
      {downloadModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-white/95 backdrop-blur-md">
          <div className="bg-white rounded-2xl p-6 md:p-8 w-full max-w-md relative shadow-xl border border-gray-200 animate-in zoom-in-95 duration-100">
            <button
              onClick={() => { setDownloadProgress(null); setDownloadModalOpen(false); }}
              className="absolute top-4 right-4 p-1.5 rounded-lg hover:bg-gray-100 text-gray-500 hover:text-gray-800 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="text-center space-y-4 pt-4">
              <div className="w-14 h-14 rounded-2xl bg-brand-primary/10 border border-brand-primary/20 flex items-center justify-center mx-auto shadow-sm">
                <Smartphone className="w-7 h-7 text-brand-primary" />
              </div>
              <div className="space-y-1">
                <h3 className="font-display font-semibold text-2xl text-gray-900">Neon Vault Mobile</h3>
                <p className="text-xs text-gray-500">Secure DeFi Banking sandbox edition v2.8.1</p>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed pt-2">
                Simulate instant deployment onto your mobile sandbox wrapper to access direct hardware keys and ultra-low block fees.
              </p>
              {downloadProgress !== null ? (
                <div className="space-y-3 pt-6 text-left">
                  <div className="flex justify-between items-center text-xs font-mono">
                    <span className="text-gray-600">Installing application package...</span>
                    <span className="text-brand-primary font-bold">{downloadProgress}%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-gray-200 overflow-hidden">
                    <div style={{ width: `${downloadProgress}%` }} className="h-full bg-brand-primary transition-all duration-150" />
                  </div>
                  <div className="flex items-center gap-2 text-[10px] text-gray-500 font-mono">
                    <Loader2 className="w-3.5 h-3.5 animate-spin text-brand-primary" />
                    <span>Writing cryptographic bundle credentials...</span>
                  </div>
                </div>
              ) : (
                <div className="space-y-3 pt-6">
                  <button
                    onClick={handleSimulateDownload}
                    className="w-full py-3.5 rounded-xl bg-brand-primary text-white hover:brightness-105 transition-colors font-display font-bold text-sm tracking-wide flex items-center justify-center gap-2 cursor-pointer shadow-md"
                  >
                    <Download className="w-4 h-4" />
                    Install Simulation Applet
                  </button>
                  <p className="text-[10px] text-gray-500 font-mono">Compatible with both iOS and Android sandbox devices.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Global style overrides for any remaining dark elements */}
      <style jsx>{`
        /* Override any global dark backgrounds from other components */
        .glass-panel {
          background: white !important;
          border: 1px solid #e5e7eb !important;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03) !important;
        }
        .bg-brand-surface, .bg-brand-surface-dim, .bg-brand-background {
          background-color: white !important;
        }
        .text-slate-100, .text-slate-300, .text-slate-400, .text-white {
          color: #1f2937 !important;
        }
        .border-white\\/10, .border-white\\/5 {
          border-color: #e5e7eb !important;
        }
        .radial-glow-primary, .radial-glow-secondary {
          opacity: 0.1 !important;
        }
        .text-glow-primary, .text-glow-secondary {
          text-shadow: none !important;
        }
      `}</style>
    </div>
  );
}

export default function App() {
  return (
    <WalletProvider>
      <AppContent />
    </WalletProvider>
  );
}