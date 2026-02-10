
export interface RFIDInstance {
  tagId: string;
  status: 'In Stock' | 'Sold' | 'Reserved';
  battery?: number;
  lastSeen?: string;
}

export interface ClothingItem {
  id: string;
  sku: string;
  name: string;
  category: string;
  size: string;
  color: string;
  price: number;
  imageUrl: string;
  stockLevel: number;
  rfidTag: string; // This will act as a primary example or template
  location: string;
  instances?: RFIDInstance[]; // List of specific physical items
}

export enum AppState {
  IDLE = 'IDLE',
  SEARCHING = 'SEARCHING',
  SELECTING_TAG = 'SELECTING_TAG',
  LOCATING = 'LOCATING',
  FOUND = 'FOUND'
}

export interface SearchResult {
  items: ClothingItem[];
  aiAdvice?: string;
}
