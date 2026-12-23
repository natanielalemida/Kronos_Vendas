import {useMutation} from '@tanstack/react-query';

import {ProductController} from '../controllers/product.controller';
import {ProductListItem} from '../types/product.types';

const controller = new ProductController();

// A mutation because each scan is a one-shot lookup that must never be cached.
export function useProductByBarcodeMutation() {
  return useMutation<ProductListItem | null, Error, string>({
    mutationFn: barcode => controller.fetchProductByBarcode(barcode),
    // The lookup is local (SQLite), so it must also run while offline.
    networkMode: 'always',
  });
}
