<script setup>
import { ref, onMounted, onUnmounted } from "vue";

// ---- Pipeline steps ----
const pasos = [
    {
        numero: 1,
        titulo: "Detecta",
        descripcion: "4 sensores leen temperatura, gas, llama y vibración cada 0.2 segundos.",
        color: "#36ADA3",
        icono: "sensor",
    },
    {
        numero: 2,
        titulo: "Analiza",
        descripcion: "El dispositivo compara contra umbrales científicos de seguridad.",
        color: "#2F578A",
        icono: "analiza",
    },
    {
        numero: 3,
        titulo: "Alerta",
        descripcion: "Envía una alerta instantánea a tu celular con el nivel de peligro.",
        color: "#232F72",
        icono: "alerta",
    },
    {
        numero: 4,
        titulo: "Actúa",
        descripcion: "Te dice exactamente qué hacer: evacuar, cubrirte o llamar al 911.",
        color: "#121358",
        icono: "actua",
    },
];
// ---- Diferenciadores ----
const diferenciadores = [
    {
        titulo: "Sin internet",
        descripcion: "Procesa todo localmente. No necesitas WiFi para detectar peligro.",
    },
    {
        titulo: "Privacidad primero",
        descripcion: "Tus datos se quedan en tu dispositivo. Sin servidores, sin cuentas.",
    },
    {
        titulo: "Umbrales científicos",
        descripcion: "Basado en OSHA (temperatura), USGS Mercalli (vibración) y datasheet MQ-2 (gas).",
    },
];



// ---- Simulación en vivo ----
const tempsim = ref(28);
const gassim = ref(380);
const vibrSim = ref(0.02);
const faseSim = ref("normal"); // normal | subiendo | alerta
const alertaSim = ref("");
let intervalSim = null;
let timeoutReset = null;

function simularPaso() {
    if (faseSim.value === "normal") {
        // Subir valores lentamente
        tempsim.value = Math.round((tempsim.value + 0.8 + Math.random() * 0.5) * 10) / 10;
        gassim.value = Math.round(gassim.value + 12 + Math.random() * 8);
        vibrSim.value = Math.round((vibrSim.value + Math.random() * 0.03) * 100) / 100;

        if (tempsim.value >= 42 || gassim.value >= 580) {
            faseSim.value = "subiendo";
        }
    } else if (faseSim.value === "subiendo") {
        tempsim.value = Math.round((tempsim.value + 1.2) * 10) / 10;
        gassim.value = Math.round(gassim.value + 20);
        vibrSim.value = Math.round((vibrSim.value + 0.08) * 100) / 100;

        if (tempsim.value >= 44 || gassim.value >= 650) {
            faseSim.value = "alerta";
            alertaSim.value = gassim.value >= 650
                ? "Nivel de gas peligroso — Riesgo de incendio"
                : "Temperatura crítica — Posible incendio cercano";

            timeoutReset = setTimeout(() => {
                resetSim();
            }, 3500);
        }
    }
}

function resetSim() {
    faseSim.value = "normal";
    alertaSim.value = "";
    tempsim.value = 28;
    gassim.value = 380;
    vibrSim.value = 0.02;
}

function estadoSensor(valor, umbralA, umbralC) {
    if (valor >= umbralC) return "critico";
    if (valor >= umbralA) return "advertencia";
    return "normal";
}

onMounted(() => {
    intervalSim = setInterval(simularPaso, 1200);
});

onUnmounted(() => {
    if (intervalSim) clearInterval(intervalSim);
    if (timeoutReset) clearTimeout(timeoutReset);
});
</script>

