(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/apiService/api.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ProductFilter",
    ()=>ProductFilter,
    "addReviewApi",
    ()=>addReviewApi,
    "appplyCouponApi",
    ()=>appplyCouponApi,
    "buyNowApi",
    ()=>buyNowApi,
    "couponApi",
    ()=>couponApi,
    "createRazorpayOrderApi",
    ()=>createRazorpayOrderApi,
    "getBlogBySlug",
    ()=>getBlogBySlug,
    "getBrandBySlug",
    ()=>getBrandBySlug,
    "getCategoryBySlug",
    ()=>getCategoryBySlug,
    "getPageSeo",
    ()=>getPageSeo,
    "getProductByGoal",
    ()=>getProductByGoal,
    "getProductSearchApi",
    ()=>getProductSearchApi,
    "getRelateProduct",
    ()=>getRelateProduct,
    "removeCouponApi",
    ()=>removeCouponApi,
    "verifyPaymentApi",
    ()=>verifyPaymentApi
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/axios/lib/axios.js [app-client] (ecmascript)");
;
const API_BASE_URL = ("TURBOPACK compile-time value", "http://localhost:5000/api");
const getBrandBySlug = async (slug, page = 1, limit = 20)=>{
    try {
        const response = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].get(`${API_BASE_URL}/brands/${slug}/products`, {
            params: {
                page,
                limit
            }
        });
        return response.data;
    } catch (err) {
        if (err.response) {
            console.error("err Status:", err.response.status);
            console.error("Response:", err.response.data);
        } else if (err.request) {
            console.error("No response received from server");
        } else {
            console.error("err:", err.message);
        }
        throw err;
    }
};
const getCategoryBySlug = async (slug, page = 1, limit = 20)=>{
    try {
        const category = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].get(`${API_BASE_URL}/category/${slug}/products`, {
            params: {
                page,
                limit
            }
        });
        return category.data;
    } catch (err) {
        if (err.response) {
            console.error("err Status:", err.response.status);
            console.error("Response:", err.response.data);
        } else if (err.request) {
            console.error("No response received from server");
        } else {
            console.error("err:", err.message);
        }
        throw err;
    }
};
const getProductSearchApi = async (query, currentPage = 1, pageSize = 20)=>{
    try {
        const response = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].get(`${API_BASE_URL}/products/search`, {
            params: {
                q: query,
                page: currentPage,
                pageSize: pageSize
            }
        });
        return response.data;
    } catch (err) {
        if (err.response) {
            console.error("err Status:", err.response.status);
            console.error("Response:", err.response.data);
        } else if (err.request) {
            console.error("No response received from server");
        } else {
            console.error("err:", err.message);
        }
        throw err;
    }
};
const getProductByGoal = async (query)=>{
    try {
        const response = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].get(`${API_BASE_URL}/getGoals/${query}/products`);
        return response.data;
    } catch (err) {
        if (err.response) {
            console.error("err Status:", err.response.status);
            console.error("Response:", err.response.data);
        } else if (err.request) {
            console.error("No response received from server");
        } else {
            console.error("err:", err.message);
        }
        throw err;
    }
};
const getBlogBySlug = async (query)=>{
    try {
        const response = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].get(`${API_BASE_URL}/blogs/${query}`);
        return response.data;
    } catch (err) {
        if (err.response) {
            console.error("err Status:", err.response.status);
            console.error("Response:", err.response.data);
        } else if (err.request) {
            console.error("No response received from server");
        } else {
            console.error("err:", err.message);
        }
        throw err;
    }
};
const getRelateProduct = async (query)=>{
    try {
        const response = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].get(`${API_BASE_URL}/products/${query}/related`);
        return response.data;
    } catch (err) {
        if (err.response) {
            console.error("err Status:", err.response.status);
            console.error("Response:", err.response.data);
        } else if (err.request) {
            console.error("No response received from server");
        } else {
            console.error("err:", err.message);
        }
        throw err;
    }
};
const addReviewApi = async (review)=>{
    try {
        const token = localStorage.getItem("token");
        const response = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].post(`${API_BASE_URL}/reviews`, review, {
            withCredentials: true,
            headers: {
                "Content-Type": "multiple/form-data",
                Authorization: `Bearer ${token}`
            }
        });
        return response;
    } catch (err) {
        if (err.response) {
            console.error("Server Error:", err.response.status);
            console.error("Response:", err.response);
        } else if (err.request) {
            console.error("No response received from server.");
        } else {
            console.error("Request Error:", err.message);
        }
        return err.response;
    }
};
const couponApi = async ()=>{
    try {
        const response = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].get(`${API_BASE_URL}/coupons`, {
            withCredentials: true,
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${localStorage.getItem("token")}`
            }
        });
        return response;
    } catch (err) {
        if (err.response) {
            console.error("Server Error:", err.response.status);
            console.error("Response:", err.response.data);
        } else if (err.request) {
            console.error("No response received from server.");
        } else {
            console.error("Request error:", err.message);
        }
        return err.response;
    }
};
const appplyCouponApi = async (couponCode)=>{
    try {
        const response = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].post(`${API_BASE_URL}/cart/apply-coupon`, {
            code: couponCode
        }, {
            withCredentials: true,
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${localStorage.getItem("token")}`
            }
        });
        return response;
    } catch (err) {
        if (err.response) {
            console.error("Server Error:", err.response.status);
            console.error("Response:", err.response.data);
        } else if (err.request) {
            console.error("No response received from server.");
        } else {
            console.error("Request error:", err.message);
        }
        return err.response;
    }
};
const removeCouponApi = async ()=>{
    try {
        const response = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].delete(`${API_BASE_URL}/cart/remove-coupon`, {
            withCredentials: true,
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${localStorage.getItem("token")}`
            }
        });
        return response;
    } catch (err) {
        if (err.response) {
            console.error("Server Error:", err.response.status);
            console.error("Response:", err.response.data);
        } else if (err.request) {
            console.error("No response received from server.");
        } else {
            console.error("Request error:", err.message);
        }
        return err.response;
    }
};
const createRazorpayOrderApi = async (data)=>{
    try {
        const response = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].post(`${API_BASE_URL}/payment/create-order`, data, {
            withCredentials: true,
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${localStorage.getItem("token")}`
            }
        });
        return response;
    } catch (err) {
        if (err.response) {
            console.error("Server Error:", err.response.status);
            console.error("Response:", err.response.data);
        } else if (err.request) {
            console.error("No response received from server.");
        } else {
            console.error("Request Error:", err.message);
        }
        throw err;
    }
};
const verifyPaymentApi = async (data)=>{
    try {
        const response = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].post(`${API_BASE_URL}/payment/verify`, data, {
            withCredentials: true,
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${localStorage.getItem("token")}`
            }
        });
        return response;
    } catch (err) {
        if (err.response) {
            console.error("Server Error:", err.response.status);
            console.error("Response:", err.response.data);
        } else if (err.request) {
            console.error("No response received from server.");
        } else {
            console.error("Request Error:", err.message);
        }
        throw err;
    }
};
const buyNowApi = async (data)=>{
    try {
        const response = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].post(`${API_BASE_URL}/payment/buy-now`, data, {
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${localStorage.getItem("token")}`
            }
        });
        return response;
    } catch (err) {
        if (err.response) {
            console.error("Server Error:", err.response.status);
            console.error("Response:", err.response.data);
        } else if (err.request) {
            console.error("No response received from server.");
        } else {
            console.error("Request Error:", err.message);
        }
        throw err;
    }
};
const getPageSeo = async (pageName)=>{
    try {
        const res = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].get(`${API_BASE_URL}/page-seo/${pageName}`);
        return res.data;
    } catch (err) {
        if (err.response) {
            console.error("Server Error:", err.response.status);
            console.error("Response:", err.response.data);
        } else if (err.request) {
            console.error("No response received from server.");
        } else {
            console.error("Request Error:", err.message);
        }
        throw err;
    }
};
const ProductFilter = async (filter, currentPage = 1, pageSize = 20)=>{
    try {
        const response = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].get(`${API_BASE_URL}/products/filter?sortBy=${filter.sortBy}&page=${currentPage}&limit=${pageSize}`);
        return response.data;
    } catch (err) {
        if (err.response) {
            console.error("Server Error:", err.response.status);
            console.error("Response:", err.response.data);
        } else if (err.request) {
            console.error("No response received from server.");
        } else {
            console.error("Request Error:", err.message);
        }
        throw err;
    }
};
_c = ProductFilter;
var _c;
__turbopack_context__.k.register(_c, "ProductFilter");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/layout/CategoryDropdown.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>CategoryDropdown
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-redux/dist/react-redux.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-right.mjs [app-client] (ecmascript) <export default as ArrowRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-down.mjs [app-client] (ecmascript) <export default as ChevronDown>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-right.mjs [app-client] (ecmascript) <export default as ChevronRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layout$2d$grid$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__LayoutGrid$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/layout-grid.mjs [app-client] (ecmascript) <export default as LayoutGrid>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/loader-circle.mjs [app-client] (ecmascript) <export default as Loader2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$adProducts$2f$adProductApi$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/redux/features/adProducts/adProductApi.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
function createSlug(value) {
    return String(value || "").toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}
