export const HERO_QUERY = `#graphql
  query HeroBanner {
    shop {
      metafield(namespace: "custom", key: "hero_heading") {
        value
      }
      heroSubheading: metafield(namespace: "custom", key: "hero_subheading") {
        value
      }
      heroCtaText: metafield(namespace: "custom", key: "hero_cta_text") {
        value
      }
      heroCtaLink: metafield(namespace: "custom", key: "hero_cta_link") {
        value
      }
      heroImage: metafield(namespace: "custom", key: "hero_image") {
        reference {
          ... on MediaImage {
            image {
              url
              altText
              width
              height
            }
          }
        }
      }
    }
  }
`;