interface StatCardProps {
  label: string;
  value: string | number;
  icon?: React.ReactNode;
  gradient?: string;
}

export default function StatCard({ label, value, icon, gradient = 'from-kitty-coral to-kitty-babyblue' }: StatCardProps) {
  return (
    <div className="relative overflow-hidden rounded-xl md:rounded-2xl bg-white/70 backdrop-blur-sm border-2 border-gray-200/50 p-4 md:p-6 hover:border-gray-300 hover:shadow-xl transition-all duration-300">
      {/* Background gradient */}
      <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-10`} />

      <div className="relative z-10">
        <div className="flex items-center justify-between mb-1 md:mb-2">
          <p className="text-xs md:text-sm text-gray-600 font-medium">{label}</p>
          {icon && (
            <div className={`bg-gradient-to-br ${gradient} p-1.5 md:p-2 rounded-lg shadow-md`}>
              {icon}
            </div>
          )}
        </div>
        <p className={`text-2xl md:text-3xl font-bold bg-gradient-to-r ${gradient} bg-clip-text text-transparent`}>
          {value}
        </p>
      </div>
    </div>
  );
}
