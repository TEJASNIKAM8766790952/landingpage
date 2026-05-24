import React from 'react';
import { useWallet } from '../context/WalletContext';
import { UserPlus, Star, Users, CheckCircle } from 'lucide-react';

export const RewardsCampaign = () => {
  const { state } = useWallet();

  const handleDirectClaim = () => {
    window.open('https://www.instacoinxpay.com/getstarted', '_blank');
  };

  return (
    <section id="campaign" className="py-24 bg-brand-surface-dim/40 relative">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-brand-primary mb-3 block">REWARDS PROGRAM</span>
          <h2 className="font-display font-semibold text-3xl md:text-5xl text-white tracking-tight">Massive Airdrop Campaign Live Now</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Signup Bonus Card */}
          <div className="glass-panel glass-panel-hover rounded-2xl p-8 flex flex-col justify-between items-center text-center transition-all duration-300 transform hover:-translate-y-1 relative">
            {state.claimedSignup && (
              <span className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-primary/10 border border-brand-primary/20 text-[10px] uppercase font-mono font-bold text-brand-primary">CLAIMED</span>
            )}
            <div className="flex flex-col items-center w-full">
              <div className="w-16 h-16 rounded-2xl bg-brand-surface border border-white/10 flex items-center justify-center mb-6">
                <UserPlus className="w-8 h-8 text-brand-primary" />
              </div>
              <h3 className="font-display font-semibold text-2xl text-white mb-3">Signup Bonus</h3>
              <p className="font-sans text-slate-300 text-sm leading-relaxed mb-6">Get $50 in NEON tokens instantly when you verify your account.</p>
            </div>
            {state.claimedSignup ? (
              <button disabled className="w-full py-3.5 rounded-xl font-display font-semibold text-sm bg-brand-surface border border-white/5 text-slate-500 cursor-not-allowed flex items-center justify-center gap-2">
                <CheckCircle className="w-4 h-4 text-brand-primary/40" /> $50.00 Claimed
              </button>
            ) : (
              <button onClick={handleDirectClaim} className="w-full py-3.5 rounded-xl font-display font-bold text-sm bg-brand-primary hover:bg-brand-primary/90 text-brand-background transition-colors active:scale-[0.98] cursor-pointer">
                Claim
              </button>
            )}
          </div>

          {/* VIP Access Card */}
          <div className="glass-panel glass-panel-hover rounded-2xl p-8 flex flex-col justify-between items-center text-center transition-all duration-300 transform hover:-translate-y-1 relative">
            {state.claimedVip && (
              <span className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-secondary/10 border border-brand-secondary/20 text-[10px] uppercase font-mono font-bold text-brand-secondary">ACTIVE</span>
            )}
            <div className="flex flex-col items-center w-full">
              <div className="w-16 h-16 rounded-2xl bg-brand-surface border border-white/10 flex items-center justify-center mb-6">
                <Star className="w-8 h-8 text-brand-secondary" />
              </div>
              <h3 className="font-display font-semibold text-2xl text-white mb-3">VIP Access</h3>
              <p className="font-sans text-slate-300 text-sm leading-relaxed mb-6">Stake simulated tokens to unlock exclusive high-yield liquidity pools & boost rewards.</p>
            </div>
            {state.claimedVip ? (
              <button disabled className="w-full py-3.5 rounded-xl font-display font-semibold text-sm bg-brand-surface border border-white/5 text-slate-500 cursor-not-allowed flex items-center justify-center gap-2">
                <CheckCircle className="w-4 h-4 text-brand-secondary/40" /> +12.5% Boost Active
              </button>
            ) : (
              <button onClick={handleDirectClaim} className="w-full py-3.5 rounded-xl font-display font-bold text-sm bg-brand-secondary hover:bg-brand-secondary/90 text-brand-background transition-colors active:scale-[0.98] cursor-pointer">
                Claim
              </button>
            )}
          </div>

          {/* Community Bonus Card */}
          <div className="glass-panel glass-panel-hover rounded-2xl p-8 flex flex-col justify-between items-center text-center transition-all duration-300 transform hover:-translate-y-1 relative">
            {state.claimedCommunity && (
              <span className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-primary/10 border border-brand-primary/20 text-[10px] uppercase font-mono font-bold text-brand-primary">CLAIMED</span>
            )}
            <div className="flex flex-col items-center w-full">
              <div className="w-16 h-16 rounded-2xl bg-brand-surface border border-white/10 flex items-center justify-center mb-6">
                <Users className="w-8 h-8 text-brand-primary" />
              </div>
              <h3 className="font-display font-semibold text-2xl text-white mb-3">Community Bonus</h3>
              <p className="font-sans text-slate-300 text-sm leading-relaxed mb-6">Join our Discord & Telegram to participate in weekly giveaways & receive $25.00.</p>
            </div>
            {state.claimedCommunity ? (
              <button disabled className="w-full py-3.5 rounded-xl font-display font-semibold text-sm bg-brand-surface border border-white/5 text-slate-500 cursor-not-allowed flex items-center justify-center gap-2">
                <CheckCircle className="w-4 h-4 text-brand-primary/40" /> $25.00 Claimed
              </button>
            ) : (
              <button onClick={handleDirectClaim} className="w-full py-3.5 rounded-xl font-display font-bold text-sm bg-brand-primary hover:bg-brand-primary/90 text-brand-background transition-colors active:scale-[0.98] cursor-pointer">
                Claim
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};