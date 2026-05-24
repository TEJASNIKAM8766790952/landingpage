import React from 'react';
import { useWallet } from '../context/WalletContext';
import {
  Gift,
  Dices,
  Zap,
  Banknote,
  Users,
  Flame,
  Diamond,
} from 'lucide-react';

export const Hero = ({ onClaimScroll }) => {
  const { state } = useWallet();

  const handleDownloadApp = () => {
    window.open('https://www.instacoinxpay.com/getstarted', '_blank');
  };

  const features = [
    { icon: Gift, text: 'MASSIVE AIRDROP', color: 'text-yellow-400 border-yellow-400/30' },
    { icon: Dices, text: 'DAILY FREE SPIN REWARDS', color: 'text-purple-400 border-purple-400/30' },
    { icon: Banknote, text: 'CRYPTO BANK WITHDRAWAL', color: 'text-cyan-400 border-cyan-400/30' },
    { icon: Users, text: 'REFERRAL EARNINGS', color: 'text-green-400 border-green-400/30' },
    { icon: Flame, text: 'TRANSACTION BONUS', color: 'text-orange-400 border-orange-400/30' },
    { icon: Zap, text: 'ULTRA LOW FEES', color: 'text-blue-400 border-blue-400/30' },
    { icon: Gift, text: 'FREE SIGNUP BONUS', color: 'text-pink-400 border-pink-400/30' },
    { icon: Diamond, text: 'VIP EARLY USER REWARDS', color: 'text-violet-400 border-violet-400/30' },
  ];

  return (
    <section className="relative pt-16 pb-20 px-4 md:px-8 max-w-7xl mx-auto flex flex-col items-center text-center overflow-hidden">
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] radial-glow-primary opacity-30 pointer-events-none -z-10" />

      {/* Heading */}
      <h1 className="font-display font-extrabold text-5xl md:text-7xl tracking-tighter leading-none text-white max-w-4xl mb-6">
        Earn Crypto. Spin Daily.
        <span className="text-brand-primary block md:inline text-glow-primary">
          {' '}Withdraw To Your Bank.
        </span>
      </h1>

      <p className="font-sans text-slate-300 text-lg md:text-xl max-w-2xl leading-relaxed mb-10">
        The next-generation crypto platform with massive airdrops, free daily spin rewards, and first time global bank withdrawals.
      </p>

      {/* Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-center w-full max-w-md mb-16 px-4 z-10">
        <button
          onClick={handleDownloadApp}
          className="w-full sm:w-auto px-10 py-4 rounded-xl font-bold bg-brand-primary hover:bg-brand-primary/95 text-brand-background transition-all shadow-[0_0_20px_rgba(0,255,157,0.4)]"
        >
          Download App
        </button>

        <button
          onClick={onClaimScroll}
          className="w-full sm:w-auto px-10 py-4 rounded-xl font-bold bg-brand-surface/80 text-brand-secondary border border-brand-secondary/30"
        >
          Claim Airdrop
        </button>
      </div>

      {/* Feature Boxes */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-4xl mb-12">
        {features.map((item, index) => {
          const Icon = item.icon;
          const textColor = item.color.split(' ')[0];
          const borderColor = item.color.split(' ')[1];

          return (
            <div
              key={index}
              onClick={handleDownloadApp}
              className={`flex items-center gap-3 px-5 py-4 rounded-xl bg-brand-surface/70 border ${borderColor} backdrop-blur-md hover:scale-105 transition-all cursor-pointer`}
            >
              <Icon className={`w-6 h-6 ${textColor}`} />
              <span className={`font-semibold text-sm md:text-base tracking-wide ${textColor}`}>
                {item.text}
              </span>
            </div>
          );
        })}
      </div>

      {/* Stats */}
      <div className="relative w-full max-w-3xl">
        <div className="glass-panel rounded-2xl p-6 md:p-10 border border-white/10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <span className="text-slate-400 text-xs">TOTAL ASSETS</span>
              <h2 className="text-white text-4xl font-bold">
                $
                {state.totalAssets.toLocaleString(undefined, {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </h2>
            </div>

            <div>
              <span className="text-slate-400 text-xs">DAILY REWARDS</span>
              <h2 className="text-brand-secondary text-4xl font-bold">
                +{state.dailyRewardsPct.toFixed(1)}%
              </h2>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};