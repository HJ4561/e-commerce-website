// src/lib/api.ts
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'https://ecommerce-backend-five-ochre.vercel.app';
// Custom headers interface to include Authorization
interface CustomHeaders {
  'Content-Type'?: string;
  'Authorization'?: string;
  [key: string]: string | undefined;
}

// Helper function for API calls
async function apiCall<T = any>(
  endpoint: string, 
  options: RequestInit = {}
): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;
  
  const headers: CustomHeaders = {
    'Content-Type': 'application/json',
  };

  // Add auth token if available
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('access_token');
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
  }

  // Merge with any custom headers from options
  if (options.headers) {
    const customHeaders = options.headers as Record<string, string>;
    Object.assign(headers, customHeaders);
  }

  const config: RequestInit = {
    ...options,
    headers: headers as HeadersInit,
  };

  try {
    const response = await fetch(url, config);
    const data = await response.json();

    if (!response.ok) {
      // Handle 401 - Unauthorized
      if (response.status === 401 && typeof window !== 'undefined') {
        const refreshToken = localStorage.getItem('refresh_token');
        if (refreshToken) {
          try {
            const refreshResponse = await fetch(`${API_BASE_URL}/api/auth/token/refresh/`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ refresh: refreshToken }),
            });
            const refreshData = await refreshResponse.json();
            
            if (refreshData.access) {
              localStorage.setItem('access_token', refreshData.access);
              headers['Authorization'] = `Bearer ${refreshData.access}`;
              // Retry original request
              const retryResponse = await fetch(url, { ...config, headers: headers as HeadersInit });
              return retryResponse.json();
            }
          } catch (refreshError) {
            localStorage.removeItem('access_token');
            localStorage.removeItem('refresh_token');
            window.location.href = '/login';
          }
        } else {
          // No refresh token, don't redirect for public endpoints
          throw new Error(data.message || data.detail || 'Authentication required');
        }
      }
      throw new Error(data.message || data.detail || 'API request failed');
    }

    return data as T;
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
}

// ============================================
// TYPES
// ============================================

export interface Product {
  id: number;
  name: string;
  price: number;
  prist_price?: number;
  primary_image?: string;
  images?: { id: number; image_url: string; is_primary: boolean }[];
  category_name?: string;
  category_id?: number;
  in_stock?: boolean;
  stock?: number;
  description?: string;
  sku?: string;
}

export interface ProductsResponse {
  status?: string;
  results: Product[];
  count?: number;
  pagination?: {
    total: number;
    total_pages: number;
    current_page: number;
    page_size: number;
    next: string | null;
    previous: string | null;
  };
  next?: string | null;
  previous?: string | null;
}

export interface Category {
  id: number;
  name: string;
  slug: string;
  description?: string;
  product_count?: number;
}

export interface CategoriesResponse {
  results: Category[];
  count: number;
}

export interface CartItem {
  id: number;
  product: {
    id: number;
    name: string;
    price: number;
    primary_image?: string;
  };
  quantity: number;
  total_price: number;
}

// Update the Cart interface in api.ts
export interface Cart {
  id: number | null;  // Allow null for guest cart
  item_count: number;
  coupon_code?: string;
  subtotal: number;
  discount_amount: number;
  total: number;
  items: CartItem[];
}

export interface GuestCartItem {
  id?: number;
  product_id: number;
  product?: {
    id: number;
    name: string;
    price: number;
    primary_image?: string;
  };
  quantity: number;
  price?: number;
  name?: string;
}

export interface Order {
  id: number;
  order_number: string;
  total_amount: number;
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';
  created_at: string;
  item_count: number;
  items?: OrderItem[];
  shipping_address?: string;
  payment_method?: string;
  payment_status?: string;
  tracking_number?: string | null;
}

export interface OrderItem {
  id: number;
  product_name: string;
  price: number;
  quantity: number;
  total_price: number;
}

export interface OrdersResponse {
  results: Order[];
  count: number;
  next: string | null;
  previous: string | null;
}

export interface WishlistProduct {
  id: number;
  name: string;
  price: number;
  primary_image?: string;
}

