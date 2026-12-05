import {
  setLoading,
  setLoaded,
  setTrendProduct,
  setFeaturedProduct,
  setTopRelateProduct,
  setPopularProduct,
  setTopSellingProduct,
  setError,
  setGoal,
  setProductCategory,
  setBrands,
  setRecentProduct,
  setComboProduct
} from "./adProductSlice";

import {
  getFeaturedProductsApi,
  getPopularProductsApi,
  getTopRelatedProductsApi,
  getTopSellingProductsApi,
  getTrendingProductsApi,
  getGoalApi,
  getProductCategoryApi,
  getBrandsApi,
  getRecentProductsApi,
  getComboProductsApi
} from "./adProductApi";

let fetchProductPromise = null;

// Pass { force: true } to retry after a failure (e.g. a "Try Again" button).
// Without it, a failed load is not retried automatically, which would
// otherwise loop forever and trip the API rate limit.
export const getAllProductAds = ({ force = false } = {}) => async (dispatch, getState) => {
  const productAdState = getState().productAd;

  if (!productAdState) {
    console.error(
      "Product ad reducer is not registered in the Redux store."
    );
    return;
  }

  const { loaded, loading, error } = productAdState;

  if (loaded || loading || (error && !force)) {
    return;
  }

  if (fetchProductPromise) {
    return fetchProductPromise;
  }

  fetchProductPromise = (async () => {
    try {
      dispatch(setLoading(true));
      dispatch(setError(null));

      const [
        featuredResponse,
        popularResponse,
        relatedResponse,
        sellingResponse,
        trendingResponse,
        goalResponse,
        productCategoryResponse,
        brandsResponse,
        recentProductResponse,
        comboProductResponse
      ] = await Promise.all([
        getFeaturedProductsApi(),
        getPopularProductsApi(),
        getTopRelatedProductsApi(),
        getTopSellingProductsApi(),
        getTrendingProductsApi(),
        getGoalApi(),
        getProductCategoryApi(),
        getBrandsApi(),
        getRecentProductsApi(),
        getComboProductsApi()
      ]);

      dispatch(setFeaturedProduct(featuredResponse));
      dispatch(setPopularProduct(popularResponse));
      dispatch(setTopRelateProduct(relatedResponse));
      dispatch(setTopSellingProduct(sellingResponse));
      dispatch(setTrendProduct(trendingResponse));
      dispatch(setGoal(goalResponse));
      dispatch(setProductCategory(productCategoryResponse));
      dispatch(setBrands(brandsResponse));
      dispatch(setRecentProduct(recentProductResponse));
      dispatch(setComboProduct(comboProductResponse))
      dispatch(setLoaded(true));

      return true;
    } catch (error) {
      console.error("getAllProductAds:", error);

      dispatch(
        setError(
          error?.response?.data?.message ||
            error?.message ||
            "Failed to fetch products"
        )
      );

      dispatch(setLoaded(false));

      return false;
    } finally {
      dispatch(setLoading(false));
      fetchProductPromise = null;
    }
  })();

  return fetchProductPromise;
};