function toArray(source) {
    if (Array.isArray(source)) return source;
    if (Array.isArray(source?.categories)) return source.categories;
    if (Array.isArray(source?.data)) return source.data;
    if (Array.isArray(source?.data?.categories)) return source.data.categories;
    return [];
}
function normalizeCategories(source) {
    return toArray(source).filter(Boolean).map((category, index)=>{
        const name = category?.name || category?.title || category?.categoryName || "";
        const slug = category?.slug || createSlug(name);
        return {
            id: category?.id || category?._id || slug || index,
            name,
            slug
        };
    }).filter((category)=>category.name && category.slug);
}
// Categories ek hi baar fetch hon, chahe header kitni baar render ho
let categoriesCache = null;
let categoriesPromise = null;
function CategoryDropdown({ active = false }) {
    _s();
    // Homepage pehle se categories redux me laata hai, wo mil jaye to wahi use karo
    const reduxCategories = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSelector"])({
        "CategoryDropdown.useSelector[reduxCategories]": (state)=>state.productAd?.productCateogry
    }["CategoryDropdown.useSelector[reduxCategories]"]);
    const [categories, setCategories] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        "CategoryDropdown.useState": ()=>categoriesCache || []
    }["CategoryDropdown.useState"]);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [open, setOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const closeTimer = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const fromRedux = normalizeCategories(reduxCategories);
    const list = fromRedux.length ? fromRedux : categories;
    const loadCategories = ()=>{
        if (fromRedux.length || categoriesCache) return;
        if (!categoriesPromise) {
            categoriesPromise = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$adProducts$2f$adProductApi$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getProductCategoryApi"])().then((response)=>{
                categoriesCache = normalizeCategories(response);
                return categoriesCache;
            }).catch(()=>{
                categoriesPromise = null;
                return [];
            });
        }
        setLoading(true);
        categoriesPromise.then((result)=>{
            setCategories(result);
            setLoading(false);
        });
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CategoryDropdown.useEffect": ()=>({
                "CategoryDropdown.useEffect": ()=>clearTimeout(closeTimer.current)
            })["CategoryDropdown.useEffect"]
    }["CategoryDropdown.useEffect"], []);
    const openMenu = ()=>{
        clearTimeout(closeTimer.current);
        setOpen(true);
        loadCategories();
    };
    // Thoda delay taaki mouse button se dropdown tak jaate waqt band na ho
    const closeMenu = ()=>{
        clearTimeout(closeTimer.current);
        closeTimer.current = setTimeout(()=>setOpen(false), 150);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "relative",
        onMouseEnter: openMenu,
        onMouseLeave: closeMenu,
        onFocus: openMenu,
        onBlur: (e)=>{
            if (!e.currentTarget.contains(e.relatedTarget)) closeMenu();
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                href: "/product-categories",
                "aria-haspopup": "true",
                "aria-expanded": open,
                className: `relative flex items-center gap-1 whitespace-nowrap text-sm font-bold uppercase tracking-wide transition-colors duration-300 after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:bg-primary after:transition-all after:duration-300 hover:text-primary hover:after:w-full ${active || open ? "text-primary after:w-full" : "text-text-primary after:w-0"}`,
                children: [
                    "Categories",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__["ChevronDown"], {
                        className: `h-4 w-4 transition-transform duration-300 ${open ? "rotate-180" : ""}`
                    }, void 0, false, {
                        fileName: "[project]/src/components/layout/CategoryDropdown.jsx",
                        lineNumber: 107,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/layout/CategoryDropdown.jsx",
                lineNumber: 99,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: `absolute left-0 top-full z-50 pt-4 transition-all duration-300 ease-out ${open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"}`,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "w-[620px] max-w-[92vw] overflow-hidden rounded-2xl border border-border bg-background shadow-[0_24px_60px_rgba(0,0,0,0.18)]",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center justify-between bg-gradient-to-r from-primary/15 via-primary/5 to-transparent px-5 py-4",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center gap-3",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-md",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layout$2d$grid$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__LayoutGrid$3e$__["LayoutGrid"], {
                                                className: "h-5 w-5"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/layout/CategoryDropdown.jsx",
                                                lineNumber: 121,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/CategoryDropdown.jsx",
                                            lineNumber: 120,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-lg font-extrabold leading-tight text-text-primary",
                                                    children: "Shop by Category"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/CategoryDropdown.jsx",
                                                    lineNumber: 124,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-sm text-text-muted",
                                                    children: "Find exactly what you're looking for"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/CategoryDropdown.jsx",
                                                    lineNumber: 127,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/layout/CategoryDropdown.jsx",
                                            lineNumber: 123,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/layout/CategoryDropdown.jsx",
                                    lineNumber: 119,
                                    columnNumber: 13
                                }, this),
                                list.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary",
                                    children: [
                                        list.length,
                                        " categories"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/layout/CategoryDropdown.jsx",
                                    lineNumber: 133,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/layout/CategoryDropdown.jsx",
                            lineNumber: 118,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "max-h-[60vh] overflow-y-auto p-3",
                            children: loading && !list.length ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center justify-center gap-2 py-10 text-base text-text-muted",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__["Loader2"], {
                                        className: "h-5 w-5 animate-spin"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/CategoryDropdown.jsx",
                                        lineNumber: 142,
                                        columnNumber: 17
                                    }, this),
                                    "Loading categories..."
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/layout/CategoryDropdown.jsx",
                                lineNumber: 141,
                                columnNumber: 15
                            }, this) : list.length ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                className: "grid grid-cols-2 gap-1.5",
                                children: list.map((category, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                        className: `transition-all duration-300 ease-out ${open ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0"}`,
                                        style: {
                                            transitionDelay: open ? `${Math.min(index, 12) * 25}ms` : "0ms"
                                        },
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            href: `/product-categories/${encodeURIComponent(category.slug)}`,
                                            onClick: ()=>setOpen(false),
                                            className: "group/cat flex items-center gap-3 rounded-xl border border-transparent px-3 py-3 text-base font-semibold text-text-primary transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/20 hover:bg-primary/10 hover:text-primary hover:shadow-sm",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-sm font-extrabold uppercase text-primary transition-all duration-200 group-hover/cat:scale-110 group-hover/cat:bg-primary group-hover/cat:text-primary-foreground",
                                                    children: category.name.charAt(0)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/CategoryDropdown.jsx",
                                                    lineNumber: 159,
                                                    columnNumber: 23
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "flex-1 truncate capitalize",
                                                    children: category.name
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/CategoryDropdown.jsx",
                                                    lineNumber: 162,
                                                    columnNumber: 23
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {
                                                    className: "h-4 w-4 shrink-0 -translate-x-2 opacity-0 transition-all duration-200 group-hover/cat:translate-x-0 group-hover/cat:opacity-100"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/CategoryDropdown.jsx",
                                                    lineNumber: 163,
                                                    columnNumber: 23
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/layout/CategoryDropdown.jsx",
                                            lineNumber: 154,
                                            columnNumber: 21
                                        }, this)
                                    }, category.id, false, {
                                        fileName: "[project]/src/components/layout/CategoryDropdown.jsx",
                                        lineNumber: 148,
                                        columnNumber: 19
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/components/layout/CategoryDropdown.jsx",
                                lineNumber: 146,
                                columnNumber: 15
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "py-10 text-center text-base text-text-muted",
                                children: "No categories found."
                            }, void 0, false, {
                                fileName: "[project]/src/components/layout/CategoryDropdown.jsx",
                                lineNumber: 169,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/layout/CategoryDropdown.jsx",
                            lineNumber: 139,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            href: "/product-categories",
                            onClick: ()=>setOpen(false),
                            className: "group/all flex items-center justify-center gap-2 border-t border-border bg-surface px-5 py-3.5 text-sm font-bold uppercase tracking-wider text-text-primary transition-colors hover:bg-primary hover:text-primary-foreground",
                            children: [
                                "View All Categories",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                    className: "h-4 w-4 transition-transform duration-200 group-hover/all:translate-x-1"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/layout/CategoryDropdown.jsx",
                                    lineNumber: 181,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/layout/CategoryDropdown.jsx",
                            lineNumber: 175,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/layout/CategoryDropdown.jsx",
                    lineNumber: 116,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/layout/CategoryDropdown.jsx",
                lineNumber: 112,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/layout/CategoryDropdown.jsx",
        lineNumber: 90,
        columnNumber: 5
    }, this);
}
_s(CategoryDropdown, "LRqzqwi3H9Sd8Ine7JUx4E6xyJ0=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSelector"]
    ];
});
_c = CategoryDropdown;
var _c;
__turbopack_context__.k.register(_c, "CategoryDropdown");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/layout/FooterAbout.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>FooterAbout
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
const ABOUT_TEXT = "Shakti Tools & Hardware Store® offers a wide range of digital and analog multimeters, clamp meters and measuring instruments for electricians, engineers, students and DIY users in Delhi. Choose from trusted brands with accurate readings, robust build quality and warranty-backed performance.";
const PREVIEW_LENGTH = 140;
function FooterAbout() {
    _s();
    const [expanded, setExpanded] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const isLong = ABOUT_TEXT.length > PREVIEW_LENGTH;
    const text = expanded || !isLong ? ABOUT_TEXT : `${ABOUT_TEXT.slice(0, PREVIEW_LENGTH).trimEnd()}...`;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "mt-5 max-w-sm",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-[15px] leading-7 text-white",
                children: text
            }, void 0, false, {
                fileName: "[project]/src/components/layout/FooterAbout.jsx",
                lineNumber: 21,
                columnNumber: 7
            }, this),
            isLong && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                onClick: ()=>setExpanded((v)=>!v),
                className: "mt-2 cursor-pointer text-[15px] font-semibold text-white transition-colors hover:text-[#E3A008]",
                children: expanded ? "View Less" : "View More"
            }, void 0, false, {
                fileName: "[project]/src/components/layout/FooterAbout.jsx",
                lineNumber: 24,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/layout/FooterAbout.jsx",
        lineNumber: 20,
        columnNumber: 5
    }, this);
}
_s(FooterAbout, "DuL5jiiQQFgbn7gBKAyxwS/H4Ek=");
_c = FooterAbout;
var _c;
__turbopack_context__.k.register(_c, "FooterAbout");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/layout/Header.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Header
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-redux/dist/react-redux.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/image.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shopping$2d$cart$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ShoppingCart$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/shopping-cart.mjs [app-client] (ecmascript) <export default as ShoppingCart>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Heart$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/heart.mjs [app-client] (ecmascript) <export default as Heart>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__User$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/user.mjs [app-client] (ecmascript) <export default as User>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$menu$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Menu$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/menu.mjs [app-client] (ecmascript) <export default as Menu>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.mjs [app-client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-up-right.mjs [app-client] (ecmascript) <export default as ArrowUpRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__SearchIcon$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/search.mjs [app-client] (ecmascript) <export default as SearchIcon>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/loader-circle.mjs [app-client] (ecmascript) <export default as Loader2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$apiService$2f$api$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/apiService/api.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$layout$2f$CategoryDropdown$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/layout/CategoryDropdown.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$cart$2f$cartActions$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/redux/features/cart/cartActions.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$wish$2f$wishAction$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/redux/features/wish/wishAction.jsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
;
;
;
;
const navItems = [
    {
        label: "Home",
        href: "/"
    },
    {
        label: "Shop",
        href: "/products"
    },
    {
        label: "Categories",
        href: "/product-categories",
        dropdown: true
    },
    {
        label: "Blog",
        href: "/blogs"
    },
    {
        label: "About Us",
        href: "/about-us"
    },
    {
        label: "FAQs",
        href: "/faq"
    }
];
function getArrayFromState(value) {
    if (Array.isArray(value)) {
        return value;
    }
    if (Array.isArray(value?.items)) {
        return value.items;
    }
    if (Array.isArray(value?.data)) {
        return value.data;
    }
    if (Array.isArray(value?.products)) {
        return value.products;
    }
    if (Array.isArray(value?.wishItems)) {
        return value.wishItems;
    }
    if (Array.isArray(value?.cartItems)) {
        return value.cartItems;
    }
    if (Array.isArray(value?.results)) {
        return value.results;
    }
    return [];
}
function normalizeProducts(response) {
    const data = response?.data ?? response;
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
    if (Array.isArray(data?.results)) {
        return data.results;
    }
    if (Array.isArray(data?.data?.results)) {
        return data.data.results;
    }
    return [];
}
function getProductImage(product) {
    const image = product?.featuredImage || product?.featuredimg || product?.thumbnail || product?.image || product?.imageUrl || product?.images?.[0];
    if (!image) {
        return "";
    }
    if (typeof image === "string") {
        const value = image.trim();
        if (!value) {
            return "";
        }
        const markdownMatch = value.match(/\((https?:\/\/[^)]+)\)/);
        return markdownMatch?.[1] || value;
    }
    if (typeof image === "object") {
        return image?.url || image?.src || image?.image || image?.imageUrl || "";
    }
    return "";
}
function getProductSlug(product) {
    const slug = product?.slug || product?.productSlug || product?.seo?.slug || "";
    return String(slug).trim();
}
function Header() {
    _s();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"])();
    const dispatch = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useDispatch"])();
    const { products: cartState } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSelector"])({
        "Header.useSelector": (state)=>state.product
    }["Header.useSelector"]);
    const { wishItems: wishState } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSelector"])({
        "Header.useSelector": (state)=>state.wish
    }["Header.useSelector"]);
    const cartItems = getArrayFromState(cartState?.cart?.items);
    const wishlistCount = wishState?.total || 0;
    const cartCount = cartItems.reduce((total, item)=>total + (Number(item?.quantity) || 0), 0);
    const [menuOpen, setMenuOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [searchQuery, setSearchQuery] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [debouncedSearchQuery, setDebouncedSearchQuery] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [searchResults, setSearchResults] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [searchLoading, setSearchLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [searchOpen, setSearchOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const desktopSearchRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const mobileSearchRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const isActive = (href)=>href === "/" ? pathname === "/" : pathname?.startsWith(href);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Header.useEffect": ()=>{
            dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$cart$2f$cartActions$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["fetchCartItems"])());
            dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$wish$2f$wishAction$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getWishItem"])());
        }
    }["Header.useEffect"], [
        dispatch
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Header.useEffect": ()=>{
            if (menuOpen) {
                document.body.style.overflow = "hidden";
            } else {
                document.body.style.overflow = "";
            }
            return ({
                "Header.useEffect": ()=>{
                    document.body.style.overflow = "";
                }
            })["Header.useEffect"];
        }
    }["Header.useEffect"], [
        menuOpen
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Header.useEffect": ()=>{
            const timer = setTimeout({
                "Header.useEffect.timer": ()=>{
                    setDebouncedSearchQuery(searchQuery.trim());
                }
            }["Header.useEffect.timer"], 500);
            return ({
                "Header.useEffect": ()=>{
                    clearTimeout(timer);
                }
            })["Header.useEffect"];
        }
    }["Header.useEffect"], [
        searchQuery
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Header.useEffect": ()=>{
            const query = debouncedSearchQuery.trim();
            if (!query) {
                setSearchResults([]);
                setSearchLoading(false);
                return;
            }
            let active = true;
            const searchProducts = {
                "Header.useEffect.searchProducts": async ()=>{
                    try {
                        setSearchLoading(true);
                        setSearchOpen(true);
                        const response = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$apiService$2f$api$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getProductSearchApi"])(query);
                        if (!active) {
                            return;
                        }
                        const products = normalizeProducts(response);
                        const uniqueProducts = products.filter({
                            "Header.useEffect.searchProducts.uniqueProducts": (product, index, array)=>{
                                const productId = product?.id ?? product?.productId ?? product?._id ?? product?.slug;
                                return array.findIndex({
                                    "Header.useEffect.searchProducts.uniqueProducts": (item)=>{
                                        const itemId = item?.id ?? item?.productId ?? item?._id ?? item?.slug;
                                        return String(itemId) === String(productId);
                                    }
                                }["Header.useEffect.searchProducts.uniqueProducts"]) === index;
                            }
                        }["Header.useEffect.searchProducts.uniqueProducts"]);
                        setSearchResults(uniqueProducts.slice(0, 8));
                    } catch (error) {
                        if (!active) {
                            return;
                        }
                        console.error("Product search error:", error?.response?.data || error?.message || error);
                        setSearchResults([]);
                    } finally{
                        if (active) {
                            setSearchLoading(false);
                        }
                    }
                }
            }["Header.useEffect.searchProducts"];
            searchProducts();
            return ({
                "Header.useEffect": ()=>{
                    active = false;
                }
            })["Header.useEffect"];
        }
    }["Header.useEffect"], [
        debouncedSearchQuery
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Header.useEffect": ()=>{
            const handleClickOutside = {
                "Header.useEffect.handleClickOutside": (event)=>{
                    const clickedInsideDesktop = desktopSearchRef.current?.contains(event.target);
                    const clickedInsideMobile = mobileSearchRef.current?.contains(event.target);
                    if (!clickedInsideDesktop && !clickedInsideMobile) {
                        setSearchOpen(false);
                    }
                }
            }["Header.useEffect.handleClickOutside"];
            document.addEventListener("mousedown", handleClickOutside);
            return ({
                "Header.useEffect": ()=>{
                    document.removeEventListener("mousedown", handleClickOutside);
                }
            })["Header.useEffect"];
        }
    }["Header.useEffect"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Header.useEffect": ()=>{
            const handleEscape = {
                "Header.useEffect.handleEscape": (event)=>{
                    if (event.key === "Escape") {
                        setSearchOpen(false);
                    }
                }
            }["Header.useEffect.handleEscape"];
            document.addEventListener("keydown", handleEscape);
            return ({
                "Header.useEffect": ()=>{
                    document.removeEventListener("keydown", handleEscape);
                }
            })["Header.useEffect"];
        }
    }["Header.useEffect"], []);
    const closeMenu = ()=>{
        setMenuOpen(false);
    };
    const handleSearchFocus = ()=>{
        if (searchQuery.trim()) {
            setSearchOpen(true);
        }
    };
    const handleSearchChange = (event)=>{
        const value = event.target.value;
        setSearchQuery(value);
        setSearchOpen(Boolean(value.trim()));
    };
    const handleProductClick = (product)=>{
        const slug = getProductSlug(product);
        if (!slug) {
            console.error("Product slug is missing:", product);
            return;
        }
        setSearchOpen(false);
        setSearchQuery("");
        setDebouncedSearchQuery("");
        setSearchResults([]);
        router.push(`/products/${encodeURIComponent(slug)}`);
    };
    const handleSearchSubmit = (event)=>{
        event.preventDefault();
        const query = searchQuery.trim();
        if (!query) {
            return;
        }
        if (searchResults.length > 0) {
            handleProductClick(searchResults[0]);
            return;
        }
        router.push(`/products?search=${encodeURIComponent(query)}`);
        setSearchOpen(false);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                className: "sticky top-0 z-50 w-full border-b border-border bg-background/95 font-oxanium backdrop-blur-md",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mx-auto w-full max-w-[1700px] px-4 sm:px-6 lg:px-8",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "relative flex h-[76px] items-center",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    onClick: ()=>setMenuOpen(true),
                                    "aria-label": "Open menu",
                                    "aria-expanded": menuOpen,
                                    className: "group flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-text-primary transition-all duration-300 hover:bg-primary hover:text-[#111111] xl:hidden",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$menu$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Menu$3e$__["Menu"], {
                                        className: "h-6 w-6 transition-transform duration-300 group-hover:scale-105"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/Header.jsx",
                                        lineNumber: 431,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/layout/Header.jsx",
                                    lineNumber: 424,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                                    className: "hidden items-center gap-5 xl:flex 2xl:gap-8",
                                    children: navItems.map((item)=>{
                                        const active = isActive(item.href);
                                        if (item.dropdown) {
                                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$layout$2f$CategoryDropdown$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                active: active
                                            }, item.label, false, {
                                                fileName: "[project]/src/components/layout/Header.jsx",
                                                lineNumber: 439,
                                                columnNumber: 26
                                            }, this);
                                        }
                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            href: item.href,
                                            className: `relative whitespace-nowrap text-sm font-bold uppercase tracking-wide transition-colors duration-300 after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:bg-primary after:transition-all after:duration-300 hover:text-primary hover:after:w-full ${active ? "text-primary after:w-full" : "text-text-primary after:w-0"}`,
                                            children: item.label
                                        }, item.label, false, {
                                            fileName: "[project]/src/components/layout/Header.jsx",
                                            lineNumber: 443,
                                            columnNumber: 19
                                        }, this);
                                    })
                                }, void 0, false, {
                                    fileName: "[project]/src/components/layout/Header.jsx",
                                    lineNumber: 434,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    href: "/",
                                    className: "absolute left-1/2 top-1/2 z-10 flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 xl:gap-3",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            src: "/images/shaktit&h.webp",
                                            alt: "Shakti Tools & Hardware Store",
                                            width: 499,
                                            height: 199,
                                            sizes: "(min-width: 1280px) 131px, (min-width: 640px) 111px, 100px",
                                            loading: "eager",
                                            className: "h-10 w-auto object-contain sm:h-11 xl:h-13"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/Header.jsx",
                                            lineNumber: 461,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "hidden whitespace-nowrap text-sm font-bold leading-tight text-text-primary sm:block xl:text-base",
                                            children: [
                                                "Shakti Tools & Hardware Store",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("sup", {
                                                    className: "text-[0.6em]",
                                                    children: "®"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/Header.jsx",
                                                    lineNumber: 471,
                                                    columnNumber: 50
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/layout/Header.jsx",
                                            lineNumber: 470,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/layout/Header.jsx",
                                    lineNumber: 457,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "ml-auto flex min-w-0 items-center gap-2 sm:gap-2 xl:gap-5",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            ref: desktopSearchRef,
                                            className: "relative hidden min-w-0 md:block",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                                                    onSubmit: handleSearchSubmit,
                                                    className: "relative",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__SearchIcon$3e$__["SearchIcon"], {
                                                            className: "pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-text-muted"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/layout/Header.jsx",
                                                            lineNumber: 485,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                            type: "search",
                                                            value: searchQuery,
                                                            onChange: handleSearchChange,
                                                            onFocus: handleSearchFocus,
                                                            placeholder: "Search products...",
                                                            className: "\n                h-11\n                w-[180px]\n                rounded-full\n                border\n                border-border\n                bg-white\n                pl-10\n                pr-4\n                text-xs\n                font-semibold\n                text-text-primary\n                outline-none\n                transition-colors\n                focus:border-primary\n                lg:w-[220px]\n                xl:h-12\n                xl:w-[230px]\n                xl:pl-12\n                xl:pr-5\n                xl:text-sm\n                2xl:w-[320px]\n              "
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/layout/Header.jsx",
                                                            lineNumber: 487,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/layout/Header.jsx",
                                                    lineNumber: 481,
                                                    columnNumber: 17
                                                }, this),
                                                searchOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SearchDropdown, {
                                                    results: searchResults,
                                                    loading: searchLoading,
                                                    query: searchQuery,
                                                    onProductClick: handleProductClick,
                                                    onClose: ()=>setSearchOpen(false)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/Header.jsx",
                                                    lineNumber: 520,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/layout/Header.jsx",
                                            lineNumber: 477,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            href: "/wishlist",
                                            "aria-label": `Wishlist${wishlistCount ? `, ${wishlistCount} items` : ""}`,
                                            className: "relative flex h-11 w-8 shrink-0 items-center justify-center rounded-full text-text-primary transition-all duration-300 hover:bg-primary hover:text-[#111111]",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Heart$3e$__["Heart"], {
                                                    className: "h-6 w-6"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/Header.jsx",
                                                    lineNumber: 538,
                                                    columnNumber: 17
                                                }, this),
                                                wishlistCount > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "absolute -right-2 -top-1 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-primary px-1 text-[9px] font-bold leading-none text-[#111111]",
                                                    children: wishlistCount > 99 ? "99+" : wishlistCount
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/Header.jsx",
                                                    lineNumber: 541,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/layout/Header.jsx",
                                            lineNumber: 530,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            href: "/cart",
                                            "aria-label": `Cart${cartCount ? `, ${cartCount} items` : ""}`,
                                            className: "relative flex h-11 w-8 shrink-0 items-center justify-center rounded-full text-text-primary transition-all duration-300 hover:bg-primary hover:text-[#111111]",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shopping$2d$cart$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ShoppingCart$3e$__["ShoppingCart"], {
                                                    className: "h-6 w-6"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/Header.jsx",
                                                    lineNumber: 557,
                                                    columnNumber: 17
                                                }, this),
                                                cartCount > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "absolute -right-2 -top-1 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-primary px-1 text-[9px] font-bold leading-none text-[#111111]",
                                                    children: cartCount > 99 ? "99+" : cartCount
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/Header.jsx",
                                                    lineNumber: 560,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/layout/Header.jsx",
                                            lineNumber: 549,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            href: "/account",
                                            "aria-label": "Account",
                                            className: "relative flex h-11 w-8 shrink-0 items-center justify-center rounded-full text-text-primary transition-all duration-300 hover:bg-primary hover:text-[#111111]",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__User$3e$__["User"], {
                                                className: "h-6 w-6"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/layout/Header.jsx",
                                                lineNumber: 573,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/Header.jsx",
                                            lineNumber: 568,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/layout/Header.jsx",
                                    lineNumber: 475,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/layout/Header.jsx",
                            lineNumber: 422,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            ref: mobileSearchRef,
                            className: "relative pb-3 md:hidden",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                                    onSubmit: handleSearchSubmit,
                                    className: "relative",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__SearchIcon$3e$__["SearchIcon"], {
                                            className: "pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/Header.jsx",
                                            lineNumber: 586,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                            type: "search",
                                            value: searchQuery,
                                            onChange: handleSearchChange,
                                            onFocus: handleSearchFocus,
                                            placeholder: "Search products...",
                                            className: "h-11 w-full rounded-full border border-border bg-white pl-10 pr-4 text-xs font-semibold text-text-primary outline-none transition-colors focus:border-primary"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/Header.jsx",
                                            lineNumber: 588,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/layout/Header.jsx",
                                    lineNumber: 582,
                                    columnNumber: 13
                                }, this),
                                searchOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SearchDropdown, {
                                    results: searchResults,
                                    loading: searchLoading,
                                    query: searchQuery,
                                    onProductClick: handleProductClick,
                                    onClose: ()=>setSearchOpen(false),
                                    mobile: true
                                }, void 0, false, {
                                    fileName: "[project]/src/components/layout/Header.jsx",
                                    lineNumber: 599,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/layout/Header.jsx",
                            lineNumber: 578,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/layout/Header.jsx",
                    lineNumber: 421,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/layout/Header.jsx",
                lineNumber: 420,
                columnNumber: 7
            }, this),
            menuOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "fixed inset-0 z-[100]",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: closeMenu,
                        "aria-label": "Close menu",
                        className: "absolute inset-0 animate-menu-fade bg-black/45 backdrop-blur-xl"
                    }, void 0, false, {
                        fileName: "[project]/src/components/layout/Header.jsx",
                        lineNumber: 614,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute inset-0 flex animate-menu-scale flex-col bg-white/90 backdrop-blur-2xl",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex h-[76px] shrink-0 items-center justify-between px-4 sm:px-6 lg:px-8",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center gap-3",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "h-[2px] w-7 bg-primary"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/layout/Header.jsx",
                                                lineNumber: 624,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-[10px] font-black uppercase tracking-[0.3em] text-text-muted",
                                                children: "Menu"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/layout/Header.jsx",
                                                lineNumber: 626,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/layout/Header.jsx",
                                        lineNumber: 623,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        onClick: closeMenu,
                                        "aria-label": "Close menu",
                                        className: "group flex h-11 w-11 items-center justify-center rounded-full bg-text-primary text-white transition-all duration-300 hover:rotate-90 hover:bg-primary hover:text-[#111111]",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                            className: "h-5 w-5"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/Header.jsx",
                                            lineNumber: 637,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/Header.jsx",
                                        lineNumber: 631,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/layout/Header.jsx",
                                lineNumber: 622,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "font-oxanium-medium flex flex-1 items-center justify-center overflow-y-auto px-5",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                                    className: "flex w-full max-w-[900px] flex-col items-center",
                                    children: navItems.map((item, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            href: item.href,
                                            onClick: closeMenu,
                                            style: {
                                                animationDelay: `${index * 70}ms`
                                            },
                                            className: "group flex w-full max-w-[760px] items-center justify-center gap-4 border-b border-black/10 py-4 opacity-0 animate-menu-item transition-all duration-300 sm:py-5 lg:py-6",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-center text-4xl font-black uppercase leading-none tracking-[-0.04em] text-text-primary transition-all duration-300 group-hover:-translate-x-[6px] group-hover:text-primary sm:text-5xl lg:text-6xl",
                                                    children: item.label
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/Header.jsx",
                                                    lineNumber: 653,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__["ArrowUpRight"], {
                                                    className: "h-6 w-6 shrink-0 text-text-muted opacity-0 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-primary group-hover:opacity-100 sm:h-7 sm:w-7"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/Header.jsx",
                                                    lineNumber: 657,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, item.label, true, {
                                            fileName: "[project]/src/components/layout/Header.jsx",
                                            lineNumber: 644,
                                            columnNumber: 19
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/src/components/layout/Header.jsx",
                                    lineNumber: 642,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/layout/Header.jsx",
                                lineNumber: 641,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex shrink-0 flex-col items-center justify-center px-5 pb-7 pt-4 text-center",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-[10px] font-black uppercase tracking-[0.25em] text-text-muted",
                                        children: "Shakti Tools & Hardware Store"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/Header.jsx",
                                        lineNumber: 664,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "mt-1 text-xs text-text-muted",
                                        children: "Multimeters, Tools & Measuring Instruments"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/Header.jsx",
                                        lineNumber: 668,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/layout/Header.jsx",
                                lineNumber: 663,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/layout/Header.jsx",
                        lineNumber: 621,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/layout/Header.jsx",
                lineNumber: 613,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/layout/Header.jsx",
        lineNumber: 419,
        columnNumber: 5
    }, this);
}
_s(Header, "3JS1eGrE5rREGE/aLCI3lfGyXRQ=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useDispatch"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSelector"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSelector"]
    ];
});
_c = Header;
function SearchDropdown({ results, loading, query, onProductClick, onClose, mobile = false }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: `
        absolute
        left-0
        right-0
        top-[calc(100%+8px)]
        z-[80]
        flex
        max-h-[70vh]
        flex-col
        overflow-hidden
        rounded-2xl
        border
        border-[#E5E5E5]
        bg-white
        shadow-[0_15px_50px_rgba(0,0,0,0.15)]
        ${mobile ? "w-full" : "w-[360px]"}
      `,
        children: [
            loading && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex shrink-0 items-center justify-center gap-2 px-5 py-6 text-xs font-semibold text-[#737373]",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__["Loader2"], {
                        className: "h-4 w-4 animate-spin text-[#E3A008]"
                    }, void 0, false, {
                        fileName: "[project]/src/components/layout/Header.jsx",
                        lineNumber: 703,
                        columnNumber: 11
                    }, this),
                    "Searching products..."
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/layout/Header.jsx",
                lineNumber: 702,
                columnNumber: 9
            }, this),
            !loading && query.trim() && results.length === 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "shrink-0 px-5 py-7 text-center",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__SearchIcon$3e$__["SearchIcon"], {
                        className: "mx-auto h-5 w-5 text-[#B5B5B5]"
                    }, void 0, false, {
                        fileName: "[project]/src/components/layout/Header.jsx",
                        lineNumber: 712,
                        columnNumber: 13
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-2 text-sm font-bold text-[#111111]",
                        children: "No products found"
                    }, void 0, false, {
                        fileName: "[project]/src/components/layout/Header.jsx",
                        lineNumber: 714,
                        columnNumber: 13
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-1 text-[11px] text-[#737373]",
                        children: "Try another product name"
                    }, void 0, false, {
                        fileName: "[project]/src/components/layout/Header.jsx",
                        lineNumber: 718,
                        columnNumber: 13
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/layout/Header.jsx",
                lineNumber: 711,
                columnNumber: 11
            }, this),
            !loading && results.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "min-h-0 flex-1 overflow-y-auto overscroll-contain p-2",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "px-3 py-2",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-[10px] font-black uppercase tracking-[0.2em] text-[#737373]",
                            children: "Search Results"
                        }, void 0, false, {
                            fileName: "[project]/src/components/layout/Header.jsx",
                            lineNumber: 727,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/layout/Header.jsx",
                        lineNumber: 726,
                        columnNumber: 11
                    }, this),
                    results.slice(0, 8).map((product, index)=>{
                        const slug = getProductSlug(product);
                        const image = getProductImage(product);
                        const productKey = product?.id ?? product?.productId ?? product?._id ?? slug ?? index;
                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            onClick: ()=>onProductClick(product),
                            disabled: !slug,
                            className: "\n                  flex\n                  w-full\n                  items-center\n                  gap-3\n                  rounded-xl\n                  p-3\n                  text-left\n                  transition-colors\n                  duration-200\n                  hover:bg-[#F7F7F7]\n                  disabled:cursor-not-allowed\n                  disabled:opacity-50\n                ",
                            children: [
                                image ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "relative h-14 w-14 shrink-0 overflow-hidden rounded-lg border border-[#E5E5E5] bg-white",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                        src: image,
                                        alt: product?.name || product?.title || "Product",
                                        className: "h-full w-full object-contain p-1.5"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/Header.jsx",
                                        lineNumber: 767,
                                        columnNumber: 21
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/layout/Header.jsx",
                                    lineNumber: 766,
                                    columnNumber: 19
                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "h-14 w-14 shrink-0 rounded-lg border border-[#E5E5E5] bg-[#F7F7F7]"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/layout/Header.jsx",
                                    lineNumber: 778,
                                    columnNumber: 19
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "min-w-0 flex-1",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "truncate text-xs font-black uppercase text-[#111111]",
                                            children: product?.name || product?.title || "Product"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/Header.jsx",
                                            lineNumber: 782,
                                            columnNumber: 19
                                        }, this),
                                        product?.brand?.name && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "mt-0.5 truncate text-[10px] text-[#737373]",
                                            children: product.brand.name
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/Header.jsx",
                                            lineNumber: 789,
                                            columnNumber: 21
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/layout/Header.jsx",
                                    lineNumber: 781,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__["ArrowUpRight"], {
                                    className: "h-4 w-4 shrink-0 text-[#A3A3A3]"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/layout/Header.jsx",
                                    lineNumber: 796,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, productKey, true, {
                            fileName: "[project]/src/components/layout/Header.jsx",
                            lineNumber: 744,
                            columnNumber: 15
                        }, this);
                    })
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/layout/Header.jsx",
                lineNumber: 725,
                columnNumber: 9
            }, this),
            !loading && results.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                href: `/products?search=${encodeURIComponent(query.trim())}`,
                onClick: onClose,
                className: "\n            relative\n            z-10\n            flex\n            h-12\n            shrink-0\n            items-center\n            justify-center\n            border-t\n            border-[#E5E5E5]\n            bg-white\n            px-4\n            text-[10px]\n            font-black\n            uppercase\n            tracking-wide\n            text-[#E3A008]\n            transition-colors\n            hover:bg-[#F7F7F7]\n          ",
                children: "View All Search Results"
            }, void 0, false, {
                fileName: "[project]/src/components/layout/Header.jsx",
                lineNumber: 805,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/layout/Header.jsx",
        lineNumber: 681,
        columnNumber: 5
    }, this);
}
_c1 = SearchDropdown;
var _c, _c1;
__turbopack_context__.k.register(_c, "Header");
__turbopack_context__.k.register(_c1, "SearchDropdown");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/ui/Toast.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Toast
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/check.mjs [app-client] (ecmascript) <export default as Check>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Heart$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/heart.mjs [app-client] (ecmascript) <export default as Heart>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.mjs [app-client] (ecmascript) <export default as X>");
"use client";
;
;
function Toast({ message, onClose, type = "cart" }) {
    const isWishlist = type === "wishlist";
    const theme = isWishlist ? {
        background: "bg-[#E3A008]",
        iconBackground: "bg-white/15",
        progress: "bg-white/70",
        Icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Heart$3e$__["Heart"]
    } : {
        background: "bg-[#438343]",
        iconBackground: "bg-white/15",
        progress: "bg-white/70",
        Icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"]
    };
    const Icon = theme.Icon;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "fixed bottom-5 right-5 z-[9999] w-[min(470px,calc(100vw-32px))] animate-in slide-in-from-right-5 fade-in duration-300",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: `relative overflow-hidden rounded-xl ${theme.background} px-5 py-4 text-white shadow-[0_12px_35px_rgba(0,0,0,0.25)]`,
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-start gap-3.5",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: `mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${theme.iconBackground}`,
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Icon, {
                                className: "h-5 w-5",
                                strokeWidth: 2.3,
                                fill: isWishlist ? "currentColor" : "none"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/Toast.jsx",
                                lineNumber: 40,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/ui/Toast.jsx",
                            lineNumber: 37,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "flex-1 pt-1 text-[15px] font-medium leading-6",
                            children: message
                        }, void 0, false, {
                            fileName: "[project]/src/components/ui/Toast.jsx",
                            lineNumber: 48,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            onClick: onClose,
                            className: "flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-white/70 transition hover:bg-white/10 hover:text-white",
                            "aria-label": "Close notification",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                className: "h-4.5 w-4.5"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/Toast.jsx",
                                lineNumber: 59,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/ui/Toast.jsx",
                            lineNumber: 53,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/ui/Toast.jsx",
                    lineNumber: 34,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: `absolute bottom-0 left-0 h-[3px] w-full ${theme.progress} origin-left animate-[toastProgress_3s_linear_forwards]`
                }, void 0, false, {
                    fileName: "[project]/src/components/ui/Toast.jsx",
                    lineNumber: 64,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/ui/Toast.jsx",
            lineNumber: 30,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/ui/Toast.jsx",
        lineNumber: 29,
        columnNumber: 5
    }, this);
}
_c = Toast;
var _c;
__turbopack_context__.k.register(_c, "Toast");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/context/AuthContext.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AuthProvider",
    ()=>AuthProvider,
    "useAuth",
    ()=>useAuth
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
"use client";
;
const AuthContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])(undefined);
function AuthProvider({ children }) {
    _s();
    const [user, setUser] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [token, setToken] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AuthProvider.useEffect": ()=>{
            try {
                const storedToken = localStorage.getItem("token");
                const storedUser = localStorage.getItem("authUser");
                setToken(storedToken || null);
                if (storedUser) {
                    try {
                        setUser(JSON.parse(storedUser));
                    } catch  {
                        localStorage.removeItem("authUser");
                        setUser(null);
                    }
                } else {
                    setUser(null);
                }
            } catch (error) {
                console.error("Failed to restore authentication:", error);
                localStorage.removeItem("token");
                localStorage.removeItem("authUser");
                localStorage.removeItem("rememberMe");
                setToken(null);
                setUser(null);
            } finally{
                setLoading(false);
            }
        }
    }["AuthProvider.useEffect"], []);
    const loginUser = (authData)=>{
        const newToken = authData?.token;
        const newUser = authData?.user ?? null;
        if (!newToken) {
            throw new Error("Authentication token is missing.");
        }
        setToken(newToken);
        setUser(newUser);
        localStorage.setItem("token", newToken);
        if (newUser) {
            localStorage.setItem("authUser", JSON.stringify(newUser));
        } else {
            localStorage.removeItem("authUser");
        }
    };
    const logout = ()=>{
        setToken(null);
        setUser(null);
        localStorage.removeItem("token");
        localStorage.removeItem("authUser");
        localStorage.removeItem("rememberMe");
    };
    const value = {
        user,
        token,
        loading,
        isAuthenticated: Boolean(token),
        loginUser,
        logout
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(AuthContext.Provider, {
        value: value,
        children: children
    }, void 0, false, {
        fileName: "[project]/src/context/AuthContext.jsx",
        lineNumber: 82,
        columnNumber: 5
    }, this);
}
_s(AuthProvider, "uAkFQMmIUxfxJcQTEb8tCM/KFt4=");
_c = AuthProvider;
function useAuth() {
    _s1();
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(AuthContext);
    if (context === undefined) {
        throw new Error("useAuth must be used inside AuthProvider");
    }
    return context;
}
_s1(useAuth, "b9L3QQ+jgeyIrH0NfHrJ8nn7VMU=");
var _c;
__turbopack_context__.k.register(_c, "AuthProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/context/ShopContext.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ShopProvider",
    ()=>ShopProvider,
    "useShop",
    ()=>useShop
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$ToastContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/ToastContext.jsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
"use client";
;
;
const ShopContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])(null);
function ShopProvider({ children }) {
    _s();
    const { showToast } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$ToastContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useToast"])();
    const [cart, setCart] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [wishlist, setWishlist] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [isLoaded, setIsLoaded] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    // Load saved cart + wishlist
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ShopProvider.useEffect": ()=>{
            try {
                const savedCart = localStorage.getItem("c2c-cart");
                const savedWishlist = localStorage.getItem("c2c-wishlist");
                if (savedCart) {
                    setCart(JSON.parse(savedCart));
                }
                if (savedWishlist) {
                    setWishlist(JSON.parse(savedWishlist));
                }
            } catch (error) {
                console.error("Failed to load shop data:", error);
            } finally{
                setIsLoaded(true);
            }
        }
    }["ShopProvider.useEffect"], []);
    // Save cart
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ShopProvider.useEffect": ()=>{
            if (!isLoaded) return;
            localStorage.setItem("c2c-cart", JSON.stringify(cart));
        }
    }["ShopProvider.useEffect"], [
        cart,
        isLoaded
    ]);
    // Save wishlist
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ShopProvider.useEffect": ()=>{
            if (!isLoaded) return;
            localStorage.setItem("c2c-wishlist", JSON.stringify(wishlist));
        }
    }["ShopProvider.useEffect"], [
        wishlist,
        isLoaded
    ]);
    // -----------------------------
    // CART
    // -----------------------------
    const addToCart = (product, quantity = 1)=>{
        setCart((currentCart)=>{
            const existingProduct = currentCart.find((item)=>item.id === product.id);
            if (existingProduct) {
                return currentCart.map((item)=>item.id === product.id ? {
                        ...item,
                        quantity: item.quantity + quantity
                    } : item);
            }
            return [
                ...currentCart,
                {
                    ...product,
                    quantity
                }
            ];
        });
        // Outside setCart — this is important
        showToast(`Added product ${product.name} to cart successfully!`);
    };
    const removeFromCart = (productId)=>{
        // Find the product BEFORE updating state
        const product = cart.find((item)=>item.id === productId);
        // Update cart
        setCart((currentCart)=>currentCart.filter((item)=>item.id !== productId));
        // Toast is OUTSIDE setCart
        if (product) {
            showToast(`Removed product ${product.name} from cart.`);
        }
    };
    const updateCartQuantity = (productId, quantity)=>{
        if (quantity <= 0) {
            removeFromCart(productId);
            return;
        }
        setCart((currentCart)=>currentCart.map((item)=>item.id === productId ? {
                    ...item,
                    quantity
                } : item));
    };
    const clearCart = ()=>{
        setCart([]);
    };
    // -----------------------------
    // WISHLIST
    // -----------------------------
    const addToWishlist = (product)=>{
        setWishlist((currentWishlist)=>{
            const alreadyExists = currentWishlist.some((item)=>item.id === product.id);
            if (alreadyExists) {
                return currentWishlist;
            }
            return [
                ...currentWishlist,
                product
            ];
        });
    };
    const removeFromWishlist = (productId)=>{
        setWishlist((currentWishlist)=>currentWishlist.filter((item)=>item.id !== productId));
    };
    const toggleWishlist = (product)=>{
        const exists = wishlist.some((item)=>item.id === product.id);
        if (exists) {
            removeFromWishlist(product.id);
            showToast(`Removed product ${product.name} from wishlist.`, "wishlist");
        } else {
            addToWishlist(product);
            showToast(`Added product ${product.name} to wishlist successfully!`, "wishlist");
        }
    };
    const isInWishlist = (productId)=>{
        return wishlist.some((item)=>item.id === productId);
    };
    // -----------------------------
    // TOTALS
    // -----------------------------
    const cartCount = cart.reduce((total, item)=>total + item.quantity, 0);
    const cartTotal = cart.reduce((total, item)=>total + item.price * item.quantity, 0);
    const wishlistCount = wishlist.length;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ShopContext.Provider, {
        value: {
            cart,
            wishlist,
            addToCart,
            removeFromCart,
            updateCartQuantity,
            clearCart,
            addToWishlist,
            removeFromWishlist,
            toggleWishlist,
            isInWishlist,
            cartCount,
            cartTotal,
            wishlistCount
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/src/context/ShopContext.jsx",
        lineNumber: 198,
        columnNumber: 5
    }, this);
}
_s(ShopProvider, "57LQa8h1PRkP9qmwndwfzOjec5M=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$ToastContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useToast"]
    ];
});
_c = ShopProvider;
function useShop() {
    _s1();
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(ShopContext);
    if (!context) {
        throw new Error("useShop must be used inside ShopProvider");
    }
    return context;
}
_s1(useShop, "b9L3QQ+jgeyIrH0NfHrJ8nn7VMU=");
var _c;
__turbopack_context__.k.register(_c, "ShopProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/context/ToastContext.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ToastProvider",
    ()=>ToastProvider,
    "useToast",
    ()=>useToast
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Toast$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Toast.jsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
"use client";
;
;
const ToastContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])(null);
function ToastProvider({ children }) {
    _s();
    const [toast, setToast] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const showToast = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ToastProvider.useCallback[showToast]": (message, type = "cart")=>{
            setToast({
                id: Date.now(),
                message,
                type
            });
        }
    }["ToastProvider.useCallback[showToast]"], []);
    const hideToast = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ToastProvider.useCallback[hideToast]": ()=>{
            setToast(null);
        }
    }["ToastProvider.useCallback[hideToast]"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ToastProvider.useEffect": ()=>{
            if (!toast) return;
            const timer = setTimeout({
                "ToastProvider.useEffect.timer": ()=>{
                    setToast(null);
                }
            }["ToastProvider.useEffect.timer"], 4500);
            return ({
                "ToastProvider.useEffect": ()=>clearTimeout(timer)
            })["ToastProvider.useEffect"];
        }
    }["ToastProvider.useEffect"], [
        toast
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ToastContext.Provider, {
        value: {
            showToast,
            hideToast
        },
        children: [
            children,
            toast && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Toast$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                message: toast.message,
                type: toast.type,
                onClose: hideToast
            }, toast.id, false, {
                fileName: "[project]/src/context/ToastContext.jsx",
                lineNumber: 45,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/context/ToastContext.jsx",
        lineNumber: 41,
        columnNumber: 5
    }, this);
}
_s(ToastProvider, "0AG2JJyWMC7l1i93RpIWO+HaYk4=");
_c = ToastProvider;
function useToast() {
    _s1();
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(ToastContext);
    if (!context) {
        throw new Error("useToast must be used inside ToastProvider");
    }
    return context;
}
_s1(useToast, "b9L3QQ+jgeyIrH0NfHrJ8nn7VMU=");
var _c;
__turbopack_context__.k.register(_c, "ToastProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/redux/features/adProducts/adProductApi.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getBrandsApi",
    ()=>getBrandsApi,
    "getComboProductsApi",
    ()=>getComboProductsApi,
    "getFeaturedProductsApi",
    ()=>getFeaturedProductsApi,
    "getGoalApi",
    ()=>getGoalApi,
    "getPopularProductsApi",
    ()=>getPopularProductsApi,
    "getProductCategoryApi",
    ()=>getProductCategoryApi,
    "getRecentProductsApi",
    ()=>getRecentProductsApi,
    "getTopRelatedProductsApi",
    ()=>getTopRelatedProductsApi,
    "getTopSellingProductsApi",
    ()=>getTopSellingProductsApi,
    "getTrendingProductsApi",
    ()=>getTrendingProductsApi
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/axios/lib/axios.js [app-client] (ecmascript)");
;
const API_BASE_URL = ("TURBOPACK compile-time value", "http://localhost:5000/api");
const getFeaturedProductsApi = async ()=>{
    try {
        const response = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].get(`${API_BASE_URL}/products/featured`);
        return response.data;
    } catch (error) {
        if (error.response) {
            console.error("Server Error:", error.response.status);
            console.error("Response:", error.response.data);
        } else if (error.request) {
            console.error("No response received from server.");
        } else {
            console.error("Request Error:", error.message);
        }
        throw error;
    }
};
const getTrendingProductsApi = async ()=>{
    try {
        const response = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].get(`${API_BASE_URL}/products/trending`);
        return response.data;
    } catch (error) {
        if (error.response) {
            console.error("Server Error:", error.response.status);
            console.error("Response:", error.response.data);
        } else if (error.request) {
            console.error("No response received from server.");
        } else {
            console.error("Request Error:", error.message);
        }
        throw error;
    }
};
const getTopRelatedProductsApi = async ()=>{
    try {
        const response = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].get(`${API_BASE_URL}/products/top-rated`);
        return response.data;
    } catch (error) {
        if (error.response) {
            console.error("Server Error:", error.response.status);
            console.error("Response:", error.response.data);
        } else if (error.request) {
            console.error("No response received from server.");
        } else {
            console.error("Request Error:", error.message);
        }
        throw error;
    }
};
const getRecentProductsApi = async ()=>{
    try {
        const response = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].get(`${API_BASE_URL}/products/recent`);
        return response.data;
    } catch (error) {
        if (error.response) {
            console.error("Server Error:", error.response.status);
            console.error("Response:", error.response.data);
        } else if (error.request) {
            console.error("No response received from server.");
        } else {
            console.error("Request Error:", error.message);
        }
        throw error;
    }
};
const getPopularProductsApi = async ()=>{
    try {
        const response = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].get(`${API_BASE_URL}/products/popular`);
        return response.data;
    } catch (error) {
        if (error.response) {
            console.error("Server Error:", error.response.status);
            console.error("Response:", error.response.data);
        } else if (error.request) {
            console.error("No response received from server.");
        } else {
            console.error("Request Error:", error.message);
        }
        throw error;
    }
};
const getTopSellingProductsApi = async ()=>{
    try {
        const response = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].get(`${API_BASE_URL}/products/top-selling`);
        return response.data;
    } catch (error) {
        if (error.response) {
            console.error("Server Error:", error.response.status);
            console.error("Response:", error.response.data);
        } else if (error.request) {
            console.error("No response received from server.");
        } else {
            console.error("Request Error:", error.message);
        }
        throw error;
    }
};
const getGoalApi = async ()=>{
    try {
        const response = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].get(`${API_BASE_URL}/goals`);
        return response.data;
    } catch (error) {
        if (error.response) {
            console.error("Server Error:", error.response.status);
            console.error("Response:", error.response.data);
        } else if (error.request) {
            console.error("No response received from server.");
        } else {
            console.error("Request Error:", error.message);
        }
        throw error;
    }
};
const getProductCategoryApi = async ()=>{
    try {
        const response = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].get(`${API_BASE_URL}/category`);
        return response.data;
    } catch (error) {
        if (error.response) {
            console.error("Server Error:", error.response.status);
            console.error("Response:", error.response.data);
        } else if (error.request) {
            console.error("No response received from server.");
        } else {
            console.error("Request Error:", error.message);
        }
        throw error;
    }
};
const getBrandsApi = async ()=>{
    try {
        const response = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].get(`${API_BASE_URL}/brands`);
        return response.data;
    } catch (error) {
        if (error.response) {
            console.error("Server Error:", error.response.status);
            console.error("Response:", error.response.data);
        } else if (error.request) {
            console.error("No response received from server.");
        } else {
            console.error("Request Error:", error.message);
        }
        throw error;
    }
};
const getComboProductsApi = async ()=>{
    try {
        const response = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].get(`${API_BASE_URL}/products/combo`);
        return response.data;
    } catch (error) {
        if (error.response) {
            console.error("Server Error:", error.response.status);
            console.error("Response:", error.response.data);
        } else if (error.request) {
            console.error("No response received from server.");
        } else {
            console.error("Request Error:", error.message);
        }
        throw error;
    }
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/redux/features/adProducts/adProductSlice.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "clearProductAd",
    ()=>clearProductAd,
    "default",
    ()=>__TURBOPACK__default__export__,
    "setBrands",
    ()=>setBrands,
    "setComboProduct",
    ()=>setComboProduct,
    "setError",
    ()=>setError,
    "setFeaturedProduct",
    ()=>setFeaturedProduct,
    "setGoal",
    ()=>setGoal,
    "setLoaded",
    ()=>setLoaded,
    "setLoading",
    ()=>setLoading,
    "setPopularProduct",
    ()=>setPopularProduct,
    "setProductCategory",
    ()=>setProductCategory,
    "setRecentProduct",
    ()=>setRecentProduct,
    "setTopRelateProduct",
    ()=>setTopRelateProduct,
    "setTopSellingProduct",
    ()=>setTopSellingProduct,
    "setTrendProduct",
    ()=>setTrendProduct
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@reduxjs/toolkit/dist/redux-toolkit.modern.mjs [app-client] (ecmascript) <locals>");
;
const initialState = {
    loading: false,
    loaded: false,
    trendProduct: null,
    featuredProduct: null,
    topRelateProduct: null,
    popularProduct: null,
    topSellingProduct: null,
    productCateogry: null,
    recentProduct: null,
    comboProduct: null,
    goal: null,
    brands: null,
    error: null
};
const productAdReducer = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createSlice"])({
    name: "productAd",
    initialState,
    reducers: {
        setLoading: (state, action)=>{
            state.loading = action.payload;
        },
        setLoaded: (state, action)=>{
            state.loaded = action.payload;
        },
        setTrendProduct: (state, action)=>{
            state.trendProduct = action.payload;
        },
        setFeaturedProduct: (state, action)=>{
            state.featuredProduct = action.payload;
        },
        setTopRelateProduct: (state, action)=>{
            state.topRelateProduct = action.payload;
        },
        setPopularProduct: (state, action)=>{
            state.popularProduct = action.payload;
        },
        setTopSellingProduct: (state, action)=>{
            state.topSellingProduct = action.payload;
        },
        setProductCategory: (state, action)=>{
            state.productCateogry = action.payload;
        },
        setRecentProduct: (state, action)=>{
            state.recentProduct = action.payload;
        },
        setGoal: (state, action)=>{
            state.goal = action.payload;
        },
        setBrands: (state, action)=>{
            state.brands = action.payload;
        },
        setComboProduct: (state, action)=>{
            state.comboProduct = action.payload;
        },
        setError: (state, action)=>{
            state.error = action.payload;
        },
        clearProductAd: (state)=>{
            state.loading = false;
            state.loaded = false;
            state.trendProduct = null;
            state.featuredProduct = null;
            state.topRelateProduct = null;
            state.popularProduct = null;
            state.topSellingProduct = null;
            state.recentProduct = null;
            state.goal = null;
            state.productCateogry = null;
            state.brands = null;
            state.error = null;
        }
    }
});
const { setLoading, setLoaded, setTrendProduct, setFeaturedProduct, setTopRelateProduct, setPopularProduct, setTopSellingProduct, setRecentProduct, setError, clearProductAd, setGoal, setProductCategory, setBrands, setComboProduct } = productAdReducer.actions;
const __TURBOPACK__default__export__ = productAdReducer.reducer;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/redux/features/address/addressSlice.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__,
    "setAddress",
    ()=>setAddress,
    "setError",
    ()=>setError,
    "setLoading",
    ()=>setLoading
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@reduxjs/toolkit/dist/redux-toolkit.modern.mjs [app-client] (ecmascript) <locals>");
;
const initialState = {
    loading: false,
    addressData: null,
    error: null
};
const addressReducer = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createSlice"])({
    name: "address",
    initialState,
    reducers: {
        setLoading: (state, action)=>{
            state.loading = action.payload;
        },
        setAddress: (state, action)=>{
            state.addressData = action.payload;
        },
        setError: (state, action)=>{
            state.error = action.payload;
        }
    }
});
const { setLoading, setAddress, setError } = addressReducer.actions;
const __TURBOPACK__default__export__ = addressReducer.reducer;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/redux/features/banner/bannerSlice.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__,
    "setBanners",
    ()=>setBanners,
    "setError",
    ()=>setError,
    "setFeaturedBanner",
    ()=>setFeaturedBanner,
    "setLoaded",
    ()=>setLoaded,
    "setLoading",
    ()=>setLoading
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@reduxjs/toolkit/dist/redux-toolkit.modern.mjs [app-client] (ecmascript) <locals>");
;
const initialState = {
    bannerList: {},
    featuredBannerList: {},
    loading: false,
    loaded: false,
    error: null
};
const bannerReducer = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createSlice"])({
    name: "banner",
    initialState,
    reducers: {
        setLoading: (state, action)=>{
            state.loading = action.payload;
        },
        setBanners: (state, action)=>{
            state.bannerList = action.payload;
        },
        setFeaturedBanner: (state, action)=>{
            state.featuredBannerList = action.payload;
        },
        setLoaded: (state, action)=>{
            state.loaded = action.payload;
        },
        setError: (state, action)=>{
            state.error = action.payload;
        }
    }
});
const { setLoading, setBanners, setFeaturedBanner, setLoaded, setError } = bannerReducer.actions;
const __TURBOPACK__default__export__ = bannerReducer.reducer;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/redux/features/blogs/blogSlice.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__,
    "setBlog",
    ()=>setBlog,
    "setError",
    ()=>setError,
    "setLoaded",
    ()=>setLoaded,
    "setLoading",
    ()=>setLoading
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@reduxjs/toolkit/dist/redux-toolkit.modern.mjs [app-client] (ecmascript) <locals>");
;
const initialState = {
    loading: false,
    loaded: false,
    blog: null,
    error: null
};
const blogReducer = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createSlice"])({
    name: "blog",
    initialState,
    reducers: {
        setLoading: (state, action)=>{
            state.loading = action.payload;
        },
        setLoaded: (state, action)=>{
            state.loaded = action.payload;
        },
        setBlog: (state, action)=>{
            state.blog = action.payload;
        },
        setError: (state, action)=>{
            state.error = action.payload;
        }
    }
});
const { setLoaded, setLoading, setBlog, setError } = blogReducer.actions;
const __TURBOPACK__default__export__ = blogReducer.reducer;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/redux/features/cart/cartActions.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "addToCart",
    ()=>addToCart,
    "clearCart",
    ()=>clearCart,
    "deleteCartItem",
    ()=>deleteCartItem,
    "fetchCartItems",
    ()=>fetchCartItems,
    "fetchCartItemsCheckOut",
    ()=>fetchCartItemsCheckOut,
    "updateItemQuantity",
    ()=>updateItemQuantity
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$cart$2f$cartSlice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/redux/features/cart/cartSlice.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$cart$2f$cartApi$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/redux/features/cart/cartApi.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/sonner/dist/index.mjs [app-client] (ecmascript)");
"use client";
;
;
;
let fetchCartPromise = null;
const addToCart = (product)=>async (dispatch)=>{
        try {
            dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$cart$2f$cartSlice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setLoading"])(true));
            dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$cart$2f$cartSlice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setError"])(null));
            const response = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$cart$2f$cartApi$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["addToCartApi"])(product);
            dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$cart$2f$cartSlice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setProducts"])(response.data));
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toast"].success("Added to cart!");
            return response.data;
        } catch (err) {
            dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$cart$2f$cartSlice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setError"])(err?.response?.data?.message || err?.message || "Failed to add item to cart"));
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toast"].error("Failed to add item to cart");
            throw err;
        } finally{
            dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$cart$2f$cartSlice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setLoading"])(false));
        }
    };
