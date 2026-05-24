import React, { useState } from 'react';
import { useWallet } from '../context/WalletContext';
import { Landmark, ArrowRight, Loader2, CheckCircle, Wifi, Globe, Percent } from 'lucide-react';

export const WithdrawalOffRamp = ({ isOpenModal, onCloseModal }) => {
  const { state, processWithdrawal, addToast } = useWallet();
  const [currency, setCurrency] = useState('USD');
  const [amount, setAmount] = useState('50');
  const [bankName, setBankName] = useState('Standard Crypto Bank');
  const [accountNo, setAccountNo] = useState('GB-89-BANK-90382029');
  const [isProcessing, setIsProcessing] = useState(false);
  const [step, setStep] = useState(0);

  const startWithdrawal = async (e) => {
    e.preventDefault();
    const withdrawValue = parseFloat(amount);
    if (isNaN(withdrawValue) || withdrawValue <= 0) {
      addToast('Please enter a valid numeric amount.', 'error');
      return;
    }
    if (withdrawValue > state.totalAssets) {
      addToast(`Overdraft! Your balance is $${state.totalAssets.toFixed(2)}.`, 'error');
      return;
    }
    setIsProcessing(true);
    setStep(1);
    setTimeout(() => {
      setStep(2);
      setTimeout(async () => {
        const success = await processWithdrawal(withdrawValue, currency, bankName, accountNo);
        if (success) setStep(3);
        else { setIsProcessing(false); setStep(0); }
      }, 2000);
    }, 2000);
  };

  const resetForm = () => {
    setIsProcessing(false);
    setStep(0);
    setAmount('50');
    if (onCloseModal) onCloseModal();
  };

  return (
    <section id="offramp" className="py-24 bg-brand-background relative">
    </section>
  );
};