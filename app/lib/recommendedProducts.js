import {RECOMMENDED_PRODUCTS_QUERY} from '~/graphql/RecommendedProductsQuery';
import {CacheShort} from '@shopify/hydrogen';

export async function getRecommendedProducts(storefront, productId) {
  return storefront.query(RECOMMENDED_PRODUCTS_QUERY, {
    variables: {productId},
    cache: CacheShort(),
  });
}