export interface WishlistItem {
  id: number;
  product: WishlistProduct;
  created_at?: string;
}

export interface WishlistResponse {
  wishlist: {
    id: number;
    count: number;
    items: WishlistItem[];
  };
}

export interface Notification {
  id: number;
  title: string;
  message: string;
  type: string;
  is_read: boolean;
  created_at: string;
}

export interface NotificationsResponse {
  results: Notification[];
  count: number;
  unread_count: number;
}

export interface UserProfile {
  id: number;
  name: string;
  email: string;
  phone?: string;
  role?: string;
  created_at?: string;
}

// Helper to get product details for guest cart
async function fetchProductForGuestCart(productId: number) {
  try {
    const product = await apiCall<Product>(`/api/products/${productId}/`);
    return product;
  } catch (error) {
    console.error('Error fetching product for guest cart:', error);
    return null;
  }
}

// ============================================
// PUBLIC APIs (No Auth Required)
// ============================================

export const storeAPI = {
  getStoreInfo: () => apiCall('/api/store/'),
};

export const categoryAPI = {
  getAll: () => apiCall<CategoriesResponse>('/api/categories/'),
  getById: (id: number) => apiCall<Category>(`/api/categories/${id}/`),
  getProducts: (id: number, params?: Record<string, string | number>) => {
    const queryString = params ? '?' + new URLSearchParams(params as any).toString() : '';
    return apiCall<ProductsResponse>(`/api/categories/${id}/products/${queryString}`);
  },
};

export const productAPI = {
  getAll: (params?: Record<string, string | number>) => {
    const queryString = params ? '?' + new URLSearchParams(params as any).toString() : '';
    return apiCall<ProductsResponse>(`/api/products/${queryString}`);
  },
  getById: (id: number) => apiCall<Product>(`/api/products/${id}/`),
  getImages: (id: number) => apiCall<{ id: number; image_url: string; is_primary: boolean }[]>(`/api/products/${id}/images/`),
  search: (query: string, params?: Record<string, string | number>) => {
    const queryParams = new URLSearchParams({ q: query, ...params as any });
    return apiCall<ProductsResponse>(`/api/products/search/?${queryParams.toString()}`);
  },
  getFeatured: () => apiCall<ProductsResponse>('/api/products/featured/'),
};

// ============================================
// CUSTOMER AUTH APIs
// ============================================

export const authAPI = {
  signup: (data: { name: string; email: string; password: string; confirm_password: string }) =>
    apiCall('/api/auth/signup/', { method: 'POST', body: JSON.stringify(data) }),
  login: (data: { email: string; password: string }) =>
    apiCall('/api/auth/login/', { method: 'POST', body: JSON.stringify(data) }),
  getProfile: () => apiCall<{ user: UserProfile }>('/api/auth/profile/'),
  updateProfile: (data: { name?: string; phone?: string }) =>
    apiCall('/api/auth/profile/', { method: 'PUT', body: JSON.stringify(data) }),
  changePassword: (data: { old_password: string; new_password: string; confirm_password: string }) =>
    apiCall('/api/auth/change-password/', { method: 'POST', body: JSON.stringify(data) }),
  logout: () => {
    const refresh = localStorage.getItem('refresh_token');
    return apiCall('/api/auth/logout/', { method: 'POST', body: JSON.stringify({ refresh }) });
  },
  forgotPassword: (email: string) =>
    apiCall('/api/auth/password-reset/', { method: 'POST', body: JSON.stringify({ email }) }),
  resetPassword: (data: { email: string; otp: string; new_password: string; confirm_password: string }) =>
    apiCall('/api/auth/password-reset/confirm/', { method: 'POST', body: JSON.stringify(data) }),
};

// ============================================
// CUSTOMER WISHLIST APIs (Requires Auth)
// ============================================

export const wishlistAPI = {
  getWishlist: () => apiCall<WishlistResponse>('/api/wishlist/'),
  addToWishlist: (productId: number) =>
    apiCall('/api/wishlist/', { method: 'POST', body: JSON.stringify({ product_id: productId }) }),
  removeFromWishlist: (productId: number) =>
    apiCall(`/api/wishlist/${productId}/`, { method: 'DELETE' }),
};