<template>
    <div class="arquitectura">
        <!-- PIPELINE ANIMADO -->
        <div class="pipeline">
            <div v-for="paso in pasos" :key="paso.numero" class="pipeline__paso">
                <div class="pipeline__icono" :style="{ background: paso.color }">
                    <svg v-if="paso.icono === 'sensor'" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z"/>
                    </svg>
                    <svg v-else-if="paso.icono === 'analiza'" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <circle cx="12" cy="12" r="10"/>
                        <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/>
                        <line x1="12" y1="17" x2="12.01" y2="17"/>
                    </svg>
                    <svg v-else-if="paso.icono === 'alerta'" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
                        <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
                    </svg>
                    <svg v-else-if="paso.icono === 'actua'" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
                    </svg>
                </div>
                <div class="pipeline__info">
                    <h4 class="pipeline__titulo">{{ paso.titulo }}</h4>
                    <p class="pipeline__desc">{{ paso.descripcion }}</p>
                </div>
                <div v-if="paso.numero < 4" class="pipeline__linea" aria-hidden="true">
                    <span class="pipeline__linea-inner"></span>
                </div>
            </div>
        </div>

        <!-- SIMULACIÓN EN VIVO -->
        <div class="simulacion">
            <div class="simulacion__header">
                <span class="simulacion__badge">
                    <span class="simulacion__dot" :class="`simulacion__dot--${faseSim}`"></span>
                    EN VIVO
                </span>
                <span class="simulacion__titulo">Así reacciona el sistema</span>
            </div>

            <div class="simulacion__panel" :class="{ 'simulacion__panel--alerta': faseSim === 'alerta' }">
                <div class="simulacion__sensores">
                    <div class="sim-sensor">
                        <span class="sim-sensor__label">Temperatura</span>
                        <span class="sim-sensor__valor" :class="`sim-sensor__valor--${estadoSensor(tempsim, 38, 42)}`">
                            {{ tempsim.toFixed(1) }}°C
                        </span>
                        <div class="sim-sensor__barra">
                            <div
                                class="sim-sensor__relleno"
                                :class="`sim-sensor__relleno--${estadoSensor(tempsim, 38, 42)}`"
                                :style="{ width: Math.min(100, (tempsim / 50) * 100) + '%' }"
                            ></div>
                        </div>
                    </div>
                    <div class="sim-sensor">
                        <span class="sim-sensor__label">Gas (MQ-2)</span>
                        <span class="sim-sensor__valor" :class="`sim-sensor__valor--${estadoSensor(gassim, 500, 620)}`">
                            {{ gassim }}
                        </span>
                        <div class="sim-sensor__barra">
                            <div
                                class="sim-sensor__relleno"
                                :class="`sim-sensor__relleno--${estadoSensor(gassim, 500, 620)}`"
                                :style="{ width: Math.min(100, (gassim / 1024) * 100) + '%' }"
                            ></div>
                        </div>
                    </div>
                    <div class="sim-sensor">
                        <span class="sim-sensor__label">Vibración</span>
                        <span class="sim-sensor__valor" :class="`sim-sensor__valor--${estadoSensor(vibrSim * 10, 3, 10)}`">
                            {{ vibrSim.toFixed(2) }} m/s²
                        </span>
                        <div class="sim-sensor__barra">
                            <div
                                class="sim-sensor__relleno"
                                :class="`sim-sensor__relleno--${estadoSensor(vibrSim * 10, 3, 10)}`"
                                :style="{ width: Math.min(100, (vibrSim / 1.5) * 100) + '%' }"
                            ></div>
                        </div>
                    </div>
                </div>

                <div v-if="faseSim === 'alerta'" class="simulacion__alerta">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
                        <line x1="12" y1="9" x2="12" y2="13"/>
                        <line x1="12" y1="17" x2="12.01" y2="17"/>
                    </svg>
                    <span>{{ alertaSim }}</span>
                </div>

                <div v-else class="simulacion__normal">
                    Todos los sensores en nivel normal
                </div>
            </div>
        </div>

        <!-- DIFERENCIADORES -->
        <div class="arq-diferenciadores">
            <div v-for="d in diferenciadores" :key="d.titulo" class="arq-dif">
                <h4 class="arq-dif__titulo">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                        <polyline points="20 6 9 17 4 12"/>
                    </svg>
                    {{ d.titulo }}
                </h4>
                <p class="arq-dif__desc">{{ d.descripcion }}</p>
            </div>
        </div>


    </div>
</template>

<style scoped>
.arquitectura {
    display: flex;
    flex-direction: column;
    gap: var(--espacio-xl);
}

