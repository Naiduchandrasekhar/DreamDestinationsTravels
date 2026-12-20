import { useEffect } from "react";
import { siteConfig } from "../utils/siteConfig";

const upsertMetaTag = (attrName, attrValue, content) => {
  if (!content) return;
  let tag = document.head.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attrName, attrValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", content);
};

const upsertLinkTag = (rel, href) => {
  if (!href) return;
  let tag = document.head.querySelector(`link[rel="${rel}"]`);
  if (!tag) {
    tag = document.createElement("link");
    tag.setAttribute("rel", rel);
    document.head.appendChild(tag);
  }
  tag.setAttribute("href", href);
};

/**
 * Lightweight, React 19-compatible SEO head manager replacing legacy react-helmet.
 */
const SEOHead = ({
  title,
  description,
  path = "/",
  image,
  type = "website",
  structuredData = null,
}) => {
  useEffect(() => {
    const canonicalUrl = path.startsWith("http")
      ? path
      : `${siteConfig.siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
    const fullTitle = title || siteConfig.siteName;

    document.title = fullTitle;
    upsertMetaTag("name", "description", description);
    upsertMetaTag("property", "og:title", fullTitle);
    upsertMetaTag("property", "og:description", description);
    upsertMetaTag("property", "og:type", type);
    upsertMetaTag("property", "og:url", canonicalUrl);
    upsertMetaTag("property", "og:site_name", siteConfig.siteName);
    upsertMetaTag("name", "twitter:card", "summary_large_image");
    upsertMetaTag("name", "twitter:title", fullTitle);
    upsertMetaTag("name", "twitter:description", description);
    upsertLinkTag("canonical", canonicalUrl);

    if (image) {
      const absoluteImage = image.startsWith("http")
        ? image
        : `${siteConfig.siteUrl}${image.startsWith("/") ? image : `/${image}`}`;
      upsertMetaTag("property", "og:image", absoluteImage);
      upsertMetaTag("name", "twitter:image", absoluteImage);
    }

    const scriptId = "page-structured-data";
    const existing = document.getElementById(scriptId);
    if (existing) existing.remove();

    if (structuredData) {
      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.id = scriptId;
      script.textContent = JSON.stringify(structuredData);
      document.head.appendChild(script);
    }

    return () => {
      const activeScript = document.getElementById(scriptId);
      if (activeScript) activeScript.remove();
    };
  }, [title, description, path, image, type, structuredData]);

  return null;
};

export default SEOHead;
