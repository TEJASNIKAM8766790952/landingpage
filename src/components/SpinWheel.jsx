import React, { useState, useRef } from 'react';
import { useWallet } from '../context/WalletContext';
import { CheckCircle2, ChevronDown, Dices, ExternalLink } from 'lucide-react';

const WHEEL_REWARDS = [
  { id: '1', label: '10$ Usdt', value: 10, type: 'usd', color: '#171b2a' },
  { id: '2', label: '100$ Usdt', value: 5, type: 'bonus_percent', color: '#0b1120' },
  { id: '3', label: '1500$ Usdt', value: 50, type: 'usd', color: '#00ff9d' },
  { id: '4', label: '500$ Usdt', value: 5, type: 'usd', color: '#0b1120' },
  { id: '5', label: '800$ Usdt', value: 10, type: 'bonus_percent', color: '#171b2a' },
  { id: '6', label: '1000$ Usdt', value: 25, type: 'usd', color: '#0b1120' },
  { id: '7', label: '1200$ Usdt', value: 100, type: 'usd', color: '#7b61ff' },
  { id: '8', label: '300$ Usdt', value: 2, type: 'usd', color: '#0b1120' },
];

export const SpinWheel = () => {
  const { triggerSpinReward } = useWallet();
  const [isSpinning, setIsSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [currentReward, setCurrentReward] = useState(null);
  const [showCelebration, setShowCelebration] = useState(false);
  const previousRotationRef = useRef(0);

  const startSpin = () => {
    if (isSpinning) return;
    setIsSpinning(true);
    setShowCelebration(false);
    setCurrentReward(null);

    const randomIndex = Math.floor(Math.random() * WHEEL_REWARDS.length);
    const selectedReward = WHEEL_REWARDS[randomIndex];
    const segmentAngle = 45;
    const spinBonus = 360 * 6;
    const targetAngle = 360 - (randomIndex * segmentAngle) - (segmentAngle / 2);
    const nextRotation = previousRotationRef.current + spinBonus + (targetAngle - (previousRotationRef.current % 360));
    previousRotationRef.current = nextRotation;
    setRotation(nextRotation);

    setTimeout(() => {
      setIsSpinning(false);
      setCurrentReward(selectedReward);
      setShowCelebration(true);
      triggerSpinReward(selectedReward.value, selectedReward.type);
    }, 5000);
  };

  const handleClaim = () => {
    window.open('https://www.instacoinxpay.com/getstarted', '_blank');
  };

  return (
    <section id="spin" className="py-24 max-w-7xl mx-auto px-4 md:px-8 relative">
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[350px] h-[350px] radial-glow-primary opacity-20 pointer-events-none -z-10" />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-5 space-y-6 flex flex-col items-start text-left">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-brand-secondary">DAILY LUCK</span>
          <h2 className="font-display font-semibold text-3xl md:text-5xl text-white tracking-tight leading-none">Spin Daily & Win Crypto Rewards</h2>
          <p className="font-sans text-slate-300 text-sm md:text-base leading-relaxed">Try your luck every 72 hours. Win anything from 0.001 BTC to premium account upgrades and mystery loot boxes.</p>
          <div className="space-y-3.5 pt-2">
            <div className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-brand-primary filter drop-shadow-[0_0_5px_rgba(0,255,157,0.3)] flex-shrink-0" /><span className="font-sans text-xs md:text-sm font-semibold text-black">100% Free daily spin for all users</span></div>
            <div className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-brand-primary filter drop-shadow-[0_0_5px_rgba(0,255,157,0.3)] flex-shrink-0" /><span className="font-sans text-xs md:text-sm font-semibold text-black">Instant reward credit to wallet</span></div>
            <div className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-brand-primary filter drop-shadow-[0_0_5px_rgba(0,255,157,0.3)] flex-shrink-0" /><span className="font-sans text-xs md:text-sm font-semibold text-black">Bonus spins for top referrers</span></div>
          </div>
          <button onClick={startSpin} disabled={isSpinning} className="px-10 py-4 rounded-xl font-bold bg-brand-primary text-brand-background transition-all hover:scale-103 duration-200 shadow-[0_0_20px_rgba(0,255,157,0.3)] hover:shadow-[0_0_30px_rgba(0,255,157,0.5)] disabled:opacity-50 disabled:scale-100 disabled:cursor-not-allowed font-display text-sm uppercase tracking-wide cursor-pointer flex items-center gap-2">
            <Dices className="w-4 h-4" /> Try Your Luck
          </button>
        </div>

        <div className="lg:col-span-7 flex flex-col items-center justify-center relative">
          <div className="relative w-80 h-80 sm:w-[420px] sm:h-[420px] rounded-full border border-white/20 p-2 bg-gradient-to-tr from-brand-surface via-brand-surface-dim to-brand-background shadow-[0_0_50px_rgba(0,255,157,0.1),_inset_0_4px_20px_rgba(255,255,255,0.03)] flex items-center justify-center">
            <div className="absolute top-[-10px] left-1/2 -translate-x-1/2 z-20 flex flex-col items-center"><ChevronDown className="w-8 h-8 text-brand-primary filter drop-shadow-[0_0_10px_rgba(0,255,157,0.6)] animate-bounce" /></div>
            <div className="absolute inset-2 rounded-full border border-brand-primary/10 pointer-events-none" />
            <div className="absolute inset-4 rounded-full border border-brand-secondary/5 pointer-events-none" />
            <div style={{ transform: `rotate(${rotation}deg)`, transition: isSpinning ? 'transform 5s cubic-bezier(0.15, 0.85, 0.35, 1)' : 'none' }} className="w-full h-full rounded-full relative overflow-hidden">
              <svg viewBox="0 0 200 200" className="w-full h-full">
                {WHEEL_REWARDS.map((rew, index) => {
                  const angle = 45;
                  const startAngle = index * angle;
                  const r = 100;
                  const x1 = 100 + r * Math.cos((startAngle - 90) * Math.PI / 180);
                  const y1 = 100 + r * Math.sin((startAngle - 90) * Math.PI / 180);
                  const x2 = 100 + r * Math.cos((startAngle + angle - 90) * Math.PI / 180);
                  const y2 = 100 + r * Math.sin((startAngle + angle - 90) * Math.PI / 180);
                  const pathData = `M 100 100 L ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2} Z`;
                  const textRadius = 70;
                  const textAngle = startAngle + angle / 2 - 90;
                  const tx = 100 + textRadius * Math.cos(textAngle * Math.PI / 180);
                  const ty = 100 + textRadius * Math.sin(textAngle * Math.PI / 180);
                  const isHighPremium = rew.value >= 50;
                  return (
                    <g key={rew.id}>
                      <path d={pathData} fill={isHighPremium ? 'rgba(0, 255, 157, 0.15)' : (index % 2 === 0 ? 'rgba(23, 27, 42, 0.7)' : 'rgba(11, 17, 32, 0.85)')} stroke="rgba(255, 255, 255, 0.08)" strokeWidth="0.5" />
                      <text x={tx} y={ty} fill={isHighPremium ? '#00ff9d' : '#dfe1f6'} fontSize="6.5" fontWeight="bold" fontFamily="var(--font-mono)" textAnchor="middle" transform={`rotate(${textAngle + 90}, ${tx}, ${ty})`}>{rew.label}</text>
                    </g>
                  );
                })}
              </svg>
            </div>
            <div className="absolute inset-0 m-auto w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-brand-background border-4 border-white/10 flex flex-col items-center justify-center shadow-[0_4px_30px_rgba(0,0,0,0.8)] z-10">
              <button onClick={startSpin} disabled={isSpinning} className="w-full h-full rounded-full flex flex-col items-center justify-center bg-gradient-to-b from-brand-surface to-brand-background hover:brightness-110 active:scale-95 transition-all text-white disabled:pointer-events-none group cursor-pointer border border-white/5">
                <div className="relative text-2xl font-display font-extrabold text-brand-primary text-glow-primary flex flex-col items-center">
                  <div className="absolute inset-[-14px] rounded-full border-2 border-dashed border-brand-primary/20 animate-[spin_10s_linear_infinite]" />
                  <span className="font-extrabold text-3xl font-sans tracking-tight">₿</span>
                  <span className="text-[9px] font-mono tracking-widest uppercase mt-0.5 text-slate-400 group-hover:text-brand-primary">{isSpinning ? 'SPINNING' : 'SPIN'}</span>
                </div>
              </button>
            </div>
          </div>
          {showCelebration && currentReward && (
            <div className="absolute -bottom-10 z-30 p-4 rounded-xl bg-brand-surface/90 border border-brand-primary/30 shadow-[0_0_20px_rgba(0,255,157,0.25)] text-center max-w-sm backdrop-blur-md animate-in slide-in-from-bottom-3 duration-300">
              <span className="font-mono text-[9px] font-bold text-brand-primary tracking-widest block uppercase mb-1">LUCKY REWARD UNLOCKED!</span>
             <p className="text-brand-primary text-glow-primary">You won <span className="text-brand-primary text-glow-primary">{currentReward.label}</span>!</p>
              <button
                onClick={handleClaim}
                className="mt-3 px-4 py-1.5 rounded-lg bg-brand-primary text-brand-background text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1 hover:brightness-110 transition-all w-full cursor-pointer"
              >
                Claim Now <ExternalLink className="w-3 h-3" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};