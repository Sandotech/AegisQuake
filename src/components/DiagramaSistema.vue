<script setup>
const pasos = [
    {
        icono: "sensores",
        titulo: "Sensores",
        subtitulo: "DHT11, MQ-2, Llama, MPU6050",
        descripcion: "Leen el ambiente continuamente: temperatura, gas, fuego y vibración.",
        color: "#36ADA3",
    },
    {
        icono: "esp32",
        titulo: "ESP32-S3",
        subtitulo: "Procesamiento local",
        descripcion: "Analiza los datos sin internet. Calibra, clasifica y decide en milisegundos.",
        color: "#2F578A",
    },
    {
        icono: "conexion",
        titulo: "WebSocket",
        subtitulo: "En tiempo real",
        descripcion: "Transmite los datos a tu celular a 5Hz. Sin latencia, sin nube.",
        color: "#232F72",
    },
    {
        icono: "alerta",
        titulo: "Alerta",
        subtitulo: "Nivel de peligro",
        descripcion: "Clasifica la emergencia y te dice exactamente qué hacer.",
        color: "#121358",
    },
];
</script>

<template>
    <div class="diagrama">
        <template v-for="(paso, idx) in pasos" :key="paso.titulo">
            <div class="diagrama__paso">
                <div class="diagrama__icono" :style="{ background: paso.color }">
                    <!-- Sensores -->
                    <svg v-if="paso.icono === 'sensores'" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z"/>
                    </svg>
                    <!-- ESP32 -->
                    <svg v-else-if="paso.icono === 'esp32'" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <rect x="4" y="4" width="16" height="16" rx="2"/>
                        <rect x="9" y="9" width="6" height="6"/>
                        <path d="M15 2v2M9 2v2M15 20v2M9 20v2M2 15h2M2 9h2M20 15h2M20 9h2"/>
                    </svg>
                    <!-- Conexion -->
                    <svg v-else-if="paso.icono === 'conexion'" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M5 12.55a11 11 0 0 1 14.08 0M1.42 9a16 16 0 0 1 21.16 0M8.53 16.11a6 6 0 0 1 6.95 0M12 20h.01"/>
                    </svg>
                    <!-- Alerta -->
                    <svg v-else-if="paso.icono === 'alerta'" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
                        <line x1="12" y1="9" x2="12" y2="13"/>
                        <line x1="12" y1="17" x2="12.01" y2="17"/>
                    </svg>
                </div>
                <div class="diagrama__info">
                    <h4 class="diagrama__titulo">{{ paso.titulo }}</h4>
                    <span class="diagrama__subtitulo">{{ paso.subtitulo }}</span>
                    <p class="diagrama__desc">{{ paso.descripcion }}</p>
                </div>
            </div>
            <div v-if="idx < pasos.length - 1" class="diagrama__flecha" aria-hidden="true">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12"/>
                    <polyline points="12 5 19 12 12 19"/>
                </svg>
            </div>
        </template>
    </div>
</template>

<style scoped>
.diagrama {
    display: flex;
    align-items: flex-start;
}

.diagrama__paso {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: var(--espacio-sm);
}

.diagrama__icono {
    width: 56px;
    height: 56px;
    border-radius: var(--radio-lg);
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
}

.diagrama__info {
    display: flex;
    flex-direction: column;
    gap: 0.15rem;
}

.diagrama__titulo {
    font-family: var(--fuente-titulos);
    font-weight: var(--font-bold);
    font-size: 0.9rem;
    color: var(--color-texto);
    margin: 0;
}

.diagrama__subtitulo {
    font-size: 0.7rem;
    font-weight: var(--font-semibold);
    color: var(--color-acento);
    text-transform: uppercase;
    letter-spacing: 0.05em;
}

.diagrama__desc {
    font-size: 0.8rem;
    color: var(--color-texto-secundario);
    line-height: 1.4;
    margin: 0;
    max-width: 180px;
}

.diagrama__flecha {
    display: flex;
    align-items: center;
    justify-content: center;
    color: #6EE7DE;
    padding-top: 14px;
    flex-shrink: 0;
}

@media (max-width: 768px) {
    .diagrama {
        flex-direction: column;
        gap: var(--espacio-md);
    }

    .diagrama__paso {
        flex-direction: row;
        text-align: left;
        align-items: flex-start;
    }

    .diagrama__info {
        flex: 1;
    }

    .diagrama__desc {
        max-width: none;
    }

    .diagrama__flecha {
        padding-top: 0;
        transform: rotate(90deg);
        align-self: center;
        margin: calc(var(--espacio-md) * -0.5) 0;
    }
}
</style>
