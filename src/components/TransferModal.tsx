
import { useState } from 'react';
import { useAccount, useWriteContract, useWaitForTransactionReceipt } from 'wagmi';
import { CONTRACT_ADDRESS, CRYPTO_KITTY_ABI } from '@/lib/cryptoKittyContract';
import { X, Send, Loader2, CheckCircle } from 'lucide-react';
import { isAddress } from 'viem';

interface TransferModalProps {
  kittyId: number;
  onClose: () => void;
  onSuccess?: () => void;
}

export default function TransferModal({ kittyId, onClose, onSuccess }: TransferModalProps) {
  const [recipient, setRecipient] = useState('');
  const { address } = useAccount();

  const { writeContract, data: hash, isPending, error } = useWriteContract();
  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({
    hash,
  });

  const handleTransfer = async () => {
    if (!isAddress(recipient) || !address) return;

    try {
      writeContract({
        address: CONTRACT_ADDRESS,
        abi: CRYPTO_KITTY_ABI,
        functionName: 'transferFrom',
        args: [address, recipient as `0x${string}`, BigInt(kittyId)],
      });
    } catch (err) {
      console.error('Transfer error:', err);
    }
  };

  if (isSuccess && onSuccess) {
    setTimeout(() => {
      onSuccess();
      onClose();
    }, 2000);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="relative w-full max-w-md rounded-2xl bg-white/95 backdrop-blur-sm border-2 border-kitty-sizzurp/30 p-4 md:p-6 shadow-2xl">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 md:top-4 md:right-4 p-2 hover:bg-gray-200/50 rounded-lg transition-colors"
        >
          <X className="w-5 h-5 text-gray-700" />
        </button>

        {/* Header */}
        <div className="flex items-center space-x-2 md:space-x-3 mb-4 md:mb-6">
          <div className="bg-gradient-to-br from-kitty-sizzurp to-kitty-violet p-2 md:p-3 rounded-lg shadow-md">
            <Send className="w-5 h-5 md:w-6 md:h-6 text-white" />
          </div>
          <div>
            <h2 className="text-lg md:text-xl font-bold text-gray-800">Transfer Kitty</h2>
            <p className="text-xs md:text-sm text-gray-600">Send Kitty #{kittyId} to another address</p>
          </div>
        </div>

        {/* Form */}
        <div className="space-y-3 md:space-y-4">
          <div>
            <label className="block text-xs md:text-sm font-medium text-gray-700 mb-2">
              Recipient Address
            </label>
            <input
              type="text"
              value={recipient}
              onChange={(e) => setRecipient(e.target.value)}
              placeholder="0x..."
              className="w-full px-3 md:px-4 py-2 md:py-3 bg-white/80 border-2 border-kitty-sizzurp/40 rounded-lg text-gray-800 placeholder-gray-400 focus:outline-none focus:border-kitty-sizzurp transition-colors font-mono text-xs md:text-sm shadow-sm"
            />
            {recipient && !isAddress(recipient) && (
              <p className="text-kitty-strawberry text-xs mt-1">Invalid address format</p>
            )}
          </div>

          {/* Transfer Button */}
          <button
            onClick={handleTransfer}
            disabled={!recipient || !isAddress(recipient) || isPending || isConfirming}
            className="w-full py-2.5 md:py-3 bg-gradient-to-r from-kitty-sizzurp to-kitty-violet hover:from-kitty-violet hover:to-kitty-sizzurp disabled:from-gray-400 disabled:to-gray-500 text-white rounded-lg font-bold text-sm md:text-base transition-all duration-200 hover:scale-105 disabled:scale-100 disabled:cursor-not-allowed flex items-center justify-center space-x-2 shadow-md"
          >
            {isPending || isConfirming ? (
              <>
                <Loader2 className="w-4 h-4 md:w-5 md:h-5 animate-spin" />
                <span>{isPending ? 'Confirming...' : 'Transferring...'}</span>
              </>
            ) : isSuccess ? (
              <>
                <CheckCircle className="w-4 h-4 md:w-5 md:h-5" />
                <span>Transferred!</span>
              </>
            ) : (
              <>
                <Send className="w-4 h-4 md:w-5 md:h-5" />
                <span>Transfer Kitty</span>
              </>
            )}
          </button>

          {/* Status Messages */}
          {error && (
            <div className="p-3 bg-kitty-strawberry-light border-2 border-kitty-strawberry/40 rounded-lg text-kitty-strawberry text-xs md:text-sm shadow-sm">
              Error: {error.message}
            </div>
          )}
          {isSuccess && (
            <div className="p-3 bg-kitty-mintgreen-light border-2 border-kitty-mintgreen/40 rounded-lg text-kitty-topaz text-xs md:text-sm shadow-sm">
              Successfully transferred kitty!
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
