export type ProductCategory = 'skin' | 'costume' | 'color' | 'coins';

export interface ShopProduct {
  id: string;
  category: ProductCategory;
  title: string;
  description: string;
  price: string;
  coinPrice?: number;
  coinReward?: number;
  previewColor?: string;
  species?: string;
  comingSoon?: boolean;
}

export interface PurchaseResult {
  success: boolean;
  productId: string;
  error?: string;
}
