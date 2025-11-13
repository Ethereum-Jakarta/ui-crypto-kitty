
import { KittyCardData } from '@/lib/types';
import { formatBirthTime, truncateGenes } from '@/lib/utils';
import KittyVisual from './KittyVisual';
import { Heart, Send, CheckCircle, Calendar, Dna } from 'lucide-react';

interface KittyCardProps {
  kitty: KittyCardData;
  isOwned?: boolean;
  onSelectMom?: (id: number) => void;
  onSelectDad?: (id: number) => void;
  onTransfer?: (id: number) => void;
  onApprove?: (id: number) => void;
}

export default function KittyCard({
  kitty,
  isOwned = false,
  onSelectMom,
  onSelectDad,
  onTransfer,
  onApprove
}: KittyCardProps) {
  return (
    <div className="group relative overflow-hidden rounded-2xl bg-white/80 backdrop-blur-sm border-2 border-gray-200/60 hover:border-kitty-coral/60 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-kitty-coral/20">
      {/* Kitty ID Badge */}
      <div className="absolute top-3 right-3 md:top-4 md:right-4 z-20 bg-kitty-babyblue backdrop-blur-sm px-2 md:px-3 py-0.5 md:py-1 rounded-full text-xs md:text-sm font-bold text-white shadow-md">
        #{kitty.id}
      </div>

      {/* Generation Badge */}
      <div className="absolute top-3 left-3 md:top-4 md:left-4 z-20 bg-kitty-bubblegum backdrop-blur-sm px-2 md:px-3 py-0.5 md:py-1 rounded-full text-xs font-bold text-white shadow-md">
        Gen {kitty.generation}
      </div>

      {/* Kitty Visual */}
      <div className="flex justify-center pt-14 md:pt-16 pb-4 md:pb-6 bg-gradient-to-b from-kitty-babyblue-light/30 to-transparent">
        <KittyVisual genes={kitty.genes} size="lg" />
      </div>

      {/* Kitty Info */}
      <div className="p-4 md:p-6 space-y-3 md:space-y-4">
        {/* Genes */}
        <div className="flex items-center space-x-2 text-xs md:text-sm">
          <Dna className="w-4 h-4 text-kitty-sizzurp flex-shrink-0" />
          <span className="text-gray-600">DNA:</span>
          <code className="text-kitty-topaz font-mono text-xs bg-kitty-topaz-light/40 px-2 py-1 rounded border border-kitty-topaz/20">
            {truncateGenes(kitty.genes)}
          </code>
        </div>

        {/* Birth Time */}
        <div className="flex items-center space-x-2 text-xs md:text-sm">
          <Calendar className="w-4 h-4 text-kitty-strawberry flex-shrink-0" />
          <span className="text-gray-600">Born:</span>
          <span className="text-gray-700 text-xs">{formatBirthTime(kitty.birthTime)}</span>
        </div>

        {/* Parents */}
        {kitty.generation > 0 && (
          <div className="flex items-center space-x-3 md:space-x-4 text-xs md:text-sm">
            <div className="flex items-center space-x-1 md:space-x-2">
              <Heart className="w-4 h-4 text-kitty-bubblegum flex-shrink-0" />
              <span className="text-gray-600">Mom:</span>
              <span className="text-kitty-bubblegum font-semibold">#{kitty.momId}</span>
            </div>
            <div className="flex items-center space-x-1 md:space-x-2">
              <Heart className="w-4 h-4 text-kitty-babyblue flex-shrink-0" />
              <span className="text-gray-600">Dad:</span>
              <span className="text-kitty-babyblue font-semibold">#{kitty.dadId}</span>
            </div>
          </div>
        )}

        {/* Approved Address */}
        {kitty.approvedAddress && kitty.approvedAddress !== '0x0000000000000000000000000000000000000000' && (
          <div className="flex items-center space-x-2 text-xs md:text-sm">
            <CheckCircle className="w-4 h-4 text-kitty-mintgreen flex-shrink-0" />
            <span className="text-gray-600">Approved</span>
          </div>
        )}

        {/* Actions - Only show if owned */}
        {isOwned && (
          <div className="pt-3 md:pt-4 border-t border-gray-200/60 space-y-2">
            <div className="grid grid-cols-2 gap-2">
              {onSelectMom && (
                <button
                  onClick={() => onSelectMom(kitty.id)}
                  className="px-3 md:px-4 py-1.5 md:py-2 bg-kitty-bubblegum/20 hover:bg-kitty-bubblegum/30 border-2 border-kitty-bubblegum/40 hover:border-kitty-bubblegum rounded-lg text-xs md:text-sm font-medium text-kitty-bubblegum transition-all duration-200 hover:scale-105 shadow-sm"
                >
                  Use as Mom
                </button>
              )}
              {onSelectDad && (
                <button
                  onClick={() => onSelectDad(kitty.id)}
                  className="px-3 md:px-4 py-1.5 md:py-2 bg-kitty-babyblue/20 hover:bg-kitty-babyblue/30 border-2 border-kitty-babyblue/40 hover:border-kitty-babyblue rounded-lg text-xs md:text-sm font-medium text-kitty-babyblue transition-all duration-200 hover:scale-105 shadow-sm"
                >
                  Use as Dad
                </button>
              )}
            </div>
            <div className="grid grid-cols-2 gap-2">
              {onTransfer && (
                <button
                  onClick={() => onTransfer(kitty.id)}
                  className="px-3 md:px-4 py-1.5 md:py-2 bg-kitty-sizzurp/20 hover:bg-kitty-sizzurp/30 border-2 border-kitty-sizzurp/40 hover:border-kitty-sizzurp rounded-lg text-xs md:text-sm font-medium text-kitty-sizzurp transition-all duration-200 hover:scale-105 flex items-center justify-center space-x-1 shadow-sm"
                >
                  <Send className="w-3 h-3" />
                  <span>Transfer</span>
                </button>
              )}
              {onApprove && (
                <button
                  onClick={() => onApprove(kitty.id)}
                  className="px-3 md:px-4 py-1.5 md:py-2 bg-kitty-mintgreen/20 hover:bg-kitty-mintgreen/30 border-2 border-kitty-mintgreen/40 hover:border-kitty-mintgreen rounded-lg text-xs md:text-sm font-medium text-kitty-topaz transition-all duration-200 hover:scale-105 flex items-center justify-center space-x-1 shadow-sm"
                >
                  <CheckCircle className="w-3 h-3" />
                  <span>Approve</span>
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