// ============================================
// CUSTOMER CART APIs (Handles Guest Users)
// ============================================

export const cartAPI = {
  getCart: async () => {
    // Check if user is logged in
    const token = typeof window !== 'undefined' ? localStorage.getItem('access_token') : null;
    
    if (!token) {
      // Return empty cart for guest users (no API call)
      return { 
        cart: { 
          id: null, 
          item_count: 0, 
          items: [], 
          subtotal: 0, 
          discount_amount: 0, 
          total: 0 
        } 
      };
    }
    
    try {
      return await apiCall<{ cart: Cart }>('/api/cart/');
    } catch (error) {
      console.error('Error fetching cart:', error);
      // Return empty cart on error
      return { 
        cart: { 
          id: null, 
          item_count: 0, 
          items: [], 
          subtotal: 0, 
          discount_amount: 0, 
          total: 0 
        } 
      };
    }
  },
  
  addItem: async (data: { product_id: number; quantity: number }) => {
    const token = typeof window !== 'undefined' ? localStorage.getItem('access_token') : null;
    
    if (!token) {
      // Store cart items in localStorage for guest users
      const guestCart = JSON.parse(localStorage.getItem('guest_cart') || '[]');
      const existingItemIndex = guestCart.findIndex((item: any) => item.product_id === data.product_id);
      
      // Fetch product details for the new item
      try {
        const product = await productAPI.getById(data.product_id);
        
        if (existingItemIndex !== -1) {
          guestCart[existingItemIndex].quantity += data.quantity;
        } else {
          guestCart.push({
            id: Date.now(), // temporary unique ID
            product_id: data.product_id,
            quantity: data.quantity,
            name: product.name,
            price: product.price,
            product: product
          });
        }
        
        localStorage.setItem('guest_cart', JSON.stringify(guestCart));
        // Dispatch event to update cart count in navbar
        if (typeof window !== 'undefined') {
          window.dispatchEvent(new Event('cart-updated'));
        }
        return { success: true };
      } catch (error) {
        console.error('Error adding to guest cart:', error);
        throw new Error('Failed to add item to cart');
      }
    }
    
    return apiCall('/api/cart/items/', { method: 'POST', body: JSON.stringify(data) });
  },
  
  updateItem: async (cartItemId: number, quantity: number) => {
    const token = typeof window !== 'undefined' ? localStorage.getItem('access_token') : null;
    
    if (!token) {
      const guestCart = JSON.parse(localStorage.getItem('guest_cart') || '[]');
      const itemIndex = guestCart.findIndex((item: any) => item.id === cartItemId);
      
      if (itemIndex !== -1) {
        guestCart[itemIndex].quantity = quantity;
        localStorage.setItem('guest_cart', JSON.stringify(guestCart));
        if (typeof window !== 'undefined') {
          window.dispatchEvent(new Event('cart-updated'));
        }
      }
      return { success: true };
    }
    
    return apiCall(`/api/cart/items/${cartItemId}/`, { method: 'PUT', body: JSON.stringify({ quantity }) });
  },
  
  removeItem: async (cartItemId: number) => {
    const token = typeof window !== 'undefined' ? localStorage.getItem('access_token') : null;
    
    if (!token) {
      const guestCart = JSON.parse(localStorage.getItem('guest_cart') || '[]');
      const filteredCart = guestCart.filter((item: any) => item.id !== cartItemId);
      localStorage.setItem('guest_cart', JSON.stringify(filteredCart));
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new Event('cart-updated'));
      }
      return { success: true };
    }
    
    return apiCall(`/api/cart/items/${cartItemId}/`, { method: 'DELETE' });
  },
  
  applyCoupon: async (code: string) => {
    const token = typeof window !== 'undefined' ? localStorage.getItem('access_token') : null;
    
    if (!token) {
      // Coupons not supported for guest cart
      throw new Error('Please login to apply coupons');
    }
    
    return apiCall('/api/cart/apply-coupon/', { method: 'POST', body: JSON.stringify({ code }) });
  },
  
  removeCoupon: async () => {
    const token = typeof window !== 'undefined' ? localStorage.getItem('access_token') : null;
    
    if (!token) {
      return { success: true };
    }
    
    return apiCall('/api/cart/remove-coupon/', { method: 'DELETE' });
  },
  
  clearCart: async () => {
    const token = typeof window !== 'undefined' ? localStorage.getItem('access_token') : null;
    
    if (!token) {
      localStorage.removeItem('guest_cart');
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new Event('cart-updated'));
      }
      return { success: true };
    }
    
    return apiCall('/api/cart/clear/', { method: 'DELETE' });
  },
  
  // Helper function to merge guest cart with user cart after login
  mergeGuestCart: async () => {
    const guestCart = JSON.parse(localStorage.getItem('guest_cart') || '[]');
    if (guestCart.length === 0) return;
    
    for (const item of guestCart) {
      try {
        await cartAPI.addItem({ product_id: item.product_id, quantity: item.quantity });
      } catch (error) {
        console.error('Error merging cart item:', error);
      }
    }
    
    localStorage.removeItem('guest_cart');
  },
};
// ============================================
// CUSTOMER ORDER APIs
// ============================================