const fetchCartItems = (refresh = false)=>async (dispatch, getState)=>{
        const { products } = getState().product;
        if (!refresh && products?.cart?.items) {
            return products;
        }
        if (fetchCartPromise) {
            return fetchCartPromise;
        }
        fetchCartPromise = (async ()=>{
            try {
                dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$cart$2f$cartSlice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setLoading"])(true));
                dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$cart$2f$cartSlice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setError"])(null));
                const response = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$cart$2f$cartApi$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getCartItem"])();
                dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$cart$2f$cartSlice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setProducts"])(response.data));
                return response.data;
            } catch (err) {
                dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$cart$2f$cartSlice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setError"])(err?.response?.data?.message || err?.message || "Failed to fetch cart"));
                throw err;
            } finally{
                dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$cart$2f$cartSlice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setLoading"])(false));
                fetchCartPromise = null;
            }
        })();
        return fetchCartPromise;
    };
const updateItemQuantity = (itemId, quantity)=>async (dispatch)=>{
        try {
            dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$cart$2f$cartSlice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setLoading"])(true));
            dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$cart$2f$cartSlice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setError"])(null));
            const response = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$cart$2f$cartApi$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["updateItemQuantityApi"])(itemId, quantity);
            dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$cart$2f$cartSlice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setProducts"])(response.data));
            return response.data;
        } catch (err) {
            dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$cart$2f$cartSlice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setError"])(err?.response?.data?.message || err?.message || "Failed to update cart"));
            throw err;
        } finally{
            dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$cart$2f$cartSlice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setLoading"])(false));
        }
    };
