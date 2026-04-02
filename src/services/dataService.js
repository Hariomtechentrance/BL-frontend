import api from '../api/axios';

// ─── Reliable fallback images (Unsplash CDN — never 404) ─────────────────────
const FALLBACK_PRODUCTS = [
  { _id: 'f1', name: "Classic White Shirt",            price: 1299, mrp: 1999, isFeatured: true,  isNewArrival: false, images: [{ url: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=600&auto=format&fit=crop" }], category: 'men', categoryName: 'Men' },
  { _id: 'f2', name: "Navy Blue Polo",                 price: 999,  mrp: 1499, isFeatured: true,  isNewArrival: false, images: [{ url: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&auto=format&fit=crop" }], category: 'men', categoryName: 'Men' },
  { _id: 'f3', name: "Formal Black Pants",             price: 1599, mrp: 2299, isFeatured: true,  isNewArrival: false, images: [{ url: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600&auto=format&fit=crop" }], category: 'men', categoryName: 'Men' },
  { _id: 'f4', name: "Winter Jacket",                  price: 2499, mrp: 3499, isFeatured: true,  isNewArrival: false, images: [{ url: "https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?w=600&auto=format&fit=crop" }], category: 'men', categoryName: 'Men' },
  { _id: 'f5', name: "Cotton Half Sleeve Shirt",       price: 899,  mrp: 1299, isFeatured: false, isNewArrival: true, images: [{ url: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=600&auto=format&fit=crop" }], category: 'men', categoryName: 'Men' },
  { _id: 'f6', name: "Slim Fit Chinos",                price: 1199, mrp: 1799, isFeatured: false, isNewArrival: true, images: [{ url: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&auto=format&fit=crop" }], category: 'men', categoryName: 'Men' },
  { _id: 'f7', name: "Printed Casual Shirt",           price: 999,  mrp: 1499, isFeatured: false, isNewArrival: true, images: [{ url: "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=600&auto=format&fit=crop" }], category: 'men', categoryName: 'Men' },
  { _id: 'f8', name: "Kids Party Wear",                price: 1299, mrp: 1999, isFeatured: true,  isNewArrival: true, images: [{ url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&auto=format&fit=crop" }], category: 'kids', categoryName: 'Kids' },
];

const FALLBACK_CATEGORIES = [
  { _id: 'c1', name: 'Men',  slug: 'men',  description: 'Premium clothing for the modern man',  image: 'https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?w=800&auto=format&fit=crop', isActive: true, featured: true },
  { _id: 'c2', name: 'Kids', slug: 'kids', description: 'Comfortable and stylish wear for kids', image: 'https://images.unsplash.com/photo-1471286174890-9c112ffca5b4?w=800&auto=format&fit=crop', isActive: true, featured: true },
];

const FALLBACK_COLLECTIONS = [
  { _id: 'col1',  name: 'Checked Collection',    slug: 'checked-collection',    image: 'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=400&h=400&auto=format&fit=crop&crop=faces' },
  { _id: 'col2',  name: 'Denim Collection',       slug: 'denim-collection',      image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=400&auto=format&fit=crop&crop=faces' },
  { _id: 'col3',  name: 'Trousers Collection',    slug: 'trouser-collection',    image: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=400&h=400&auto=format&fit=crop&crop=faces' },
  { _id: 'col4',  name: 'Office Collection',      slug: 'office-collection',     image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&auto=format&fit=crop&crop=faces' },
  { _id: 'col5',  name: 'Party Wear Collection',  slug: 'party-wear-collection', image: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=400&h=400&auto=format&fit=crop&crop=faces' },
  { _id: 'col6',  name: 'Casual Collection',      slug: 'casual-collection',     image: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=400&h=400&auto=format&fit=crop&crop=faces' },
  { _id: 'col7',  name: 'New Collection',         slug: 'new-collection',        image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=400&h=400&auto=format&fit=crop&crop=faces' },
  { _id: 'col8',  name: 'Winter Collection',      slug: 'winter-collection',     image: 'https://images.unsplash.com/photo-1520975916090-3105956dac38?w=400&h=400&auto=format&fit=crop&crop=faces' },
  { _id: 'col9',  name: 'Polos',                  slug: 'polo-collection',       image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&auto=format&fit=crop&crop=faces' },
  { _id: 'col10', name: 'Denim',                  slug: 'denim',                 image: 'https://images.unsplash.com/photo-1475178626620-a4d074967452?w=400&h=400&auto=format&fit=crop&crop=faces' },
  { _id: 'col11', name: 'Formal Pants',           slug: 'formal-pants',          image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&auto=format&fit=crop&crop=faces' },
  { _id: 'col12', name: 'Summer Collection',      slug: 'summer-collection',     image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&h=400&auto=format&fit=crop&crop=faces' },
  { _id: 'col13', name: 'Cargo Collection',       slug: 'cargo-collection',      image: 'https://images.unsplash.com/photo-1605518216938-7c31b7b14ad0?w=400&h=400&auto=format&fit=crop&crop=faces' },
];

// ─── Helper: sanitise a product so its image always resolves ─────────────────
const CATEGORY_IMG_FALLBACK = {
  men:     'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=600&auto=format&fit=crop',
  kids:    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&auto=format&fit=crop',
  default: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=600&auto=format&fit=crop',
};

const sanitiseProduct = (product, index = 0) => {
  // Try every possible image field your backend might return
  const rawImg =
    product.images?.[0]?.url ||
    product.images?.[0] ||
    product.image ||
    product.imageUrl ||
    product.thumbnail ||
    null;

  // If an image URL is missing OR still points to a broken placeholder, replace it
  const isBroken =
    !rawImg ||
    rawImg.includes('placeholder') ||
    rawImg.trim() === '';

  const safeImg = isBroken
    ? (CATEGORY_IMG_FALLBACK[product.category] || CATEGORY_IMG_FALLBACK.default)
    : rawImg;

  return {
    ...product,
    // Normalise images to always be [{ url: '...' }] shape
    images: [{ url: safeImg }],
  };
};

// ─── DataService ──────────────────────────────────────────────────────
class DataService {

  static async fetchAllProducts() {
    try {
      const response = await api.get('/api/products');
      const raw = response.data?.products || response.data || [];
      const products = Array.isArray(raw) ? raw : [];
      // Sanitise every product so no broken images ever reach the UI
      return { success: true, products: products.map((p, i) => sanitiseProduct(p, i)) };
    } catch (error) {
      console.error('Error fetching products:', error.message);
      return { success: true, products: FALLBACK_PRODUCTS };
    }
  }

  static async fetchCategories() {
    try {
      const response = await api.get('/api/categories');
      const raw = response.data?.categories || response.data || [];
      const categories = Array.isArray(raw) ? raw : [];
      return { success: true, categories: categories.length ? categories : FALLBACK_CATEGORIES };
    } catch (error) {
      console.error('Error fetching categories:', error.message);
      return { success: true, categories: FALLBACK_CATEGORIES };
    }
  }

  static async fetchCollections() {
    try {
      const response = await api.get('/api/collections');
      const raw = response.data?.collections || response.data || [];
      const collections = Array.isArray(raw) ? raw : [];

      if (!collections.length) {
        return { success: true, collections: FALLBACK_COLLECTIONS };
      }

      // For each collection from backend, ensure it has a working image
      const sanitised = collections.map((col) => {
        // Check if backend-provided image exists (non-empty, non-placeholder)
        const hasGoodImage =
          col.image &&
          !col.image.includes('placeholder') &&
          col.image.trim() !== '';

        if (hasGoodImage) return col;

        // Try to match against our fallback list by slug
        const fallback = FALLBACK_COLLECTIONS.find(
          (f) => f.slug === col.slug || f.name.toLowerCase() === col.name.toLowerCase()
        );

        return { ...col, image: fallback?.image || FALLBACK_COLLECTIONS[0].image };
      });

      return { success: true, collections: sanitised };
    } catch (error) {
      console.error('Error fetching collections:', error.message);
      return { success: true, collections: FALLBACK_COLLECTIONS };
    }
  }

  static organizeByCategories(products, categories) {
    const organized = {};
    categories.forEach((category) => {
      organized[category.slug] = {
        category,
        products: products.filter(
          (p) =>
            p.category === category.slug ||
            p.categoryId === category._id ||
            p.categoryName?.toLowerCase() === category.name.toLowerCase()
        ),
      };
    });
    return organized;
  }

  static organizeByCollections(products, collections) {
    const organized = {};
    collections.forEach((collection) => {
      organized[collection.slug] = {
        collection,
        products: products.filter((p) => {
          if (p.collection && typeof p.collection === 'object') {
            return p.collection._id === collection._id || p.collection.slug === collection.slug;
          }
          return p.collection === collection._id;
        }),
      };
    });
    return organized;
  }

  static getFeaturedProducts(products, limit = 8) {
    return products.filter((p) => p.isFeatured || p.featured).slice(0, limit);
  }

  static getNewArrivals(products, limit = 8) {
    return products.filter((p) => p.isNewArrival || p.newArrival).slice(0, limit);
  }

  static getTrendingProducts(products, limit = 8) {
    return products.filter((p) => p.isTrending || p.trending).slice(0, limit);
  }

  static getProductsByPriceRange(products, minPrice, maxPrice) {
    return products.filter((p) => p.price >= minPrice && p.price <= maxPrice);
  }

  static searchProducts(products, query) {
    const q = query.toLowerCase();
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.description?.toLowerCase().includes(q) ||
        p.categoryName?.toLowerCase().includes(q) ||
        p.collectionName?.toLowerCase().includes(q)
    );
  }

  static async getHomepageData() {
    try {
      const [productsRes, categoriesRes, collectionsRes] = await Promise.all([
        this.fetchAllProducts(),
        this.fetchCategories(),
        this.fetchCollections(),
      ]);

      const products    = productsRes.products    || [];
      const categories  = categoriesRes.categories  || [];
      const collections = collectionsRes.collections || [];

      return {
        products,
        categories,
        collections,
        organizedByCategories:  this.organizeByCategories(products, categories),
        organizedByCollections: this.organizeByCollections(products, collections),
        featuredProducts:       this.getFeaturedProducts(products),
        newArrivals:            this.getNewArrivals(products),
        trendingProducts:       this.getTrendingProducts(products),
      };
    } catch (error) {
      console.error('Error in getHomepageData:', error.message);
      // Return full fallback dataset — page never crashes
      return {
        products:    FALLBACK_PRODUCTS,
        categories:  FALLBACK_CATEGORIES,
        collections: FALLBACK_COLLECTIONS,
        organizedByCategories:  this.organizeByCategories(FALLBACK_PRODUCTS, FALLBACK_CATEGORIES),
        organizedByCollections: this.organizeByCollections(FALLBACK_PRODUCTS, FALLBACK_COLLECTIONS),
        featuredProducts:       this.getFeaturedProducts(FALLBACK_PRODUCTS),
        newArrivals:            this.getNewArrivals(FALLBACK_PRODUCTS),
        trendingProducts:       [],
      };
    }
  }
}

export default DataService;
