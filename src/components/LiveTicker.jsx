import { useWallet } from '../context/WalletContext';
import { ArrowUpRight } from 'lucide-react';

export const LiveTicker = () => {
  const { state } = useWallet();

  return (
    <section className="py-24 bg-brand-surface-dim/35 relative border-t border-b border-white/5">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <div className="space-y-2 mb-10">
          <span className="font-display font-black text-6xl md:text-8xl text-glow-primary text-brand-primary block leading-none">500k+</span>
          <span className="font-mono text-xs font-bold tracking-widest text-slate-400 block uppercase">TRUSTED USERS WORLDWIDE</span>
        </div>
        <div className="max-w-md mx-auto bg-brand-surface border border-white/10 rounded-2xl p-5 shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
          <div className="flex items-center gap-2 mb-4 pb-3 border-b border-white/5 justify-start">
            <span className="relative flex h-2 w-2"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-primary opacity-75"></span><span className="relative inline-flex rounded-full h-2 w-2 bg-brand-primary"></span></span>
            <span className="font-mono text-[10px] font-bold text-slate-300 uppercase tracking-widest">LIVE WITHDRAWAL TICKER</span>
          </div>
          <div className="space-y-3 max-h-[280px] overflow-y-auto pr-1">
            {state.withdrawals.map((withdraw) => {
              const isUser = withdraw.user.includes('You');
              return (
                <div key={withdraw.id} className={`flex items-center justify-between p-3.5 rounded-xl border transition-all ${isUser ? 'bg-brand-primary/5 border-brand-primary/20' : 'bg-brand-background border-white/5 hover:border-white/10'}`}>
                  <div className="flex items-center gap-2.5"><div className={`w-2 h-2 rounded-full ${isUser ? 'bg-brand-primary' : 'bg-slate-500'}`} /><span className="font-mono text-xs font-bold text-white transition-all">{withdraw.user}</span></div>
                  <div className="flex items-center gap-4"><span className="font-mono text-xs font-bold text-brand-primary text-glow-primary flex items-center"><ArrowUpRight className="w-3.5 h-3.5" /> +${withdraw.amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span><span className="font-sans text-[10px] text-slate-400 font-medium">{withdraw.timestamp}</span></div>
                </div>
              );
            })}
          </div>
          <div className="mt-4 pt-1 text-[10px] font-mono text-slate-500 flex justify-between"><span>Updates every 15s</span><span>Blockchain safe</span></div>
        </div>
      </div>
    </section>
  );
};