/* ==============================
   PIPELINE ANIMADO
   ============================== */
.pipeline {
    display: flex;
    align-items: flex-start;
    gap: 0;
    position: relative;
}

.pipeline__paso {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: var(--espacio-sm);
    flex: 1;
    position: relative;
    z-index: 1;
}

.pipeline__icono {
    width: 52px;
    height: 52px;
    border-radius: var(--radio-lg);
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    animation: icono-pulso 3s ease-in-out infinite;
    box-shadow: 0 0 0 0 rgba(54, 173, 163, 0.3);
}

.pipeline__paso:nth-child(1) .pipeline__icono { animation-delay: 0s; }
.pipeline__paso:nth-child(2) .pipeline__icono { animation-delay: 0.4s; }
.pipeline__paso:nth-child(3) .pipeline__icono { animation-delay: 0.8s; }
.pipeline__paso:nth-child(4) .pipeline__icono { animation-delay: 1.2s; }

@keyframes icono-pulso {
    0%, 100% { box-shadow: 0 0 0 0 rgba(54, 173, 163, 0.3); }
    50% { box-shadow: 0 0 0 8px rgba(54, 173, 163, 0); }
}

.pipeline__info {
    display: flex;
    flex-direction: column;
    gap: 2px;
}

.pipeline__titulo {
    font-family: var(--fuente-titulos);
    font-weight: 700;
    font-size: 0.9rem;
    color: var(--color-texto);
    margin: 0;
}

.pipeline__desc {
    font-size: 0.78rem;
    color: var(--color-texto-secundario);
    line-height: 1.4;
    margin: 0;
    max-width: 170px;
}

/* Línea conectora animada */
.pipeline__linea {
    position: absolute;
    top: 26px;
    left: calc(50% + 30px);
    right: calc(-50% + 30px);
    height: 2px;
    z-index: 0;
}

.pipeline__linea-inner {
    display: block;
    width: 100%;
    height: 100%;
    background: repeating-linear-gradient(
        90deg,
        var(--color-acento) 0 8px,
        transparent 8px 16px
    );
    background-size: 16px 2px;
    animation: flujo-datos 0.8s linear infinite;
    opacity: 0.6;
}

@keyframes flujo-datos {
    from { background-position: 0 0; }
    to { background-position: 16px 0; }
}

/* ==============================
   SIMULACIÓN EN VIVO
   ============================== */
.simulacion {
    background: var(--color-superficie);
    border: 1px solid var(--color-borde);
    border-radius: var(--radio-xl);
    overflow: hidden;
}

.simulacion__header {
    display: flex;
    align-items: center;
    gap: var(--espacio-md);
    padding: var(--espacio-md) var(--espacio-lg);
    border-bottom: 1px solid var(--color-borde);
}

.simulacion__badge {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    font-size: 0.65rem;
    font-weight: 700;
    letter-spacing: 0.05em;
    color: var(--color-acento);
    white-space: nowrap;
}

.simulacion__dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--color-acento);
    animation: dot-pulso 1.5s ease-in-out infinite;
}

.simulacion__dot--alerta {
    background: var(--color-critico);
    animation: dot-alerta 0.5s ease-in-out infinite;
}

@keyframes dot-pulso {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.4; }
}

@keyframes dot-alerta {
    0%, 100% { opacity: 1; transform: scale(1); }
    50% { opacity: 0.6; transform: scale(1.4); }
}

.simulacion__titulo {
    font-size: 0.8rem;
    color: var(--color-texto-secundario);
}

.simulacion__panel {
    padding: var(--espacio-lg);
    transition: background 0.3s ease;
}

.simulacion__panel--alerta {
    background: rgba(229, 57, 53, 0.06);
}

.simulacion__sensores {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: var(--espacio-md);
}

.sim-sensor {
    display: flex;
    flex-direction: column;
    gap: 4px;
}

.sim-sensor__label {
    font-size: 0.7rem;
    font-weight: 600;
    color: var(--color-texto-secundario);
    text-transform: uppercase;
    letter-spacing: 0.03em;
}

