import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Cat } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 backdrop-blur-lg bg-white/80 border-b-2 border-kitty-coral/30 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 md:h-16">
          {/* Logo and Title */}
          <div className="flex items-center space-x-2 md:space-x-3">
            <div className="bg-gradient-to-br from-kitty-coral to-kitty-babyblue p-1.5 md:p-2 rounded-lg shadow-md">
              <Cat className="w-5 h-5 md:w-6 md:h-6 text-white" />
            </div>
            <div>
              <h1 className="text-lg md:text-2xl font-bold bg-gradient-to-r from-kitty-babyblue to-kitty-coral bg-clip-text text-transparent">
                CryptoKitty Lab
              </h1>
              <p className="hidden sm:block text-xs text-gray-600">Collect, breed, and manage your on-chain kitties</p>
            </div>
          </div>

          {/* Connect Wallet Button */}
          <div>
            <ConnectButton
              chainStatus="icon"
              showBalance={false}
            />
          </div>
        </div>
      </div>
    </nav>
  );
}
