import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FiHeart, FiShoppingBag, FiEye } from "react-icons/fi";
import { useCart } from "../context/CartContext";
import { toast } from "react-toastify";

// Reliable fallback images by category (Unsplash CDN — always available)
const CATEGORY_FALLBACKS = {
  "shirts":        "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=600&auto=format&fit=crop",
  "formal shirts": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&auto=format&fit=crop",
  "casual shirts": "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=600&auto=format&fit=crop",
  "trousers":      "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600&auto=format&fit=crop",
  "jeans":         "https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&auto=format&fit=crop",
  "t-shirts":      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&auto=format&fit=crop",
  "suits":         "https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?w=600&auto=format&fit=crop",
  "default":       "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=600&auto=format&fit=crop",
};

const getFallback = (category = "") =>
  CATEGORY_FALLBACKS[category.toLowerCase()] || CATEGORY_FALLBACKS.default;

export default function ProductCard({ product }) {
  const { dispatch, wishlist } = useCart();
  const [imgIdx, setImgIdx] = useState(0);
  const [imgError, setImgError] = useState(false);
  const inWishlist = Array.isArray(wishlist) ? wishlist.some((i) => i.id === product._id) : false;

  const images = Array.isArray(product.images) ? product.images.filter(Boolean) : [];
  const price   = product.price || 0;
  const mrp     = product.mrp   || price;
  const discount = mrp > price ? Math.round(((mrp - price) / mrp) * 100) : 0;

  // Pick the current src — with fallback chain
  const currentSrc = imgError || images.length === 0
    ? getFallback(product.category)
    : images[imgIdx] || getFallback(product.category);

  const handleImgError = (e) => {
    e.target.onerror = null;          // prevent infinite loop
    setImgError(true);
    e.target.src = getFallback(product.category);
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    dispatch({ type: "TOGGLE_WISHLIST", payload: product });
    toast[inWishlist ? "info" : "success"](
      inWishlist ? "Removed from wishlist" : "Added to wishlist!"
    );
  };

  const handleQuickAdd = (e) => {
    e.preventDefault();
    dispatch({
      type: "ADD_TO_CART",
      payload: {
        id:       product._id,
        name:     product.name,
        price:    product.price,
        image:    currentSrc,
        size:     product.sizes?.[0]?.size || product.sizes?.[0] || "M",
        quantity: 1,
      },
    });
    toast.success("Added to cart!");
  };

  return (
    <Link to={`/product/${product._id}`} className="group block">
      {/* Image container */}
      <div className="product-img-wrap relative bg-gray-50 aspect-[3/4] overflow-hidden">
        <img
          src={currentSrc}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
          onError={handleImgError}
          onMouseEnter={() => {
            if (!imgError && images.length > 1) setImgIdx(1);
          }}
          onMouseLeave={() => setImgIdx(0)}
          loading="lazy"
        />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {product.isNew && (
            <span className="bg-red-500 text-white text-[10px] font-body px-2.5 py-0.5 uppercase tracking-widest">
              New
            </span>
          )}
          {discount > 0 && (
            <span className="bg-blue-500 text-white text-[10px] font-body px-2.5 py-0.5">
              -{discount}%
            </span>
          )}
          {product.isBestSeller && (
            <span className="bg-amber-500 text-white text-[10px] font-body px-2.5 py-0.5 uppercase tracking-widest">
              Bestseller
            </span>
          )}
        </div>

        {/* Hover action buttons */}
        <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all duration-300">
          <button
            onClick={handleWishlist}
            className={`w-9 h-9 bg-white shadow-md flex items-center justify-center hover:bg-gray-50 transition-colors ${
              inWishlist ? "text-red-500" : "text-gray-600"
            }`}
            title="Wishlist"
          >
            <FiHeart size={16} fill={inWishlist ? "currentColor" : "none"} />
          </button>
          <Link
            to={`/product/${product._id}`}
            className="w-9 h-9 bg-white shadow-md flex items-center justify-center hover:bg-gray-50 transition-colors text-gray-600"
            title="View Product"
          >
            <FiEye size={16} />
          </Link>
        </div>

        {/* Quick Add to Cart */}
        <button
          onClick={handleQuickAdd}
          className="absolute bottom-0 left-0 right-0 bg-gray-900 text-white text-xs font-body font-medium tracking-widest uppercase py-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300 hover:bg-blue-600"
        >
          Quick Add
        </button>
      </div>

      {/* Product info */}
      <div className="mt-3 px-0.5">
        <p className="font-body text-[11px] text-gray-400 uppercase tracking-widest truncate">
          {product.category}
        </p>
        <h3 className="font-body font-medium text-gray-800 text-sm mt-0.5 truncate group-hover:text-blue-600 transition-colors">
          {product.name}
        </h3>
        <div className="flex items-center gap-2 mt-1.5">
          <span className="font-body font-semibold text-gray-900 text-sm">
            ₹{price.toLocaleString("en-IN")}
          </span>
          {mrp > price && (
            <span className="font-body text-xs text-gray-400 line-through">
              ₹{mrp.toLocaleString("en-IN")}
            </span>
          )}
          {discount > 0 && (
            <span className="font-body text-xs text-green-600 font-medium">
              {discount}% off
            </span>
          )}
        </div>
        {/* Colour dots */}
        {product.colors?.length > 0 && (
          <div className="flex gap-1 mt-2">
            {product.colors.slice(0, 5).map((c, i) => (
              <span
                key={i}
                className="w-3 h-3 rounded-full border border-gray-200"
                style={{ backgroundColor: c?.hex || c }}
                title={c?.label || c}
              />
            ))}
            {product.colors.length > 5 && (
              <span className="text-[10px] text-gray-400 font-body self-center">
                +{product.colors.length - 5}
              </span>
            )}
          </div>
        )}
      </div>
    </Link>
  );
}
