// Serviço para consumir a API
const API_BASE_URL = 'https://jsonplaceholder.typicode.com';

export const api = {
  // Buscar todos os posts
  getPosts: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/posts`);
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Erro ao buscar posts:', error);
      throw error;
    }
  },

  // Buscar detalhes de um post específico
  getPostById: async (id) => {
    try {
      const response = await fetch(`${API_BASE_URL}/posts/${id}`);
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Erro ao buscar post:', error);
      throw error;
    }
  },

  // Buscar usuário pelo ID
  getUserById: async (id) => {
    try {
      const response = await fetch(`${API_BASE_URL}/users/${id}`);
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Erro ao buscar usuário:', error);
      throw error;
    }
  }
};