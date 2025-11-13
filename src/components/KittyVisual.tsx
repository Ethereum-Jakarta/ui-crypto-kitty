import { getKittyColors } from '@/lib/utils';

interface KittyVisualProps {
  genes: bigint;
  size?: 'sm' | 'md' | 'lg';
}

export default function KittyVisual({ genes, size = 'md' }: KittyVisualProps) {
  const colors = getKittyColors(genes);

  const sizeClasses = {
    sm: 'w-16 h-16 text-2xl',
    md: 'w-24 h-24 text-4xl',
    lg: 'w-32 h-32 text-5xl',
  };

  return (
    <div className="relative">
      <div
        className={`${sizeClasses[size]} rounded-full flex items-center justify-center relative overflow-hidden`}
        style={{
          background: `linear-gradient(135deg, ${colors[0]}, ${colors[1]}, ${colors[2]})`,
        }}
      >
        {/* Cat emoji */}
        <span className="relative z-10 filter drop-shadow-lg">🐱</span>

        {/* Subtle pattern overlay */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `radial-gradient(circle, ${colors[0]} 1px, transparent 1px)`,
            backgroundSize: '8px 8px',
          }}
        />
      </div>

      {/* Glow effect */}
      <div
        className={`absolute inset-0 ${sizeClasses[size]} rounded-full blur-xl opacity-50`}
        style={{
          background: `linear-gradient(135deg, ${colors[0]}, ${colors[1]})`,
        }}
      />
    </div>
  );
}
