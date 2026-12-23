import {useCallback, useMemo, useState} from 'react';
import Toast from 'react-native-toast-message';

import {useProductByBarcodeMutation} from '@/modules/products/mutations/product-by-barcode.mutation';
import {ProductListItem} from '@/modules/products/types/product.types';
import {useAppStore} from '@/shared/store/useAppStore';

import {mergeScannedProductWithDraft} from '../helpers/sales-selection.helpers';
import {UseSalesBarcodeScannerResult} from '../types/sales-selection.types';

export function useSalesBarcodeScanner(): UseSalesBarcodeScannerResult {
  const draftProducts = useAppStore(state => state.salesDraft.selectedProducts);
  const {mutate: findProduct} = useProductByBarcodeMutation();
  const [isScannerVisible, setScannerVisible] = useState(false);
  const [foundProduct, setFoundProduct] = useState<ProductListItem>();
  const isProductInDraft = draftProducts.some(
    product => product.Codigo === foundProduct?.Codigo,
  );
  const scannedProduct = useMemo(
    () =>
      foundProduct && mergeScannedProductWithDraft(foundProduct, draftProducts),
    [draftProducts, foundProduct],
  );

  const handleOpenScanner = useCallback(() => setScannerVisible(true), []);
  const handleCloseScanner = useCallback(() => setScannerVisible(false), []);
  const handleClearScannedProduct = useCallback(
    () => setFoundProduct(undefined),
    [],
  );
  const handleScan = useCallback(
    (barcode: string) => {
      setScannerVisible(false);
      findProduct(barcode, {
        onSuccess: product => {
          if (product) {
            setFoundProduct(product);
            return;
          }

          Toast.show({
            text1: 'Produto não encontrado',
            text2: `Código de barras: ${barcode}`,
            type: 'error',
          });
        },
        onError: () =>
          Toast.show({
            text1: 'Erro',
            text2: 'Falha ao buscar o produto pelo código de barras',
            type: 'error',
          }),
      });
    },
    [findProduct],
  );

  return {
    isProductInDraft,
    isScannerVisible,
    scannedProduct,
    handleClearScannedProduct,
    handleCloseScanner,
    handleOpenScanner,
    handleScan,
  };
}
