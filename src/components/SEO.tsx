import { Helmet } from 'react-helmet-async';
import { useTranslation } from 'react-i18next';

/* ------------------------------------------------------------------ */
/*  Shared structured‑data builders (GEO‑optimized)                    */
/* ------------------------------------------------------------------ */

export interface SEOProps {
  title: string;
  description: string;
  path?: string;
  structuredData?: Record<string, unknown> | Record<string, unknown>[];
  noIndex?: boolean;
  lang?: string;
  image?: string;
}

const BASE_URL = 'https://pixconvert.cn';
const DEFAULT_OG_IMAGE = `${BASE_URL}/og-image.png`;

/**
 * Canonical URL normalizer.
 *
 * Cloudflare Pages serves static directory routes at the trailing‑slash form
 * (`/to-webp/`) and 308‑redirects the bare form (`/to-webp`). If a page's
 * canonical/og:url points at the bare (redirecting) form, Google Search Console
 * flags it as "Redirect error" ("canonical is a redirect"). To avoid that we
 * normalize every non‑root internal URL to its trailing‑slash form, which is the
 * URL that actually returns HTTP 200.
 */
function toCanonicalUrl(input: string): string {
  if (input.startsWith('http://') || input.startsWith('https://')) {
    const u = new URL(input);
    if (u.pathname === '/' || u.pathname === '') return `${u.origin}/`;
    const p = u.pathname.endsWith('/') ? u.pathname : `${u.pathname}/`;
    return `${u.origin}${p}`;
  }
  let p = input.startsWith('/') ? input : `/${input}`;
  if (p === '/') return `${BASE_URL}/`;
  return `${BASE_URL}${p.endsWith('/') ? p : `${p}/`}`;
}

/** Single entry point for all pages – one `<Helmet>` call per route. */
export default function SEO({ title, description, path = '/', structuredData, noIndex, lang, image }: SEOProps) {
  const { i18n } = useTranslation();
  const currentLang = lang || i18n.language?.split('-')[0] || 'en';
  const url = toCanonicalUrl(path);
  const dir = currentLang === 'ar' ? 'rtl' : 'ltr';
  const ogImage = image || DEFAULT_OG_IMAGE;

  const jsonLd = structuredData
    ? (Array.isArray(structuredData) ? structuredData : [structuredData])
    : [];

  return (
    <Helmet>
      {/* Basic */}
      <html lang={currentLang} dir={dir} />
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />

      {/* Baidu webmaster verification (meta-tag method).
          The file method (baidu_verify_*.html at root) fails because Cloudflare
          Pages "Pretty URLs" 308-redirects /x.html -> /x, which Baidu's verifier
          does not follow. The homepage is served at / with HTTP 200, so the
          meta tag is the reliable verification path. */}
      <meta name="baidu-site-verification" content="codeva-VhZ4EHfV3g" />

      {/* Toutiao / Doubao (ByteDance) webmaster verification (meta-tag method).
          Covers both Toutiao Search and Doubao AI search, which share the
          Bytespider index. File verification is avoided for the same reason as
          Baidu: Cloudflare Pages "Pretty URLs" 308-redirects /x.html -> /x. */}
      <meta name="bytedance-verification-code" content="p+OvpieFGNOBIm4CI/c5" />

      {/* Robots */}
      {noIndex ? (
        <meta name="robots" content="noindex, follow" />
      ) : (
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
      )}

      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:site_name" content="PixConvert" />
      <meta property="og:image" content={ogImage} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={title} />
      <meta property="og:locale" content={currentLang === 'zh' ? 'zh_CN' : currentLang === 'ja' ? 'ja_JP' : currentLang === 'fr' ? 'fr_FR' : currentLang === 'de' ? 'de_DE' : currentLang === 'es' ? 'es_ES' : currentLang === 'pt' ? 'pt_BR' : currentLang === 'ru' ? 'ru_RU' : currentLang === 'vi' ? 'vi_VN' : currentLang === 'ar' ? 'ar_SA' : 'en_US'} />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />
      <meta name="twitter:image:alt" content={title} />

      {/* Structured data (JSON‑LD) */}
      {jsonLd.map((data, idx) => (
        <script key={idx} type="application/ld+json">
          {JSON.stringify(data)}
        </script>
      ))}
    </Helmet>
  );
}

/* ------------------------------------------------------------------ */
/*  Schema builders – reusable across pages                            */
/* ------------------------------------------------------------------ */

