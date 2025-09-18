import { createRouter, createWebHistory } from 'vue-router';
// added useAuth for navigation guard
import { useAuth } from '../modules/useAuth.js';

const routes = [
  { path: '/', name: 'home', component: () => import('../views/HomeView.vue') },
  { path: '/about',
    name: 'about',
    component: () => import('../views/AboutView.vue'),
    meta: { requiresAuth: true }
  },
  { path: '/login', name: 'login', component: () => import('../views/LoginView.vue') },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

// Navigation guards can be added here later
// Global navigation guard
router.beforeEach((to, from, next) => {
  const { isLoggedIn } = useAuth();
  if (to.meta.requiresAuth && !isLoggedIn.value) {
    next({ name: 'login' });
  } else {
    next();
  }
});

export default router;
