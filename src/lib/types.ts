export interface Kitty {
  id: number;
  genes: bigint;
  birthTime: number;
  momId: number;
  dadId: number;
  generation: number;
  owner?: string;
}

export interface KittyCardData extends Kitty {
  approvedAddress?: string;
}
