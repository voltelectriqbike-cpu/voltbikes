import { BikeProduct, FAQItem } from './bikes-data';

export const SITE_URL = process.env.APP_URL || 'https://electricvoltbikes.com';
export const SITE_NAME = 'Electric Volt Bikes';
export const SITE_DESCRIPTION =
  'Premier electric dirt bikes from Sur-Ron, Talaria, Stark Varg, and KTM. High-performance electric motocross with instant torque, long range, fast charging, and nationwide delivery.';

/**
 * Organization Schema JSON-LD
 */
export function getOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: SITE_NAME,
    url: SITE_URL,
    logo: {
      '@type': 'ImageObject',
      url: `${SITE_URL}/icon.svg`,
      width: 512,
      height: 512,
      caption: 'Electric Volt Bikes Logo',
    },
    image: `${SITE_URL}/featured-dirtbike.jpg`,
    description: SITE_DESCRIPTION,
    email: 'sales@electricvoltbikes.com',
    telephone: '+44 7473 929335',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '14 Parkside Mews',
      addressLocality: 'London',
      addressRegion: 'Kensington',
      postalCode: 'W8 4QN',
      addressCountry: 'GB',
    },
    sameAs: [
      'https://twitter.com/voltbikes',
      'https://facebook.com/voltbikes',
      'https://instagram.com/voltbikes',
      'https://youtube.com/voltbikes',
    ],
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: '+44 7473 929335',
        contactType: 'sales & technical customer service',
        email: 'sales@electricvoltbikes.com',
        areaServed: ['US', 'GB', 'CA', 'EU', 'AU'],
        availableLanguage: ['English'],
      },
    ],
  };
}

/**
 * WebSite Schema JSON-LD with SearchAction
 */
export function getWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: SITE_URL,
    name: SITE_NAME,
    description: SITE_DESCRIPTION,
    publisher: {
      '@id': `${SITE_URL}/#organization`,
    },
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${SITE_URL}/shop?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };
}

/**
 * Product Schema JSON-LD for rich snippets
 */
export function getProductSchema(bike: BikeProduct) {
  const images = [bike.image, ...(bike.galleryImages || [])];
  
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    '@id': `${SITE_URL}/product/${bike.id}/#product`,
    name: `${bike.brand} ${bike.name}`,
    description: bike.description || bike.tagline,
    image: images,
    brand: {
      '@type': 'Brand',
      name: bike.brand,
    },
    category: bike.categoryLabel,
    sku: `EVB-${bike.id.toUpperCase()}`,
    mpn: `EVB-${bike.id.toUpperCase()}`,
    offers: {
      '@type': 'Offer',
      url: `${SITE_URL}/product/${bike.id}`,
      priceCurrency: 'GBP',
      price: bike.price,
      priceValidUntil: '2027-12-31',
      itemCondition: 'https://schema.org/NewCondition',
      availability: bike.inStock
        ? 'https://schema.org/InStock'
        : 'https://schema.org/PreOrder',
      seller: {
        '@type': 'Organization',
        name: SITE_NAME,
        url: SITE_URL,
      },
      shippingDetails: {
        '@type': 'OfferShippingDetails',
        shippingRate: {
          '@type': 'MonetaryAmount',
          value: '0',
          currency: 'GBP',
        },
        shippingDestination: {
          '@type': 'DefinedRegion',
          addressCountry: ['GB', 'US', 'EU'],
        },
        deliveryTime: {
          '@type': 'ShippingDeliveryTime',
          handlingTime: {
            '@type': 'QuantitativeValue',
            minValue: 1,
            maxValue: 2,
            unitCode: 'd',
          },
          transitTime: {
            '@type': 'QuantitativeValue',
            minValue: 2,
            maxValue: 5,
            unitCode: 'd',
          },
        },
      },
      hasMerchantReturnPolicy: {
        '@type': 'MerchantReturnPolicy',
        applicableCountry: 'GB',
        returnPolicyCategory: 'https://schema.org/MerchantReturnFiniteReturnWindow',
        merchantReturnDays: 14,
        returnMethod: 'https://schema.org/ReturnByMail',
        returnFees: 'https://schema.org/FreeReturn',
      },
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: bike.rating.toString(),
      reviewCount: Math.max(bike.reviewCount, 5).toString(),
      bestRating: '5',
      worstRating: '1',
    },
    additionalProperty: [
      {
        '@type': 'PropertyValue',
        name: 'Top Speed',
        value: bike.topSpeed,
      },
      {
        '@type': 'PropertyValue',
        name: 'Range',
        value: bike.range,
      },
      {
        '@type': 'PropertyValue',
        name: 'Motor Peak Power',
        value: bike.motor,
      },
      {
        '@type': 'PropertyValue',
        name: 'Charge Time',
        value: bike.chargeTime,
      },
    ],
  };
}

/**
 * BreadcrumbList Schema JSON-LD
 */
export function getBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url.startsWith('http') ? item.url : `${SITE_URL}${item.url}`,
    })),
  };
}

/**
 * FAQPage Schema JSON-LD
 */
export function getFAQPageSchema(faqs: FAQItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

/**
 * ItemList Schema JSON-LD for collection and category pages
 */
export function getItemListSchema(bikes: BikeProduct[], listTitle: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: listTitle,
    description: `Browse ${bikes.length} premier electric dirt bikes and e-motocross machines from Electric Volt Bikes.`,
    numberOfItems: bikes.length,
    itemListElement: bikes.map((bike, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      url: `${SITE_URL}/product/${bike.id}`,
      name: `${bike.brand} ${bike.name}`,
    })),
  };
}
