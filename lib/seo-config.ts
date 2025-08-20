export const seoConfig = {
  defaultTitle: "DocVault - Gestión Segura de Documentos",
  titleTemplate: "%s | DocVault",
  defaultDescription:
    "La solución más segura para almacenar, organizar y acceder a tus documentos importantes. Encriptación avanzada, búsqueda inteligente y colaboración en equipo.",
  siteUrl: "https://docvault.com",
  siteName: "DocVault",
  images: [
    {
      url: "/og-image.jpg",
      width: 1200,
      height: 630,
      alt: "DocVault - Gestión Segura de Documentos",
    },
  ],
  favicon: "/favicon.ico",
  themeColor: "#1e293b",
  keywords: [
    "gestión de documentos",
    "almacenamiento seguro",
    "documentos en la nube",
    "organizar archivos",
    "seguridad documental",
    "colaboración documentos",
    "DocVault",
    "gestión documental empresarial",
    "encriptación documentos",
    "backup documentos",
  ],
  author: "DocVault Team",
  social: {
    twitter: "@DocVault",
    facebook: "DocVault",
    linkedin: "company/docvault",
  },
  verification: {
    google: "your-google-verification-code",
    bing: "your-bing-verification-code",
    yandex: "your-yandex-verification-code",
  },
}

export const generatePageTitle = (pageTitle?: string) => {
  if (!pageTitle) return seoConfig.defaultTitle
  return `${pageTitle} | ${seoConfig.siteName}`
}

export const generateMetaDescription = (description?: string) => {
  return description || seoConfig.defaultDescription
}
