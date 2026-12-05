import { cache } from "react";
import { getSEOMetadata, getJSONLD } from "@/lib/seo";
import { getBlogBySlug } from "@/apiService/api";
import BlogDetailsPageClient from "./BlogDetailsPageClient";

const getBlog = cache(async (slug) => {
  if (!slug) {
    return null;
  }

  try {
    const response = await getBlogBySlug(slug);

    if (!response) return null;

    if (response?.data?.blog) {
      return response.data.blog;
    }

    if (response?.data?.data) {
      return response.data.data;
    }

    if (response?.blog) {
      return response.blog;
    }

    if (
      response?.data &&
      typeof response.data === "object" &&
      !Array.isArray(response.data)
    ) {
      return response.data;
    }

    return response;
  } catch (error) {
    console.error("Blog SEO error:", error);
    return null;
  }
});

// Admin panel blog.seo ko { canonical, author, robots, openGraph, twitter, structuredData } shape mein save karta hai —
// usko getSEOMetadata / getJSONLD wale shape mein map karein
function getBlogSeo(blog) {
  if (!blog) {
    return null;
  }

  const seo = blog.seo && typeof blog.seo === "object" ? blog.seo : {};
  const openGraph = seo.openGraph || {};
  const twitter = seo.twitter || {};
  const structuredData = seo.structuredData || {};

  let ldjson = null;
  const enabled = structuredData.enabled !== false && structuredData.enabled !== "false";

  if (enabled && structuredData.jsonLd) {
    try {
      ldjson = JSON.parse(structuredData.jsonLd);
    } catch {
      ldjson = null;
    }
  }

  const tags = Array.isArray(blog.tags) ? blog.tags.join(", ") : "";

  return {
    title: blog.metaTitle || blog.title || "",
    description: blog.metaDescription || blog.excerpt || "",
    keywords: tags,
    canonical: seo.canonical || "",
    author: seo.author || blog.author || "",
    robots: seo.robots || "index, follow",
    og: {
      title: openGraph.title || "",
      description: openGraph.description || "",
      url: openGraph.url || "",
      image: openGraph.image || blog.featuredImage || "",
      type: "article",
    },
    twitter: {
      card: twitter.card || "summary_large_image",
      title: twitter.title || "",
      description: twitter.description || "",
      image: twitter.image || blog.featuredImage || "",
    },
    ldjson,
  };
}

export async function generateMetadata({ params }) {
  const resolvedParams = await params;

  const slug = Array.isArray(resolvedParams?.slug)
    ? resolvedParams.slug[0]
    : resolvedParams?.slug;

  const blog = await getBlog(slug);

  return getSEOMetadata(getBlogSeo(blog));
}

export default async function BlogDetailsPage({ params }) {
  const resolvedParams = await params;

  const slug = Array.isArray(resolvedParams?.slug)
    ? resolvedParams.slug[0]
    : resolvedParams?.slug;

  const blog = await getBlog(slug);

  const jsonld = getJSONLD(getBlogSeo(blog));

  return (
    <>
      {jsonld && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: jsonld,
          }}
        />
      )}

      <BlogDetailsPageClient
        blog={blog}
        slug={slug}
      />
    </>
  );
}