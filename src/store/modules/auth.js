export default {
  namespaced: true,
  state: () => ({
    auth: !!localStorage.getItem('token'),
    username: localStorage.getItem('username') || null,
    loading: false,
    error: null,
  }),
  mutations: {
    SET_AUTH(state, auth) {
      state.auth = auth;
    },
    SET_USERNAME(state, username) {
      state.username = username;
    },
    SET_LOADING(state, loading) {
      state.loading = loading;
    },
    SET_ERROR(state, error) {
      state.error = error;
    },
  },
  actions: {
    async login({ commit }, { username, password }) {
      try {
        commit('SET_LOADING', true);
        commit('SET_ERROR', null);
        if (username === 'admin' && password === 'admin') {
          commit('SET_AUTH', true);
          commit('SET_USERNAME', username);

          localStorage.setItem('token', 'token-jwt-1234567890');
          localStorage.setItem('username', username);
        } else {
          throw new Error('Credenciales inválidas');
        }
      } catch (error) {
        console.log('Error haciendo log in', error);
        commit('SET_ERROR', error);
      } finally {
        commit('SET_LOADING', false);
      }
    },
    async logout({ commit }) {
      commit('SET_AUTH', false);
      commit('SET_USERNAME', null);

      localStorage.removeItem('token');
      localStorage.removeItem('username');
    },
  },
  getters: {
    isAuthenticated: (state) => state.auth,
  },
};
