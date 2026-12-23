import {describe, expect, it} from '@jest/globals';

import {ProductListItem} from '@/modules/products/types/product.types';

import {
  mapProductListItemToSelectedProduct,
  mergeScannedProductWithDraft,
} from './sales-selection.helpers';

describe('mergeScannedProductWithDraft', () => {
  const product = {
    Codigo: 6914,
    Descricao: 'Product',
    Estoque: 5,
    ValorVenda: 1.25,
  } as ProductListItem;

  it('returns the product when it is not in the order', () => {
    expect(mergeScannedProductWithDraft(product, [])).toBe(product);
  });

  it('keeps quantity, price and note of an item already in the order', () => {
    const draftProduct = {
      ...mapProductListItemToSelectedProduct(product),
      Quantidade: 3,
      ValorVendaDesconto: 1,
      Observacao: 'note',
    };

    expect(mergeScannedProductWithDraft(product, [draftProduct])).toMatchObject(
      {
        Codigo: 6914,
        Estoque: 5,
        Observacao: 'note',
        Quantidade: 3,
        ValorVendaDesconto: 1,
      },
    );
  });
});
