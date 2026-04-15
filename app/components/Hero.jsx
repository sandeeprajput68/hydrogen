import {Image} from '@shopify/hydrogen';  
import {Link} from 'react-router'; 

export function HeroBanner({hero}) {
  if (!hero) return null; 

  console.log(hero);
  const {heading, subheading, ctaText, ctaLink, image} = hero;

  return (
    <section className="hero-banner relative w-full h-[80vh] overflow-hidden">
      {/* Background Image */}
      {image && (
        <Image
          data={image}
          className="absolute inset-0 w-full h-full object-cover"
          sizes="100vw"
          loading="eager"
        />
      )}

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-4">
        {heading && (
          <h1 className="text-4xl md:text-6xl font-bold mb-4">{heading}</h1>
        )}
        {subheading && (
          <p className="text-lg md:text-2xl mb-8 max-w-2xl">{subheading}</p>
        )}
        {ctaText && ctaLink && (
          <Link
            to={ctaLink}
            className="bg-white text-black px-8 py-3 text-lg font-semibold hover:bg-gray-200 transition rounded"
          >
            {ctaText}
          </Link>
        )}
      </div>
    </section>
  );
}
/*
export default function Hero() {
  return (
    <div
      style={{
        padding: '120px',
        color: '#871616',
        textAlign: 'center',
      }}
    >
      <h1>{'Welcome to stalantiss Store'}</h1>
    </div>
  )
} 

/*
export default function Hero({data}) {
  return (
    <div
      style={{
        backgroundImage: `url(${data?.image?.url})`,
        padding: '120px',
        color: '#fff',
        textAlign: 'center',
      }}
    >
      <h1>{data?.title || 'Welcome to Store'}</h1>
    </div>
  );
}
*/