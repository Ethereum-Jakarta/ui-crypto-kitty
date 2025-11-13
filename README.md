# CryptoKitty Lab

A beautiful, modern Web3 dApp for collecting, breeding, and managing CryptoKitty NFTs on the blockchain.

Built with **Vite + React + TypeScript + Tailwind CSS + Wagmi + Viem + RainbowKit**.

## Features

- **Connect Wallet**: Seamless Web3 wallet connection with RainbowKit
- **View Kitties**: Browse all kitties and your personal collection
- **Breed Kitties**: Combine two kitties to create unique offspring
- **Transfer & Approve**: Full NFT management capabilities
- **Gen-0 Creation**: Owner-only feature to mint genesis kitties
- **Beautiful UI**: Modern glassmorphism design with cat-themed colors and animations

## Tech Stack

- **Build Tool**: Vite 5.x
- **Framework**: React 18
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Web3 Integration**: Wagmi v2, Viem, RainbowKit
- **Icons**: Lucide React
- **Date Formatting**: date-fns

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm
- A Web3 wallet (MetaMask, Rainbow, etc.)
- WalletConnect Project ID (get from https://cloud.walletconnect.com)

### Installation

1. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

2. Get your WalletConnect Project ID:
   - Visit https://cloud.walletconnect.com
   - Create a free account and project
   - Copy your Project ID

3. Update the WalletConnect Project ID in `src/lib/wagmi.ts`:
```typescript
export const config = getDefaultConfig({
  appName: 'CryptoKitty Lab',
  projectId: 'YOUR_PROJECT_ID_HERE', // Replace with your actual Project ID
  chains: [sepolia, hardhat, mainnet],
});
```

4. Your contract address is already configured in `src/lib/cryptoKittyContract.ts`:
```typescript
export const CONTRACT_ADDRESS = "0xdd441bE1D67612b4C70a121DA5Ff0D6339eC21a0" as `0x${string}`;
```

### Development

Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
# or
yarn build
# or
pnpm build
```

The built files will be in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
# or
yarn preview
# or
pnpm preview
```

## Project Structure

```
crypto-kitty-lab/
├── src/
│   ├── components/
│   │   ├── Navbar.tsx              # Top navigation bar
│   │   ├── StatCard.tsx            # Statistics display card
│   │   ├── KittyCard.tsx           # Individual kitty display
│   │   ├── KittyVisual.tsx         # Kitty visual representation
│   │   ├── BreedPanel.tsx          # Breeding interface
│   │   ├── CreateGen0Section.tsx   # Gen-0 creation panel
│   │   ├── TransferModal.tsx       # Transfer modal
│   │   └── ApproveModal.tsx        # Approval modal
│   ├── lib/
│   │   ├── cryptoKittyContract.ts  # Contract ABI and address
│   │   ├── wagmi.ts                # Wagmi configuration
│   │   ├── types.ts                # TypeScript types
│   │   └── utils.ts                # Utility functions
│   ├── App.tsx                     # Main app component
│   ├── main.tsx                    # Entry point
│   ├── providers.tsx               # Web3 providers setup
│   └── index.css                   # Global styles
├── public/                         # Static assets
├── index.html                      # HTML entry point
├── vite.config.ts                  # Vite configuration
├── tailwind.config.ts              # Tailwind configuration
└── tsconfig.json                   # TypeScript configuration
```

## Key Components

### KittyCard
Displays individual kitty information including:
- Unique ID and generation
- DNA/genes visualization with color gradients
- Parent information (Mom/Dad IDs)
- Birth timestamp (formatted)
- Action buttons (breed, transfer, approve)

### BreedPanel
Interactive breeding interface:
- Select mom and dad from owned kitties
- Preview breeding pair with visual representation
- Execute breeding transaction
- Real-time transaction status and error handling

### CreateGen0Section
Owner-only genesis kitty creation:
- Progress tracking (created/limit)
- Visual progress bar
- One-click minting with transaction feedback
- Access control (only contract owner can mint)

## Customization

### Changing Networks

Edit `src/lib/wagmi.ts` to configure different chains:

```typescript
import { mainnet, polygon, arbitrum } from 'wagmi/chains';

export const config = getDefaultConfig({
  // ...
  chains: [mainnet, polygon, arbitrum],
  // ...
});
```

### Styling

The app uses Tailwind CSS with custom theme colors defined in `tailwind.config.ts`. Main accent colors:
- Purple: `#a855f7`
- Pink: `#ec4899`
- Cyan: `#06b6d4`

### Kitty Visuals

Kitty appearances are generated from their genes in `src/lib/utils.ts`:
- `getKittyColors()`: Generates gradient colors based on gene sequence
- `truncateGenes()`: Formats long gene strings for display
- `formatBirthTime()`: Converts timestamps to readable dates

## Smart Contract

The dApp connects to the CryptoKitty smart contract deployed at:
```
0xdd441bE1D67612b4C70a121DA5Ff0D6339eC21a0
```

Make sure your contract is deployed to the network you're using (Sepolia, Hardhat, etc.).

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project to Vercel
3. Deploy!

### Netlify

1. Build the project: `npm run build`
2. Deploy the `dist/` folder to Netlify

### Other Platforms

Any static hosting platform that supports SPAs will work. Just build and upload the `dist/` folder.

## Troubleshooting

**Issue**: Wallet won't connect
- Make sure you have a WalletConnect Project ID configured
- Check that your wallet extension is installed and unlocked

**Issue**: Contract reads failing
- Verify the contract address is correct
- Ensure you're connected to the right network
- Check that the contract is deployed on the selected network

**Issue**: TypeScript errors
- Run `npm install` to ensure all dependencies are installed
- Check that all imports are correct

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License

---

Built with ❤️ by the CryptoKitty Lab team