const deleteCartItem = (itemId)=>async (dispatch)=>{
        try {
            dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$cart$2f$cartSlice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setLoading"])(true));
            dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$cart$2f$cartSlice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setError"])(null));
            const response = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$cart$2f$cartApi$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["deleteCartItemApi"])(itemId);
            dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$cart$2f$cartSlice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setProducts"])(response.data));
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toast"].success("Item removed from cart successfully!");
            return response.data;
        } catch (err) {
            dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$cart$2f$cartSlice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setError"])(err?.response?.data?.message || err?.message || "Failed to remove item from cart."));
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toast"].error("Failed to remove item from cart.");
            throw err;
        } finally{
            dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$cart$2f$cartSlice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setLoading"])(false));
        }
    };
const clearCart = ()=>async (dispatch)=>{
        try {
            dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$cart$2f$cartSlice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setLoading"])(true));
            dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$cart$2f$cartSlice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setError"])(null));
            const response = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$cart$2f$cartApi$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clearCartApi"])();
            dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$cart$2f$cartSlice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setProducts"])(response.data));
            return response.data;
        } catch (err) {
            dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$cart$2f$cartSlice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setError"])(err?.response?.data?.message || err?.message || "Failed to clear cart"));
            throw err;
        } finally{
            dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$cart$2f$cartSlice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setLoading"])(false));
        }
    };
