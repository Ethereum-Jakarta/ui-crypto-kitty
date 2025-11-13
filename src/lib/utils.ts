import { format } from 'date-fns';

/**
 * Format a timestamp to a human-readable date/time
 */
export function formatBirthTime(timestamp: number): string {
  return format(new Date(timestamp * 1000), 'PPpp');
}

/**
 * Truncate a long hex string or bigint for display
 */
export function truncateGenes(genes: bigint | string): string {
  const str = genes.toString();
  if (str.length <= 12) return str;
  return `${str.slice(0, 6)}...${str.slice(-4)}`;
}

/**
 * Truncate address
 */
export function truncateAddress(address: string): string {
  if (!address) return '';
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

/**
 * Official CryptoKitties color palette
 */
const CRYPTOKITTIES_COLORS = [
  { name: 'coral', main: '#45f0f4', light: '#c5eefa' },
  { name: 'babyblue', main: '#4eb4f9', light: '#dcebfc' },
  { name: 'topaz', main: '#0ba09c', light: '#d1eeeb' },
  { name: 'mintgreen', main: '#43edac', light: '#cdf5d4' },
  { name: 'limegreen', main: '#aef72f', light: '#d9f5cb' },
  { name: 'babypuke', main: '#bcba5e', light: '#eff1e0' },
  { name: 'chestnut', main: '#a56429', light: '#efe1da' },
  { name: 'strawberry', main: '#ef4b62', light: '#fcdede' },
  { name: 'pumpkin', main: '#ffa039', light: '#fae1ca' },
  { name: 'gold', main: '#fcdf35', light: '#faf4cf' },
  { name: 'sizzurp', main: '#7c40ff', light: '#dfdffa' },
  { name: 'bubblegum', main: '#ef52d1', light: '#fadff4' },
  { name: 'violet', main: '#ba8aff', light: '#ede2f5' },
  { name: 'thundergrey', main: '#828282', light: '#eee9e8' },
];

/**
 * Generate visual representation colors from genes using official CryptoKitties colors
 * Returns array of gradient colors based on gene sequence
 */
export function getKittyColors(genes: bigint): string[] {
  const geneStr = genes.toString();

  // Use different parts of genes to pick colors from the official palette
  const color1Idx = Number(geneStr.slice(0, 2)) % CRYPTOKITTIES_COLORS.length;
  const color2Idx = Number(geneStr.slice(-2)) % CRYPTOKITTIES_COLORS.length;
  const color3Idx = Number(geneStr.slice(Math.floor(geneStr.length / 2), Math.floor(geneStr.length / 2) + 2)) % CRYPTOKITTIES_COLORS.length;

  return [
    CRYPTOKITTIES_COLORS[color1Idx].main,
    CRYPTOKITTIES_COLORS[color2Idx].main,
    CRYPTOKITTIES_COLORS[color3Idx].light,
  ];
}

/**
 * Generate kitty pattern type from genes
 */
export function getKittyPattern(genes: bigint): 'spots' | 'stripes' | 'solid' {
  const val = Number(genes % 3n);
  if (val === 0) return 'spots';
  if (val === 1) return 'stripes';
  return 'solid';
}

/**
 * Get primary color name from genes
 */
export function getKittyColorName(genes: bigint): string {
  const geneStr = genes.toString();
  const colorIdx = Number(geneStr.slice(0, 2)) % CRYPTOKITTIES_COLORS.length;
  return CRYPTOKITTIES_COLORS[colorIdx].name;
}
