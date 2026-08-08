<script setup>
import { useRouter } from "vue-router";

const router = useRouter();
const anio = new Date().getFullYear();
</script>

<template>
    <footer class="app-footer">
        <div class="app-footer__interior">
            <div class="app-footer__brand">
                <span class="app-footer__logo">
                    <svg width="24" height="24" viewBox="0 0 36 36" fill="none">
                        <defs>
                            <linearGradient id="footerGrad" x1="0" y1="0" x2="36" y2="36" gradientUnits="userSpaceOnUse">
                                <stop offset="0" stop-color="#36ADA3" />
                                <stop offset="1" stop-color="#2F578A" />
                            </linearGradient>
                        </defs>
                        <rect width="36" height="36" rx="8" fill="url(#footerGrad)" />
                        <path d="M18 9L9 25H27L18 9Z" fill="white" fill-opacity="0.95" />
                        <circle cx="18" cy="22" r="2" fill="white" />
                    </svg>
                </span>
                <span class="app-footer__brand-text">Centro de Emergencia</span>
            </div>

            <div class="app-footer__links">
                <router-link to="/">Diagnóstico</router-link>
                <router-link to="/emergencia">Centro de Emergencia</router-link>
                <router-link to="/monitoreo">Monitoreo</router-link>
                <router-link to="/dashboard">Dashboard</router-link>
            </div>

            <div class="app-footer__emergencia">
                <span class="app-footer__emergencia-label">Emergencias</span>
                <a href="tel:911" class="app-footer__emergencia-num">911</a>
            </div>

            <p class="app-footer__copy">
                Hecho con responsabilidad para la comunidad
                <span class="app-footer__sep">&middot;</span>
                Diego Santos {{ anio }}
            </p>
        </div>
    </footer>
</template>

<style scoped>
.app-footer {
    text-align: center;
    padding: var(--espacio-2xl) var(--espacio-lg);
    border-top: 1px solid var(--color-borde);
    color: var(--color-texto-secundario);
    font-size: 0.85rem;
    background: var(--color-fondo);
}

.app-footer__interior {
    max-width: 880px;
    margin: 0 auto;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: var(--espacio-lg);
}

.app-footer__brand {
    display: flex;
    align-items: center;
    gap: var(--espacio-sm);
}

.app-footer__logo {
    display: flex;
}

.app-footer__brand-text {
    font-family: var(--fuente-titulos);
    font-weight: var(--font-bold);
    font-size: 0.95rem;
    color: var(--color-texto);
}

.app-footer__links {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: var(--espacio-lg);
    flex-wrap: wrap;
}

.app-footer__links a {
    color: var(--color-texto-secundario);
    text-decoration: none;
    font-weight: var(--font-medium);
    font-size: 0.85rem;
    transition: color var(--transicion-rapida);
}

.app-footer__links a:hover {
    color: var(--color-acento);
}

.app-footer__emergencia {
    display: flex;
    align-items: center;
    gap: var(--espacio-sm);
    padding: var(--espacio-sm) var(--espacio-lg);
    background: var(--color-critico-claro);
    border-radius: var(--radio-completo);
}

.app-footer__emergencia-label {
    font-size: 0.75rem;
    font-weight: var(--font-semibold);
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: var(--color-texto-secundario);
}

.app-footer__emergencia-num {
    font-family: var(--fuente-titulos);
    font-weight: var(--font-extrabold);
    font-size: 1.1rem;
    color: var(--color-critico);
    text-decoration: none;
}

.app-footer__emergencia-num:hover {
    text-decoration: underline;
}

.app-footer__copy {
    font-size: 0.75rem;
    color: var(--color-texto-secundario);
    opacity: 0.7;
    margin: 0;
}

.app-footer__sep {
    margin: 0 0.25rem;
}
</style>
