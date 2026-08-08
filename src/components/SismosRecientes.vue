<script setup>
import { onMounted, onUnmounted } from "vue";
import { useSismosReales } from "@/composables/useSismosReales";

const { sismos, cargando, usandoEjemplos, ultimaActualizacion, iniciar, detener } = useSismosReales();

onMounted(iniciar);
onUnmounted(detener);
</script>

<template>
    <div class="sismos-recientes">
        <div v-if="cargando && sismos.length === 0" class="sismos-estado">
            <span class="sismos-spinner"></span>
            <span>Cargando datos de USGS...</span>
        </div>

        <template v-else>
            <div v-if="usandoEjemplos" class="sismos-estado sismos-estado--error">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                    <line x1="12" y1="9" x2="12" y2="13" />
                    <line x1="12" y1="17" x2="12.01" y2="17" />
                </svg>
                <span>Sin conexión a USGS — mostrando <strong>datos de ejemplo</strong></span>
            </div>

            <div v-else-if="ultimaActualizacion" class="sismos-meta">
                <span class="sismos-meta__dot"></span>
                Actualizado {{ new Date(ultimaActualizacion).toLocaleTimeString("es-VE", { hour: "2-digit", minute: "2-digit" }) }}
            </div>

            <div class="sismos-lista">
                <a
                    v-for="sismo in sismos"
                    :key="sismo.id"
                    :href="sismo.url"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="sismo-item"
                >
                    <div class="sismo-item__mag" :class="`sismo-item__mag--${sismo.nivel}`">
                        {{ sismo.magnitud.toFixed(1) }}
                    </div>
                    <div class="sismo-item__info">
                        <span class="sismo-item__lugar">{{ sismo.lugar }}</span>
                        <span class="sismo-item__tiempo">{{ sismo.tiempoRelativo }}</span>
                    </div>
                    <svg class="sismo-item__flecha" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <line x1="7" y1="17" x2="17" y2="7"/>
                        <polyline points="7 7 17 7 17 17"/>
                    </svg>
                </a>
            </div>
        </template>
    </div>
</template>

<style scoped>
.sismos-recientes {
    display: flex;
    flex-direction: column;
    gap: var(--espacio-sm);
}

.sismos-estado {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: var(--espacio-sm);
    padding: var(--espacio-xl);
    color: var(--color-texto-secundario);
    font-size: 0.9rem;
}

.sismos-estado--error {
    background: var(--color-advertencia-claro);
    color: var(--color-advertencia-oscuro);
    border-radius: var(--radio-lg);
}

.sismos-spinner {
    width: 18px;
    height: 18px;
    border: 2px solid var(--color-borde);
    border-top-color: var(--color-acento);
    border-radius: 50%;
    animation: girar 0.8s linear infinite;
}

@keyframes girar {
    to { transform: rotate(360deg); }
}

.sismos-meta {
    display: flex;
    align-items: center;
    gap: 0.4rem;
    font-size: 0.75rem;
    color: var(--color-texto-secundario);
    font-weight: var(--font-medium);
    margin-bottom: var(--espacio-xs);
}

.sismos-meta__dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--color-acento);
    animation: pulse-dot 2s ease-in-out infinite;
}

@keyframes pulse-dot {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.4; }
}

.sismos-lista {
    display: flex;
    flex-direction: column;
    gap: 2px;
}

.sismo-item {
    display: flex;
    align-items: center;
    gap: var(--espacio-md);
    padding: var(--espacio-sm) var(--espacio-md);
    border-radius: var(--radio-md);
    text-decoration: none;
    color: var(--color-texto);
    transition: background var(--transicion-rapida);
}

.sismo-item:hover {
    background: var(--color-superficie);
}

.sismo-item__mag {
    font-family: var(--fuente-titulos);
    font-weight: var(--font-extrabold);
    font-size: 1.1rem;
    min-width: 40px;
    text-align: center;
    padding: 0.2rem 0.4rem;
    border-radius: var(--radio-sm);
    line-height: 1;
}

.sismo-item__mag--critico {
    color: var(--color-critico);
    background: var(--color-critico-claro);
}

.sismo-item__mag--advertencia {
    color: var(--color-advertencia-oscuro);
    background: var(--color-advertencia-claro);
}

.sismo-item__mag--normal {
    color: var(--color-acento);
    background: rgba(54, 173, 163, 0.12);
}

.sismo-item__mag--menor {
    color: var(--color-texto-secundario);
    background: var(--color-fondo);
}

.sismo-item__info {
    flex: 1;
    display: flex;
    flex-direction: column;
    min-width: 0;
    gap: 0.1rem;
}

.sismo-item__lugar {
    font-size: 0.9rem;
    font-weight: var(--font-medium);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

.sismo-item__tiempo {
    font-size: 0.75rem;
    color: var(--color-texto-secundario);
}

.sismo-item__flecha {
    flex-shrink: 0;
    color: var(--color-texto-secundario);
    opacity: 0;
    transition: opacity var(--transicion-rapida);
}

.sismo-item:hover .sismo-item__flecha {
    opacity: 1;
}
</style>
