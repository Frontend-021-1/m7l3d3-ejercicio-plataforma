import { createStore } from 'vuex';
import auth from './modules/auth';
import posts from './modules/posts';

const store = createStore({
  modules: {
    auth,
    posts,
  },
});

export default store;
