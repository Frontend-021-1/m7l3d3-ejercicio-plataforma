import store from '@/store';
import { createRouter, createWebHistory } from 'vue-router';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('@/views/Home.vue'),
    },
    {
      path: '/dashboard',
      name: 'dashboard',
      component: () => import('@/views/Dashboard.vue'),
      meta: {
        requiresAuth: true,
      },
    },
    {
      path: '/login',
      name: 'login',
      component: () => import('@/views/Login.vue'),
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'NotFound',
      component: () => import('@/views/NotFound.vue'),
    },
  ],
});

router.beforeEach((to, from) => {
  const isAuthenticated = store.getters['auth/isAuthenticated'];

  // Verifica si ruta requiere autenticacion Y si usuario NO está autenticado
  if (to.meta.requiresAuth && !isAuthenticated) {
    // si se cumple eso, nos manda a la vista login
    return { name: 'login' };
  }

  if (to.name === 'login' && isAuthenticated) {
    return { name: 'dashboard' };
  }
});

export default router;
