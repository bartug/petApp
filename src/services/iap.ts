import {PRODUCTS} from '../game/constants';

const skuOf = (id: string) => `pocketpet.${id}`;

export const ALL_SKUS: string[] = [
  ...PRODUCTS.skins.filter(s => !('free' in s) || !s.free).map(s => skuOf(s.id)),
  ...PRODUCTS.costumes.map(s => skuOf(s.id)),
  ...PRODUCTS.colors.filter(s => !('free' in s) || !s.free).map(s => skuOf(s.id)),
  ...PRODUCTS.coins.map(s => skuOf(s.id)),
];

export const initIAP = async (
  _onPurchase: (purchase: any) => Promise<void>,
  _onError: (err: unknown) => void,
) => {
  return;
};

export const tearDownIAP = async () => {
  return;
};

export const fetchProducts = async () => {
  return [];
};

export const buyProduct = async (_productId: string) => {
  return;
};

export const productIdFromSku = (sku: string): string => {
  return sku.startsWith('pocketpet.') ? sku.slice('pocketpet.'.length) : sku;
};
