import {Suspense} from 'react';
import {Await} from 'react-router';
import {ProductItem} from '~/components/ProductItem';

// Swiper imports
import {Swiper, SwiperSlide} from 'swiper/react';
import {Navigation} from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';

export function RecommendedProducts({products}) {
  return (
    <section className="recommended-products mt-10">
      <h2 className="text-xl font-semibold mb-4">
        Recommended Products
      </h2>

      <Suspense fallback={<div>Loading...</div>}>
        <Await resolve={products}>
          {(response) => {
            const nodes = response?.products?.nodes || [];

            if (!nodes.length) {
              return <p>No products found.</p>;
            }

            return (
              <Swiper
                modules={[Navigation]}
                navigation
                spaceBetween={16}
                slidesPerView={1}
                breakpoints={{
                  640: {slidesPerView: 1},
                  768: {slidesPerView: 3},
                  1024: {slidesPerView: 4},
                }}
              >
                {nodes.map((product) => (
                  <SwiperSlide key={product.id}>
                    <ProductItem product={product} />
                  </SwiperSlide>
                ))}
              </Swiper>
              
            );
          }}
        </Await>
      </Suspense>
    </section>
  );
}
