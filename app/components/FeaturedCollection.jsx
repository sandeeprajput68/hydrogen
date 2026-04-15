import {Suspense} from 'react';
import {Await} from 'react-router';
import {Link} from 'react-router';
import {Image} from '@shopify/hydrogen';
import {ProductItem} from '~/components/ProductItem';
// Swiper imports
import {Swiper, SwiperSlide} from 'swiper/react';
import {Navigation} from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';

export function FeaturedCollection({collection}) {
  if (!collection) return null;

  const image = collection?.image;
  const products = collection?.products?.nodes ?? [];

  return (
    <section className="featured-collection">
      <Link to={`/collections/${collection.handle}`} prefetch="intent">
        {image && (
          <div className="featured-collection-image">
            <Image
              data={image}
              sizes="100vw"
              alt={image.altText || collection.title}
              loading="eager"
            />
          </div>
        )}
        <h2>{collection.title}</h2>
      </Link>

      <div className="featured-collection-grid">
        {products.length > 0 ? (
          products.map((product) => (
            <ProductItem key={product.id} product={product} />
          ))
        ) : (
          <p>No products found</p>
        )}
      </div>
    </section>
  );
}