export const orderAPI = {
  checkout: (data: { payment_method: string; shipping_address: string; phone: string; notes?: string }) =>
    apiCall('/api/orders/checkout/', { method: 'POST', body: JSON.stringify(data) }),
  getMyOrders: (params?: { page?: number; status?: string }) => {
    const queryString = params ? '?' + new URLSearchParams(params as any).toString() : '';
    return apiCall<OrdersResponse>(`/api/orders/${queryString}`);
  },
  getOrderDetail: (id: number) => apiCall<{ order: Order }>(`/api/orders/${id}/`),
  cancelOrder: (id: number) => apiCall(`/api/orders/${id}/cancel/`, { method: 'POST' }),
  trackOrder: (id: number) => apiCall(`/api/orders/${id}/tracking/`),
};

// ============================================
// CUSTOMER NOTIFICATION APIs (Requires Auth)
// ============================================

export const notificationAPI = {
  getMyNotifications: (params?: { unread?: boolean; page?: number }) => {
    const queryString = params ? '?' + new URLSearchParams(params as any).toString() : '';
    return apiCall<NotificationsResponse>(`/api/notifications/${queryString}`);
  },
  markAsRead: (id: number) =>
    apiCall(`/api/notifications/${id}/read/`, { method: 'PUT' }),
  markAllAsRead: () =>
    apiCall('/api/notifications/read-all/', { method: 'PUT' }),
};

// ============================================
// CUSTOMER RETURN APIs (Requires Auth)
// ============================================

export const returnAPI = {
  getMyReturns: (params?: { page?: number }) => {
    const queryString = params ? '?' + new URLSearchParams(params as any).toString() : '';
    return apiCall<{ results: any[]; count: number }>(`/api/returns/${queryString}`);
  },
  submitReturn: (data: { order_id: number; reason: string }) =>
    apiCall('/api/returns/', { method: 'POST', body: JSON.stringify(data) }),
  getReturnDetail: (id: number) => apiCall(`/api/returns/${id}/`),
};

// ============================================
// CUSTOMER COMPLAINT APIs (Requires Auth)
// ============================================

export const complaintAPI = {
  getMyComplaints: (params?: { page?: number; status?: string; type?: string }) => {
    const queryString = params ? '?' + new URLSearchParams(params as any).toString() : '';
    return apiCall<{ results: any[]; count: number }>(`/api/complaints/${queryString}`);
  },
  submitComplaint: (data: { order_id?: number; type: string; message: string }) =>
    apiCall('/api/complaints/', { method: 'POST', body: JSON.stringify(data) }),
  getComplaintDetail: (id: number) => apiCall(`/api/complaints/${id}/`),
};

export default { storeAPI, categoryAPI, productAPI, authAPI, wishlistAPI, cartAPI, orderAPI, notificationAPI, returnAPI, complaintAPI };