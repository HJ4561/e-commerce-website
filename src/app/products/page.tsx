// src/app/products/page.tsx
'use client';
import { useState, useEffect, useCallback, useMemo } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { productAPI, categoryAPI, cartAPI, wishlistAPI } from '@/lib/api';
import { Search, Eye, Heart, ShoppingBag, GitCompare, X, Minus, Plus, Filter, ChevronDown, ChevronUp, Star } from 'lucide-react';
import toast from 'react-hot-toast';

export default function ProductsPage() {
  const [products, setProducts] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalProducts, setTotalProducts] = useState(0);
  const [quickViewProduct, setQuickViewProduct] = useState<any>(null);
  const [quickViewQuantity, setQuickViewQuantity] = useState(1);
  const [addingToCart, setAddingToCart] = useState(false);
  const [wishlistIds, setWishlistIds] = useState<number[]>([]);
  const [compareIds, setCompareIds] = useState<number[]>([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const [showFilters, setShowFilters] = useState(false);

  // Search filters state
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [sortBy, setSortBy] = useState('-created_at');
  const [priceRange, setPriceRange] = useState({ min: '', max: '' });
  const [inStockOnly, setInStockOnly] = useState(false);
  const [onSaleOnly, setOnSaleOnly] = useState(false);
  const [minRating, setMinRating] = useState(0);
  const [selectedBrand, setSelectedBrand] = useState('');
  const [brands, setBrands] = useState<string[]>([]);

  // Debounce search to prevent re-renders on every keystroke
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
    }, 500);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  // Color constants
  const colors = {
    olive: '#758545',
    charcoal: '#384347',
    cream: '#f8ecde',
    ivory: '#f7f5e8',
    muted: '#8a9094',
    terra: '#e84c1e',
    white: '#ffffff',
    gold: '#c4a45a',
    black: '#1a1a1a',
  };

  useEffect(() => {
    const token = localStorage.getItem('access_token');
    setIsLoggedIn(!!token);
    loadWishlist();
    loadCompareFromStorage();
  }, []);

  useEffect(() => {
    loadProducts();
    loadCategories();
  }, [debouncedSearchTerm, selectedCategory, sortBy, priceRange, inStockOnly, onSaleOnly, minRating, selectedBrand, page]);

  const loadWishlist = async () => {
    if (!isLoggedIn) return;
    try {
      const response = await wishlistAPI.getWishlist();
      const items = response.wishlist?.items || [];
      setWishlistIds(items.map((item: any) => item.product?.id));
    } catch (error) {
      console.error('Error loading wishlist:', error);
    }
  };

  const loadCompareFromStorage = () => {
    const stored = localStorage.getItem('compare-products');
    if (stored) {
      setCompareIds(JSON.parse(stored));
    }
  };

  const saveCompareToStorage = (ids: number[]) => {
    localStorage.setItem('compare-products', JSON.stringify(ids));
    setCompareIds(ids);
  };

  const toggleCompare = (productId: number) => {
    let newCompareIds: number[];
    if (compareIds.includes(productId)) {
      newCompareIds = compareIds.filter(id => id !== productId);
      toast.success('Removed from compare');
    } else {
      if (compareIds.length >= 4) {
        toast.error('You can compare up to 4 products');
        return;
      }
      newCompareIds = [...compareIds, productId];
      toast.success('Added to compare');
    }
    saveCompareToStorage(newCompareIds);
  };

  const toggleWishlist = async (productId: number) => {
    if (!isLoggedIn) {
      toast.error('Please login to add to wishlist');
      return;
    }
    try {
      if (wishlistIds.includes(productId)) {
        await wishlistAPI.removeFromWishlist(productId);
        setWishlistIds(prev => prev.filter(id => id !== productId));
        toast.success('Removed from wishlist');
      } else {
        await wishlistAPI.addToWishlist(productId);
        setWishlistIds(prev => [...prev, productId]);
        toast.success('Added to wishlist');
      }
    } catch (error) {
      console.error('Error updating wishlist:', error);
      toast.error('Failed to update wishlist');
    }
  };

  const addToCart = async (productId: number, quantity: number = 1) => {
    setAddingToCart(true);
    try {
      await cartAPI.addItem({ product_id: productId, quantity });
      toast.success('Added to cart!');
      setQuickViewProduct(null);
    } catch (error) {
      console.error('Error adding to cart:', error);
      toast.error('Failed to add to cart');
    } finally {
      setAddingToCart(false);
    }
  };

  const loadProducts = async () => {
    setLoading(true);
    try {
      const params: Record<string, string | number> = { 
        page, 
        page_size: 12 
      };
      
      if (debouncedSearchTerm) params.search = debouncedSearchTerm;
      if (selectedCategory) params.category = selectedCategory;
      if (sortBy) params.ordering = sortBy;
      if (priceRange.min) params.min_price = parseFloat(priceRange.min);
      if (priceRange.max) params.max_price = parseFloat(priceRange.max);
      if (inStockOnly) params.in_stock = 'true';
      if (onSaleOnly) params.on_sale = 'true';
      if (minRating > 0) params.min_rating = minRating;
      if (selectedBrand) params.brand = selectedBrand;
      
      const response = await productAPI.getAll(params);
      const productsData = response.results || response || [];
      setProducts(productsData);
      
      const uniqueBrands = [...new Set(productsData.map((p: any) => p.brand).filter(Boolean))];
      setBrands(uniqueBrands as string[]);
      
      if (response.pagination) {
        setTotalProducts(response.pagination.total || 0);
        setTotalPages(response.pagination.total_pages || 1);
      } else {
        setTotalProducts(response.count || productsData.length || 0);
        setTotalPages(Math.ceil((response.count || productsData.length || 0) / 12));
      }
    } catch (error) {
      console.error('Error loading products:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadCategories = async () => {
    try {
      const response = await categoryAPI.getAll();
      const categoriesData = response.results || response || [];
      setCategories(categoriesData);
    } catch (error) {
      console.error('Error loading categories:', error);
    }
  };

  const clearAllFilters = () => {
    setSearchTerm('');
    setDebouncedSearchTerm('');
    setSelectedCategory('');
    setSortBy('-created_at');
    setPriceRange({ min: '', max: '' });
    setInStockOnly(false);
    setOnSaleOnly(false);
    setMinRating(0);
    setSelectedBrand('');
    setPage(1);
  };

  const getProductImage = (product: any): string => {
    return product.primary_image || `https://placehold.co/600x400?text=${encodeURIComponent(product.name)}`;
  };

  const formatPrice = (price: any): string => {
    if (!price) return '0';
    const numPrice = typeof price === 'string' ? parseInt(price) : price;
    return numPrice.toLocaleString();
  };

  const activeFilterCount = () => {
    let count = 0;
    if (searchTerm) count++;
    if (selectedCategory) count++;
    if (priceRange.min || priceRange.max) count++;
    if (inStockOnly) count++;
    if (onSaleOnly) count++;
    if (minRating > 0) count++;
    if (selectedBrand) count++;
    return count;
  };

  // Premium Dropdown component
  const PremiumSelect = ({ value, onChange, options, placeholder }: any) => (
    <div style={{ position: 'relative', minWidth: '160px' }}>
      <select
        value={value}
        onChange={onChange}
        style={{
          width: '100%',
          padding: '12px 36px 12px 18px',
          appearance: 'none',
          background: colors.white,
          border: `1.5px solid ${colors.cream}`,
          borderRadius: '14px',
          fontSize: '.85rem',
          fontFamily: "'DM Sans', sans-serif",
          fontWeight: 500,
          color: colors.charcoal,
          cursor: 'pointer',
          outline: 'none',
          transition: 'all 0.2s ease',
          boxShadow: '0 1px 2px rgba(0,0,0,0.02)'
        }}
        onFocus={(e) => {
          e.target.style.borderColor = colors.olive;
          e.target.style.boxShadow = `0 0 0 3px rgba(117,133,69,0.1)`;
        }}
        onBlur={(e) => {
          e.target.style.borderColor = colors.cream;
          e.target.style.boxShadow = 'none';
        }}
      >
        <option value="">{placeholder}</option>
        {options.map((opt: any) => (
          <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </select>
      <ChevronDown size={16} style={{
        position: 'absolute',
        right: '16px',
        top: '50%',
        transform: 'translateY(-50%)',
        color: colors.muted,
        pointerEvents: 'none'
      }} />
    </div>
  );

  // Premium Checkbox component
  const PremiumCheckbox = ({ label, checked, onChange }: any) => (
    <label style={{
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      cursor: 'pointer',
      padding: '8px 0',
      borderRadius: '10px',
      transition: 'all 0.2s ease'
    }}>
      <div style={{
        width: '20px',
        height: '20px',
        borderRadius: '6px',
        background: checked ? colors.olive : colors.white,
        border: `1.5px solid ${checked ? colors.olive : colors.cream}`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transition: 'all 0.2s ease'
      }}>
        {checked && <X size={12} color={colors.white} style={{ transform: 'rotate(45deg)' }} />}
      </div>
      <span style={{
        fontSize: '.85rem',
        color: colors.charcoal,
        fontWeight: 500
      }}>{label}</span>
    </label>
  );

  if (loading) {
    return (
      <>
        <Navbar />
        <div style={{ minHeight: "60vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ width: "48px", height: "48px", border: "3px solid #e8f2e6", borderTopColor: colors.olive, borderRadius: "50%", animation: "spin 1s linear infinite" }} />
        </div>
        <Footer />
      </>
    );
  }

  // Prepare category options
  const categoryOptions = categories.map(cat => ({ value: String(cat.id), label: cat.name }));
  
  // Sort options
  const sortOptions = [
    { value: '-created_at', label: '✨ Newest First' },
    { value: '-price', label: '💰 Price: High to Low' },
    { value: 'price', label: '💰 Price: Low to High' },
    { value: 'name', label: '📝 Name: A to Z' },
    { value: '-sales', label: '🔥 Best Selling' },
    { value: '-rating', label: '⭐ Top Rated' },
  ];

  return (
    <>
      <Navbar />
      
      {/* Compare Bar */}
      {compareIds.length > 0 && (
        <div style={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          right: 0,
          background: colors.charcoal,
          color: '#fff',
          padding: '12px 24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          zIndex: 1000,
          boxShadow: '0 -4px 20px rgba(0,0,0,0.1)'
        }}>
          <span style={{ fontSize: '.85rem' }}>Compare ({compareIds.length}/4 products selected)</span>
          <div style={{ display: 'flex', gap: '12px' }}>
            <Link href={`/compare?ids=${compareIds.join(',')}`}>
              <button style={{
                background: colors.olive,
                color: '#fff',
                border: 'none',
                padding: '8px 20px',
                borderRadius: '30px',
                cursor: 'pointer',
                fontWeight: 600,
                fontSize: '.8rem'
              }}>Compare Now</button>
            </Link>
            <button
              onClick={() => saveCompareToStorage([])}
              style={{
                background: 'transparent',
                border: '1px solid rgba(255,255,255,0.3)',
                color: '#fff',
                padding: '8px 20px',
                borderRadius: '30px',
                cursor: 'pointer',
                fontSize: '.8rem'
              }}>Clear</button>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <div style={{ position: "relative", overflow: "hidden", background: colors.ivory, padding: "60px 28px 40px" }}>
        <div style={{ maxWidth: "1320px", margin: "0 auto", textAlign: "center" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: "7px", background: "rgba(117,133,69,.12)", borderRadius: "50px", padding: "5px 14px 5px 8px", marginBottom: "20px" }}>
            <span style={{ background: colors.olive, color: "#fff", borderRadius: "50px", padding: "2px 10px", fontSize: ".6rem", fontWeight: 700, letterSpacing: ".1em" }}>SHOP</span>
            <span style={{ fontSize: ".74rem", color: colors.olive, fontWeight: 600 }}>Artisan Collection 2025</span>
          </div>
          <h1 style={{
            fontFamily: "'Playfair Display',Georgia,serif",
            fontSize: "clamp(2.4rem,5vw,4rem)",
            fontWeight: 700,
            color: colors.charcoal,
            lineHeight: 1.08,
            marginBottom: "16px"
          }}>
            All <em style={{ color: colors.olive, fontStyle: "italic" }}>Products</em>
          </h1>
          <p style={{ color: "#6a7275", fontSize: ".97rem", lineHeight: 1.7, maxWidth: "540px", margin: "0 auto" }}>
            Thoughtfully curated artisan goods from independent makers around the world.
          </p>
        </div>
      </div>

      {/* Products Section */}
      <div style={{ maxWidth: "1320px", margin: "0 auto", padding: "32px 28px" }}>
        {/* Search and Filters Bar */}
        <div style={{ marginBottom: "32px" }}>
          {/* Main Search Bar */}
          <div style={{ display: "flex", gap: "16px", marginBottom: "16px", flexWrap: "wrap" }}>
            <div style={{ flex: 2, minWidth: "250px", position: "relative" }}>
              <Search size={18} style={{ position: "absolute", left: "16px", top: "50%", transform: "translateY(-50%)", color: colors.muted }} />
              <input
                type="text"
                placeholder="Search products by name, category or brand..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{
                  width: "100%",
                  padding: "14px 16px 14px 44px",
                  border: `1.5px solid ${colors.cream}`,
                  borderRadius: "14px",
                  outline: "none",
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: ".9rem",
                  background: colors.white,
                  transition: 'all 0.2s ease',
                  boxShadow: '0 1px 2px rgba(0,0,0,0.02)'
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = colors.olive;
                  e.target.style.boxShadow = `0 0 0 3px rgba(117,133,69,0.1)`;
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = colors.cream;
                  e.target.style.boxShadow = 'none';
                }}
              />
            </div>
            
            <PremiumSelect
              value={selectedCategory}
              onChange={(e: any) => setSelectedCategory(e.target.value)}
              options={categoryOptions}
              placeholder="All Categories"
            />
            
            <PremiumSelect
              value={sortBy}
              onChange={(e: any) => setSortBy(e.target.value)}
              options={sortOptions}
              placeholder="Sort by"
            />
            
            <button
              onClick={() => setShowFilters(!showFilters)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                padding: "12px 24px",
                background: activeFilterCount() > 0 ? colors.olive : colors.white,
                color: activeFilterCount() > 0 ? colors.white : colors.charcoal,
                border: `1.5px solid ${activeFilterCount() > 0 ? colors.olive : colors.cream}`,
                borderRadius: "14px",
                cursor: "pointer",
                fontFamily: "'DM Sans', sans-serif",
                fontWeight: 600,
                fontSize: ".85rem",
                transition: 'all 0.2s ease'
              }}
            >
              <Filter size={16} />
              Filters {activeFilterCount() > 0 && `(${activeFilterCount()})`}
              {showFilters ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </button>
          </div>
          
          {/* Advanced Filters Panel */}
          {showFilters && (
            <div style={{
              background: colors.white,
              borderRadius: "20px",
              border: `1px solid ${colors.cream}`,
              padding: "28px",
              marginTop: "20px",
              boxShadow: '0 4px 20px rgba(0,0,0,0.04)'
            }}>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "28px" }}>
                {/* Price Range */}
                <div>
                  <label style={{ fontWeight: 600, display: "block", marginBottom: "10px", color: colors.charcoal, fontSize: '.85rem' }}>💰 Price Range (PKR)</label>
                  <div style={{ display: "flex", gap: "12px" }}>
                    <input
                      type="number"
                      placeholder="Min"
                      value={priceRange.min}
                      onChange={(e) => setPriceRange({ ...priceRange, min: e.target.value })}
                      style={{
                        flex: 1,
                        padding: "10px 14px",
                        border: `1.5px solid ${colors.cream}`,
                        borderRadius: "12px",
                        outline: "none",
                        fontSize: '.85rem',
                        transition: 'all 0.2s ease'
                      }}
                      onFocus={(e) => e.target.style.borderColor = colors.olive}
                      onBlur={(e) => e.target.style.borderColor = colors.cream}
                    />
                    <span style={{ alignSelf: "center", color: colors.muted }}>-</span>
                    <input
                      type="number"
                      placeholder="Max"
                      value={priceRange.max}
                      onChange={(e) => setPriceRange({ ...priceRange, max: e.target.value })}
                      style={{
                        flex: 1,
                        padding: "10px 14px",
                        border: `1.5px solid ${colors.cream}`,
                        borderRadius: "12px",
                        outline: "none",
                        fontSize: '.85rem',
                        transition: 'all 0.2s ease'
                      }}
                      onFocus={(e) => e.target.style.borderColor = colors.olive}
                      onBlur={(e) => e.target.style.borderColor = colors.cream}
                    />
                  </div>
                </div>
                
                {/* Stock Status */}
                <div>
                  <label style={{ fontWeight: 600, display: "block", marginBottom: "10px", color: colors.charcoal, fontSize: '.85rem' }}>📦 Availability</label>
                  <PremiumCheckbox
                    label="In Stock Only"
                    checked={inStockOnly}
                    onChange={() => setInStockOnly(!inStockOnly)}
                  />
                  <PremiumCheckbox
                    label="On Sale Only"
                    checked={onSaleOnly}
                    onChange={() => setOnSaleOnly(!onSaleOnly)}
                  />
                </div>
                
                {/* Rating Filter */}
                <div>
                  <label style={{ fontWeight: 600, display: "block", marginBottom: "10px", color: colors.charcoal, fontSize: '.85rem' }}>⭐ Minimum Rating</label>
                  <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                    {[0, 3, 3.5, 4, 4.5].map((rating) => (
                      <button
                        key={rating}
                        onClick={() => setMinRating(rating)}
                        style={{
                          padding: "8px 16px",
                          background: minRating === rating ? colors.olive : "transparent",
                          color: minRating === rating ? colors.white : colors.charcoal,
                          border: `1.5px solid ${minRating === rating ? colors.olive : colors.cream}`,
                          borderRadius: "30px",
                          cursor: "pointer",
                          fontSize: ".8rem",
                          fontWeight: minRating === rating ? 600 : 500,
                          display: "flex",
                          alignItems: "center",
                          gap: "6px",
                          transition: 'all 0.2s ease'
                        }}
                      >
                        {rating === 0 ? "All" : (
                          <>
                            {rating} <Star size={12} fill={colors.gold} color={colors.gold} />
                          </>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
                
                {/* Brand Filter */}
                {brands.length > 0 && (
                  <div>
                    <label style={{ fontWeight: 600, display: "block", marginBottom: "10px", color: colors.charcoal, fontSize: '.85rem' }}>🏷️ Brand</label>
                    <PremiumSelect
                      value={selectedBrand}
                      onChange={(e: any) => setSelectedBrand(e.target.value)}
                      options={brands.map(b => ({ value: b, label: b }))}
                      placeholder="All Brands"
                    />
                  </div>
                )}
              </div>
              
              {/* Filter Actions */}
              <div style={{ display: "flex", justifyContent: "flex-end", gap: "12px", marginTop: "28px", paddingTop: "20px", borderTop: `1px solid ${colors.cream}` }}>
                <button
                  onClick={clearAllFilters}
                  style={{
                    padding: "10px 24px",
                    background: "transparent",
                    border: `1.5px solid ${colors.cream}`,
                    borderRadius: "30px",
                    cursor: "pointer",
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: ".85rem",
                    fontWeight: 500,
                    transition: 'all 0.2s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = colors.terra;
                    e.currentTarget.style.color = colors.terra;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = colors.cream;
                    e.currentTarget.style.color = colors.charcoal;
                  }}
                >
                  Clear All Filters
                </button>
                <button
                  onClick={() => setShowFilters(false)}
                  style={{
                    padding: "10px 28px",
                    background: colors.olive,
                    color: colors.white,
                    border: "none",
                    borderRadius: "30px",
                    cursor: "pointer",
                    fontFamily: "'DM Sans', sans-serif",
                    fontWeight: 600,
                    fontSize: ".85rem",
                    transition: 'all 0.2s ease'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.background = colors.charcoal}
                  onMouseLeave={(e) => e.currentTarget.style.background = colors.olive}
                >
                  Apply Filters
                </button>
              </div>
            </div>
          )}
        </div>
        
        {/* Results Count and Active Filters */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px", marginBottom: "24px" }}>
          <p style={{ fontSize: ".85rem", color: colors.muted }}>
            Showing <strong style={{ color: colors.charcoal }}>{products.length}</strong> of <strong style={{ color: colors.charcoal }}>{totalProducts}</strong> products
          </p>
          {activeFilterCount() > 0 && (
            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
              {searchTerm && (
                <span style={{ background: colors.cream, padding: "6px 12px", borderRadius: "20px", fontSize: ".75rem", display: "flex", alignItems: "center", gap: "6px", color: colors.charcoal }}>
                  🔍 "{searchTerm}"
                  <X size={12} style={{ cursor: "pointer" }} onClick={() => setSearchTerm('')} />
                </span>
              )}
              {selectedCategory && categories.find(c => String(c.id) === selectedCategory) && (
                <span style={{ background: colors.cream, padding: "6px 12px", borderRadius: "20px", fontSize: ".75rem", display: "flex", alignItems: "center", gap: "6px", color: colors.charcoal }}>
                  📁 {categories.find(c => String(c.id) === selectedCategory)?.name}
                  <X size={12} style={{ cursor: "pointer" }} onClick={() => setSelectedCategory('')} />
                </span>
              )}
              {(priceRange.min || priceRange.max) && (
                <span style={{ background: colors.cream, padding: "6px 12px", borderRadius: "20px", fontSize: ".75rem", display: "flex", alignItems: "center", gap: "6px", color: colors.charcoal }}>
                  💰 PKR {priceRange.min || '0'} - {priceRange.max || '∞'}
                  <X size={12} style={{ cursor: "pointer" }} onClick={() => setPriceRange({ min: '', max: '' })} />
                </span>
              )}
              {inStockOnly && (
                <span style={{ background: colors.cream, padding: "6px 12px", borderRadius: "20px", fontSize: ".75rem", display: "flex", alignItems: "center", gap: "6px", color: colors.charcoal }}>
                  📦 In Stock
                  <X size={12} style={{ cursor: "pointer" }} onClick={() => setInStockOnly(false)} />
                </span>
              )}
              {onSaleOnly && (
                <span style={{ background: colors.cream, padding: "6px 12px", borderRadius: "20px", fontSize: ".75rem", display: "flex", alignItems: "center", gap: "6px", color: colors.charcoal }}>
                  🔥 On Sale
                  <X size={12} style={{ cursor: "pointer" }} onClick={() => setOnSaleOnly(false)} />
                </span>
              )}
              {minRating > 0 && (
                <span style={{ background: colors.cream, padding: "6px 12px", borderRadius: "20px", fontSize: ".75rem", display: "flex", alignItems: "center", gap: "6px", color: colors.charcoal }}>
                  ⭐ {minRating}+ Stars
                  <X size={12} style={{ cursor: "pointer" }} onClick={() => setMinRating(0)} />
                </span>
              )}
            </div>
          )}
        </div>
        
        {/* Products Grid (same as before) */}
        {/* ... keep the products grid code from previous version ... */}
        
        {products.length === 0 ? (
          <div style={{ textAlign: "center", padding: "60px 20px" }}>
            <p style={{ color: colors.muted }}>No products found matching your criteria.</p>
            <button
              onClick={clearAllFilters}
              style={{
                marginTop: "20px",
                padding: "10px 24px",
                background: colors.charcoal,
                color: "#fff",
                border: "none",
                borderRadius: "999px",
                cursor: "pointer",
                fontFamily: "'DM Sans', sans-serif",
                fontWeight: 600
              }}
            >
              Clear All Filters
            </button>
          </div>
        ) : (
          <>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "32px" }}>
              {products.map((product) => (
                <div 
                  key={product.id} 
                  style={{
                    borderRadius: "20px",
                    overflow: "hidden",
                    background: colors.white,
                    transition: "all .3s ease",
                    cursor: "pointer",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    position: "relative",
                    transform: hoveredCard === product.id ? "translateY(-6px)" : "translateY(0)",
                    boxShadow: hoveredCard === product.id ? "0 20px 40px rgba(56,67,71,.15)" : "0 5px 20px rgba(56,67,71,.07)"
                  }}
                  onMouseEnter={() => setHoveredCard(product.id)}
                  onMouseLeave={() => setHoveredCard(null)}
                >
                  {/* Image Section */}
                  <div style={{ position: "relative", height: "260px", overflow: "hidden", background: colors.ivory }}>
                    <Link href={`/product/${product.id}`}>
                      <img
                        src={getProductImage(product)}
                        alt={product.name}
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                          transition: "transform .5s ease",
                          transform: hoveredCard === product.id ? "scale(1.08)" : "scale(1)"
                        }}
                      />
                    </Link>
                    
                    {/* Action Buttons Overlay */}
                    <div style={{
                      position: "absolute",
                      top: "12px",
                      right: "12px",
                      display: "flex",
                      gap: "8px",
                      opacity: hoveredCard === product.id ? 1 : 0,
                      transition: "opacity .3s ease"
                    }}>
                      <button
                        onClick={() => toggleWishlist(product.id)}
                        style={{
                          width: "36px",
                          height: "36px",
                          borderRadius: "50%",
                          background: wishlistIds.includes(product.id) ? colors.terra : colors.white,
                          border: "none",
                          cursor: "pointer",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                          color: wishlistIds.includes(product.id) ? colors.white : colors.charcoal
                        }}
                      >
                        <Heart size={16} fill={wishlistIds.includes(product.id) ? colors.white : "none"} />
                      </button>
                      <button
                        onClick={() => toggleCompare(product.id)}
                        style={{
                          width: "36px",
                          height: "36px",
                          borderRadius: "50%",
                          background: compareIds.includes(product.id) ? colors.olive : colors.white,
                          border: "none",
                          cursor: "pointer",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                          color: compareIds.includes(product.id) ? colors.white : colors.charcoal
                        }}
                      >
                        <GitCompare size={16} />
                      </button>
                      <button
                        onClick={() => setQuickViewProduct(product)}
                        style={{
                          width: "36px",
                          height: "36px",
                          borderRadius: "50%",
                          background: colors.white,
                          border: "none",
                          cursor: "pointer",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
                        }}
                      >
                        <Eye size={16} />
                      </button>
                    </div>
                    
                    {/* Badges */}
                    {product.prist_price && product.prist_price > product.price && (
                      <div style={{
                        position: "absolute",
                        top: "12px",
                        left: "12px",
                        background: colors.terra,
                        color: "#fff",
                        padding: "4px 10px",
                        borderRadius: "20px",
                        fontSize: ".7rem",
                        fontWeight: 700
                      }}>
                        SALE
                      </div>
                    )}
                    {!product.in_stock && (
                      <div style={{
                        position: "absolute",
                        top: "12px",
                        left: "12px",
                        background: colors.muted,
                        color: "#fff",
                        padding: "4px 10px",
                        borderRadius: "20px",
                        fontSize: ".7rem",
                        fontWeight: 700
                      }}>
                        OUT OF STOCK
                      </div>
                    )}
                  </div>
                  
                  {/* Content Section */}
                  <div style={{ padding: "20px", flex: 1 }}>
                    {product.category_name && (
                      <p style={{
                        fontSize: ".7rem",
                        color: colors.olive,
                        fontWeight: 700,
                        letterSpacing: ".1em",
                        textTransform: "uppercase",
                        marginBottom: "8px"
                      }}>
                        {product.category_name}
                      </p>
                    )}
                    <Link href={`/product/${product.id}`} style={{ textDecoration: "none" }}>
                      <h3 style={{
                        fontFamily: "'Playfair Display', serif",
                        fontSize: "1.1rem",
                        fontWeight: 600,
                        color: colors.charcoal,
                        marginBottom: "8px",
                        lineHeight: 1.4,
                        transition: "color .2s ease"
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.color = colors.olive}
                      onMouseLeave={(e) => e.currentTarget.style.color = colors.charcoal}>
                        {product.name}
                      </h3>
                    </Link>
                    
                    <div style={{ display: "flex", alignItems: "baseline", gap: "8px", marginTop: "12px" }}>
                      <span style={{
                        fontFamily: "'Playfair Display', serif",
                        fontSize: "1.2rem",
                        fontWeight: 700,
                        color: colors.olive
                      }}>
                        PKR {formatPrice(product.price)}
                      </span>
                      {product.prist_price && product.prist_price > product.price && (
                        <span style={{
                          fontSize: ".85rem",
                          color: "#bbb",
                          textDecoration: "line-through"
                        }}>
                          PKR {formatPrice(product.prist_price)}
                        </span>
                      )}
                    </div>
                    
                    {/* Rating Stars */}
                    {product.rating > 0 && (
                      <div style={{ display: "flex", alignItems: "center", gap: "4px", marginTop: "8px" }}>
                        <div style={{ display: "flex", gap: "2px" }}>
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                              key={star}
                              size={12}
                              fill={star <= Math.floor(product.rating) ? colors.gold : "none"}
                              color={colors.gold}
                            />
                          ))}
                        </div>
                        <span style={{ fontSize: ".7rem", color: colors.muted }}>({product.review_count || 0})</span>
                      </div>
                    )}
                    
                    {/* Quick Actions */}
                    <div style={{
                      display: "flex",
                      gap: "12px",
                      marginTop: "16px",
                      paddingTop: "12px",
                      borderTop: `1px solid ${colors.cream}`
                    }}>
                      <button
                        onClick={() => addToCart(product.id, 1)}
                        disabled={!product.in_stock}
                        style={{
                          flex: 1,
                          background: !product.in_stock ? colors.muted : colors.charcoal,
                          color: "#fff",
                          border: "none",
                          borderRadius: "30px",
                          padding: "8px 12px",
                          fontSize: ".8rem",
                          fontWeight: 600,
                          cursor: !product.in_stock ? "not-allowed" : "pointer",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: "6px",
                          transition: "background .2s ease"
                        }}
                        onMouseEnter={(e) => {
                          if (product.in_stock) e.currentTarget.style.background = colors.olive;
                        }}
                        onMouseLeave={(e) => {
                          if (product.in_stock) e.currentTarget.style.background = colors.charcoal;
                        }}
                      >
                        <ShoppingBag size={14} /> {product.in_stock ? 'Add to Cart' : 'Out of Stock'}
                      </button>
                      <button
                        onClick={() => setQuickViewProduct(product)}
                        style={{
                          padding: "8px 12px",
                          background: "transparent",
                          border: `1px solid ${colors.cream}`,
                          borderRadius: "30px",
                          fontSize: ".8rem",
                          fontWeight: 500,
                          cursor: "pointer",
                          display: "flex",
                          alignItems: "center",
                          gap: "4px",
                          transition: "all .2s ease"
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.border = `1px solid ${colors.olive}`;
                          e.currentTarget.style.color = colors.olive;
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.border = `1px solid ${colors.cream}`;
                          e.currentTarget.style.color = colors.charcoal;
                        }}
                      >
                        <Eye size={14} /> Quick View
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Pagination */}
            {totalPages > 1 && (
              <div style={{ display: "flex", justifyContent: "center", gap: "12px", marginTop: "48px", flexWrap: "wrap" }}>
                <button
                  onClick={() => setPage(p => Math.max(1, p - 1))}
                  disabled={page === 1}
                  style={{
                    padding: "10px 24px",
                    border: `1.5px solid ${colors.cream}`,
                    borderRadius: "30px",
                    background: colors.white,
                    cursor: "pointer",
                    fontFamily: "'DM Sans', sans-serif",
                    fontWeight: 600,
                    fontSize: ".85rem",
                    opacity: page === 1 ? 0.5 : 1,
                    transition: "all .2s ease"
                  }}
                >
                  Previous
                </button>
                {[...Array(Math.min(5, totalPages))].map((_, i) => {
                  let pageNum = page;
                  if (totalPages <= 5) {
                    pageNum = i + 1;
                  } else if (page <= 3) {
                    pageNum = i + 1;
                  } else if (page >= totalPages - 2) {
                    pageNum = totalPages - 4 + i;
                  } else {
                    pageNum = page - 2 + i;
                  }
                  return (
                    <button
                      key={pageNum}
                      onClick={() => setPage(pageNum)}
                      style={{
                        minWidth: "40px",
                        padding: "10px",
                        border: page === pageNum ? `1.5px solid ${colors.olive}` : `1.5px solid ${colors.cream}`,
                        borderRadius: "30px",
                        background: page === pageNum ? colors.olive : colors.white,
                        color: page === pageNum ? colors.white : colors.charcoal,
                        cursor: "pointer",
                        fontWeight: page === pageNum ? 700 : 500,
                        transition: "all .2s ease"
                      }}
                    >
                      {pageNum}
                    </button>
                  );
                })}
                <button
                  onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                  style={{
                    padding: "10px 24px",
                    border: `1.5px solid ${colors.cream}`,
                    borderRadius: "30px",
                    background: colors.white,
                    cursor: "pointer",
                    fontFamily: "'DM Sans', sans-serif",
                    fontWeight: 600,
                    fontSize: ".85rem",
                    opacity: page === totalPages ? 0.5 : 1,
                    transition: "all .2s ease"
                  }}
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </div>

      {/* Quick View Modal (same as before) */}
      {quickViewProduct && (
        <div style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: "rgba(0,0,0,0.8)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 2000,
          padding: "20px"
        }} onClick={() => setQuickViewProduct(null)}>
          <div style={{
            maxWidth: "900px",
            width: "100%",
            maxHeight: "80vh",
            background: colors.white,
            borderRadius: "24px",
            overflow: "auto",
            position: "relative"
          }} onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setQuickViewProduct(null)}
              style={{
                position: "absolute",
                top: "16px",
                right: "16px",
                width: "36px",
                height: "36px",
                borderRadius: "50%",
                background: colors.cream,
                border: "none",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                zIndex: 10
              }}
            >
              <X size={18} />
            </button>
            
            <div style={{ display: "flex", flexWrap: "wrap" }}>
              <div style={{ flex: 1, minWidth: "280px" }}>
                <img
                  src={getProductImage(quickViewProduct)}
                  alt={quickViewProduct.name}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    borderRadius: "24px 0 0 24px"
                  }}
                />
              </div>
              <div style={{ flex: 1, padding: "32px" }}>
                {quickViewProduct.category_name && (
                  <p style={{
                    fontSize: ".7rem",
                    color: colors.olive,
                    fontWeight: 700,
                    letterSpacing: ".1em",
                    textTransform: "uppercase",
                    marginBottom: "8px"
                  }}>
                    {quickViewProduct.category_name}
                  </p>
                )}
                <h2 style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "1.8rem",
                  fontWeight: 600,
                  color: colors.charcoal,
                  marginBottom: "12px"
                }}>
                  {quickViewProduct.name}
                </h2>
                
                <div style={{ display: "flex", alignItems: "baseline", gap: "12px", marginBottom: "16px" }}>
                  <span style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: "1.5rem",
                    fontWeight: 700,
                    color: colors.olive
                  }}>
                    PKR {formatPrice(quickViewProduct.price)}
                  </span>
                  {quickViewProduct.prist_price && quickViewProduct.prist_price > quickViewProduct.price && (
                    <span style={{
                      fontSize: "1rem",
                      color: "#bbb",
                      textDecoration: "line-through"
                    }}>
                      PKR {formatPrice(quickViewProduct.prist_price)}
                    </span>
                  )}
                </div>
                
                {quickViewProduct.rating > 0 && (
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "16px" }}>
                    <div style={{ display: "flex", gap: "2px" }}>
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          size={16}
                          fill={star <= Math.floor(quickViewProduct.rating) ? colors.gold : "none"}
                          color={colors.gold}
                        />
                      ))}
                    </div>
                    <span style={{ fontSize: ".8rem", color: colors.muted }}>
                      ({quickViewProduct.review_count || 0} reviews)
                    </span>
                  </div>
                )}
                
                <p style={{
                  color: colors.muted,
                  lineHeight: 1.6,
                  marginBottom: "20px",
                  fontSize: ".9rem"
                }}>
                  {quickViewProduct.description || "No description available for this product."}
                </p>
                
                {/* Stock Status */}
                <div style={{ marginBottom: "20px" }}>
                  {quickViewProduct.in_stock && quickViewProduct.stock > 0 ? (
                    <span style={{ color: "#22c55e", fontSize: "0.875rem", display: "flex", alignItems: "center", gap: "6px" }}>
                      <span style={{ width: "8px", height: "8px", background: "#22c55e", borderRadius: "50%" }}></span>
                      In Stock ({quickViewProduct.stock} available)
                    </span>
                  ) : (
                    <span style={{ color: colors.terra, fontSize: "0.875rem", display: "flex", alignItems: "center", gap: "6px" }}>
                      <span style={{ width: "8px", height: "8px", background: colors.terra, borderRadius: "50%" }}></span>
                      Out of Stock
                    </span>
                  )}
                </div>
                
                {/* Quantity Selector */}
                {quickViewProduct.in_stock && (
                  <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "24px" }}>
                    <span style={{ fontWeight: 500, color: colors.charcoal }}>Quantity:</span>
                    <div style={{ display: "flex", alignItems: "center", border: `1.5px solid ${colors.cream}`, borderRadius: "30px" }}>
                      <button
                        onClick={() => setQuickViewQuantity(Math.max(1, quickViewQuantity - 1))}
                        style={{ padding: "8px 14px", border: "none", background: "transparent", cursor: "pointer" }}
                      >
                        <Minus size={14} />
                      </button>
                      <span style={{ width: "40px", textAlign: "center", fontWeight: 600 }}>{quickViewQuantity}</span>
                      <button
                        onClick={() => setQuickViewQuantity(quickViewQuantity + 1)}
                        style={{ padding: "8px 14px", border: "none", background: "transparent", cursor: "pointer" }}
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>
                )}
                
                {/* Action Buttons */}
                <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                  <button
                    onClick={() => addToCart(quickViewProduct.id, quickViewQuantity)}
                    disabled={!quickViewProduct.in_stock || addingToCart}
                    style={{
                      flex: 1,
                      background: !quickViewProduct.in_stock ? colors.muted : colors.charcoal,
                      color: "#fff",
                      border: "none",
                      borderRadius: "30px",
                      padding: "12px 20px",
                      fontSize: ".9rem",
                      fontWeight: 600,
                      cursor: !quickViewProduct.in_stock ? "not-allowed" : "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "8px"
                    }}
                  >
                    <ShoppingBag size={18} /> {!quickViewProduct.in_stock ? 'Out of Stock' : (addingToCart ? 'Adding...' : 'Add to Cart')}
                  </button>
                  <button
                    onClick={() => toggleWishlist(quickViewProduct.id)}
                    style={{
                      padding: "12px 20px",
                      background: wishlistIds.includes(quickViewProduct.id) ? colors.terra : "transparent",
                      border: wishlistIds.includes(quickViewProduct.id) ? "none" : `1.5px solid ${colors.cream}`,
                      borderRadius: "30px",
                      cursor: "pointer",
                      color: wishlistIds.includes(quickViewProduct.id) ? colors.white : colors.charcoal
                    }}
                  >
                    <Heart size={18} fill={wishlistIds.includes(quickViewProduct.id) ? colors.white : "none"} />
                  </button>
                </div>
                
                <Link href={`/product/${quickViewProduct.id}`}>
                  <button style={{
                    width: "100%",
                    marginTop: "16px",
                    padding: "10px",
                    background: "transparent",
                    border: `1.5px solid ${colors.cream}`,
                    borderRadius: "30px",
                    cursor: "pointer",
                    fontSize: ".85rem",
                    transition: "all .2s ease"
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.border = `1.5px solid ${colors.olive}`;
                    e.currentTarget.style.color = colors.olive;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.border = `1.5px solid ${colors.cream}`;
                    e.currentTarget.style.color = colors.charcoal;
                  }}>
                    View Full Details →
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
      
      <Footer />
    </>
  );
}