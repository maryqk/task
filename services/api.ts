import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

export interface Customer {
  email: string;
  name: string;
  phone: string;
  address: string;
}

export interface OrderItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

export interface Order {
  customer: Customer;
  items: OrderItem[];
  paymentMethod: 'card' | 'cash';
  total?: number;
  shipping?: number;
  finalTotal?: number;
  status?: string;
  createdAt?: string;
}

export const orderService = {
  // Get all orders
  getOrders: async () => {
    try {
      const response = await api.get('/orders');
      return response.data;
    } catch (error) {
      console.error('Error fetching orders:', error);
      throw error;
    }
  },

  // Create a new order
  createOrder: async (orderData: Order) => {
    try {
      const response = await api.post('/orders', orderData);
      return response.data;
    } catch (error) {
      console.error('Error creating order:', error);
      throw error;
    }
  },
};

// Mock product data type
export interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  description: string;
  image: string;
  stock: number;
}

// Mock products service
export const productService = {
  // Get all products
  getProducts: async () => {
    // In a real application, this would be an API call
    return Promise.resolve([
      {
        id: 1,
        name: 'Корм для собак Premium',
        price: 1200,
        category: 'Корм',
        description: 'Премиальный корм для собак всех пород',
        image: 'https://via.placeholder.com/300x200?text=Product+1',
        stock: 50,
      },
      {
        id: 2,
        name: 'Игрушка для кошек',
        price: 450,
        category: 'Игрушки',
        description: 'Интерактивная игрушка для кошек',
        image: 'https://via.placeholder.com/300x200?text=Product+2',
        stock: 30,
      },
      // Add more mock products as needed
    ]);
  },

  // Get product by ID
  getProduct: async (id: number) => {
    const products = await productService.getProducts();
    return products.find(product => product.id === id);
  },

  // Get products by category
  getProductsByCategory: async (category: string) => {
    const products = await productService.getProducts();
    return products.filter(product => product.category === category);
  },
};

// Analytics service
export const analyticsService = {
  // Track page view
  trackPageView: (page: string) => {
    // In a real application, this would integrate with Google Analytics
    console.log('Page view:', page);
  },

  // Track event
  trackEvent: (category: string, action: string, label?: string) => {
    // In a real application, this would integrate with Google Analytics
    console.log('Event:', { category, action, label });
  },
};

// Payment service
export const paymentService = {
  // Process payment
  processPayment: async (amount: number, paymentMethod: string) => {
    // In a real application, this would integrate with a payment gateway
    return Promise.resolve({
      success: true,
      transactionId: `TRANS_${Date.now()}`,
      amount,
      paymentMethod,
    });
  },
};

export default {
  order: orderService,
  product: productService,
  analytics: analyticsService,
  payment: paymentService,
}; 