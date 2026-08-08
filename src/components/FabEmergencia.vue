<script setup>
import { useConfiguracionStore } from "@/stores/configuracion";

const config = useConfiguracionStore();
</script>

<template>
    <a
        href="tel:911"
        class="fab"
        aria-label="Llamar al 911"
        title="Llamar al 911"
    >
        <span class="fab__punto" aria-hidden="true"></span>
        <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2.2"
            stroke-linecap="round"
            stroke-linejoin="round"
        >
            <path
                d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"
            />
        </svg>
        <span class="fab__texto">911</span>
    </a>
</template>

<style scoped>
.fab {
    position: fixed;
    bottom: var(--espacio-xl);
    right: var(--espacio-xl);
    display: flex;
    align-items: center;
    gap: var(--espacio-sm);
    padding: 0.75rem 1.25rem;
    background: var(--color-critico);
    color: white;
    border-radius: var(--radio-completo);
    text-decoration: none;
    font-weight: var(--font-bold);
    font-size: 0.9rem;
    box-shadow: 0 6px 20px rgba(229, 57, 53, 0.35);
    z-index: 30;
    transition: all var(--transicion-rapida);
    animation: pulsoFab 2.5s ease-in-out infinite;
}

.fab:hover {
    transform: translateY(-2px) scale(1.04);
    box-shadow: 0 10px 28px rgba(229, 57, 53, 0.45);
}

.fab__punto {
    position: absolute;
    top: 6px;
    right: 10px;
    width: 7px;
    height: 7px;
    background: white;
    border-radius: 50%;
    animation: pulsoPunto 1.5s ease-in-out infinite;
}

.fab__texto {
    font-family: var(--fuente-titulos);
    font-size: 1rem;
    font-weight: var(--font-extrabold);
}

@keyframes pulsoFab {
    0%,
    100% {
        box-shadow: 0 6px 20px rgba(229, 57, 53, 0.35),
            0 0 0 0 rgba(229, 57, 53, 0.3);
    }
    50% {
        box-shadow: 0 6px 20px rgba(229, 57, 53, 0.35),
            0 0 0 10px rgba(229, 57, 53, 0);
    }
}

@keyframes pulsoPunto {
    0%,
    100% {
        opacity: 1;
        transform: scale(1);
    }
    50% {
        opacity: 0.4;
        transform: scale(1.4);
    }
}

@media (max-width: 640px) {
    .fab {
        bottom: var(--espacio-md);
        right: var(--espacio-md);
        padding: 0.6rem 1rem;
    }
}
</style>
