import {useLoaderData} from 'react-router';
import { HeroBanner } from '~/components/Hero';
import { HERO_QUERY } from '~/graphql/Hero';
import { FeaturedCollection } from '~/components/FeaturedCollection';
import { FEATURED_COLLECTION_QUERY } from '~/graphql/FeaturedCollection'
import {RecommendedProducts} from '~/components/RecommededProducts';
import {RECOMMENDED_PRODUCTS_QUERY} from '~/graphql/RecommendedProductsQuery';

export const meta = () => {
  return [{title: 'Home Page | Home'}];
};

/**
 * @param {Route.LoaderArgs} args
 */
export async function loader(args) {
 
  const recommendedProducts = recommendedProductsData(args);
  const featuredCollection = await featuredProductsData(args);
  const hero = await heroBanner(args);

  return {hero, recommendedProducts, featuredCollection};
}

async function heroBanner({context}){

  const {shop} = await context.storefront.query(HERO_QUERY); 
  return {
    heading: shop.metafield?.value,
    subheading: shop.heroSubheading?.value,
    ctaText: shop.heroCtaText?.value,
    ctaLink: shop.heroCtaLink?.value,
    image: shop.heroImage?.reference?.image,
  };
}

async function featuredProductsData({context}) {
  const [{collections}] = await Promise.all([
    context.storefront.query(FEATURED_COLLECTION_QUERY),
  ]);

  return {
    isShopLinked: Boolean(context.env.PUBLIC_STORE_DOMAIN),
    featuredCollection: collections.nodes[0],
  };
}

function recommendedProductsData({context}) {
  const recommendedProducts = context.storefront
    .query(RECOMMENDED_PRODUCTS_QUERY)
    .catch((error) => {
      console.error(error);
      return null;
    });

  return recommendedProducts;
}

export default function Homepage() {
  const data = useLoaderData();
  
  return (
    <div className="home">
      <HeroBanner hero={data.hero} />
      <FeaturedCollection collection={data.featuredCollection.featuredCollection} />
      <RecommendedProducts products={data.recommendedProducts} />
    </div>
  );
}