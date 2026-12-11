"use client";

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import Hero from "@/components/home/New-Hero";
import OfferStrip from "@/components/home/OfferStrip";
import ProductSlider from "@/components/home/ProductSlider";
import ShopByCategory from "@/components/home/ShopByCategory";
import CategoryIcons from "@/components/home/CategoryIcons";
import BrandsSection from "@/components/home/BrandsSection";
import PromoBanner from "@/components/home/PromoBanner";
import WhyC2C from "@/components/home/WhyC2C";
import { ShortInform } from "@/components/home/ShortInform";

import { productSections } from "@/data/productSections";
import { getAllProductAds } from "../redux/features/adProducts/adProductAction";

export default function Home({ initialBanners }) {
  const dispatch = useDispatch();

  const {
    loading,
    loaded,
    error,
    trendProduct,
    featuredProduct,
    topRelateProduct,
    popularProduct,
    topSellingProduct,
    recentProduct,
    comboProduct,
  } = useSelector((state) => state.productAd || {});

  useEffect(() => {
    if (!loaded && !loading) {
      dispatch(getAllProductAds());
    }
  }, [dispatch, loaded, loading]);

  const getProducts = (data) => {
    if (Array.isArray(data)) {
      return data;
    }

    if (Array.isArray(data?.products)) {
      return data.products;
    }

    if (Array.isArray(data?.data)) {
      return data.data;
    }

    if (Array.isArray(data?.data?.products)) {
      return data.data.products;
    }

    return [];
  };

  const trendingProducts = getProducts(trendProduct);
  const featuredProducts = getProducts(featuredProduct);
  const bestSellingProducts = getProducts(topSellingProduct);
  const popularProducts = getProducts(popularProduct);
  const topRatedProducts = getProducts(topRelateProduct);
  const recentProducts = getProducts(recentProduct);
  const comboProducts = getProducts(comboProduct);

  // Pehle render se hi true rehta hai, jab tak data na aa jaaye.
  // Error aane par false ho jaata hai, taaki skeleton hamesha na dikhe.
  const isLoading = !loaded && !error;

  return (
    <main className="min-h-screen bg-white">
      {/* Home page ka main heading (screen par nahi dikhta, Google aur screen readers ke liye) */}
      <h1 className="sr-only">
        Shakti Tools &amp; Hardware Store – Buy Tools, Multimeters &amp; Power Tools Online
      </h1>
      {/* initialBanners agle step mein page.jsx se server par aayenge */}
      <OfferStrip />
      <Hero initialBanners={initialBanners} />
      <CategoryIcons />

      {!isLoading && recentProducts.length > 0 && (
        <ProductSlider
          eyebrow="Recent"
          title="New Arrivals"
          description="Explore our latest tools and instruments"
          products={recentProducts}
          background="charcoal"
        />
      )}
      <ShopByCategory />

      {error && (
        <div className="mx-auto w-full max-w-7xl px-4 py-3 sm:px-6 lg:px-8">
          <div className="rounded-xl border border-[#E3A008]/20 bg-[#E3A008]/10 px-4 py-3 text-sm text-[#E3A008]">
            {error}
          </div>
        </div>
      )}

       


      {/* Screen par sabse pehle dikhne waale do sections: loading ke dauraan
          inka apna skeleton dikhta hai, isliye neeche ka page nahi khisakta.
          Products na hon to ProductSlider khud null return kar deta hai. */}
      <ProductSlider
        eyebrow="Trending"
        title={
          productSections.trendingProducts?.title ||
          "Trending Products"
        }
        description={
          productSections.trendingProducts?.description ||
          "Discover the products everyone is loving right now"
        }
        products={trendingProducts}
        loading={isLoading}
        background="dark"
      />

      <ProductSlider
        eyebrow="Combo"
        title="Must-Have Combos"
        description="Handpicked tools selected for you"
        products={comboProducts}
        loading={isLoading}
        background="charcoal"
      />

      

      <PromoBanner />

      {!isLoading && featuredProducts.length > 0 && (
        <ProductSlider
          eyebrow="Featured"
          title="Featured Products"
          description="Handpicked tools selected for you"
          products={featuredProducts}
          background="charcoal"
        />
      )}

      {!isLoading && bestSellingProducts.length > 0 && (
        <ProductSlider
          eyebrow="Best Sellers"
          title="Best Selling Products"
          description="Top tools loved by our customers"
          products={bestSellingProducts}
          background="red"
        />
      )}

      {!isLoading && popularProducts.length > 0 && (
        <ProductSlider
          eyebrow="Popular"
          title={
            productSections.popularProducts?.title ||
            "Popular Products"
          }
          description={
            productSections.popularProducts?.description ||
            "Popular tools chosen by our customers"
          }
          products={popularProducts}
          background="soft"
        />
      )}

      {!isLoading && topRatedProducts.length > 0 && (
        <ProductSlider
          eyebrow="Top Rated"
          title={
            productSections.topRated?.title ||
            "Top Rated Products"
          }
          description={
            productSections.topRated?.description ||
            "Highly rated tools from our collection"
          }
          products={topRatedProducts}
          background="dark"
        />
      )}

     
      <ShortInform />

      <BrandsSection />

      <WhyC2C />
    </main>
  );
}