<script setup>
import { computed, onMounted, onUnmounted } from "vue";
import { useMonitoreo } from "@/composables/useMonitoreo";
import MedidorCircular from "@/components/MedidorCircular.vue";
import GraficaMini from "@/components/GraficaMini.vue";

const {
    conectado,
    conectando,
    modoSimulacion,
    errorConexion,
    horaActualizacion,
    nivelGlobal,
    motivoAlerta,
    temperatura,
    humedad,
    gas,
    llamaConfirmada,
    gasCalibrado,
    ejes,
    magnitudVibracion,
    estadoTemperatura,
    estadoHumedad,
    estadoGas,
    estadoVibracion,
    porcTemp,
    porcHum,
    porcGas,
    porcSismo,
    historial,
    iniciar,
    detener,
    conectarESP32,
    desconectarESP32,
} = useMonitoreo();

onMounted(iniciar);
onUnmounted(detener);

const tituloSemaforo = computed(() => {
    if (nivelGlobal.value === "critico") return "ALERTA";
    if (nivelGlobal.value === "advertencia") return "ADVERTENCIA";
    return "NIVELES NORMALES";
});

const acel = computed(() => [
    { eje: "X", valor: ejes.value.ax },
    { eje: "Y", valor: ejes.value.ay },
    { eje: "Z", valor: ejes.value.az },
]);

const giro = computed(() => [
    { eje: "X", valor: ejes.value.gx },
    { eje: "Y", valor: ejes.value.gy },
    { eje: "Z", valor: ejes.value.gz },
]);

function barraDe(valor, maximo) {
    const pct = Math.min(100, (Math.abs(valor) / maximo) * 100);
    if (valor < 0) return { left: `calc(50% - ${pct}%)`, width: `${pct}%` };
    return { left: "50%", width: `${pct}%` };
}

const histTemperatura = computed(() => historial.value.map((h) => h.temperatura));
const histHumedad = computed(() => historial.value.map((h) => h.humedad));
const histGas = computed(() => historial.value.map((h) => h.gas));
const histVibracion = computed(() => historial.value.map((h) => h.vibracion));
</script>

