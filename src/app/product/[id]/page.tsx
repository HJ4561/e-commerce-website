// src/app/product/[id]/page.tsx
'use client';
import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { productAPI, cartAPI, wishlistAPI } from '@/lib/api';
import { Minus, Plus, Heart, Truck, RefreshCcw, Shield, Star, CheckCircle, Share2, ArrowRight, Eye } from 'lucide-react';
import toast from 'react-hot-toast';

// Types
interface Product {
  id: number;
  name: string;
  price: number | string;
  prist_price?: number | string;
  description?: string;
  in_stock?: boolean;
  stock?: number;
  category_name?: string;
  primary_image?: string;
  images?: { id: number; image_url: string; is_primary: boolean }[];
  rating?: number;
  review_count?: number;
}

export default function ProductDetailPage() {
  const params = useParams();
  const productId = params?.id ? Number(params.id) : 0;
  
  const [product, setProduct] = useState<Product | null>(null);
  const [images, setImages] = useState<{ id: number; image_url: string; is_primary: boolean }[]>([]);
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [addingToCart, setAddingToCart] = useState(false);
  const [inWishlist, setInWishlist] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [activeTab, setActiveTab] = useState<'description' | 'reviews' | 'shipping'>('description');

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
  };

  useEffect(() => {
    const token = localStorage.getItem('access_token');
    setIsLoggedIn(!!token);
    
    if (productId && productId > 0) {
      loadProduct();
    } else {
      setError('Invalid product ID');
      setLoading(false);
    }
  }, [productId]);

  const loadProduct = async () => {
    setLoading(true);
    setError(null);
    try {
      const response: any = await productAPI.getById(productId);
      
      let productData: Product | null = null;
      
      if (response) {
        if (response.id && response.name) {
          productData = response;
        } else if (response.data && response.data.id) {
          productData = response.data;
        } else if (response.product && response.product.id) {
          productData = response.product;
        } else if (response.results && response.results[0] && response.results[0].id) {
          productData = response.results[0];
        }
      }
      
      if (!productData || !productData.id) {
        throw new Error('Product not found');
      }
      
      setProduct(productData);
      
      // Load product images
      try {
        const imagesResponse: any = await productAPI.getImages(productId);
        let imagesData: { id: number; image_url: string; is_primary: boolean }[] = [];
        
        if (Array.isArray(imagesResponse)) {
          imagesData = imagesResponse;
        } else if (imagesResponse?.data && Array.isArray(imagesResponse.data)) {
          imagesData = imagesResponse.data;
        } else if (imagesResponse?.results && Array.isArray(imagesResponse.results)) {
          imagesData = imagesResponse.results;
        }
        
        setImages(imagesData);
      } catch (err) {
        console.error('Error loading images:', err);
      }
      
      // Load related products
      if (productData.category_name) {
        try {
          const relatedResponse: any = await productAPI.getAll({ 
            category: productData.category_name, 
            page_size: 4 
          });
          
          let relatedData: Product[] = [];
          
          if (relatedResponse?.results && Array.isArray(relatedResponse.results)) {
            relatedData = relatedResponse.results;
          } else if (Array.isArray(relatedResponse)) {
            relatedData = relatedResponse;
          }
          
          setRelatedProducts(relatedData.filter((p: Product) => p.id !== productId));
        } catch (err) {
          console.error('Error loading related products:', err);
        }
      }
      
      // Load wishlist status only if logged in
      if (isLoggedIn) {
        try {
          const wishlistData: any = await wishlistAPI.getWishlist();
          const wishlistItems = wishlistData?.wishlist?.items || [];
          setInWishlist(wishlistItems.some((item: any) => item.product?.id === productId));
        } catch (err) {
          console.log('Wishlist not available');
        }
      }
    } catch (error) {
      console.error('Error loading product:', error);
      setError(error instanceof Error ? error.message : 'Product not found');
    } finally {
      setLoading(false);
    }
  };

  const addToCart = async () => {
    if (!product) return;
    setAddingToCart(true);
    try {
      await cartAPI.addItem({ product_id: product.id, quantity });
      toast.success('Added to cart!');
    } catch (error) {
      console.error('Error adding to cart:', error);
      toast.error('Failed to add to cart');
    } finally {
      setAddingToCart(false);
    }
  };

  const toggleWishlist = async () => {
    if (!product) return;
    
    if (!isLoggedIn) {
      toast.error('Please login to add items to wishlist');
      return;
    }
    
    try {
      if (inWishlist) {
        await wishlistAPI.removeFromWishlist(product.id);
        setInWishlist(false);
        toast.success('Removed from wishlist');
      } else {
        await wishlistAPI.addToWishlist(product.id);
        setInWishlist(true);
        toast.success('Added to wishlist');
      }
    } catch (error) {
      console.error('Error updating wishlist:', error);
      toast.error('Failed to update wishlist');
    }
  };

  const formatPrice = (price: number | string | undefined): string => {
    if (!price) return '0';
    const numPrice = typeof price === 'string' ? parseInt(price) : price;
    return numPrice.toLocaleString();
  };

  const getProductImage = (): string => {
    if (images.length > 0 && images[activeImage]?.image_url) {
      return images[activeImage].image_url;
    }
    if (product?.primary_image) {
      return product.primary_image;
    }
    return 'https://placehold.co/600x600?text=Product+Image';
  };

  const productImagesList = (): string[] => {
    const imgList: string[] = [];
    if (images.length > 0) {
      imgList.push(...images.map(img => img.image_url));
    } else if (product?.primary_image) {
      imgList.push(product.primary_image);
    }
    if (imgList.length === 0) {
      imgList.push('https://placehold.co/600x600?text=Product+Image');
    }
    return imgList;
  };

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

  if (error || !product) {
    return (
      <>
        <Navbar />
        <div style={{ minHeight: "60vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "40px 20px", textAlign: "center" }}>
          <div style={{
            width: "80px",
            height: "80px",
            borderRadius: "40px",
            background: `rgba(117,133,69,0.1)`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: "24px"
          }}>
            <Eye size={40} color={colors.muted} />
          </div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.8rem", color: colors.charcoal, marginBottom: "12px" }}>Product Not Found</h2>
          <p style={{ color: colors.muted, marginBottom: "24px" }}>{error || 'The product you are looking for does not exist.'}</p>
          <Link href="/products">
            <button style={{
              background: colors.charcoal,
              color: colors.white,
              border: "none",
              borderRadius: "30px",
              padding: "12px 32px",
              cursor: "pointer",
              transition: "all 0.2s ease"
            }}
            onMouseEnter={(e) => e.currentTarget.style.background = colors.olive}
            onMouseLeave={(e) => e.currentTarget.style.background = colors.charcoal}>
              Browse All Products →
            </button>
          </Link>
        </div>
        <Footer />
      </>
    );
  }

  const productImages = productImagesList();

  return (
    <>
      <Navbar />
      
      {/* Breadcrumb */}
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "20px 28px 0" }}>
        <div style={{ display: "flex", gap: "8px", alignItems: "center", fontSize: ".75rem", flexWrap: "wrap" }}>
          <Link href="/" style={{ color: colors.olive, textDecoration: "none" }}>Home</Link>
          <span style={{ color: colors.muted }}>›</span>
          <Link href="/products" style={{ color: colors.olive, textDecoration: "none" }}>Products</Link>
          <span style={{ color: colors.muted }}>›</span>
          <span style={{ color: colors.charcoal, fontWeight: 500 }}>{product.name}</span>
        </div>
      </div>

      {/* Product Main Content */}
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "28px 28px 48px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "48px" }} className="product-grid-responsive">
          
          {/* Images Section */}
          <div>
            <div style={{
              aspectRatio: "1/1",
              borderRadius: "24px",
              overflow: "hidden",
              background: colors.ivory,
              marginBottom: "16px",
              position: "relative"
            }}>
              <img
                src={getProductImage()}
                alt={product.name}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = 'https://placehold.co/600x600?text=Image+Not+Found';
                }}
              />
              {product.prist_price && product.prist_price > product.price && (
                <div style={{
                  position: "absolute",
                  top: "16px",
                  left: "16px",
                  background: colors.terra,
                  color: colors.white,
                  padding: "6px 14px",
                  borderRadius: "20px",
                  fontSize: ".7rem",
                  fontWeight: 700
                }}>
                  SALE
                </div>
              )}
            </div>
            {productImages.length > 1 && (
              <div style={{ display: "flex", gap: "10px", overflowX: "auto", paddingBottom: "4px" }}>
                {productImages.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImage(idx)}
                    style={{
                      width: "80px",
                      height: "80px",
                      borderRadius: "12px",
                      overflow: "hidden",
                      border: activeImage === idx ? `2px solid ${colors.olive}` : `1px solid ${colors.cream}`,
                      cursor: "pointer",
                      flexShrink: 0,
                      background: colors.ivory
                    }}
                  >
                    <img
                      src={img}
                      alt=""
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = 'https://placehold.co/100x100?text=No+Image';
                      }}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info Section */}
          <div>
            {product.category_name && (
              <span style={{
                display: "inline-block",
                fontSize: ".7rem",
                color: colors.olive,
                fontWeight: 700,
                letterSpacing: ".1em",
                textTransform: "uppercase",
                marginBottom: "12px"
              }}>
                {product.category_name}
              </span>
            )}
            
            <h1 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(1.8rem, 4vw, 2.5rem)",
              color: colors.charcoal,
              marginBottom: "16px",
              lineHeight: 1.2
            }}>
              {product.name}
            </h1>
            
            {/* Rating */}
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}>
              <div style={{ display: "flex", gap: "4px" }}>
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={16}
                    fill={star <= (product.rating || 4) ? colors.gold : "none"}
                    color={colors.gold}
                  />
                ))}
              </div>
              <span style={{ fontSize: ".8rem", color: colors.muted }}>
                ({product.review_count || 0} reviews)
              </span>
            </div>
            
            {/* Price */}
            <div style={{ display: "flex", alignItems: "baseline", gap: "12px", marginBottom: "20px" }}>
              <span style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "1.8rem",
                fontWeight: 700,
                color: colors.olive
              }}>
                PKR {formatPrice(product.price)}
              </span>
              {product.prist_price && (
                <span style={{
                  fontSize: "1rem",
                  color: colors.muted,
                  textDecoration: "line-through"
                }}>
                  PKR {formatPrice(product.prist_price)}
                </span>
              )}
            </div>
            
            {/* Description */}
            <p style={{
              color: colors.muted,
              lineHeight: 1.7,
              marginBottom: "24px",
              fontSize: ".9rem"
            }}>
              {product.description || 'No description available for this product.'}
            </p>
            
            {/* Stock Status */}
            <div style={{ marginBottom: "24px" }}>
              {product.in_stock && (product.stock ?? 0) > 0 ? (
                <div style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "8px 16px",
                  background: `rgba(34,197,94,0.1)`,
                  borderRadius: "30px"
                }}>
                  <CheckCircle size={14} color="#22c55e" />
                  <span style={{ fontSize: ".8rem", color: "#22c55e", fontWeight: 500 }}>
                    In Stock ({product.stock ?? 0} available)
                  </span>
                </div>
              ) : (
                <div style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "8px 16px",
                  background: `rgba(232,76,30,0.1)`,
                  borderRadius: "30px"
                }}>
                  <span style={{ color: colors.terra, fontWeight: 500 }}>Out of Stock</span>
                </div>
              )}
            </div>
            
            {/* Quantity Selector */}
            <div style={{ marginBottom: "24px" }}>
              <label style={{ display: "block", marginBottom: "8px", fontWeight: 500, color: colors.charcoal }}>Quantity</label>
              <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                <div style={{
                  display: "flex",
                  alignItems: "center",
                  border: `1.5px solid ${colors.cream}`,
                  borderRadius: "40px",
                  overflow: "hidden"
                }}>
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    disabled={!product.in_stock}
                    style={{
                      padding: "10px 18px",
                      background: "transparent",
                      border: "none",
                      cursor: !product.in_stock ? "not-allowed" : "pointer",
                      transition: "all 0.2s ease"
                    }}
                  >
                    <Minus size={14} />
                  </button>
                  <span style={{ width: "50px", textAlign: "center", fontWeight: 600 }}>{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    disabled={!product.in_stock}
                    style={{
                      padding: "10px 18px",
                      background: "transparent",
                      border: "none",
                      cursor: !product.in_stock ? "not-allowed" : "pointer",
                      transition: "all 0.2s ease"
                    }}
                  >
                    <Plus size={14} />
                  </button>
                </div>
              </div>
            </div>
            
            {/* Action Buttons */}
            <div style={{ display: "flex", gap: "16px", marginBottom: "32px", flexWrap: "wrap" }}>
              <button
                onClick={addToCart}
                disabled={!product.in_stock || addingToCart}
                style={{
                  flex: 2,
                  background: !product.in_stock ? colors.muted : colors.charcoal,
                  color: colors.white,
                  border: "none",
                  borderRadius: "40px",
                  padding: "14px 24px",
                  fontWeight: 600,
                  cursor: !product.in_stock ? "not-allowed" : "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "8px",
                  transition: "all 0.2s ease",
                  opacity: !product.in_stock ? 0.6 : 1
                }}
                onMouseEnter={(e) => {
                  if (product.in_stock && !addingToCart) e.currentTarget.style.background = colors.olive;
                }}
                onMouseLeave={(e) => {
                  if (product.in_stock && !addingToCart) e.currentTarget.style.background = colors.charcoal;
                }}
              >
                {addingToCart ? 'Adding...' : 'Add to Cart'}
              </button>
              
              <button
                onClick={toggleWishlist}
                style={{
                  padding: "14px 20px",
                  background: inWishlist ? colors.terra : "transparent",
                  border: `1.5px solid ${inWishlist ? colors.terra : colors.cream}`,
                  borderRadius: "40px",
                  cursor: "pointer",
                  color: inWishlist ? colors.white : colors.charcoal,
                  transition: "all 0.2s ease",
                  display: "flex",
                  alignItems: "center",
                  gap: "6px"
                }}
              >
                <Heart size={18} fill={inWishlist ? colors.white : "none"} />
                {inWishlist ? 'Saved' : 'Save'}
              </button>
              
              <button
                style={{
                  padding: "14px 20px",
                  background: "transparent",
                  border: `1.5px solid ${colors.cream}`,
                  borderRadius: "40px",
                  cursor: "pointer",
                  color: colors.charcoal,
                  transition: "all 0.2s ease",
                  display: "flex",
                  alignItems: "center",
                  gap: "6px"
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = colors.olive;
                  e.currentTarget.style.color = colors.olive;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = colors.cream;
                  e.currentTarget.style.color = colors.charcoal;
                }}
              >
                <Share2 size={18} /> Share
              </button>
            </div>
            
            {/* Shipping Info */}
            <div style={{
              background: colors.ivory,
              borderRadius: "20px",
              padding: "20px",
              marginBottom: "24px"
            }}>
              <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <Truck size={18} color={colors.olive} />
                  <span style={{ fontSize: ".8rem", color: colors.charcoal }}>Free shipping over PKR 5,000</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <RefreshCcw size={18} color={colors.olive} />
                  <span style={{ fontSize: ".8rem", color: colors.charcoal }}>30-day returns</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <Shield size={18} color={colors.olive} />
                  <span style={{ fontSize: ".8rem", color: colors.charcoal }}>Secure checkout</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs Section */}
        <div style={{ marginTop: "60px" }}>
          <div style={{
            display: "flex",
            gap: "32px",
            borderBottom: `1px solid ${colors.cream}`,
            marginBottom: "28px"
          }}>
            {[
              { id: 'description', label: 'Description' },
              { id: 'reviews', label: `Reviews (${product.review_count || 0})` },
              { id: 'shipping', label: 'Shipping Info' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                style={{
                  padding: "12px 0",
                  background: "transparent",
                  border: "none",
                  fontSize: ".9rem",
                  fontWeight: activeTab === tab.id ? 600 : 500,
                  color: activeTab === tab.id ? colors.olive : colors.muted,
                  cursor: "pointer",
                  borderBottom: activeTab === tab.id ? `2px solid ${colors.olive}` : "none",
                  transition: "all 0.2s ease"
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>
          
          {/* Description Tab */}
          {activeTab === 'description' && (
            <div style={{ animation: "fadeIn 0.3s ease" }}>
              <p style={{ color: colors.muted, lineHeight: 1.8, fontSize: ".9rem" }}>
                {product.description || 'No detailed description available for this product.'}
              </p>
              <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
                gap: "20px",
                marginTop: "24px",
                padding: "24px",
                background: colors.ivory,
                borderRadius: "20px"
              }}>
                <div>
                  <h4 style={{ fontWeight: 600, color: colors.charcoal, marginBottom: "8px" }}>Product Highlights</h4>
                  <ul style={{ color: colors.muted, fontSize: ".85rem", lineHeight: 1.8, paddingLeft: "20px" }}>
                    <li>Premium quality materials</li>
                    <li>Handcrafted with care</li>
                    <li>Eco-friendly packaging</li>
                    <li>Sustainable sourcing</li>
                  </ul>
                </div>
                <div>
                  <h4 style={{ fontWeight: 600, color: colors.charcoal, marginBottom: "8px" }}>Specifications</h4>
                  <ul style={{ color: colors.muted, fontSize: ".85rem", lineHeight: 1.8, paddingLeft: "20px" }}>
                    <li>SKU: {product.id}</li>
                    <li>Category: {product.category_name}</li>
                    <li>Availability: {product.in_stock ? 'In Stock' : 'Out of Stock'}</li>
                  </ul>
                </div>
              </div>
            </div>
          )}
          
          {/* Reviews Tab */}
          {activeTab === 'reviews' && (
            <div style={{ animation: "fadeIn 0.3s ease" }}>
              <div style={{
                display: "flex",
                alignItems: "center",
                gap: "24px",
                padding: "24px",
                background: colors.ivory,
                borderRadius: "20px",
                marginBottom: "24px",
                flexWrap: "wrap"
              }}>
                <div style={{ textAlign: "center" }}>
                  <div style={{ fontSize: "3rem", fontWeight: 700, color: colors.charcoal }}>{product.rating || 4.0}</div>
                  <div style={{ display: "flex", gap: "4px", marginTop: "4px" }}>
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} size={16} fill={star <= (product.rating || 4) ? colors.gold : "none"} color={colors.gold} />
                    ))}
                  </div>
                  <div style={{ fontSize: ".75rem", color: colors.muted, marginTop: "4px" }}>Based on {product.review_count || 0} reviews</div>
                </div>
                <button style={{
                  padding: "10px 24px",
                  background: colors.charcoal,
                  color: colors.white,
                  border: "none",
                  borderRadius: "30px",
                  cursor: "pointer",
                  fontSize: ".85rem",
                  transition: "all 0.2s ease"
                }}
                onMouseEnter={(e) => e.currentTarget.style.background = colors.olive}
                onMouseLeave={(e) => e.currentTarget.style.background = colors.charcoal}>
                  Write a Review
                </button>
              </div>
              <p style={{ color: colors.muted, textAlign: "center", padding: "40px" }}>No reviews yet. Be the first to review this product!</p>
            </div>
          )}
          
          {/* Shipping Tab */}
          {activeTab === 'shipping' && (
            <div style={{ animation: "fadeIn 0.3s ease" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                <div style={{ padding: "20px", background: colors.ivory, borderRadius: "16px" }}>
                  <h4 style={{ fontWeight: 600, color: colors.charcoal, marginBottom: "8px" }}>📦 Shipping Information</h4>
                  <p style={{ color: colors.muted, fontSize: ".85rem", lineHeight: 1.6 }}>
                    Free standard shipping on orders over PKR 5,000. Orders typically ship within 1-2 business days and arrive within 3-7 business days depending on your location.
                  </p>
                </div>
                <div style={{ padding: "20px", background: colors.ivory, borderRadius: "16px" }}>
                  <h4 style={{ fontWeight: 600, color: colors.charcoal, marginBottom: "8px" }}>🔄 Returns Policy</h4>
                  <p style={{ color: colors.muted, fontSize: ".85rem", lineHeight: 1.6 }}>
                    We offer 30-day easy returns on all unused items in original packaging. Contact our support team to initiate a return.
                  </p>
                </div>
                <div style={{ padding: "20px", background: colors.ivory, borderRadius: "16px" }}>
                  <h4 style={{ fontWeight: 600, color: colors.charcoal, marginBottom: "8px" }}>🌍 International Shipping</h4>
                  <p style={{ color: colors.muted, fontSize: ".85rem", lineHeight: 1.6 }}>
                    International shipping is available to most countries. Rates are calculated at checkout. Delivery may take 10-20 business days.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div style={{ marginTop: "60px" }}>
            <h2 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "1.5rem",
              color: colors.charcoal,
              marginBottom: "28px"
            }}>
              You May Also Like
            </h2>
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
              gap: "24px"
            }} className="related-grid-responsive">
              {relatedProducts.map((relatedProduct) => (
                <Link key={relatedProduct.id} href={`/product/${relatedProduct.id}`} style={{ textDecoration: "none" }}>
                  <div style={{
                    background: colors.white,
                    borderRadius: "16px",
                    overflow: "hidden",
                    border: `1px solid ${colors.cream}`,
                    transition: "all 0.3s ease",
                    cursor: "pointer"
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-4px)";
                    e.currentTarget.style.boxShadow = "0 12px 30px rgba(0,0,0,0.08)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "none";
                  }}>
                    <div style={{ aspectRatio: "1/1", overflow: "hidden", background: colors.ivory }}>
                      <img
                        src={relatedProduct.primary_image || 'https://placehold.co/400x400?text=Product'}
                        alt={relatedProduct.name}
                        style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.5s ease" }}
                        onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.08)"}
                        onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.src = 'https://placehold.co/400x400?text=No+Image';
                        }}
                      />
                    </div>
                    <div style={{ padding: "16px" }}>
                      <h3 style={{ fontWeight: 600, color: colors.charcoal, marginBottom: "4px", fontSize: ".9rem", lineClamp: 2 }}>{relatedProduct.name}</h3>
                      <p style={{ color: colors.olive, fontWeight: 700, fontSize: ".9rem" }}>PKR {formatPrice(relatedProduct.price)}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* CTA Section */}
      <section style={{
        padding: "60px 28px",
        background: `linear-gradient(135deg, ${colors.charcoal} 0%, ${colors.charcoal}dd 100%)`,
        textAlign: "center"
      }}>
        <div style={{ maxWidth: "600px", margin: "0 auto" }}>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.6rem", color: "#fff", marginBottom: "16px" }}>
            Ready to Elevate Your Space?
          </h2>
          <p style={{ color: "rgba(255,255,255,0.7)", marginBottom: "24px" }}>
            Explore our full collection of artisan-crafted pieces.
          </p>
          <Link href="/products">
            <button style={{
              background: "#fff",
              color: colors.charcoal,
              border: "none",
              borderRadius: "50px",
              padding: "14px 36px",
              fontWeight: 600,
              cursor: "pointer",
              transition: "all 0.2s ease",
              display: "inline-flex",
              alignItems: "center",
              gap: "8px"
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = colors.olive;
              e.currentTarget.style.color = "#fff";
              e.currentTarget.style.transform = "translateY(-2px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "#fff";
              e.currentTarget.style.color = colors.charcoal;
              e.currentTarget.style.transform = "translateY(0)";
            }}>
              Shop All Products <ArrowRight size={16} />
            </button>
          </Link>
        </div>
      </section>

      <Footer />
      
      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @media (max-width: 900px) {
          .product-grid-responsive {
            grid-template-columns: 1fr !important;
            gap: 32px !important;
          }
          .related-grid-responsive {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 500px) {
          .related-grid-responsive {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </>
  );
}