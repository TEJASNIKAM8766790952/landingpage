import React, { createContext, useContext, useState, useEffect } from 'react';

const WalletContext = createContext();

const INITIAL_WITHDRAWALS = [
  { id: 'tx-1', user: 'VaultLord***', amount: 106.58, timestamp: 'Just now', status: 'completed' },
  { id: 'tx-2', user: 'CoinStash***', amount: 1425.52, timestamp: '1 min ago', status: 'completed' },
  { id: 'tx-3', user: 'CryptoK***', amount: 350.00, timestamp: '3 mins ago', status: 'completed' },
  { id: 'tx-4', user: 'BitKnight***', amount: 89.20, timestamp: '5 mins ago', status: 'completed' },
  { id: 'tx-5', user: 'AlphaWh***', amount: 2450.00, timestamp: '8 mins ago', status: 'completed' }
];

export const WalletProvider = ({ children }) => {
  const [state, setState] = useState(() => {
    const saved = localStorage.getItem('neon_vault_wallet_state');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {}
    }
    return {
      totalAssets: 142.50,
      dailyRewardsPct: 12.5,
      claimedSignup: false,
      claimedVip: false,
      claimedCommunity: false,
      lastSpinTime: null,
      spinsCount: 0,
      referralsCount: 4,
      copiedReferral: false,
      withdrawals: INITIAL_WITHDRAWALS
    };
  });

  const [toasts, setToasts] = useState([]);

  const addToast = (message, type) => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => removeToast(id), 4000);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  useEffect(() => {
    localStorage.setItem('neon_vault_wallet_state', JSON.stringify(state));
  }, [state]);

  // live ticker automatic updates
  useEffect(() => {
    const users = ['GigaHodl***', 'SolRider***', 'BlockBo***', 'MoonBoy***', 'SatStack***', 'GasBurn***', 'DexMax***', 'EthWhale***', 'NeonPio***', 'VoltPlay***', 'HashMas***'];
    const interval = setInterval(() => {
      const randomUser = users[Math.floor(Math.random() * users.length)];
      const randomAmount = parseFloat((Math.random() * 1200 + 10).toFixed(2));
      const newItem = {
        id: `tx-${Math.random().toString(36).substring(2, 9)}`,
        user: randomUser,
        amount: randomAmount,
        timestamp: 'Just now',
        status: 'completed'
      };
      setState((prev) => {
        const cleanHistory = prev.withdrawals.map(w => {
          if (w.timestamp === 'Just now') return { ...w, timestamp: '1 min ago' };
          if (w.timestamp === '1 min ago') return { ...w, timestamp: '3 mins ago' };
          if (w.timestamp === '3 mins ago') return { ...w, timestamp: '5 mins ago' };
          if (w.timestamp === '5 mins ago') return { ...w, timestamp: '8 mins ago' };
          return { ...w, timestamp: '10+ mins ago' };
        });
        return { ...prev, withdrawals: [newItem, ...cleanHistory.slice(0, 15)] };
      });
    }, 15000);
    return () => clearInterval(interval);
  }, []);

  const claimSignup = () => {
    if (state.claimedSignup) return addToast('Signup Bonus already claimed!', 'error');
    setState((prev) => ({
      ...prev,
      claimedSignup: true,
      totalAssets: prev.totalAssets + 50.00
    }));
    addToast('Successfully claimed $50.00 Signup Bonus!', 'success');
  };

  const claimVip = () => {
    if (state.claimedVip) return addToast('VIP Access High-Yield is already active!', 'error');
    setState((prev) => ({
      ...prev,
      claimedVip: true,
      dailyRewardsPct: parseFloat((prev.dailyRewardsPct + 12.5).toFixed(1))
    }));
    addToast('VIP access activated! Daily Rewards boosted by +12.5%', 'success');
  };

  const claimCommunity = () => {
    if (state.claimedCommunity) return addToast('Community Bonus already claimed!', 'error');
    setState((prev) => ({
      ...prev,
      claimedCommunity: true,
      totalAssets: prev.totalAssets + 25.00
    }));
    addToast('Discord & Telegram joining bonus of $25.00 claimed!', 'success');
  };

  const triggerSpinReward = (value, type) => {
    setState((prev) => {
      const updatedAssets = type === 'usd' ? prev.totalAssets + value : prev.totalAssets;
      const updatedPct = type === 'bonus_percent' ? prev.dailyRewardsPct + value : prev.dailyRewardsPct;
      return {
        ...prev,
        totalAssets: parseFloat(updatedAssets.toFixed(2)),
        dailyRewardsPct: parseFloat(updatedPct.toFixed(1)),
        spinsCount: prev.spinsCount + 1,
        lastSpinTime: new Date().toISOString()
      };
    });
    if (type === 'usd') addToast(`Lucky Spin credited +$${value.toFixed(2)} to your balance!`, 'success');
    else addToast(`Lucky Spin boosted Daily Rewards by +${value}%!`, 'success');
  };

  const processWithdrawal = (amount, currency, bankName, accountNo) => {
    return new Promise((resolve) => {
      if (amount <= 0 || amount > state.totalAssets) {
        addToast(amount > state.totalAssets ? `Insufficient funds! Balance: $${state.totalAssets.toFixed(2)}` : 'Invalid amount', 'error');
        resolve(false);
        return;
      }
      setState((prev) => {
        const userWithdrawal = {
          id: `tx-user-${Math.random().toString(36).substring(2, 9)}`,
          user: 'You (Withdrawal)',
          amount: amount,
          timestamp: 'Just now',
          status: 'completed'
        };
        return {
          ...prev,
          totalAssets: parseFloat((prev.totalAssets - amount).toFixed(2)),
          withdrawals: [userWithdrawal, ...prev.withdrawals]
        };
      });
      addToast(`Successfully processed instant withdrawal of ${currency} ${amount.toFixed(2)} to ${bankName}`, 'success');
      resolve(true);
    });
  };

  const copyReferral = () => {
    const link = `neonvault.io/ref/${state.referralsCount > 0 ? 'user77' : 'user' + Math.floor(Math.random() * 100)}`;
    navigator.clipboard.writeText(link)
      .then(() => {
        setState((prev) => ({ ...prev, copiedReferral: true }));
        addToast('Referral link copied to clipboard!', 'success');
        setTimeout(() => setState((prev) => ({ ...prev, copiedReferral: false })), 3000);
      })
      .catch(() => addToast('Failed to copy referral link.', 'error'));
  };

  return (
    <WalletContext.Provider value={{
      state, claimSignup, claimVip, claimCommunity, triggerSpinReward,
      processWithdrawal, copyReferral, addToast, toasts, removeToast
    }}>
      {children}
    </WalletContext.Provider>
  );
};

export const useWallet = () => {
  const context = useContext(WalletContext);
  if (!context) throw new Error('useWallet must be used within WalletProvider');
  return context;
};