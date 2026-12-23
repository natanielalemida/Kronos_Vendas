import {useMemo, useState} from 'react';

import {useDebouncedSearchText} from '@/modules/customers/hooks/useDebouncedSearchText';
import {useProductsQuery} from '@/modules/products/queries/products.query';
import {ProductListItem} from '@/modules/products/types/product.types';

import {salesSearchSchema} from '../schemas/sales.schema';
import {UseSetupSalesProductsSelectionPageResult} from '../types/sales-selection.types';
import {useSalesBarcodeScanner} from './useSalesBarcodeScanner';

const EMPTY_PRODUCTS: ProductListItem[] = [];

export function useSetupSalesProductsSelectionPage(): UseSetupSalesProductsSelectionPageResult {
  const [searchText, setSearchText] = useState('');
  const [selectedProductCode, setSelectedProductCode] = useState<number>();
  const scanner = useSalesBarcodeScanner();
  const debouncedSearchText = useDebouncedSearchText(searchText);
  const query = useProductsQuery(debouncedSearchText);
  const products = query.data ?? EMPTY_PRODUCTS;
  const listProduct = useMemo(
    () =>
      products.find(
        product => product.Codigo === selectedProductCode,
      ) as ProductListItem | undefined,
    [products, selectedProductCode],
  );
  const selectedProduct = scanner.scannedProduct ?? listProduct;
  const handleCloseEditor = () => {
    setSelectedProductCode(undefined);
    scanner.handleClearScannedProduct();
  };
  const handleSearchTextChange = (value: string) => {
    setSearchText(salesSearchSchema.parse({searchText: value}).searchText);
  };

  return {
    data: {
      isLoading: query.isLoading || query.isFetching,
      products,
      searchText,
      selectedProduct,
    },
    handlers: {
      handleCloseEditor,
      handleCloseScanner: scanner.handleCloseScanner,
      handleOpenEditor: productCode => setSelectedProductCode(productCode),
      handleOpenScanner: scanner.handleOpenScanner,
      handleScan: scanner.handleScan,
      handleSearchTextChange,
    },
    viewState: {
      isEditingProduct: scanner.isProductInDraft,
      isScannerVisible: scanner.isScannerVisible,
      shouldShowEditor: !!selectedProduct,
      shouldShowEmptyState: products.length === 0 && !query.isLoading,
      shouldShowInitialLoader: query.isLoading && products.length === 0,
      shouldShowOverlayLoader: query.isFetching && products.length > 0,
    },
  };
}