const fetchCartItemsCheckOut = ()=>async (dispatch)=>{
        try {
            dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$cart$2f$cartSlice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setLoading"])(true));
            dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$cart$2f$cartSlice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setError"])(null));
            const response = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$cart$2f$cartApi$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getCartItem"])();
            dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$cart$2f$cartSlice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setProducts"])(response.data));
            return response.data;
        } catch (err) {
            dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$cart$2f$cartSlice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setError"])(err?.response?.data?.message || err?.message || "Failed to fetch cart"));
            throw err;
        } finally{
            dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$cart$2f$cartSlice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setLoading"])(false));
            fetchCartPromise = null;
        }
    };
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/redux/features/cart/cartApi.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "addToCartApi",
    ()=>addToCartApi,
    "clearCartApi",
    ()=>clearCartApi,
    "deleteCartItemApi",
    ()=>deleteCartItemApi,
    "getCartItem",
    ()=>getCartItem,
    "updateItemQuantityApi",
    ()=>updateItemQuantityApi
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/axios/lib/axios.js [app-client] (ecmascript)");
;
const API_BASE_URL = ("TURBOPACK compile-time value", "http://localhost:5000/api");
const getAuthConfig = ()=>{
    const token = ("TURBOPACK compile-time truthy", 1) ? localStorage.getItem("token") : "TURBOPACK unreachable";
    return {
        withCredentials: true,
        headers: {
            ...token && {
                Authorization: `Bearer ${token}`
            }
        }
    };
};
const addToCartApi = async (product)=>{
    try {
        const response = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].post(`${API_BASE_URL}/cart`, product, getAuthConfig());
        return response;
    } catch (err) {
        handleApiError(err, "Add to cart");
        throw err;
    }
};
const getCartItem = async ()=>{
    try {
        const response = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].get(`${API_BASE_URL}/cart/`, getAuthConfig());
        return response;
    } catch (err) {
        handleApiError(err, "Get cart");
        throw err;
    }
};
const updateItemQuantityApi = async (itemId, quantity)=>{
    try {
        const response = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].put(`${API_BASE_URL}/cart/${itemId}`, {
            quantity
        }, getAuthConfig());
        return response;
    } catch (err) {
        handleApiError(err, "Update cart quantity");
        throw err;
    }
};
const deleteCartItemApi = async (id)=>{
    try {
        const response = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].delete(`${API_BASE_URL}/cart/${id}`, getAuthConfig());
        return response;
    } catch (err) {
        handleApiError(err, "Delete cart item");
        throw err;
    }
};
const clearCartApi = async ()=>{
    try {
        const response = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].delete(`${API_BASE_URL}/cart`, getAuthConfig());
        return response;
    } catch (err) {
        handleApiError(err, "Clear cart");
        throw err;
    }
};
const handleApiError = (err, operation)=>{
    if (err.response) {
        console.error(`${operation} - Server Error:`, err.response.status);
        console.error(`${operation} - Response:`, err.response.data);
    } else if (err.request) {
        console.error(`${operation} - No response received from server.`);
    } else {
        console.error(`${operation} - Request Error:`, err.message);
    }
};
;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/redux/features/cart/cartSlice.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__,
    "setError",
    ()=>setError,
    "setLoading",
    ()=>setLoading,
    "setProducts",
    ()=>setProducts
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@reduxjs/toolkit/dist/redux-toolkit.modern.mjs [app-client] (ecmascript) <locals>");
;
const initialState = {
    products: {},
    loading: false,
    error: null
};
const cartReducer = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createSlice"])({
    name: "product",
    initialState,
    reducers: {
        setLoading: (state, action)=>{
            state.loading = action.payload;
        },
        setProducts: (state, action)=>{
            state.products = action.payload;
        },
        setError: (state, action)=>{
            state.error = action.payload;
        }
    }
});
const { setLoading, setProducts, setError } = cartReducer.actions;
const __TURBOPACK__default__export__ = cartReducer.reducer;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/redux/features/order/orderSlice.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__,
    "setError",
    ()=>setError,
    "setLoading",
    ()=>setLoading,
    "setOrderList",
    ()=>setOrderList
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@reduxjs/toolkit/dist/redux-toolkit.modern.mjs [app-client] (ecmascript) <locals>");
;
const initialState = {
    loading: false,
    orderLists: null,
    error: null
};
const orderReducer = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createSlice"])({
    name: "orderList",
    initialState,
    reducers: {
        setLoading: (state, action)=>{
            state.loading = action.payload;
        },
        setOrderList: (state, action)=>{
            state.orderLists = action.payload;
        },
        setError: (state, action)=>{
            state.error = action.payload;
        }
    }
});
const { setLoading, setOrderList, setError } = orderReducer.actions;
const __TURBOPACK__default__export__ = orderReducer.reducer;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/redux/features/product/productSlice.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "clearProducts",
    ()=>clearProducts,
    "default",
    ()=>__TURBOPACK__default__export__,
    "setError",
    ()=>setError,
    "setLoaded",
    ()=>setLoaded,
    "setLoading",
    ()=>setLoading,
    "setProduct",
    ()=>setProduct,
    "setProductList",
    ()=>setProductList
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@reduxjs/toolkit/dist/redux-toolkit.modern.mjs [app-client] (ecmascript) <locals>");
;
const initialState = {
    loading: false,
    loaded: false,
    productList: null,
    product: null,
    error: null
};
const productReducer = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createSlice"])({
    name: "products",
    initialState,
    reducers: {
        setLoading: (state, action)=>{
            state.loading = action.payload;
        },
        setLoaded: (state, action)=>{
            state.loaded = action.payload;
        },
        setProductList: (state, action)=>{
            state.productList = action.payload;
        },
        setProduct: (state, action)=>{
            state.product = action.payload;
        },
        setError: (state, action)=>{
            state.error = action.payload;
        },
        clearProducts: (state)=>{
            state.productList = null;
            state.product = null;
            state.loaded = false;
            state.loading = false;
            state.error = null;
        }
    }
});
const { setLoading, setLoaded, setProductList, setProduct, setError, clearProducts } = productReducer.actions;
const __TURBOPACK__default__export__ = productReducer.reducer;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/redux/features/profile/profileSlice.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__,
    "setError",
    ()=>setError,
    "setLoading",
    ()=>setLoading,
    "setProfile",
    ()=>setProfile
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@reduxjs/toolkit/dist/redux-toolkit.modern.mjs [app-client] (ecmascript) <locals>");
;
const initialState = {
    loading: false,
    profileDetails: null,
    error: null
};
const profileReducer = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createSlice"])({
    name: "profileDetails",
    initialState,
    reducers: {
        setLoading: (state, action)=>{
            state.loading = action.payload;
        },
        setProfile: (state, action)=>{
            state.profileDetails = action.payload;
        },
        setError: (state, action)=>{
            state.error = action.payload;
        }
    }
});
const { setLoading, setProfile, setError } = profileReducer.actions;
const __TURBOPACK__default__export__ = profileReducer.reducer;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/redux/features/wish/wishAction.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "clearWishList",
    ()=>clearWishList,
    "deleteWishItem",
    ()=>deleteWishItem,
    "getWishItem",
    ()=>getWishItem,
    "moveToCart",
    ()=>moveToCart,
    "toggleItem",
    ()=>toggleItem
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$wish$2f$wishSlice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/redux/features/wish/wishSlice.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$wish$2f$wishApi$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/redux/features/wish/wishApi.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$cart$2f$cartActions$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/redux/features/cart/cartActions.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/sonner/dist/index.mjs [app-client] (ecmascript)");
;
;
;
;
let fetchWishPromise = null;
const getWishItem = ()=>async (dispatch, getState)=>{
        const { wishItems, loading } = getState().wish;
        if (wishItems?.wishlist || loading) {
            return wishItems;
        }
        if (fetchWishPromise) {
            return fetchWishPromise;
        }
        fetchWishPromise = (async ()=>{
            try {
                dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$wish$2f$wishSlice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setLoading"])(true));
                dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$wish$2f$wishSlice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setError"])(null));
                const response = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$wish$2f$wishApi$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getWishItemApi"])();
                dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$wish$2f$wishSlice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setWishList"])(response.data));
                return response.data;
            } catch (err) {
                dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$wish$2f$wishSlice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setError"])(err?.response?.data?.message || err?.message || "Failed to fetch wishlist"));
                throw err;
            } finally{
                dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$wish$2f$wishSlice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setLoading"])(false));
                fetchWishPromise = null;
            }
        })();
        return fetchWishPromise;
    };
