import { useState, useEffect } from 'react';
import { useAccount, useReadContract, usePublicClient } from 'wagmi';
import { CONTRACT_ADDRESS, CRYPTO_KITTY_ABI } from '@/lib/cryptoKittyContract';
import { Kitty, KittyCardData } from '@/lib/types';
import { Providers } from './providers';
import Navbar from '@/components/Navbar';
import StatCard from '@/components/StatCard';
import KittyCard from '@/components/KittyCard';
import BreedPanel from '@/components/BreedPanel';
import CreateGen0Section from '@/components/CreateGen0Section';
import TransferModal from '@/components/TransferModal';
import ApproveModal from '@/components/ApproveModal';
import { Cat, TrendingUp, Beaker, Sparkles, Heart, Dna } from 'lucide-react';

function Dashboard() {
  const { address, isConnected } = useAccount();
  const publicClient = usePublicClient();
  const [ownedKitties, setOwnedKitties] = useState<KittyCardData[]>([]);
  const [allKitties, setAllKitties] = useState<Kitty[]>([]);
  const [transferKittyId, setTransferKittyId] = useState<number | null>(null);
  const [approveKittyId, setApproveKittyId] = useState<number | null>(null);
  const [showAllKitties, setShowAllKitties] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  // Read total kitties
  const { data: totalKitties, refetch: refetchTotal } = useReadContract({
    address: CONTRACT_ADDRESS,
    abi: CRYPTO_KITTY_ABI,
    functionName: 'getTotalKitties',
  });

  // Read gen0 counter
  const { data: gen0Counter, refetch: refetchGen0 } = useReadContract({
    address: CONTRACT_ADDRESS,
    abi: CRYPTO_KITTY_ABI,
    functionName: 'gen0Counter',
  });

  // Read gen0 limit
  const { data: gen0Limit } = useReadContract({
    address: CONTRACT_ADDRESS,
    abi: CRYPTO_KITTY_ABI,
    functionName: 'GEN0_LIMIT',
  });

  // Read owned kitty IDs
  const { data: ownedKittyIds, refetch: refetchOwned } = useReadContract({
    address: CONTRACT_ADDRESS,
    abi: CRYPTO_KITTY_ABI,
    functionName: 'getKittiesByOwner',
    args: address ? [address] : undefined,
    query: {
      enabled: !!address,
    },
  });

  // Refresh all data
  const refreshData = () => {
    setRefreshKey(prev => prev + 1);
    refetchTotal();
    refetchGen0();
    refetchOwned();
  };

  // Fetch owned kitties details
  useEffect(() => {
    const fetchOwnedKitties = async () => {
      if (!ownedKittyIds || ownedKittyIds.length === 0 || !publicClient) {
        setOwnedKitties([]);
        return;
      }

      try {
        const kittiesPromises = ownedKittyIds.map(async (id) => {
          try {
            // Fetch kitty details
            const kittyData = await publicClient.readContract({
              address: CONTRACT_ADDRESS,
              abi: CRYPTO_KITTY_ABI,
              functionName: 'getKitty',
              args: [BigInt(id)],
            });

            // Fetch approved address
            let approvedAddress = '';
            try {
              approvedAddress = await publicClient.readContract({
                address: CONTRACT_ADDRESS,
                abi: CRYPTO_KITTY_ABI,
                functionName: 'getApproved',
                args: [BigInt(id)],
              }) as string;
            } catch (e) {
              console.error(`Error fetching approved for kitty ${id}:`, e);
            }

            return {
              id: Number(id),
              genes: kittyData[0],
              birthTime: Number(kittyData[1]),
              momId: Number(kittyData[2]),
              dadId: Number(kittyData[3]),
              generation: Number(kittyData[4]),
              approvedAddress,
            };
          } catch (error) {
            console.error(`Error fetching kitty ${id}:`, error);
            return null;
          }
        });

        const kitties = await Promise.all(kittiesPromises);
        setOwnedKitties(kitties.filter((k): k is KittyCardData => k !== null));
      } catch (error) {
        console.error('Error fetching owned kitties:', error);
      }
    };

    fetchOwnedKitties();
  }, [ownedKittyIds, refreshKey, publicClient]);

  // Fetch all kitties (for "All Kitties" section)
  useEffect(() => {
    const fetchAllKitties = async () => {
      if (!totalKitties || !publicClient) return;

      const total = Number(totalKitties);
      const maxToShow = Math.min(total, 20); // Show first 20

      try {
        const kittiesPromises = Array.from({ length: maxToShow }, async (_, i) => {
          try {
            const kittyData = await publicClient.readContract({
              address: CONTRACT_ADDRESS,
              abi: CRYPTO_KITTY_ABI,
              functionName: 'getKitty',
              args: [BigInt(i)],
            });

            return {
              id: i,
              genes: kittyData[0],
              birthTime: Number(kittyData[1]),
              momId: Number(kittyData[2]),
              dadId: Number(kittyData[3]),
              generation: Number(kittyData[4]),
            };
          } catch (error) {
            console.error(`Error fetching kitty ${i}:`, error);
            return null;
          }
        });

        const kitties = await Promise.all(kittiesPromises);
        setAllKitties(kitties.filter((k): k is Kitty => k !== null));
      } catch (error) {
        console.error('Error fetching all kitties:', error);
      }
    };

    if (showAllKitties) {
      fetchAllKitties();
    }
  }, [totalKitties, showAllKitties, refreshKey, publicClient]);

  return (
    <div className="min-h-screen">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Hero Section */}
        <div className="text-center space-y-4 py-8 md:py-12 px-4">
          <div className="flex justify-center mb-4">
            <div className="relative">
              <div className="w-16 h-16 md:w-20 md:h-20 bg-gradient-to-br from-kitty-coral to-kitty-bubblegum rounded-full flex items-center justify-center text-3xl md:text-4xl animate-float shadow-lg">
                🐱
              </div>
              <div className="absolute inset-0 w-16 h-16 md:w-20 md:h-20 bg-gradient-to-br from-kitty-coral to-kitty-bubblegum rounded-full blur-2xl opacity-50" />
            </div>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-kitty-babyblue via-kitty-coral to-kitty-violet bg-clip-text text-transparent px-4">
            Welcome to CryptoKitty Lab
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-gray-700 max-w-2xl mx-auto px-4">
            Collect, breed, and manage your adorable on-chain kitties in this decentralized breeding laboratory
          </p>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatCard
            label="Total Kitties"
            value={totalKitties ? Number(totalKitties) : 0}
            icon={<Cat className="w-5 h-5 text-white" />}
            gradient="from-kitty-coral to-kitty-babyblue"
          />
          <StatCard
            label="Gen-0 Created"
            value={gen0Counter ? Number(gen0Counter) : 0}
            icon={<Beaker className="w-5 h-5 text-white" />}
            gradient="from-kitty-mintgreen to-kitty-topaz"
          />
          <StatCard
            label="Gen-0 Limit"
            value={gen0Limit ? Number(gen0Limit) : 1000}
            icon={<TrendingUp className="w-5 h-5 text-white" />}
            gradient="from-kitty-pumpkin to-kitty-gold"
          />
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
          {/* Left Column - Actions */}
          <div className="lg:col-span-1 space-y-4 md:space-y-6">
            {/* Gen-0 Creation */}
            <CreateGen0Section onSuccess={refreshData} />

            {/* Breed Panel */}
            {isConnected && ownedKitties.length >= 2 && (
              <BreedPanel ownedKitties={ownedKitties} onBreedSuccess={refreshData} />
            )}
          </div>

          {/* Right Column - Kitty Collections */}
          <div className="lg:col-span-2 space-y-6 md:space-y-8">
            {/* Your Kitties */}
            {isConnected ? (
              <div className="space-y-4">
                <div className="flex items-center flex-wrap gap-2 md:gap-3">
                  <Heart className="w-5 h-5 md:w-6 md:h-6 text-kitty-strawberry" />
                  <h2 className="text-xl md:text-2xl font-bold text-gray-800">Your Kitties</h2>
                  <span className="px-3 py-1 bg-kitty-bubblegum/20 border border-kitty-bubblegum/40 rounded-full text-xs md:text-sm font-semibold text-kitty-bubblegum">
                    {ownedKitties.length}
                  </span>
                </div>

                {ownedKitties.length === 0 ? (
                  <div className="text-center py-16 rounded-2xl bg-white/60 backdrop-blur-sm border-2 border-kitty-babyblue/30 shadow-lg">
                    <div className="text-6xl mb-4">😿</div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">No Kitties Yet</h3>
                    <p className="text-gray-600">You don't own any kitties yet.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
                    {ownedKitties.map((kitty) => (
                      <KittyCard
                        key={kitty.id}
                        kitty={kitty}
                        isOwned={true}
                        onTransfer={setTransferKittyId}
                        onApprove={setApproveKittyId}
                      />
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center py-12 md:py-16 px-4 rounded-2xl bg-gradient-to-br from-kitty-coral-light to-kitty-babyblue-light border-2 border-kitty-coral/30 shadow-lg">
                <Sparkles className="w-12 h-12 md:w-16 md:h-16 mx-auto mb-4 text-kitty-topaz" />
                <h3 className="text-xl md:text-2xl font-semibold text-gray-800 mb-2">Connect Your Wallet</h3>
                <p className="text-sm md:text-base text-gray-600">Connect your wallet to see your kitties and start breeding!</p>
              </div>
            )}

            {/* All Kitties Section */}
            <div className="space-y-4">
              <div className="flex items-center justify-between flex-wrap gap-3">
                <div className="flex items-center flex-wrap gap-2 md:gap-3">
                  <Dna className="w-5 h-5 md:w-6 md:h-6 text-kitty-sizzurp" />
                  <h2 className="text-xl md:text-2xl font-bold text-gray-800">All Kitties</h2>
                  {totalKitties && (
                    <span className="px-3 py-1 bg-kitty-sizzurp/20 border border-kitty-sizzurp/40 rounded-full text-xs md:text-sm font-semibold text-kitty-sizzurp">
                      {Number(totalKitties)}
                    </span>
                  )}
                </div>
                {!showAllKitties && (
                  <button
                    onClick={() => setShowAllKitties(true)}
                    className="px-3 md:px-4 py-2 bg-kitty-topaz/20 hover:bg-kitty-topaz/30 border-2 border-kitty-topaz/50 hover:border-kitty-topaz rounded-lg text-xs md:text-sm font-medium text-kitty-topaz transition-all duration-200 hover:scale-105 shadow-sm"
                  >
                    Show All
                  </button>
                )}
              </div>

              {showAllKitties && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
                  {allKitties.map((kitty) => (
                    <KittyCard key={kitty.id} kitty={kitty} isOwned={false} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Modals */}
      {transferKittyId !== null && (
        <TransferModal
          kittyId={transferKittyId}
          onClose={() => setTransferKittyId(null)}
          onSuccess={refreshData}
        />
      )}

      {approveKittyId !== null && (
        <ApproveModal
          kittyId={approveKittyId}
          currentApproved={ownedKitties.find(k => k.id === approveKittyId)?.approvedAddress}
          onClose={() => setApproveKittyId(null)}
          onSuccess={refreshData}
        />
      )}
    </div>
  );
}

function App() {
  return (
    <Providers>
      <Dashboard />
    </Providers>
  );
}

export default App;
