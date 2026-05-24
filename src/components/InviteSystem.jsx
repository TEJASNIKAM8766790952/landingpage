import React, { useState } from 'react';
import { useWallet } from '../context/WalletContext';
import { Copy, Check, Gift } from 'lucide-react';

export const InviteSystem = () => {
  const { state, copyReferral } = useWallet();
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    copyReferral();
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  const referralLink = `neonvault.io/ref/${state.referralsCount > 0 ? 'user77' : 'user' + Math.floor(Math.random() * 100)}`;

  return (
    <section id="invite" className="py-24 bg-brand-surface-dim/20 relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-gradient-to-tr from-brand-primary/5 via-transparent to-transparent blur-3xl pointer-events-none" />
      <div className="max-w-4xl mx-auto px-4 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-primary/10 border border-brand-primary/20 text-[10px] md:text-xs uppercase font-mono font-bold text-brand-primary mb-6"><Gift className="w-3.5 h-3.5" /> SHARE & EARN MULTIPLIER</div>
        <h2 className="font-display font-semibold text-3xl md:text-5xl text-white tracking-tight leading-tight max-w-2xl mx-auto mb-6">Invite Friends & Earn Unlimited Rewards</h2>
        <p className="font-sans text-slate-300 text-sm md:text-base max-w-xl mx-auto mb-10 leading-relaxed">Share your custom link with friends. For every user that signs up and claims their bounty, both you and your invitee receive a $10.00 bonus.</p>
        <div className="max-w-lg mx-auto bg-brand-surface border border-white/5 p-4 rounded-2xl shadow-xl flex flex-col sm:flex-row items-stretch gap-3 mb-10">
          <div className="flex-1 flex flex-col items-start px-2"><span className="font-mono text-[9px] font-bold text-brand-primary tracking-widest uppercase mb-1.5">YOUR REFERRAL LINK</span><div className="font-mono text-sm text-slate-200 select-all py-1 break-all w-full text-left">{referralLink}</div></div>
          <button onClick={handleCopy} className={`px-8 py-3 rounded-xl font-display font-bold text-sm tracking-wide transition-all uppercase flex items-center justify-center gap-2 cursor-pointer ${copied ? 'bg-brand-secondary text-brand-background' : 'bg-brand-primary text-brand-background hover:brightness-105 shadow-[0_0_15px_rgba(0,255,157,0.2)]'}`}>{copied ? <><Check className="w-4 h-4" /> Copied Link</> : <><Copy className="w-4 h-4" /> Copy Link</>}</button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto pt-6 border-t border-white/5 text-center">
          <div className="p-4 rounded-xl bg-brand-surface/40 border border-white/5">
            <span className="block font-mono text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-1">TOTAL REFERRALS</span>
            <span className="font-display font-extrabold text-2xl text-white">1M Users</span>
          </div>
          <div className="p-4 rounded-xl bg-brand-surface/40 border border-white/5">
            <span className="block font-mono text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-1">EARNED BONUSES</span>
            <span className="font-display font-extrabold text-2xl text-white">$500.00</span>
          </div>
          <div className="p-4 rounded-xl bg-brand-surface/40 border border-white/5">
            <span className="block font-mono text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-1">NEXT REWARD LEVEL</span>
            <span className="font-display font-semibold text-sm text-brand-secondary mt-1 block">1 join until +5% Yield Boost</span>
          </div>
        </div>
      </div>
    </section>
  );
};