<template>
    <div class="dashboard">
        <!-- Banner de simulación -->
        <div v-if="modoSimulacion" class="simulacion-banner">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="10"/>
                <line x1="12" y1="8" x2="12" y2="12"/>
                <line x1="12" y1="16" x2="12.01" y2="16"/>
            </svg>
            <div class="simulacion-banner__texto">
                <strong>MODO SIMULACIÓN</strong>
                <span>Los datos son generados artificialmente. Conecta el ESP32 para datos en tiempo real.</span>
            </div>
            <button
                class="simulacion-banner__btn"
                :disabled="conectando"
                @click="conectarESP32"
            >
                <svg v-if="!conectando" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M5 12.55a11 11 0 0 1 14.08 0M1.42 9a16 16 0 0 1 21.16 0M8.53 16.11a6 6 0 0 1 6.95 0M12 20h.01"/>
                </svg>
                <span v-if="conectando" class="simulacion-spinner"></span>
                {{ conectando ? "Conectando..." : "Conectar ESP32" }}
            </button>
        </div>

        <!-- Banner de error de conexión -->
        <div v-if="errorConexion && modoSimulacion" class="conexion-error">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="10"/>
                <line x1="15" y1="9" x2="9" y2="15"/>
                <line x1="9" y1="9" x2="15" y2="15"/>
            </svg>
            <span>{{ errorConexion }}</span>
        </div>

        <section class="hero">
            <div class="hero__contenido">
                <div class="hero__saludo">
                    <span class="hero__etiqueta">Panel de monitoreo</span>
                    <h1 class="hero__titulo">Monitoreo ESP32</h1>
                    <p class="hero__subtitulo">
                        Monitoreo en tiempo real de los sensores conectados al sistema.
                    </p>
                </div>

                <div class="hero__estado">
                    <div class="estado-card" :class="{ 'estado-card--vivo': !modoSimulacion }">
                        <span class="estado-card__etiqueta">Conexión</span>
                        <span
                            class="estado-card__valor"
                            :class="{ 'estado-card__valor--activo': !modoSimulacion }"
                        >
                            {{ modoSimulacion ? "Simulación" : "EN VIVO" }}
                        </span>
                        <span class="estado-card__hora">
                            Últ. dato {{ horaActualizacion }}
                        </span>
                    </div>
                    <button
                        v-if="!modoSimulacion"
                        class="desconectar-btn"
                        @click="desconectarESP32"
                    >
                        Desconectar
                    </button>
                </div>
            </div>
        </section>

        <section class="semaforo" :class="`semaforo--${nivelGlobal}`">
            <span class="semaforo__icono" aria-hidden="true">
                <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                >
                    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                    <path v-if="nivelGlobal === 'normal'" d="m9 12 2 2 4-4" />
                    <template v-else>
                        <path d="M12 8v4" />
                        <path d="M12 16h.01" />
                    </template>
                </svg>
            </span>
            <div class="semaforo__texto">
                <strong class="semaforo__titulo">{{ tituloSemaforo }}</strong>
                <span class="semaforo__detalle">{{ motivoAlerta }}</span>
            </div>
        </section>

        <section class="llama" :class="{ 'llama--activa': llamaConfirmada }">
            <span class="llama__icono" aria-hidden="true">
                <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                >
                    <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />
                </svg>
            </span>
            <div class="llama__texto">
                <strong>
                    {{
                        llamaConfirmada
                            ? "¡Fuego detectado!"
                            : "Sin detección de llama"
                    }}
                </strong>
                <span>
                    {{
                        llamaConfirmada
                            ? "Activa el protocolo de emergencia inmediatamente."
                            : "El sensor de llama no reporta incendios."
                    }}
                </span>
            </div>
        </section>

        <section class="medidores-grid">
            <MedidorCircular
                etiqueta="Temperatura"
                :valor="temperatura"
                unidad="°C"
                :porcentaje="porcTemp"
                :estado="estadoTemperatura"
            />
            <MedidorCircular
                etiqueta="Humedad"
                :valor="humedad"
                unidad="%"
                :porcentaje="porcHum"
                :estado="estadoHumedad"
            />
            <MedidorCircular
                etiqueta="Gas"
                :valor="gas"
                unidad="ppm"
                :porcentaje="porcGas"
                :estado="estadoGas"
            />
            <MedidorCircular
                etiqueta="Sismicidad"
                :valor="magnitudVibracion.toFixed(2)"
                :porcentaje="porcSismo"
                :estado="estadoVibracion"
            />
        </section>

        <p v-if="!gasCalibrado" class="calibracion-nota">
            Calibrando sensor de gas… ({{ gas }} en lectura base)
        </p>

        <section class="mpu-card">
            <div class="mpu-card__encabezado">
                <h2 class="seccion__titulo">MPU6050</h2>
                <p class="seccion__subtitulo">
                    Acelerómetro y giroscopio — actividad por eje del sensor.
                </p>
            </div>

            <div class="mpu-card__grupos">
                <div class="mpu-grupo">
                    <h3 class="mpu-grupo__titulo">
                        Acelerómetro <small>m/s²</small>
                    </h3>
                    <div v-for="eje in acel" :key="`a-${eje.eje}`" class="eje">
                        <span class="eje__etiqueta">{{ eje.eje }}</span>
                        <div class="eje__barra">
                            <div class="eje__relleno" :style="barraDe(eje.valor, 12)"></div>
                        </div>
                        <span class="eje__valor">{{ eje.valor.toFixed(2) }}</span>
                    </div>
                </div>

                <div class="mpu-grupo">
                    <h3 class="mpu-grupo__titulo">
                        Giroscopio <small>rad/s</small>
                    </h3>
                    <div v-for="eje in giro" :key="`g-${eje.eje}`" class="eje">
                        <span class="eje__etiqueta">{{ eje.eje }}</span>
                        <div class="eje__barra">
                            <div class="eje__relleno" :style="barraDe(eje.valor, 0.35)"></div>
                        </div>
                        <span class="eje__valor">{{ eje.valor.toFixed(2) }}</span>
                    </div>
                </div>
            </div>
        </section>

        <section class="seccion">
            <div class="seccion__encabezado">
                <h2 class="seccion__titulo">Tendencias</h2>
                <p class="seccion__subtitulo">
                    Últimas {{ historial.length }} lecturas del sistema.
                </p>
            </div>

            <div class="tendencias-grid">
                <div class="tendencia-card">
                    <div class="tendencia-card__encabezado">
                        <strong>Temperatura</strong>
                        <span>{{ temperatura }} °C</span>
                    </div>
                    <GraficaMini :datos="histTemperatura" :maximo="40" color="var(--color-principal)" />
                </div>

                <div class="tendencia-card">
                    <div class="tendencia-card__encabezado">
                        <strong>Humedad</strong>
                        <span>{{ humedad }}%</span>
                    </div>
                    <GraficaMini :datos="histHumedad" :maximo="100" color="var(--color-exito)" />
                </div>

                <div class="tendencia-card">
                    <div class="tendencia-card__encabezado">
                        <strong>Gas</strong>
                        <span>{{ gas }} ppm</span>
                    </div>
                    <GraficaMini :datos="histGas" :maximo="1024" color="var(--color-advertencia-oscuro)" />
                </div>

                <div class="tendencia-card">
                    <div class="tendencia-card__encabezado">
                        <strong>Vibración</strong>
                        <span>{{ magnitudVibracion.toFixed(2) }}</span>
                    </div>
                    <GraficaMini :datos="histVibracion" :maximo="4.0" color="var(--color-critico)" />
                </div>
            </div>
        </section>
    </div>
