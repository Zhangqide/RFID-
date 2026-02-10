
import { ClothingItem } from './types';

export const MOCK_ITEMS: ClothingItem[] = [
  {
    id: '1',
    sku: 'TS-2024-BLK-M',
    name: 'Premium Cotton Oversized Tee',
    category: 'Tops',
    size: 'M',
    color: 'Midnight Black',
    price: 199.00,
    imageUrl: 'https://picsum.photos/seed/tee1/400/400',
    stockLevel: 12,
    rfidTag: 'E28011912000207B5',
    location: 'Aisle 4, Rack B',
    instances: [
      { tagId: 'E28011912000207B5', status: 'In Stock', battery: 92, lastSeen: '2 mins ago' },
      { tagId: 'E28011912000207B6', status: 'In Stock', battery: 88, lastSeen: '5 mins ago' },
      { tagId: 'E28011912000207B7', status: 'Reserved', battery: 95, lastSeen: '1 hour ago' },
    ]
  },
  {
    id: '2',
    sku: 'DNM-SLIM-32L',
    name: 'Vintage Slim Fit Denim',
    category: 'Bottoms',
    size: '32/32',
    color: 'Stone Wash Blue',
    price: 599.00,
    imageUrl: 'https://picsum.photos/seed/jean1/400/400',
    stockLevel: 5,
    rfidTag: 'E28011912000208C1',
    location: 'Aisle 2, Shelf 1',
    instances: [
      { tagId: 'E28011912000208C1', status: 'In Stock', battery: 45, lastSeen: 'Just now' },
      { tagId: 'E28011912000208C2', status: 'In Stock', battery: 76, lastSeen: '10 mins ago' },
    ]
  },
  {
    id: '3',
    sku: 'JCK-LITE-GRY-L',
    name: 'Lightweight Tech Shell',
    category: 'Outerwear',
    size: 'L',
    color: 'Cool Grey',
    price: 899.00,
    imageUrl: 'https://picsum.photos/seed/jck1/400/400',
    stockLevel: 2,
    rfidTag: 'E28011912000209A4',
    location: 'Outerwear Zone',
    instances: [
      { tagId: 'E28011912000209A4', status: 'In Stock', battery: 99, lastSeen: 'Just now' },
    ]
  }
];
