import apiClient from '@/api/apiClient';

export default {
  namespaced: true,
  state: () => ({
    posts: [],
    loading: false,
    error: null,
  }),
  mutations: {
    SET_POSTS(state, newPosts) {
      state.posts = newPosts;
    },
    SET_LOADING(state, loading) {
      state.loading = loading;
    },
    SET_ERROR(state, error) {
      state.error = error;
    },
  },
  actions: {
    async fetchPosts({ commit }, { userId, limit } = {}) {
      try {
        commit('SET_LOADING', true);
        commit('SET_ERROR', null);

        // Consumo de la API
        const response = await apiClient.get('/posts', {
          params: { userId, limit },
        });
        commit('SET_POSTS', response.data);
      } catch (error) {
        console.log('Error obteniendo posts', error);
        commit('SET_ERROR', error);
      } finally {
        commit('SET_LOADING', false);
      }
    },
  },
  getters: {
    postAmount: (state) => state.posts.length,
  },
};
