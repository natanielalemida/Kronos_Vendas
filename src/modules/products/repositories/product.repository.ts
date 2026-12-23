import {Knex} from 'knex';

import {knexConfig} from '@/database/connection';

import {getBarcodeCandidates} from '../helpers/product-barcode.helpers';
import {ProductListItem} from '../types/product.types';
import {
  ProductDetailsResult,
  ProductImageRow,
  ProductRow,
  ProductsSearchResult,
} from '../types/products-data.types';

function mapProductListItem(
  product: ProductRow,
  images: ProductImageRow[],
): ProductListItem {
  return {
    Codigo: product.Codigo,
    Referencia: '',
    Descricao: product.Descricao,
    ValorVenda: product.ValorVenda,
    VendeProdutoNoAtacado: product.VendeProdutoNoAtacado,
    CodigoDeBarras: product.CodigoDeBarras,
    UnidadeMedida: product.UnidadeMedida,
    ValorVendaAtacado: product.ValorVendaAtacado,
    Estoque: product.Estoque ?? 0,
    CodigoBarrasAtacado: '',
    UnidadeMedidaAtacado: '',
    PermiteFracionar: false,
    CodigoSetor: 0,
    CodigoGrupo: 0,
    CodigoSubGrupo: null,
    CodigoMarca: null,
    images: images.map(image => ({
      path: image.Image,
      isDefault: image.IsDefault === 1,
    })),
  };
}

export class ProductRepository {
  async searchProducts(textFilter?: string): Promise<ProductsSearchResult> {
    const productsQuery = knexConfig('produtos')
      .select('produtos.*')
      .limit(50)
      .orderBy('produtos.Descricao');

    if (textFilter && textFilter.length > 0) {
      productsQuery.where((builder: Knex.QueryBuilder) =>
        builder
          .whereRaw('LOWER(produtos.Descricao) LIKE ?', [
            `%${textFilter.toLowerCase()}%`,
          ])
          .orWhereIn(
            'produtos.CodigoDeBarras',
            getBarcodeCandidates(textFilter),
          ),
      );
    }

    const products = (await productsQuery) as ProductRow[];
    const productImages = (await knexConfig('produto_imagem')
      .select('*')
      .whereIn(
        'CodigoProduto',
        products.map(product => product.Codigo),
      )) as ProductImageRow[];

    const result = products.map(product =>
      mapProductListItem(
        product,
        productImages.filter(image => image.CodigoProduto === product.Codigo),
      ),
    );

    return {
      data: result,
      total: result.length,
    };
  }

  async findProductByBarcode(barcode: string): Promise<ProductListItem | null> {
    const candidates = getBarcodeCandidates(barcode);

    if (candidates.length === 0) {
      return null;
    }

    const product = (await knexConfig('produtos')
      .select('*')
      .whereIn('CodigoDeBarras', candidates)
      .first()) as ProductRow | undefined;

    if (!product) {
      return null;
    }

    const images = (await knexConfig('produto_imagem')
      .select('*')
      .where('CodigoProduto', product.Codigo)) as ProductImageRow[];

    return mapProductListItem(product, images);
  }

  async getProductById(productCode: number): Promise<ProductDetailsResult> {
    const product = (await knexConfig('produtos')
      .select('*')
      .where('Codigo', productCode)
      .first()) as ProductRow | undefined;

    if (!product) {
      return null;
    }

    const images = (await knexConfig('produto_imagem')
      .select('*')
      .where('CodigoProduto', productCode)) as ProductImageRow[];

    return {
      Codigo: product.Codigo,
      Referencia: '',
      Descricao: product.Descricao,
      DescricaoComplementar: product.DescricaoComplementar ?? null,
      ValorVenda: product.ValorVenda,
      VendeProdutoNoAtacado: product.VendeProdutoNoAtacado === true,
      CodigoDeBarras: product.CodigoDeBarras,
      UnidadeMedida: product.UnidadeMedida,
      ValorVendaAtacado: product.ValorVendaAtacado,
      Estoque: product.Estoque ?? 0,
      CodigoBarrasAtacado: '',
      UnidadeMedidaAtacado: '',
      PermiteFracionar: false,
      CodigoSetor: 0,
      CodigoGrupo: 0,
      CodigoSubGrupo: null,
      CodigoMarca: null,
      images: images.map(image => ({
        path: image.Image,
        isDefault: image.IsDefault === 1,
      })),
    };
  }
}