const toggleItem = (productId, variantId, flavour, size)=>async (dispatch)=>{
        try {
            dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$wish$2f$wishSlice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setLoading"])(true));
            dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$wish$2f$wishSlice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setError"])(null));
            const toggleResponse = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$wish$2f$wishApi$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toggleItemApi"])(productId, variantId, flavour, size);
            if (!toggleResponse.data.success) {
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toast"].error(toggleResponse.data.message);
                return toggleResponse.data;
            }
            const response = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$wish$2f$wishApi$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getWishItemApi"])();
            dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$wish$2f$wishSlice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setWishList"])(response.data));
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toast"].success(toggleResponse.data.inWishlist ? "Added to Wishlist" : "Removed from Wishlist");
            return response.data;
        } catch (err) {
            dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$wish$2f$wishSlice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setError"])(err?.response?.data?.message || err?.message || "Failed to toggle wishlist"));
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toast"].error("Failed to Toggle Item in Wishlist");
            throw err;
        } finally{
            dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$wish$2f$wishSlice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setLoading"])(false));
        }
    };
const deleteWishItem = (productId)=>async (dispatch)=>{
        try {
            dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$wish$2f$wishSlice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setLoading"])(true));
            dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$wish$2f$wishSlice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setError"])(null));
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$wish$2f$wishApi$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["deleteWishItemApi"])(productId);
            const response = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$wish$2f$wishApi$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getWishItemApi"])();
            dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$wish$2f$wishSlice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setWishList"])(response.data));
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toast"].success("Item removed from wishlist successfully!");
            return response.data;
        } catch (err) {
            dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$wish$2f$wishSlice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setError"])(err?.response?.data?.message || err?.message || "Failed to delete wishlist item"));
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toast"].error("Failed to remove item from wishlist");
            throw err;
        } finally{
            dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$wish$2f$wishSlice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setLoading"])(false));
        }
    };
