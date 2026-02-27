import { createRouter, createWebHistory } from 'vue-router';
import Reservation from '../Reservation.vue';
import Home from '../Home.vue';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: '/reservation',
    },
    {
      path: '/reservation',
      name: 'reservation',
      component: Reservation,
    },

    {
      path: '/home',
      name: 'home',
      component: Home,
    }
  ],
});





export default router;
