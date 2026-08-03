// src/api/apiService.js
import { products, demoUser } from './mockData';

// Simulate API delay
const delay = (ms = 500) => new Promise(resolve => setTimeout(resolve, ms));

// Product APIs
export const productApi = {
  // Get all products
  getProducts: async (filters = {}) => {
    await delay();
    let result = [...products];

    // Filter by category
    if (filters.category && filters.category !== 'All') {
      result = result.filter(p => p.category === filters.category);
    }

    // Search
    if (filters.search) {
      const search = filters.search.toLowerCase();
      result = result.filter(p => 
        p.name.toLowerCase().includes(search) ||
        p.description.toLowerCase().includes(search)
      );
    }

    // Sort
    if (filters.sort) {
      switch (filters.sort) {
        case 'price-low':
          result.sort((a, b) => a.price - b.price);
          break;
        case 'price-high':
          result.sort((a, b) => b.price - a.price);
          break;
        case 'rating':
          result.sort((a, b) => b.rating - a.rating);
          break;
        case 'newest':
          // Mock newest
          break;
      }
    }

    // Pagination
    const page = filters.page || 1;
    const limit = filters.limit || 8;
    const start = (page - 1) * limit;
    const end = start + limit;

    return {
      data: result.slice(start, end),
      total: result.length,
      page,
      totalPages: Math.ceil(result.length / limit)
    };
  },

  // Get single product
  getProductById: async (id) => {
    await delay();
    const product = products.find(p => p.id === id);
    if (!product) throw new Error('Product not found');
    return product;
  },

  // Get related products
  getRelatedProducts: async (category, excludeId) => {
    await delay();
    return products
      .filter(p => p.category === category && p.id !== excludeId)
      .slice(0, 4);
  }
};

// Auth APIs (using localStorage)
export const authApi = {
  login: async (email, password) => {
    await delay(800);
    
    // Demo login
    if (email === demoUser.email && password === demoUser.password) {
      const token = `fake-jwt-token-${Date.now()}`;
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(demoUser));
      return { user: demoUser, token };
    }
    
    // Check registered users
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
      const token = `fake-jwt-token-${Date.now()}`;
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
      return { user, token };
    }
    
    throw new Error('Invalid email or password');
  },

  register: async (userData) => {
    await delay(800);
    
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    
    // Check if email exists
    if (users.find(u => u.email === userData.email)) {
      throw new Error('Email already registered');
    }
    
    const newUser = {
      id: `user_${Date.now()}`,
      ...userData,
      createdAt: new Date().toISOString()
    };
    
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    
    // Auto login
    const token = `fake-jwt-token-${Date.now()}`;
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(newUser));
    
    return { user: newUser, token };
  },

  logout: async () => {
    await delay(300);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    return { success: true };
  },

  getCurrentUser: async () => {
    await delay(300);
    const user = localStorage.getItem('user');
    const token = localStorage.getItem('token');
    
    if (user && token) {
      return JSON.parse(user);
    }
    return null;
  }
};

// Order APIs (using localStorage)
export const orderApi = {
  createOrder: async (orderData) => {
    await delay(800);
    
    const orders = JSON.parse(localStorage.getItem('orders') || '[]');
    const newOrder = {
      id: `order_${Date.now()}`,
      ...orderData,
      status: 'pending',
      createdAt: new Date().toISOString()
    };
    
    orders.push(newOrder);
    localStorage.setItem('orders', JSON.stringify(orders));
    
    return newOrder;
  },

  getOrders: async () => {
    await delay(500);
    const orders = JSON.parse(localStorage.getItem('orders') || '[]');
    return orders;
  },

  getOrderById: async (id) => {
    await delay(500);
    const orders = JSON.parse(localStorage.getItem('orders') || '[]');
    const order = orders.find(o => o.id === id);
    if (!order) throw new Error('Order not found');
    return order;
  }
};