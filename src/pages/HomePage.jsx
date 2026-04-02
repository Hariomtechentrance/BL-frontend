import React, { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { FiArrowRight, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import ProductCard from "../components/ProductCard";
import api from "../utils/api";

// ─── ALL images use Unsplash CDN — never 404 on any server ───────────────────

const HERO_SLIDES = [
  {
    id: 1,
    eyebrow: "New Season 2025",
    headline: "The Gentleman's\nNew Chapter",
    sub: "Premium formal & casual wear crafted for the modern man",
    cta: "Shop New Arrivals",
    href: "/category/new-arrivals",
    bg: "from-gray-900 to-gray-700",
    img: "https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?w=1400&auto=format&fit=crop",
    align: "left",
  },
  {
    id: 2,
    eyebrow: "Exclusive Collection",
    headline: "Suits That\nSpeak for You",
    sub: "Tailored blazers and suits for every occasion",
    cta: "Explore Suits",
    href: "/category/suits",
    bg: "from-stone-800 to-stone-600",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1400&auto=format&fit=crop",
    align: "right",
  },
  {
    id: 3,
    eyebrow: "Summer Edit",
    headline: "Stay Cool,\nStay Sharp",
    sub: "Linen shirts & chinos for the perfect summer look",
    cta: "Shop Now",
    href: "/category/shirts",
    bg: "from-amber-900 to-amber-700",
    img: "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=1400&auto=format&fit=crop",
    align: "left",
  },
];

// ── 13 collections matching your screenshots — all Unsplash circle images ─────
const COLLECTIONS = [
  { label: "Checked Collection",   slug: "checked",        img: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=400&h=400&auto=format&fit=crop&crop=faces" },
  { label: "Denim Collection",     slug: "jeans",          img: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=400&auto=format&fit=crop&crop=faces" },
  { label: "Trousers Collection",  slug: "trousers",       img: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=400&h=400&auto=format&fit=crop&crop=faces" },
  { label: "Office Collection",    slug: "formal-shirts",  img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&auto=format&fit=crop&crop=faces" },
  { label: "Party Wear Collection",slug: "party",          img: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=400&h=400&auto=format&fit=crop&crop=faces" },
  { label: "Casual Collection",    slug: "casual-shirts",  img: "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=400&h=400&auto=format&fit=crop&crop=faces" },
  { label: "New Collection",       slug: "new-arrivals",   img: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=400&h=400&auto=format&fit=crop&crop=faces" },
  { label: "Winter Collection",    slug: "winter",         img: "https://images.unsplash.com/photo-1520975916090-3105956dac38?w=400&h=400&auto=format&fit=crop&crop=faces" },
  { label: "Polos",                slug: "tshirts",        img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&auto=format&fit=crop&crop=faces" },
  { label: "Denim",                slug: "jeans",          img: "https://images.unsplash.com/photo-1475178626620-a4d074967452?w=400&h=400&auto=format&fit=crop&crop=faces" },
  { label: "Formal Pants",         slug: "formal-trousers",img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&auto=format&fit=crop&crop=faces" },
  { label: "Summer Collection",    slug: "summer",         img: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&h=400&auto=format&fit=crop&crop=faces" },
  { label: "Cargo Collection",     slug: "cargo",          img: "https://images.unsplash.com/photo-1605518216938-7c31b7b14ad0?w=400&h=400&auto=format&fit=crop&crop=faces" },
];

// ── Category promo tiles ───────────────────────────────────────────────
const CATEGORY_TILES = [
  { label: "Men",  sub: "Premium clothing for the modern man",  slug: "men",  img: "https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?w=800&auto=format&fit=crop" },
  { label: "Kids", sub: "Fun & comfortable styles",             slug: "kids", img: "https://images.unsplash.com/photo-1471286174890-9c112ffca5b4?w=800&auto=format&fit=crop" },
];

// ── 8 mock products — ALL with Unsplash images (shown when API returns nothing) ─
const MOCK_PRODUCTS = [
  { _id:"m1", name:"Men's Slim-Fit Blue Plaid Casual Shirt",        category:"Casual Shirts",  price:1099, mrp:1599, isNew:false, isBestSeller:true,  images:["https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=600&auto=format&fit=crop"], sizes:["S","M","L","XL"],     colors:[{hex:"#4a6fa5"},{hex:"#1a1a1a"}] },
  { _id:"m2", name:"Printed Half Sleeve Shirt",                     category:"Casual Shirts",  price:2599, mrp:3499, isNew:true,  isBestSeller:false, images:["https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=600&auto=format&fit=crop"], sizes:["S","M","L","XL","XXL"],colors:[{hex:"#c8832a"},{hex:"#ffffff"}] },
  { _id:"m3", name:"Grey Pinstripe Cotton Shirt",                   category:"Formal Shirts",  price:1549, mrp:2199, isNew:false, isBestSeller:true,  images:["https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&auto=format&fit=crop"], sizes:["S","M","L","XL"],     colors:[{hex:"#808080"},{hex:"#1a1a1a"}] },
  { _id:"m4", name:"Men's Brown & Black Checked Cotton Casual Shirt",category:"Casual Shirts", price:2499, mrp:3299, isNew:false, isBestSeller:false, images:["https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=600&auto=format&fit=crop"], sizes:["M","L","XL","XXL"],    colors:[{hex:"#8b4513"},{hex:"#1a1a1a"}] },
  { _id:"m5", name:"Cotton Half Sleeve Shirt",                      category:"Casual Shirts",  price:999,  mrp:1499, isNew:true,  isBestSeller:false, images:["https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&auto=format&fit=crop"], sizes:["S","M","L","XL"],     colors:[{hex:"#ffffff"},{hex:"#add8e6"}] },
  { _id:"m6", name:"Checked Half Sleeve Shirt",                     category:"Casual Shirts",  price:1199, mrp:1799, isNew:true,  isBestSeller:false, images:["https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&auto=format&fit=crop"], sizes:["S","M","L","XL","XXL"],colors:[{hex:"#4a6fa5"},{hex:"#c8832a"}] },
  { _id:"m7", name:"Printed Half Sleeve Shirt",                     category:"T-Shirts",       price:899,  mrp:1299, isNew:true,  isBestSeller:false, images:["https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600&auto=format&fit=crop"], sizes:["S","M","L","XL"],     colors:[{hex:"#1a1a1a"},{hex:"#808080"}] },
  { _id:"m8", name:"Striped Half Sleeves Shirt",                    category:"Casual Shirts",  price:1349, mrp:1999, isNew:true,  isBestSeller:false, images:["https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?w=600&auto=format&fit=crop"], sizes:["S","M","L","XL"],     colors:[{hex:"#1e3a5f"},{hex:"#ffffff"}] },
];

// Ensure product always has at least one image (fallback to mock)
const ensureImages = (products) =>
  products.map((p, i) => ({
    ...p,
    images:
      Array.isArray(p.images) && p.images.length > 0 && p.images[0]
        ? p.images
        : [MOCK_PRODUCTS[i % MOCK_PRODUCTS.length].images[0]],
  }));

const TESTIMONIALS = [
  { name:"Rahul M.",  city:"Mumbai",    text:"Best quality shirts I've ever bought. The fabric is premium and the fit is perfect.", rating:5 },
  { name:"Arjun S.",  city:"Bangalore", text:"Ordered 3 formal shirts. Delivered in 2 days. Absolutely love the packaging!",       rating:5 },
  { name:"Vikram K.", city:"Delhi",     text:"The suits are top-notch. Got so many compliments at my wedding!",                    rating:5 },
];

export default function HomePage() {
  const [slide, setSlide] = useState(0);
  const [featured, setFeatured]     = useState(MOCK_PRODUCTS.slice(0, 4));
  const [newArrivals, setNewArrivals] = useState(MOCK_PRODUCTS.filter((p) => p.isNew).slice(0, 4));
  const [isAnimating, setIsAnimating] = useState(false);

  const changeSlide = useCallback((dir) => {
    if (isAnimating) return;
    setIsAnimating(true);
    setSlide((s) => (s + dir + HERO_SLIDES.length) % HERO_SLIDES.length);
    setTimeout(() => setIsAnimating(false), 700);
  }, [isAnimating]);

  useEffect(() => {
    const t = setInterval(() => changeSlide(1), 5000);
    return () => clearInterval(t);
  }, [changeSlide]);

  useEffect(() => {
    // Featured
    api.get("/products?limit=4&isFeatured=true")
      .then((r) => { if (r.data?.products?.length) setFeatured(ensureImages(r.data.products)); })
      .catch(() => {});
    // New arrivals
    api.get("/products?limit=4&isNew=true")
      .then((r) => { if (r.data?.products?.length) setNewArrivals(ensureImages(r.data.products)); })
      .catch(() => {});
  }, []);

  return (
    <main>

      {/* ════════════════ HERO ════════════════ */}
      <section className="relative overflow-hidden bg-gray-900" style={{ height: "min(90vh, 700px)" }}>
        {HERO_SLIDES.map((s, i) => (
          <div key={s.id} className={`absolute inset-0 transition-opacity duration-700 ${i === slide ? "opacity-100 z-10" : "opacity-0 z-0"}`}>
            <img src={s.img} alt={s.eyebrow} className="absolute inset-0 w-full h-full object-cover object-top" />
            <div className={`absolute inset-0 bg-gradient-to-r ${s.bg} opacity-75`} />
            <div className="relative z-10 h-full max-w-[1400px] mx-auto px-6 lg:px-16 flex items-center">
              <div className={`max-w-lg ${s.align === "right" ? "ml-auto text-right" : ""}`}>
                <p className="font-accent text-blue-300 text-sm tracking-[0.4em] uppercase mb-4 animate-fade-in" style={{ animationDelay:"0.1s", opacity:0, animationFillMode:"forwards" }}>{s.eyebrow}</p>
                <h1 className="font-display text-5xl lg:text-7xl font-bold text-white leading-[1.05] mb-6 whitespace-pre-line animate-fade-in-up" style={{ animationDelay:"0.2s", opacity:0, animationFillMode:"forwards" }}>{s.headline}</h1>
                <p className="font-body text-white/70 text-base lg:text-lg mb-8 animate-fade-in-up" style={{ animationDelay:"0.3s", opacity:0, animationFillMode:"forwards" }}>{s.sub}</p>
                <Link to={s.href} className="inline-flex items-center gap-3 bg-white text-gray-900 px-8 py-4 font-body font-semibold text-sm tracking-widest uppercase hover:bg-blue-500 hover:text-white transition-all duration-300 animate-fade-in-up" style={{ animationDelay:"0.4s", opacity:0, animationFillMode:"forwards" }}>
                  {s.cta} <FiArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        ))}
        <button onClick={() => changeSlide(-1)} className="absolute left-4 lg:left-8 top-1/2 -translate-y-1/2 z-20 w-11 h-11 border border-white/40 text-white flex items-center justify-center hover:bg-white hover:text-gray-900 transition-all"><FiChevronLeft size={20} /></button>
        <button onClick={() => changeSlide(1)}  className="absolute right-4 lg:right-8 top-1/2 -translate-y-1/2 z-20 w-11 h-11 border border-white/40 text-white flex items-center justify-center hover:bg-white hover:text-gray-900 transition-all"><FiChevronRight size={20} /></button>
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2">
          {HERO_SLIDES.map((_, i) => (<button key={i} onClick={() => setSlide(i)} className={`h-1 rounded-full transition-all duration-300 ${i === slide ? "w-8 bg-white" : "w-3 bg-white/40"}`} />))}
        </div>
      </section>

      {/* ════════════════ MEN / KIDS TILES ════════════════ */}
      <section className="max-w-[1400px] mx-auto px-4 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {CATEGORY_TILES.map((cat) => (
            <Link key={cat.slug} to={`/category/${cat.slug}`} className="group relative overflow-hidden h-56 lg:h-72">
              <img src={cat.img} alt={cat.label} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gray-900/40 group-hover:bg-gray-900/55 transition-colors" />
              <div className="absolute bottom-0 left-0 p-7">
                <h3 className="font-display text-white text-3xl font-bold">{cat.label}</h3>
                <p className="font-body text-white/75 text-sm mt-1">{cat.sub}</p>
                <span className="inline-flex items-center gap-2 mt-4 bg-white text-gray-900 px-5 py-2.5 text-xs font-body font-semibold tracking-widest uppercase hover:bg-blue-500 hover:text-white transition-all">
                  SHOP NOW
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ════════════════ SHOP BY COLLECTION — 13 circles ══════════════════ */}
      <section className="py-14 max-w-[1400px] mx-auto px-4 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="font-display text-3xl lg:text-4xl font-bold text-gray-900">Shop by Collection</h2>
          <p className="font-body text-gray-500 mt-2 text-sm">Curated collections for every occasion</p>
        </div>
        <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-x-5 gap-y-8">
          {COLLECTIONS.map((col, idx) => (
            <Link key={idx} to={`/category/${col.slug}`} className="group flex flex-col items-center gap-3">
              {/* Circular image */}
              <div className="w-24 h-24 lg:w-28 lg:h-28 rounded-full overflow-hidden border-2 border-gray-100 group-hover:border-blue-400 transition-all duration-300 shadow-sm group-hover:shadow-md flex-shrink-0">
                <img
                  src={col.img}
                  alt={col.label}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=400&h=400&auto=format&fit=crop";
                  }}
                />
              </div>
              <div className="text-center">
                <p className="font-body font-semibold text-gray-800 text-xs lg:text-sm leading-tight">{col.label}</p>
                <p className="font-body text-[11px] text-blue-600 mt-0.5 group-hover:underline">Explore Collection →</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ════════════════ MARQUEE STRIP ══════════════════ */}
      <section className="bg-blue-600 py-5 overflow-hidden">
        <div className="flex animate-marquee whitespace-nowrap">
          {[...Array(4)].flatMap(() => ["FREE SHIPPING ABOVE ₹999","•","FLAT 30% OFF — CODE: NEW30","•","EASY RETURNS IN 30 DAYS","•","NEW ARRIVALS EVERY WEEK","•"])
            .map((t, i) => <span key={i} className="font-body text-white text-sm tracking-widest uppercase mx-6">{t}</span>)}
        </div>
      </section>

      {/* ════════════════ FEATURED PRODUCTS ══════════════════ */}
      <section className="py-16 lg:py-20 max-w-[1400px] mx-auto px-4 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="font-display text-3xl lg:text-4xl font-bold text-gray-900">Featured Products</h2>
          <p className="font-body text-gray-500 mt-2 text-sm">Handpicked favorites from our collection</p>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {featured.map((p) => <ProductCard key={p._id} product={p} />)}
        </div>
        <div className="text-center mt-8">
          <Link to="/category/all" className="inline-flex items-center gap-2 font-body text-sm text-gray-600 border border-gray-300 px-8 py-3 hover:bg-gray-900 hover:text-white hover:border-gray-900 transition-all">
            View All Products <FiArrowRight size={14} />
          </Link>
        </div>
      </section>

      {/* ════════════════ NEW ARRIVALS ══════════════════ */}
      <section className="py-16 lg:py-20 bg-blue-50">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="font-accent text-blue-600 text-sm tracking-[0.3em] uppercase mb-1">Just In</p>
              <h2 className="font-display text-3xl lg:text-4xl font-bold text-gray-900">New Arrivals</h2>
              <p className="font-body text-gray-500 mt-1 text-sm">Fresh styles just landed</p>
            </div>
            <Link to="/category/new-arrivals" className="hidden lg:flex items-center gap-2 font-body text-sm text-gray-600 hover:text-blue-600 transition-colors border-b border-gray-300 pb-0.5">
              View All <FiArrowRight size={14} />
            </Link>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {newArrivals.map((p) => <ProductCard key={p._id} product={p} />)}
          </div>
        </div>
      </section>

      {/* ════════════════ SPLIT PROMO BANNERS ══════════════════ */}
      <section className="max-w-[1400px] mx-auto px-4 lg:px-8 py-16 grid lg:grid-cols-2 gap-4">
        {[
          { href:"/category/formal-shirts", img:"https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=800&auto=format&fit=crop", eyebrow:"For the Office",   title:"Formal Wear", overlay:"bg-gray-900/40" },
          { href:"/category/casual-shirts", img:"https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=800&auto=format&fit=crop", eyebrow:"For the Weekend", title:"Casual Wear",  overlay:"bg-amber-900/40" },
        ].map((b) => (
          <Link key={b.title} to={b.href} className="relative overflow-hidden group h-64 lg:h-80">
            <img src={b.img} alt={b.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
            <div className={`absolute inset-0 ${b.overlay}`} />
            <div className="absolute inset-0 flex flex-col justify-end p-8">
              <span className="font-accent text-white/70 text-xs tracking-[0.3em] uppercase">{b.eyebrow}</span>
              <h3 className="font-display text-white text-3xl font-bold mt-1">{b.title}</h3>
              <span className="inline-flex items-center gap-2 font-body text-white text-sm mt-3 opacity-0 group-hover:opacity-100 transition-all">Explore <FiArrowRight size={13} /></span>
            </div>
          </Link>
        ))}
      </section>

      {/* ════════════════ BRAND STORY ══════════════════ */}
      <section className="py-20 bg-gray-900 text-center px-4">
        <p className="font-accent italic text-blue-400 text-sm tracking-[0.3em] uppercase mb-4">Since 1997</p>
        <h2 className="font-display text-4xl lg:text-5xl text-white font-bold max-w-3xl mx-auto leading-tight">
          Dressed for Every Chapter of Your Story
        </h2>
        <p className="font-body text-gray-400 mt-5 max-w-xl mx-auto text-base leading-relaxed">
          From boardrooms to celebrations, our menswear is engineered for the man who refuses to compromise on either comfort or style.
        </p>
        <Link to="/about" className="inline-flex items-center gap-3 mt-8 border border-blue-500 text-blue-400 px-8 py-3.5 font-body text-sm tracking-widest uppercase hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all">
          Our Story <FiArrowRight size={14} />
        </Link>
      </section>

      {/* ════════════════ TESTIMONIALS ══════════════════ */}
      <section className="py-16 lg:py-20 max-w-[1400px] mx-auto px-4 lg:px-8">
        <div className="text-center mb-12">
          <p className="font-accent text-blue-600 text-sm tracking-[0.3em] uppercase mb-2">What They Say</p>
          <h2 className="font-display text-3xl lg:text-4xl font-bold text-gray-900">Customer Love</h2>
        </div>
        <div className="grid lg:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t) => (
            <div key={t.name} className="border border-gray-100 p-7 hover:shadow-lg transition-shadow">
              <div className="flex gap-0.5 mb-4">
                {Array(t.rating).fill(0).map((_, i) => <span key={i} className="text-blue-500 text-base">★</span>)}
              </div>
              <p className="font-body text-gray-600 text-sm leading-relaxed mb-5 italic">"{t.text}"</p>
              <div>
                <p className="font-body font-semibold text-gray-900 text-sm">{t.name}</p>
                <p className="font-body text-gray-400 text-xs">{t.city}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ════════════════ INSTAGRAM LOOKBOOK ══════════════════ */}
      <section className="pb-16 max-w-[1400px] mx-auto px-4 lg:px-8">
        <div className="text-center mb-8">
          <p className="font-accent text-blue-600 text-sm tracking-[0.3em] uppercase mb-2">@elitemenswear</p>
          <h2 className="font-display text-3xl font-bold text-gray-900">Style Inspiration</h2>
        </div>
        <div className="grid grid-cols-4 lg:grid-cols-6 gap-2">
          {["1617127365659-c47fa864d8bc","1598033129183-c4f50c736f10","1507003211169-0a1dd7228f2d","1552374196-1ab2a1c593e8","1473966968600-fa801b869a1a","1542272604-787c3835535d"].map((id, i) => (
            <a key={i} href="https://instagram.com" target="_blank" rel="noreferrer" className="group relative aspect-square overflow-hidden">
              <img src={`https://images.unsplash.com/photo-${id}?w=300&auto=format&fit=crop`} alt={`Look ${i+1}`} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gray-900/0 group-hover:bg-gray-900/40 transition-colors flex items-center justify-center">
                <span className="text-white opacity-0 group-hover:opacity-100 text-2xl transition-opacity">♡</span>
              </div>
            </a>
          ))}
        </div>
      </section>

    </main>
  );
}
