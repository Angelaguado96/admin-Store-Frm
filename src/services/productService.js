import api from './apiClient';

export const productService = {
  // Obtener todos los productos
  getAllProducts: async (params = {}) => {
    const response = await api.get('/products', { params });
    return response.data;
  },

  // Obtener un producto por ID
  getProductById: async (id) => {
    const response = await api.get(`/products/${id}`);
    return response.data;
  },

  // Crear nuevo producto
  createProduct: async (productData) => {
    const response = await api.post('/products', productData);
    return response.data;
  },

  // Actualizar producto
  updateProduct: async (id, productData) => {
    const response = await api.put(`/products/${id}`, productData);
    return response.data;
  },

  // Eliminar producto
  deleteProduct: async (id) => {
    const response = await api.delete(`/products/${id}`);
    return response.data;
  },

  // Obtener categorías
  getCategories: async () => {
    const response = await api.get('/products/categories');
    return response.data;
  },

  // Obtener productos por categoría
  getProductsByCategory: async (categoryId) => {
    const response = await api.get(`/products/category/${categoryId}`);
    return response.data;
  },

  // Buscar productos
  searchProducts: async (query) => {
    const response = await api.get('/products/search', {
      params: { q: query }
    });
    return response.data;
  },

  // Actualizar stock
  updateStock: async (id, stockData) => {
    const response = await api.patch(`/products/${id}/stock`, stockData);
    return response.data;
  },

  // Obtener productos con bajo stock
  getLowStockProducts: async (threshold = 10) => {
    const response = await api.get('/products/low-stock', {
      params: { threshold }
    });
    return response.data;
  }
};

export default productService; 