.sim-sensor__valor {
    font-family: var(--fuente-titulos);
    font-weight: 700;
    font-size: 1.1rem;
    transition: color 0.3s ease;
}

.sim-sensor__valor--normal { color: var(--color-acento); }
.sim-sensor__valor--advertencia { color: var(--color-advertencia-oscuro); }
.sim-sensor__valor--critico { color: var(--color-critico); }

.sim-sensor__barra {
    height: 4px;
    background: var(--color-borde);
    border-radius: var(--radio-completo);
    overflow: hidden;
}

.sim-sensor__relleno {
    height: 100%;
    border-radius: var(--radio-completo);
    transition: width 0.4s ease, background 0.3s ease;
}

.sim-sensor__relleno--normal { background: var(--color-acento); }
.sim-sensor__relleno--advertencia { background: var(--color-advertencia-oscuro); }
.sim-sensor__relleno--critico { background: var(--color-critico); }

.simulacion__alerta {
    display: flex;
    align-items: center;
    gap: var(--espacio-sm);
    margin-top: var(--espacio-md);
    padding: var(--espacio-sm) var(--espacio-md);
    background: rgba(229, 57, 53, 0.12);
    border: 1px solid rgba(229, 57, 53, 0.3);
    border-radius: var(--radio-md);
    color: var(--color-critico);
    font-size: 0.85rem;
    font-weight: 600;
    animation: alerta-flash 0.6s ease;
}

@keyframes alerta-flash {
    0% { opacity: 0; transform: translateY(4px); }
    100% { opacity: 1; transform: translateY(0); }
}

.simulacion__normal {
    margin-top: var(--espacio-md);
    padding: var(--espacio-sm) var(--espacio-md);
    background: rgba(54, 173, 163, 0.08);
    border: 1px solid rgba(54, 173, 163, 0.2);
    border-radius: var(--radio-md);
    color: var(--color-acento);
    font-size: 0.8rem;
    font-weight: 500;
    text-align: center;
}

/* ==============================
   DIFERENCIADORES
   ============================== */
.arq-diferenciadores {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: var(--espacio-md);
}

.arq-dif {
    background: var(--color-superficie);
    border: 1px solid var(--color-borde);
    border-radius: var(--radio-lg);
    padding: var(--espacio-lg);
}

.arq-dif__titulo {
    display: flex;
    align-items: center;
    gap: var(--espacio-sm);
    font-size: 0.85rem;
    font-weight: 700;
    color: var(--color-texto);
    margin: 0 0 var(--espacio-sm);
}

.arq-dif__titulo svg {
    color: var(--color-acento);
    flex-shrink: 0;
}

.arq-dif__desc {
    font-size: 0.8rem;
    color: var(--color-texto-secundario);
    line-height: 1.5;
    margin: 0;
}

/* ==============================
   RESPONSIVE
   ============================== */
@media (max-width: 768px) {
    .pipeline {
        flex-direction: column;
        gap: var(--espacio-lg);
    }

    .pipeline__paso {
        flex-direction: row;
        text-align: left;
        align-items: flex-start;
    }

    .pipeline__info {
        flex: 1;
    }

    .pipeline__desc {
        max-width: none;
    }

    .pipeline__linea {
        top: auto;
        left: 26px;
        right: auto;
        bottom: calc(-1 * var(--espacio-lg));
        width: 2px;
        height: var(--espacio-lg);
    }

    .pipeline__linea-inner {
        background: repeating-linear-gradient(
            180deg,
            var(--color-acento) 0 8px,
            transparent 8px 16px
        );
        background-size: 2px 16px;
        animation: flujo-datos-vertical 0.8s linear infinite;
    }

    @keyframes flujo-datos-vertical {
        from { background-position: 0 0; }
        to { background-position: 0 16px; }
    }

    .pipeline__paso:last-child .pipeline__linea {
        display: none;
    }
}

@media (max-width: 640px) {
    .simulacion__sensores {
        grid-template-columns: 1fr;
        gap: var(--espacio-sm);
    }

    .arq-diferenciadores {
        grid-template-columns: 1fr;
    }
}
</style>
