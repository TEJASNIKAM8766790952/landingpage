import React from 'react';
import { useWallet } from '../context/WalletContext';
import {
  Menu,
  X,
  Coins,
  Landmark,
  Smartphone,
  Shield,
  Download,
} from 'lucide-react';
import instacoinLogo from '../assets/instacoinLogo.png';

export const Header = ({ onOpenDownloadModal, onOpenWithdrawModal }) => {
  const { state } = useWallet();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 flex justify-center md:justify-between items-center">
        
        {/* Logo */}
        <div
          className="flex items-center cursor-pointer group justify-center w-full md:w-auto"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <img
            src={instacoinLogo}
            alt="InstaCoinXPay"
            className="h-32 md:h-28 lg:h-32 w-auto object-contain transition-transform duration-200 group-hover:scale-105"
          />
        </div>

      </div>
    </header>
  );
};