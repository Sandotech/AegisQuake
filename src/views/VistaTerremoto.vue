<script setup>
import { useRouter } from "vue-router";

const router = useRouter();
</script>

<template>
    <div class="terremoto-vista">
        <section class="seccion-hero terremoto-hero">
            <div class="hero-contenido">
                <div class="hero-icono hero-icono--alerta">
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                        <line x1="12" y1="9" x2="12" y2="13" />
                        <line x1="12" y1="17" x2="12.01" y2="17" />
                    </svg>
                </div>
                <h1 class="hero-titulo">El Terremoto que lo Cambió Todo</h1>
                <p class="hero-subtitulo">
                    Expo Sucre 2026 — Conoce la historia detrás de AegisQuake
                </p>
            </div>
        </section>

        <section class="seccion terremoto-contenido">
            <div class="tarjeta-narrativa">
                <div class="narrativa-cronologia">
                    <div class="cronologia-item">
                        <div class="cronologia-marcador">
                            <div class="marcador-punto marcador-punto--rojo"></div>
                            <div class="marcador-linea"></div>
                        </div>
                        <div class="cronologia-texto">
                            <h3>El día que todo cambió</h3>
                            <p>
                                Un terremoto devastador sacudió la región. En cuestión de segundos, lo que parecía ser un día normal se convirtió en una pesadilla. Edificios enteros temblaron, calles se agrietaron y miles de personas salieron a las calles asustadas.
                            </p>
                        </div>
                    </div>

                    <div class="cronologia-item">
                        <div class="cronologia-marcador">
                            <div class="marcador-punto marcador-punto--amarillo"></div>
                            <div class="marcador-linea"></div>
                        </div>
                        <div class="cronologia-texto">
                            <h3>El problema: nadie estaba preparado</h3>
                            <p>
                                La mayoría de personas no sabían qué hacer durante un sismo. Salían corriendo sin rumbo, causando más caos. No existía un plan familiar, no había kits de emergencia, y los puntos de encuentro eran desconocidos para la mayoría de habitantes.
                            </p>
                        </div>
                    </div>

                    <div class="cronologia-item">
                        <div class="cronologia-marcador">
                            <div class="marcador-punto marcador-punto--verde"></div>
                        </div>
                        <div class="cronologia-texto">
                            <h3>La respuesta: preparación</h3>
                            <p>
                                De esta tragedia nace AegisQuake: una herramienta que pone la preparación al alcance de todos. Porque la tecnología, bien aplicada, puede salvar vidas. No se trata de predecir terremotos, sino de estar listos cuando lleguen.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <div class="tarjeta-datos">
                <h3 class="datos-titulo">Datos que importan</h3>
                <div class="datos-grid">
                    <div class="dato-item">
                        <span class="dato-numero">500+</span>
                        <span class="dato-descripcion">Terremotos destructivos en la última década</span>
                    </div>
                    <div class="dato-item">
                        <span class="dato-numero">60%</span>
                        <span class="dato-descripcion">De víctimas fallecidas por caída de objetos</span>
                    </div>
                    <div class="dato-item">
                        <span class="dato-numero">72h</span>
                        <span class="dato-descripcion">Tiempo crítico hasta llegar ayuda oficial</span>
                    </div>
                    <div class="dato-item">
                        <span class="dato-numero">80%</span>
                        <span class="dato-descripcion">De emergencias se pueden mitigar con preparación</span>
                    </div>
                </div>
            </div>

            <div class="tarjeta-cta">
                <p class="cta-texto">
                    La preparación no es un lujo, es una necesidad. El 19 de septiembre de 2017, México sufrió dos terremotos devastadores. La diferencia entre sobrevivir y no hacerlo, a menudo fue una sola cosa: estar preparado.
                </p>
                <div class="cta-acciones">
                    <router-link to="/inicio" class="boton boton-principal">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M9 18l6-6-6-6" />
                        </svg>
                        Hacer mi diagnóstico
                    </router-link>
                    <router-link to="/emergencia" class="boton boton-secundario">
                        Ver guías de emergencia
                    </router-link>
                </div>
            </div>
        </section>
    </div>
</template>

<style scoped>
.terremoto-vista {
    max-width: 720px;
    margin: 0 auto;
    padding: var(--espacio-xl) var(--espacio-lg) var(--espacio-3xl);
}

.terremoto-hero {
    text-align: center;
    padding: var(--espacio-2xl) 0;
}

.hero-icono--alerta {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 80px;
    height: 80px;
    border-radius: var(--radio-xl);
    background: rgba(245, 158, 11, 0.12);
    color: #f59e0b;
    margin-bottom: var(--espacio-lg);
    animation: pulso 2s ease-in-out infinite;
}

@keyframes pulso {
    0%, 100% { transform: scale(1); opacity: 1; }
    50% { transform: scale(1.05); opacity: 0.8; }
}

.hero-titulo {
    font-size: 1.75rem;
    font-weight: 700;
    color: var(--color-texto);
    margin-bottom: var(--espacio-sm);
    line-height: 1.3;
}

.hero-subtitulo {
    color: var(--color-texto-secundario);
    font-size: 0.88rem;
}

.tarjeta-narrativa,
.tarjeta-datos,
.tarjeta-cta {
    background: var(--color-superficie);
    border-radius: var(--radio-xl);
    box-shadow: var(--sombra-md);
    padding: var(--espacio-xl);
    margin-bottom: var(--espacio-lg);
}

.narrativa-cronologia {
    display: flex;
    flex-direction: column;
    gap: var(--espacio-xl);
}

.cronologia-item {
    display: flex;
    gap: var(--espacio-lg);
}

.cronologia-marcador {
    display: flex;
    flex-direction: column;
    align-items: center;
    flex-shrink: 0;
}

.marcador-punto {
    width: 14px;
    height: 14px;
    border-radius: var(--radio-completo);
    flex-shrink: 0;
}

.marcador-punto--rojo { background: #ef4444; }
.marcador-punto--amarillo { background: #f59e0b; }
.marcador-punto--verde { background: #22c55e; }

.marcador-linea {
    width: 2px;
    flex: 1;
    background: var(--color-borde);
    margin-top: 4px;
}

.cronologia-texto h3 {
    font-size: 0.88rem;
    font-weight: 600;
    color: var(--color-texto);
    margin-bottom: var(--espacio-xs);
}

.cronologia-texto p {
    font-size: 0.88rem;
    color: var(--color-texto-secundario);
    line-height: 1.6;
    margin: 0;
}

.datos-titulo {
    font-size: 0.88rem;
    font-weight: 600;
    color: var(--color-texto);
    margin-bottom: var(--espacio-lg);
    text-align: center;
}

.datos-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: var(--espacio-md);
}

.dato-item {
    text-align: center;
    padding: var(--espacio-md);
    background: var(--color-fondo);
    border-radius: var(--radio-lg);
}

.dato-numero {
    display: block;
    font-size: 1.5rem;
    font-weight: 700;
    color: #36ADA3;
    margin-bottom: var(--espacio-xs);
}

.dato-descripcion {
    font-size: 0.75rem;
    color: var(--color-texto-secundario);
    line-height: 1.4;
}

.cta-texto {
    font-size: 0.88rem;
    color: var(--color-texto-secundario);
    line-height: 1.7;
    text-align: center;
    margin-bottom: var(--espacio-xl);
}

.cta-acciones {
    display: flex;
    gap: var(--espacio-md);
    justify-content: center;
    flex-wrap: wrap;
}
</style>