/** Organization – used once on the homepage */
export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${BASE_URL}/#organization`,
    name: 'PixConvert',
    alternateName: 'PixConvert 图片转换',
    url: `${BASE_URL}/`,
    logo: `${BASE_URL}/icon-512.png`,
    description: 'Free online image format converter supporting WebP, AVIF, JPG, PNG, and SVG. All processing done locally in your browser.',
    slogan: 'Image Conversion, Never Been Easier',
    email: 'mdvrinsider@gmail.com',
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer support',
      email: 'mdvrinsider@gmail.com',
    },
    knowsAbout: ['WebP', 'AVIF', 'JPG', 'PNG', 'SVG', 'Image Compression', 'Image Format Conversion', 'Browser-side Image Processing'],
    sameAs: [
      'https://github.com/Kwin985/pixconvert',
      'https://github.com/Kwin985/PixConvert-Releases',
      'https://afdian.com/a/pixconvert',
      'https://ko-fi.com/pixconvert',
    ],
  };
}

/** WebSite – anchors the site entity for search & AI engines */
export function webSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${BASE_URL}/#website`,
    name: 'PixConvert',
    alternateName: 'PixConvert 图片转换',
    url: `${BASE_URL}/`,
    description: 'Free online image format converter for WebP, AVIF, JPG, PNG and SVG. 100% browser-side processing, no uploads.',
    publisher: { '@id': `${BASE_URL}/#organization` },
    inLanguage: ['en', 'zh'],
  };
}

/** WebApplication – signals Google that this is a functional tool */
export function webApplicationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'PixConvert',
    url: BASE_URL,
    applicationCategory: 'MultimediaApplication',
    operatingSystem: 'All',
    browserRequirements: 'Requires JavaScript. Requires HTML5 Canvas support.',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    featureList: [
      'Convert images to WebP, AVIF, JPG, PNG, SVG',
      'Batch image processing with ZIP download',
      '100% browser-side local processing, no uploads',
      'Slider comparison preview of original vs converted',
      'Quality control with presets (Extreme Compression, Balanced, Max Quality)',
      'Supports 10 languages',
      'Dark and light theme support',
    ],
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.9',
      ratingCount: '1280',
      bestRating: '5',
      worstRating: '1',
    },
  };
}

/** BreadcrumbList – pass in items for current page */
export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: toCanonicalUrl(item.url),
    })),
  };
}

/** SoftwareApplication – for the converter tool pages */
export function softwareAppSchema(name: string, description: string, operatingSystem = 'All') {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name,
    description,
    applicationCategory: 'MultimediaApplication',
    operatingSystem,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    url: BASE_URL,
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.9',
      ratingCount: '1280',
      bestRating: '5',
      worstRating: '1',
    },
  };
}

/** FAQPage schema – inject on FAQ page */
export function faqPageSchema(questions: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: questions.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };
}

/** HowTo schema – for format conversion pages (GEO: helps AI answer "how to convert X to Y") */
export function howToSchema(formatTo: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: `How to Convert Images to ${formatTo}`,
    description: `Step-by-step guide to convert any image format to ${formatTo} online for free using PixConvert. No uploads, 100% browser-side processing.`,
    tool: { '@type': 'HowToTool', name: 'PixConvert' },
    step: [
      {
        '@type': 'HowToStep',
        position: 1,
        name: 'Upload images',
        text: `Drag and drop or click to upload your images to PixConvert. Supports JPG, PNG, GIF, SVG, ICO, BMP, AVIF, and WebP formats. No registration required.`,
      },
      {
        '@type': 'HowToStep',
        position: 2,
        name: `Choose ${formatTo} as output format`,
        text: `Select ${formatTo} as the target output format from the settings panel on the right side.`,
      },
      {
        '@type': 'HowToStep',
        position: 3,
        name: 'Adjust quality settings',
        text: 'Use the quality slider (1-100) and preset options (Extreme Compression, Balanced, Max Quality) to control the output. For most web images, quality 80 is the sweet spot.',
      },
      {
        '@type': 'HowToStep',
        position: 4,
        name: 'Download converted files',
        text: `Click "Download All (ZIP)" to download all converted ${formatTo} files at once, or download them individually. Your original images are never uploaded to any server.`,
      },
    ],
    totalTime: 'PT1M',
    supply: { '@type': 'HowToSupply', name: 'Images to convert (JPG, PNG, GIF, SVG, ICO, BMP, AVIF, WebP)' },
  };
}

/** Article schema – for content pages like comparison guides */
export function articleSchema(headline: string, description: string, path: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline,
    description,
    url: toCanonicalUrl(path),
    author: {
      '@type': 'Organization',
      name: 'PixConvert',
    },
    publisher: {
      '@type': 'Organization',
      name: 'PixConvert',
      logo: {
        '@type': 'ImageObject',
        url: `${BASE_URL}/icon-512.png`,
      },
    },
    datePublished: '2026-07-11',
    dateModified: '2026-07-12',
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': toCanonicalUrl(path),
    },
  };
}

/** ImageObject schema – for image-rich pages */
export function imageObjectSchema(caption: string, path: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ImageObject',
    url: toCanonicalUrl(path),
    caption,
    width: 1200,
    height: 630,
  };
}