const clearWishList = ()=>async (dispatch)=>{
        try {
            dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$wish$2f$wishSlice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setLoading"])(true));
            dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$wish$2f$wishSlice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setError"])(null));
            const response = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$wish$2f$wishApi$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clearWishListApi"])();
            dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$wish$2f$wishSlice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setWishList"])(response.data));
            return response.data;
        } catch (err) {
            dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$wish$2f$wishSlice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setError"])(err?.response?.data?.message || err?.message || "Failed to clear wishlist"));
            throw err;
        } finally{
            dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$wish$2f$wishSlice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setLoading"])(false));
        }
    };
const moveToCart = (productId, variantId, quantity)=>async (dispatch)=>{
        try {
            dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$wish$2f$wishSlice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setLoading"])(true));
            dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$wish$2f$wishSlice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setError"])(null));
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$wish$2f$wishApi$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["moveToCartApi"])(productId, variantId, quantity);
            const wishResponse = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$wish$2f$wishApi$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getWishItemApi"])();
            dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$wish$2f$wishSlice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setWishList"])(wishResponse.data));
            await dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$cart$2f$cartActions$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["fetchCartItems"])(true));
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toast"].success("Item added to cart successfully!");
            return true;
        } catch (err) {
            dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$wish$2f$wishSlice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setError"])(err?.response?.data?.message || err?.message || "Failed to move item to cart"));
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toast"].error("Failed to add item to cart");
            throw err;
        } finally{
            dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$wish$2f$wishSlice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setLoading"])(false));
        }
    };
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/redux/features/wish/wishApi.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "clearWishListApi",
    ()=>clearWishListApi,
    "deleteWishItemApi",
    ()=>deleteWishItemApi,
    "getWishItemApi",
    ()=>getWishItemApi,
    "moveToCartApi",
    ()=>moveToCartApi,
    "toggleItemApi",
    ()=>toggleItemApi
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/axios/lib/axios.js [app-client] (ecmascript)");
;
const API_BASE_URL = ("TURBOPACK compile-time value", "http://localhost:5000/api");
const getAuthConfig = ()=>{
    const token = ("TURBOPACK compile-time truthy", 1) ? localStorage.getItem("token") : "TURBOPACK unreachable";
    return {
        withCredentials: true,
        headers: {
            ...token && {
                Authorization: `Bearer ${token}`
            }
        }
    };
};
const handleApiError = (err, operation)=>{
    if (err.response) {
        console.error(`${operation} - Server Error:`, err.response.status);
        console.error(`${operation} - Response:`, err.response.data);
    } else if (err.request) {
        console.error(`${operation} - No response received from server.`);
    } else {
        console.error(`${operation} - Request Error:`, err.message);
    }
};
const getWishItemApi = async ()=>{
    try {
        const response = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].get(`${API_BASE_URL}/wishlist`, getAuthConfig());
        return response;
    } catch (err) {
        handleApiError(err, "Get wishlist");
        throw err;
    }
};
const toggleItemApi = async (productId, variantId, flavour, size)=>{
    try {
        const response = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].post(`${API_BASE_URL}/wishlist/toggle`, {
            product: productId,
            variantId,
            flavour,
            size
        }, getAuthConfig());
        return response;
    } catch (err) {
        handleApiError(err, "Toggle wishlist");
        throw err;
    }
};
const deleteWishItemApi = async (productId)=>{
    try {
        const response = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].delete(`${API_BASE_URL}/wishlist/${productId}`, getAuthConfig());
        return response;
    } catch (err) {
        handleApiError(err, "Delete wishlist item");
        throw err;
    }
};
const clearWishListApi = async ()=>{
    try {
        const response = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].delete(`${API_BASE_URL}/wishlist`, getAuthConfig());
        return response;
    } catch (err) {
        handleApiError(err, "Clear wishlist");
        throw err;
    }
};
const moveToCartApi = async (productId)=>{
    try {
        const response = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].post(`${API_BASE_URL}/wishlist/move-to-cart/${productId.productId}`, {
            variantId: productId.variantId,
            quantity: productId.quantity || 1
        }, getAuthConfig());
        return response;
    } catch (err) {
        handleApiError(err, "Move wishlist item to cart");
        throw err;
    }
};
;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/redux/features/wish/wishSlice.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__,
    "setError",
    ()=>setError,
    "setLoading",
    ()=>setLoading,
    "setWishList",
    ()=>setWishList
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@reduxjs/toolkit/dist/redux-toolkit.modern.mjs [app-client] (ecmascript) <locals>");
;
const initialState = {
    wishItems: {},
    loading: false,
    error: ""
};
const wishReducer = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createSlice"])({
    name: "wish",
    initialState,
    reducers: {
        setLoading: (state, action)=>{
            state.loading = action.payload;
        },
        setWishList: (state, action)=>{
            state.wishItems = action.payload;
        },
        setError: (state, action)=>{
            state.error = action.payload;
        }
    }
});
const { setLoading, setWishList, setError } = wishReducer.actions;
const __TURBOPACK__default__export__ = wishReducer.reducer;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/redux/provider.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ReduxProvider
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-redux/dist/react-redux.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/redux/store.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$AuthContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/AuthContext.jsx [app-client] (ecmascript)");
"use client";
;
;
;
;
function ReduxProvider({ children }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Provider"], {
        store: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["store"],
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$AuthContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AuthProvider"], {
            children: children
        }, void 0, false, {
            fileName: "[project]/src/redux/provider.jsx",
            lineNumber: 10,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/redux/provider.jsx",
        lineNumber: 9,
        columnNumber: 5
    }, this);
}
_c = ReduxProvider;
var _c;
__turbopack_context__.k.register(_c, "ReduxProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/redux/store.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "store",
    ()=>store
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@reduxjs/toolkit/dist/redux-toolkit.modern.mjs [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$cart$2f$cartSlice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/redux/features/cart/cartSlice.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$product$2f$productSlice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/redux/features/product/productSlice.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$wish$2f$wishSlice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/redux/features/wish/wishSlice.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$profile$2f$profileSlice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/redux/features/profile/profileSlice.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$address$2f$addressSlice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/redux/features/address/addressSlice.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$order$2f$orderSlice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/redux/features/order/orderSlice.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$banner$2f$bannerSlice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/redux/features/banner/bannerSlice.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$adProducts$2f$adProductSlice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/redux/features/adProducts/adProductSlice.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$blogs$2f$blogSlice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/redux/features/blogs/blogSlice.js [app-client] (ecmascript)");
;
;
;
;
;
;
;
;
;
;
const store = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["configureStore"])({
    reducer: {
        product: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$cart$2f$cartSlice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        products: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$product$2f$productSlice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        wish: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$wish$2f$wishSlice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        profile: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$profile$2f$profileSlice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        address: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$address$2f$addressSlice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        order: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$order$2f$orderSlice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        banners: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$banner$2f$bannerSlice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        productAd: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$adProducts$2f$adProductSlice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        blog: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$redux$2f$features$2f$blogs$2f$blogSlice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
    }
});
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_149tg_o._.js.map