import { useAccount, useReadContract, useWriteContract, useWaitForTransactionReceipt } from 'wagmi';
import { CONTRACT_ADDRESS, CRYPTO_KITTY_ABI } from '@/lib/cryptoKittyContract';
import { Beaker, Loader2, Sparkles, AlertCircle } from 'lucide-react';

interface CreateGen0SectionProps {
  onSuccess?: () => void;
}

export default function CreateGen0Section({ onSuccess }: CreateGen0SectionProps) {
  const { address } = useAccount();

  // Read contract owner
  const { data: contractOwner } = useReadContract({
    address: CONTRACT_ADDRESS,
    abi: CRYPTO_KITTY_ABI,
    functionName: 'owner',
  });

  // Read gen0Counter
  const { data: gen0Counter } = useReadContract({
    address: CONTRACT_ADDRESS,
    abi: CRYPTO_KITTY_ABI,
    functionName: 'gen0Counter',
  });

  // Read GEN0_LIMIT
  const { data: gen0Limit } = useReadContract({
    address: CONTRACT_ADDRESS,
    abi: CRYPTO_KITTY_ABI,
    functionName: 'GEN0_LIMIT',
  });

  const { writeContract, data: hash, isPending, error } = useWriteContract();
  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({
    hash,
  });

  const isOwner = address && contractOwner && address.toLowerCase() === contractOwner.toLowerCase();
  const counter = gen0Counter ? Number(gen0Counter) : 0;
  const limit = gen0Limit ? Number(gen0Limit) : 1000;
  const remaining = limit - counter;

  const handleCreateGen0 = async () => {
    if (!isOwner) return;

    try {
      writeContract({
        address: CONTRACT_ADDRESS,
        abi: CRYPTO_KITTY_ABI,
        functionName: 'createGen0Kitty',
      });
    } catch (err) {
      console.error('Create Gen-0 error:', err);
    }
  };

  if (isSuccess && onSuccess) {
    setTimeout(() => {
      onSuccess();
    }, 2000);
  }

  return (
    <div className="rounded-2xl bg-gradient-to-br from-kitty-violet-light to-kitty-sizzurp-light backdrop-blur-sm border-2 border-kitty-violet/30 p-4 md:p-6 space-y-3 md:space-y-4 shadow-lg">
      <div className="flex items-center space-x-2 md:space-x-3">
        <div className="bg-gradient-to-br from-kitty-sizzurp to-kitty-violet p-2 md:p-3 rounded-lg shadow-md">
          <Beaker className="w-5 h-5 md:w-6 md:h-6 text-white" />
        </div>
        <div>
          <h2 className="text-lg md:text-xl font-bold bg-gradient-to-r from-kitty-sizzurp to-kitty-violet bg-clip-text text-transparent">
            Gen-0 Lab
          </h2>
          <p className="text-xs md:text-sm text-gray-700">Create genesis kitties (Owner Only)</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-2 md:gap-4">
        <div className="bg-white/60 rounded-lg p-2 md:p-3 text-center border border-gray-200/50 shadow-sm">
          <p className="text-xs text-gray-600 mb-1">Created</p>
          <p className="text-xl md:text-2xl font-bold text-kitty-topaz">{counter}</p>
        </div>
        <div className="bg-white/60 rounded-lg p-2 md:p-3 text-center border border-gray-200/50 shadow-sm">
          <p className="text-xs text-gray-600 mb-1">Limit</p>
          <p className="text-xl md:text-2xl font-bold text-kitty-bubblegum">{limit}</p>
        </div>
        <div className="bg-white/60 rounded-lg p-2 md:p-3 text-center border border-gray-200/50 shadow-sm">
          <p className="text-xs text-gray-600 mb-1">Remaining</p>
          <p className="text-xl md:text-2xl font-bold text-kitty-strawberry">{remaining}</p>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="space-y-2">
        <div className="flex justify-between text-xs text-gray-700">
          <span>Progress</span>
          <span>{counter} / {limit}</span>
        </div>
        <div className="h-3 bg-white/60 rounded-full overflow-hidden border border-gray-200/50 shadow-inner">
          <div
            className="h-full bg-gradient-to-r from-kitty-sizzurp to-kitty-violet transition-all duration-500 shadow-sm"
            style={{ width: `${(counter / limit) * 100}%` }}
          />
        </div>
      </div>

      {/* Create Button or Warning */}
      {!address ? (
        <div className="p-4 bg-kitty-gold-light border-2 border-kitty-gold/40 rounded-lg flex items-start space-x-2 text-kitty-chestnut text-sm shadow-sm">
          <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
          <span>Connect your wallet to create Gen-0 kitties</span>
        </div>
      ) : !isOwner ? (
        <div className="p-4 bg-kitty-pumpkin-light border-2 border-kitty-pumpkin/40 rounded-lg flex items-start space-x-2 text-kitty-chestnut text-sm shadow-sm">
          <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
          <span>Only the contract owner can create Gen-0 kitties</span>
        </div>
      ) : remaining === 0 ? (
        <div className="p-4 bg-kitty-strawberry-light border-2 border-kitty-strawberry/40 rounded-lg flex items-start space-x-2 text-kitty-strawberry text-sm shadow-sm">
          <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
          <span>Gen-0 limit reached. No more Gen-0 kitties can be created.</span>
        </div>
      ) : (
        <button
          onClick={handleCreateGen0}
          disabled={isPending || isConfirming || remaining === 0}
          className="w-full py-2.5 md:py-3 bg-gradient-to-r from-kitty-sizzurp to-kitty-violet hover:from-kitty-violet hover:to-kitty-sizzurp disabled:from-gray-400 disabled:to-gray-500 text-white rounded-lg font-bold text-sm md:text-base transition-all duration-200 hover:scale-105 disabled:scale-100 disabled:cursor-not-allowed flex items-center justify-center space-x-2 shadow-md"
        >
          {isPending || isConfirming ? (
            <>
              <Loader2 className="w-4 h-4 md:w-5 md:h-5 animate-spin" />
              <span>{isPending ? 'Confirming...' : 'Creating...'}</span>
            </>
          ) : isSuccess ? (
            <>
              <Sparkles className="w-4 h-4 md:w-5 md:h-5" />
              <span>Gen-0 Kitty Created!</span>
            </>
          ) : (
            <>
              <Beaker className="w-4 h-4 md:w-5 md:h-5" />
              <span>Create Gen-0 Kitty</span>
            </>
          )}
        </button>
      )}

      {/* Status Messages */}
      {error && (
        <div className="p-2 md:p-3 bg-kitty-strawberry-light border-2 border-kitty-strawberry/40 rounded-lg text-kitty-strawberry text-xs md:text-sm shadow-sm">
          Error: {error.message}
        </div>
      )}
      {isSuccess && (
        <div className="p-2 md:p-3 bg-kitty-mintgreen-light border-2 border-kitty-mintgreen/40 rounded-lg text-kitty-topaz text-xs md:text-sm shadow-sm">
          Successfully created a Gen-0 kitty!
        </div>
      )}
    </div>
  );
}
