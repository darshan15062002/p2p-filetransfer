import React from 'react';
import { Helmet } from 'react-helmet-async';

const SEO = ({
  title = "FileDrift — Send files instantly, no upload, no limit",
  description = "Send any size file free online — no signup, no cloud storage. FileDrift uses WebRTC to transfer files directly browser-to-browser. Faster than WeTransfer, completely private.",
  canonical = "https://filedrift.app",
  schema = null,
  ogTitle = null,
  ogDescription = null,
  ogImage = "https://filedrift.app/og-image.png",
  noIndex = false,
}) => {
  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical} />
      {noIndex && <meta name="robots" content="noindex, nofollow" />}
      {!noIndex && <meta name="robots" content="index, follow" />}

      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:url" content={canonical} />
      <meta property="og:site_name" content="FileDrift" />
      <meta property="og:title" content={ogTitle || title} />
      <meta property="og:description" content={ogDescription || description} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={ogTitle || title} />
      <meta name="twitter:description" content={ogDescription || description} />
      <meta name="twitter:image" content={ogImage} />

      {/* JSON-LD Schema */}
      {schema && (
        <script type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      )}
    </Helmet>
  );
};

export default SEO;
