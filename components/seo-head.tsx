import Head from "next/head"

interface SEOHeadProps {
  title?: string
  description?: string
  canonical?: string
  ogImage?: string
}

export function SEOHead({
  title = "DocVault - Gestión Segura de Documentos",
  description = "La solución más segura para almacenar, organizar y acceder a tus documentos importantes",
  canonical = "https://docvault.com",
  ogImage = "/og-image.jpg",
}: SEOHeadProps) {
  return (
    <Head>
      {/* Basic Meta Tags */}
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="viewport" content="width=device-width, initial-scale=1" />

      {/* Canonical URL */}
      <link rel="canonical" href={canonical} />

      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:url" content={canonical} />
      <meta property="og:site_name" content="DocVault" />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />
      <meta name="twitter:site" content="@DocVault" />

      {/* Additional SEO */}
      <meta name="robots" content="index, follow" />
      <meta name="author" content="DocVault Team" />
      <meta name="theme-color" content="#1e293b" />
    </Head>
  )
}