</template>

<style scoped>
.dashboard {
    max-width: 880px;
    margin: 0 auto;
    padding: var(--espacio-xl) var(--espacio-lg) var(--espacio-3xl);
}

/* ===== BANNER SIMULACIÓN ===== */
.simulacion-banner {
    display: flex;
    align-items: center;
    gap: var(--espacio-md);
    padding: var(--espacio-md) var(--espacio-lg);
    background: rgba(253, 216, 53, 0.1);
    border: 1px solid rgba(253, 216, 53, 0.3);
    border-radius: var(--radio-lg);
    margin-bottom: var(--espacio-xl);
    color: var(--color-advertencia-oscuro);
}

.simulacion-banner__texto {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 0.15rem;
}

.simulacion-banner__texto strong {
    font-size: 0.75rem;
    font-weight: var(--font-bold);
    letter-spacing: 0.05em;
}

.simulacion-banner__texto span {
    font-size: 0.8rem;
    color: var(--color-texto-secundario);
}

.simulacion-banner__btn {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    padding: 0.5rem 1rem;
    background: var(--color-acento);
    color: #0a0c1e;
    border: none;
    border-radius: var(--radio-md);
    font-weight: var(--font-bold);
    font-size: 0.8rem;
    cursor: pointer;
    transition: all var(--transicion-rapida);
    white-space: nowrap;
    font-family: var(--fuente-principal);
}

.simulacion-banner__btn:hover:not(:disabled) {
    background: #4dc4b9;
    transform: translateY(-1px);
}

.simulacion-banner__btn:disabled {
    opacity: 0.6;
    cursor: not-allowed;
}

.simulacion-spinner {
    width: 14px;
    height: 14px;
    border: 2px solid rgba(10, 12, 30, 0.2);
    border-top-color: #0a0c1e;
    border-radius: 50%;
    animation: girar 0.8s linear infinite;
}

@keyframes girar {
    to { transform: rotate(360deg); }
}

.conexion-error {
    display: flex;
    align-items: center;
    gap: var(--espacio-sm);
    padding: var(--espacio-sm) var(--espacio-md);
    background: var(--color-critico-claro);
    color: var(--color-critico-oscuro);
    border-radius: var(--radio-md);
    margin-bottom: var(--espacio-md);
    font-size: 0.85rem;
}

