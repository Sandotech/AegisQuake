import { createRouter, createWebHistory } from "vue-router";
import LandingExpoView from '../views/LandingExpoView.vue'

const routes = [
    {
        path: '/',
        name: 'expo-sucre-landing',
        component: LandingExpoView
    },
    {
        path: "/inicio",
        name: "inicio",
        component: () => import("@/views/VistaInicio.vue"),
        meta: { titulo: "Diagnostico" },
    },
    {
        path: "/emergencia",
        name: "emergencia",
        component: () => import("@/views/VistaEmergencia.vue"),
        meta: { titulo: "Centro de Emergencia" },
    },
    {
        path: "/monitoreo",
        name: "monitoreo",
        component: () => import("@/views/VistaDashboard.vue"),
        meta: { titulo: "Monitoreo" },
    },
    {
        path: "/terremoto",
        name: "terremoto",
        component: () => import("@/views/VistaTerremoto.vue"),
        meta: { titulo: "El Terremoto" },
    },
];

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes,
    scrollBehavior(to, from, savedPosition) {
        if (savedPosition) return savedPosition;
        if (to.hash) {
            return {
                el: to.hash,
                behavior: "smooth",
                top: 100,
            };
        }
        return { top: 0, behavior: "smooth" };
    },
});

router.afterEach((to) => {
    const baseTitle = "AegisQuake | Expo Sucre 2026";
    document.title = to.meta.titulo ? `${to.meta.titulo} | AegisQuake` : baseTitle;
});

export default router;
