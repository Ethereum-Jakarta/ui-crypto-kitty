import { useState } from 'react';
import { useWriteContract, useWaitForTransactionReceipt } from 'wagmi';
import { CONTRACT_ADDRESS, CRYPTO_KITTY_ABI } from '@/lib/cryptoKittyContract';
import { Kitty } from '@/lib/types';
import KittyVisual from './KittyVisual';
import { Heart, Plus, ArrowRight, Loader2, Sparkles } from 'lucide-react';

interface BreedPanelProps {
  ownedKitties: Kitty[];
  onBreedSuccess?: () => void;
}

export default function BreedPanel({ ownedKitties, onBreedSuccess }: BreedPanelProps) {
  const [selectedMom, setSelectedMom] = useState<number | null>(null);
  const [selectedDad, setSelectedDad] = useState<number | null>(null);

  const { writeContract, data: hash, isPending, error } = useWriteContract();
  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({
    hash,
  });

  const handleBreed = async () => {
    if (selectedMom === null || selectedDad === null) return;

    try {
      writeContract({
        address: CONTRACT_ADDRESS,
        abi: CRYPTO_KITTY_ABI,
        functionName: 'breed',
        args: [BigInt(selectedMom), BigInt(selectedDad)],
      });
    } catch (err) {
      console.error('Breeding error:', err);
    }
  };

  const momKitty = ownedKitties.find(k => k.id === selectedMom);
  const dadKitty = ownedKitties.find(k => k.id === selectedDad);

  // Filter available dads (exclude mom)
  const availableDads = ownedKitties.filter(k => k.id !== selectedMom);

  if (isSuccess && onBreedSuccess) {
    setTimeout(() => {
      onBreedSuccess();
      setSelectedMom(null);
      setSelectedDad(null);
    }, 2000);
  }

  return (
    <div className="rounded-2xl bg-gradient-to-br from-kitty-bubblegum-light to-kitty-strawberry-light backdrop-blur-sm border-2 border-kitty-bubblegum/30 p-4 md:p-6 space-y-4 md:space-y-6 shadow-lg">
      <div className="flex items-center space-x-2 md:space-x-3">
        <div className="bg-gradient-to-br from-kitty-bubblegum to-kitty-strawberry p-2 md:p-3 rounded-lg shadow-md">
          <Sparkles className="w-5 h-5 md:w-6 md:h-6 text-white" />
        </div>
        <div>
          <h2 className="text-lg md:text-2xl font-bold bg-gradient-to-r from-kitty-bubblegum to-kitty-strawberry bg-clip-text text-transparent">
            Breed New Kitty
          </h2>
          <p className="text-xs md:text-sm text-gray-700">Select a mom and dad to create a new kitty</p>
        </div>
      </div>

      {ownedKitties.length < 2 ? (
        <div className="text-center py-8 text-gray-600">
          <p>You need at least 2 kitties to breed</p>
        </div>
      ) : (
        <>
          {/* Selection */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Mom Selection */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-kitty-bubblegum flex items-center space-x-2">
                <Heart className="w-4 h-4" />
                <span>Select Mom</span>
              </label>
              <select
                value={selectedMom ?? ''}
                onChange={(e) => setSelectedMom(Number(e.target.value))}
                className="w-full px-4 py-3 bg-white/80 border-2 border-kitty-bubblegum/40 rounded-lg text-gray-800 focus:outline-none focus:border-kitty-bubblegum transition-colors shadow-sm"
              >
                <option value="">Choose a kitty...</option>
                {ownedKitties.map((kitty) => (
                  <option key={kitty.id} value={kitty.id}>
                    Kitty #{kitty.id} (Gen {kitty.generation})
                  </option>
                ))}
              </select>
            </div>

            {/* Dad Selection */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-kitty-babyblue flex items-center space-x-2">
                <Heart className="w-4 h-4" />
                <span>Select Dad</span>
              </label>
              <select
                value={selectedDad ?? ''}
                onChange={(e) => setSelectedDad(Number(e.target.value))}
                className="w-full px-4 py-3 bg-white/80 border-2 border-kitty-babyblue/40 rounded-lg text-gray-800 focus:outline-none focus:border-kitty-babyblue transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={selectedMom === null}
              >
                <option value="">Choose a kitty...</option>
                {availableDads.map((kitty) => (
                  <option key={kitty.id} value={kitty.id}>
                    Kitty #{kitty.id} (Gen {kitty.generation})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Preview */}
          {momKitty && dadKitty && (
            <div className="bg-white/60 rounded-xl p-4 md:p-6 border-2 border-kitty-limegreen/30 shadow-sm">
              <p className="text-xs md:text-sm text-gray-700 mb-3 md:mb-4 text-center font-semibold">Breeding Preview</p>
              <div className="flex items-center justify-center gap-2 md:gap-4 lg:gap-6 flex-wrap">
                {/* Mom */}
                <div className="text-center space-y-1 md:space-y-2">
                  <KittyVisual genes={momKitty.genes} size="sm" />
                  <p className="text-kitty-bubblegum font-semibold text-xs md:text-sm">Mom #{momKitty.id}</p>
                  <p className="text-xs text-gray-600">Gen {momKitty.generation}</p>
                </div>

                {/* Plus Icon */}
                <Plus className="w-6 h-6 md:w-8 md:h-8 text-kitty-strawberry flex-shrink-0" />

                {/* Dad */}
                <div className="text-center space-y-1 md:space-y-2">
                  <KittyVisual genes={dadKitty.genes} size="sm" />
                  <p className="text-kitty-babyblue font-semibold text-xs md:text-sm">Dad #{dadKitty.id}</p>
                  <p className="text-xs text-gray-600">Gen {dadKitty.generation}</p>
                </div>

                {/* Arrow */}
                <ArrowRight className="w-6 h-6 md:w-8 md:h-8 text-kitty-limegreen flex-shrink-0" />

                {/* New Kitty Placeholder */}
                <div className="text-center space-y-1 md:space-y-2">
                  <div className="w-16 h-16 md:w-24 md:h-24 rounded-full bg-gradient-to-br from-kitty-limegreen/20 to-kitty-mintgreen/20 border-2 border-dashed border-kitty-limegreen/60 flex items-center justify-center shadow-inner">
                    <span className="text-2xl md:text-4xl">❓</span>
                  </div>
                  <p className="text-kitty-limegreen font-semibold text-xs md:text-sm">New Kitty</p>
                  <p className="text-xs text-gray-600">
                    Gen {Math.max(momKitty.generation, dadKitty.generation) + 1}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Breed Button */}
          <button
            onClick={handleBreed}
            disabled={selectedMom === null || selectedDad === null || isPending || isConfirming}
            className="w-full py-3 md:py-4 bg-gradient-to-r from-kitty-bubblegum to-kitty-strawberry hover:from-kitty-strawberry hover:to-kitty-bubblegum disabled:from-gray-400 disabled:to-gray-500 text-white rounded-xl font-bold text-base md:text-lg transition-all duration-200 hover:scale-105 disabled:scale-100 disabled:cursor-not-allowed flex items-center justify-center space-x-2 shadow-md"
          >
            {isPending || isConfirming ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>{isPending ? 'Confirming...' : 'Breeding...'}</span>
              </>
            ) : isSuccess ? (
              <>
                <Sparkles className="w-5 h-5" />
                <span>Kitty Born!</span>
              </>
            ) : (
              <>
                <Heart className="w-5 h-5" />
                <span>Breed Kitty</span>
              </>
            )}
          </button>

          {/* Status Messages */}
          {error && (
            <div className="p-3 md:p-4 bg-kitty-strawberry-light border-2 border-kitty-strawberry/40 rounded-lg text-kitty-strawberry text-xs md:text-sm shadow-sm">
              Error: {error.message}
            </div>
          )}
          {isSuccess && (
            <div className="p-3 md:p-4 bg-kitty-mintgreen-light border-2 border-kitty-mintgreen/40 rounded-lg text-kitty-topaz text-xs md:text-sm shadow-sm">
              Successfully bred a new kitty! Check your collection.
            </div>
          )}
        </>
      )}
    </div>
  );
}