.desconectar-btn {
    padding: 0.4rem 0.8rem;
    background: rgba(255, 255, 255, 0.15);
    color: white;
    border: 1px solid rgba(255, 255, 255, 0.3);
    border-radius: var(--radio-md);
    font-size: 0.75rem;
    font-weight: var(--font-semibold);
    cursor: pointer;
    transition: all var(--transicion-rapida);
    font-family: var(--fuente-principal);
}

.desconectar-btn:hover {
    background: rgba(255, 255, 255, 0.25);
}

.estado-card--vivo {
    border-color: rgba(54, 173, 163, 0.3);
}

.hero {
    background: linear-gradient(135deg, #121358 0%, #232F72 50%, #2F578A 100%);
    border-radius: var(--radio-xl);
    padding: var(--espacio-2xl) var(--espacio-xl);
    color: white;
    margin-bottom: var(--espacio-xl);
    position: relative;
    overflow: hidden;
}

:global([data-theme="light"]) .hero {
    background: linear-gradient(135deg, #121358 0%, #232F72 100%);
}

.hero__contenido {
    position: relative;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: var(--espacio-xl);
}

.hero__saludo {
    flex: 1;
}

.hero__etiqueta {
    display: inline-block;
    font-size: 0.75rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    background: rgba(255, 255, 255, 0.2);
    padding: 0.25rem 0.75rem;
    border-radius: var(--radio-completo);
    margin-bottom: var(--espacio-md);
}

.hero__titulo {
    color: white;
    font-size: clamp(1.75rem, 4vw, 2.5rem);
    font-weight: 800;
    line-height: 1.1;
    margin: 0 0 var(--espacio-sm);
}

.hero__subtitulo {
    color: rgba(255, 255, 255, 0.85);
    font-size: 1rem;
    margin: 0;
    max-width: 480px;
}

.hero__estado {
    flex-shrink: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: var(--espacio-sm);
}

.estado-card {
    display: flex;
    flex-direction: column;
    align-items: center;
    background: rgba(255, 255, 255, 0.12);
    padding: var(--espacio-md) var(--espacio-lg);
    border-radius: var(--radio-xl);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
}

.estado-card__etiqueta {
    font-size: 0.7rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    opacity: 0.8;
    color: white;
}

.estado-card__valor {
    font-family: var(--fuente-titulos);
    font-size: 1.25rem;
    font-weight: 700;
    color: white;
}

    /* Light theme overrides to keep overlays readable */
    :global([data-theme="light"]) .desconectar-btn {
        background: rgba(10, 12, 30, 0.04);
        color: var(--color-texto);
        border-color: rgba(10, 12, 30, 0.06);
    }
    :global([data-theme="light"]) .hero__etiqueta {
        background: rgba(10, 12, 30, 0.04);
        color: var(--color-texto);
    }
    :global([data-theme="light"]) .hero__subtitulo {
        color: var(--color-texto-secundario);
    }
    :global([data-theme="light"]) .estado-card {
        background: rgba(10, 12, 30, 0.03);
        color: var(--color-texto);
        border: 1px solid rgba(10, 12, 30, 0.04);
    }
    :global([data-theme="light"]) .estado-card__etiqueta {
        color: var(--color-texto-secundario);
    }

.estado-card__valor--activo {
    color: #36ADA3;
}

.estado-card__hora {
    font-size: 0.75rem;
    opacity: 0.85;
    color: white;
    margin-top: 0.2rem;
}

.semaforo {
    display: flex;
    align-items: center;
    gap: var(--espacio-lg);
    border-radius: var(--radio-xl);
    padding: var(--espacio-lg) var(--espacio-xl);
    margin-bottom: var(--espacio-xl);
    border: 1px solid var(--color-borde);
    background: var(--color-superficie);
    box-shadow: var(--sombra-sm);
    transition: border-color var(--transicion-normal),
        box-shadow var(--transicion-normal);
}

.semaforo__icono {
    width: 52px;
    height: 52px;
    border-radius: var(--radio-lg);
    display: grid;
    place-items: center;
    background: rgba(54, 173, 163, 0.12);
    color: #36ADA3;
    flex-shrink: 0;
    transition: background var(--transicion-normal),
        color var(--transicion-normal), box-shadow var(--transicion-normal);
}

.semaforo__icono svg {
    width: 30px;
    height: 30px;
}

.semaforo--advertencia .semaforo__icono {
    background: var(--color-advertencia-claro);
    color: var(--color-advertencia-oscuro);
}

.semaforo--critico .semaforo__icono {
    background: var(--color-critico-claro);
    color: var(--color-critico-oscuro);
    box-shadow: 0 0 0 6px rgba(229, 57, 53, 0.15),
        0 6px 18px rgba(229, 57, 53, 0.35);
}

.semaforo__texto {
    display: flex;
    flex-direction: column;
    gap: 2px;
}

.semaforo__titulo {
    font-family: var(--fuente-titulos);
    font-size: 1.05rem;
    font-weight: 800;
    letter-spacing: 0.02em;
}

.semaforo__detalle {
    font-size: 0.85rem;
    font-weight: 500;
    color: var(--color-texto-secundario);
}

.semaforo--normal {
    border-color: #36ADA3;
}

.semaforo--normal .semaforo__titulo {
    color: #36ADA3;
}

.semaforo--advertencia {
    border-color: var(--color-advertencia);
}

.semaforo--advertencia .semaforo__titulo {
    color: var(--color-advertencia-oscuro);
}

.semaforo--critico {
    border-color: var(--color-critico);
}

.semaforo--critico .semaforo__titulo {
    color: var(--color-critico-oscuro);
}

:global([data-theme="dark"]) .semaforo--normal .semaforo__titulo {
    color: #36ADA3;
}

:global([data-theme="dark"]) .semaforo--advertencia .semaforo__titulo {
    color: #ffe082;
}

:global([data-theme="dark"]) .semaforo--critico .semaforo__titulo {
    color: #ef9a9a;
}

.medidores-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: var(--espacio-md);
    margin-bottom: var(--espacio-xl);
}

.calibracion-nota {
    margin: -0.5rem 0 var(--espacio-xl);
    font-size: 0.85rem;
    color: var(--color-texto-secundario);
}

.mpu-card {
    background: var(--color-superficie);
    border: 1px solid var(--color-borde);
    border-radius: var(--radio-xl);
    padding: var(--espacio-xl);
    box-shadow: var(--sombra-sm);
    margin-bottom: var(--espacio-xl);
}

.seccion__titulo {
    font-size: clamp(1.35rem, 3vw, 1.875rem);
    font-weight: 700;
    margin: 0 0 var(--espacio-sm);
    color: var(--color-texto);
}

.seccion__subtitulo {
    font-size: 1rem;
    color: var(--color-texto-secundario);
    margin: 0 0 var(--espacio-xl);
    max-width: 540px;
}

.mpu-card .seccion__subtitulo {
    margin-bottom: var(--espacio-lg);
}

.mpu-card__grupos {
    display: grid;
    grid-template-columns: 1fr;
    gap: var(--espacio-xl);
}

.mpu-grupo__titulo {
    font-size: 0.9rem;
    font-weight: 700;
    color: var(--color-texto);
    margin: 0 0 var(--espacio-md);
    text-transform: uppercase;
    letter-spacing: 0.05em;
}

.mpu-grupo__titulo small {
    font-weight: 500;
    color: var(--color-texto-secundario);
    text-transform: none;
}

.eje {
    display: grid;
    grid-template-columns: 24px 1fr 56px;
    align-items: center;
    gap: var(--espacio-sm);
    margin-bottom: var(--espacio-sm);
}

.eje__etiqueta {
    font-weight: 700;
    color: var(--color-texto-secundario);
    text-align: center;
}

.eje__barra {
    position: relative;
    height: 8px;
    background: var(--color-borde);
    border-radius: var(--radio-completo);
    overflow: hidden;
}

.eje__barra::after {
    content: "";
    position: absolute;
    left: 50%;
    top: 0;
    bottom: 0;
    width: 2px;
    background: rgba(0, 0, 0, 0.12);
}

.eje__relleno {
    position: absolute;
    top: 0;
    bottom: 0;
    background: linear-gradient(90deg, #2F578A, #36ADA3);
    border-radius: var(--radio-completo);
    transition: left var(--transicion-normal), width var(--transicion-normal);
}

.eje__valor {
    font-family: var(--fuente-titulos);
    font-weight: 700;
    font-size: 0.85rem;
    text-align: right;
    color: var(--color-texto);
}

.llama {
    display: flex;
    align-items: center;
    gap: var(--espacio-md);
    border-radius: var(--radio-xl);
    padding: var(--espacio-lg) var(--espacio-xl);
    background: var(--color-superficie);
    border: 1px solid var(--color-borde);
    color: var(--color-texto);
    margin-bottom: var(--espacio-xl);
    box-shadow: var(--sombra-sm);
    transition: border-color var(--transicion-normal),
        box-shadow var(--transicion-normal);
}

.llama--activa {
    border-color: var(--color-critico);
    box-shadow: 0 0 0 4px rgba(229, 57, 53, 0.1), var(--sombra-md);
}

.llama__icono {
    width: 52px;
    height: 52px;
    border-radius: var(--radio-lg);
    display: grid;
    place-items: center;
    background: rgba(54, 173, 163, 0.12);
    color: #36ADA3;
    flex-shrink: 0;
    transition: background var(--transicion-normal),
        color var(--transicion-normal);
}

.llama__icono svg {
    width: 28px;
    height: 28px;
}

.llama--activa .llama__icono {
    background: linear-gradient(135deg, #ff9800, var(--color-critico));
    color: #fff;
    box-shadow: 0 0 0 6px rgba(229, 57, 53, 0.15),
        0 6px 18px rgba(229, 57, 53, 0.35);
    animation: llama-fuego 0.8s ease-in-out infinite;
}

.llama__texto {
    display: flex;
    flex-direction: column;
    gap: 2px;
}

.llama__texto strong {
    font-family: var(--fuente-titulos);
    font-size: 1.05rem;
    font-weight: 800;
}

.llama__texto span {
    font-size: 0.85rem;
    font-weight: 500;
    color: var(--color-texto-secundario);
}

@keyframes llama-fuego {
    0%,
    100% {
        transform: scale(1) rotate(-3deg);
    }
    25% {
        transform: scale(1.07) rotate(2deg);
    }
    50% {
        transform: scale(0.96) rotate(-2deg);
    }
    75% {
        transform: scale(1.05) rotate(3deg);
    }
}

:global([data-theme="dark"]) .llama {
    border-color: rgba(255, 255, 255, 0.12);
}

:global([data-theme="dark"]) .llama--activa {
    border-color: var(--color-critico);
}

.tendencias-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: var(--espacio-md);
}

.tendencia-card {
    background: var(--color-superficie);
    border: 1px solid var(--color-borde);
    border-radius: var(--radio-xl);
    padding: var(--espacio-lg);
    box-shadow: var(--sombra-sm);
}

.tendencia-card__encabezado {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: var(--espacio-sm);
    margin-bottom: var(--espacio-sm);
}

.tendencia-card__encabezado strong {
    font-size: 0.9rem;
    font-weight: 700;
    color: var(--color-texto);
}

.tendencia-card__encabezado span {
    font-family: var(--fuente-titulos);
    font-weight: 700;
    font-size: 1rem;
    color: var(--color-texto);
}

@media (min-width: 640px) {
    .medidores-grid {
        grid-template-columns: 1fr 1fr;
    }

    .mpu-card__grupos {
        grid-template-columns: 1fr 1fr;
    }

    .tendencias-grid {
        grid-template-columns: 1fr 1fr;
    }
}

@media (min-width: 900px) {
    .medidores-grid {
        grid-template-columns: repeat(4, 1fr);
    }
}

@media (max-width: 640px) {
    .hero__contenido {
        flex-direction: column;
        text-align: center;
    }

    .hero__subtitulo {
        margin-left: auto;
        margin-right: auto;
    }
}
</style>
