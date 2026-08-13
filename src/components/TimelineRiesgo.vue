<script setup>
const eventos = [
    {
        fecha: "10 de agosto, 2026",
        magnitud: 7.4,
        lugar: "San José del Palmar, Colombia",
        descripcion: "Potente terremoto en el occidente de Colombia. Se sintió en Bogotá, Cali y varias ciudades del Caribe.",
        impacto: "Al menos 132 muertos y más de 500 heridos. Daños extensos en Risaralda, Valle del Cauca y Chocó.",
    },
    {
        fecha: "24 de junio, 2026",
        magnitud: 7.5,
        lugar: "La Guaira, Venezuela",
        descripcion: "Doble terremoto de magnitud 7.1 y 7.5 que sacudió la costa norte de Venezuela. El más devastador en la historia reciente del país.",
        impacto: "Más de 920 muertos y 3,000 heridos. La Guaira y Caracas sufrieron colapsos de edificios y deslaves.",
    },
    {
        fecha: "10 de junio, 2025",
        magnitud: 6.3,
        lugar: "Paratebueno, Colombia",
        descripcion: "Terremoto en el centro de Colombia. Sentido con fuerza en Bogotá y Cundinamarca.",
        impacto: "31 heridos. Daños estructurales en infraestructura local. Más de 1,300 réplicas registradas.",
    },
    {
        fecha: "28 de septiembre, 2022",
        magnitud: 7.6,
        lugar: "Islas Caimán",
        descripcion: "Terremoto sentido en el Caribe. Alertas de tsunami para costa venezolana.",
        impacto: "Sin víctimas significativas en Venezuela, pero generó alerta en toda la región.",
    },
    {
        fecha: "14 de agosto, 2021",
        magnitud: 7.2,
        lugar: "Sur de Haití",
        descripcion: "Destrucción masiva en el sur de Haití. Miles de víctimas fatales.",
        impacto: "2,248 muertos, 12,763 heridos. Recordatorio de la vulnerabilidad caribeña.",
    },
];

function magnitudClase(mag) {
    if (mag >= 7) return "magnitud-grave";
    if (mag >= 6) return "magnitud-fuerte";
    return "magnitud-moderada";
}
</script>

<template>
    <div class="timeline-riesgo">
        <div
            v-for="(evento, idx) in eventos"
            :key="idx"
            class="timeline-item"
        >
            <div class="timeline-item__linea">
                <div class="timeline-item__punto" :class="magnitudClase(evento.magnitud)"></div>
                <div v-if="idx < eventos.length - 1" class="timeline-item__conn"></div>
            </div>
            <div class="timeline-item__contenido">
                <div class="timeline-item__header">
                    <span class="timeline-item__mag" :class="magnitudClase(evento.magnitud)">
                        M{{ evento.magnitud }}
                    </span>
                    <span class="timeline-item__lugar">{{ evento.lugar }}</span>
                </div>
                <time class="timeline-item__fecha">{{ evento.fecha }}</time>
                <p class="timeline-item__desc">{{ evento.descripcion }}</p>
                <p class="timeline-item__impacto">{{ evento.impacto }}</p>
            </div>
        </div>
    </div>
</template>

<style scoped>
.timeline-riesgo {
    display: flex;
    flex-direction: column;
    gap: 0;
}

.timeline-item {
    display: flex;
    gap: var(--espacio-md);
}

.timeline-item__linea {
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 24px;
    flex-shrink: 0;
}

.timeline-item__punto {
    width: 14px;
    height: 14px;
    border-radius: 50%;
    flex-shrink: 0;
    border: 3px solid var(--color-borde);
    background: var(--color-fondo);
    z-index: 1;
    transition: all var(--transicion-rapida);
}

.timeline-item__punto.magnitud-grave {
    border-color: var(--color-critico);
    background: var(--color-critico);
    box-shadow: 0 0 0 4px rgba(229, 57, 53, 0.2);
}

.timeline-item__punto.magnitud-fuerte {
    border-color: var(--color-advertencia-oscuro);
    background: var(--color-advertencia-oscuro);
    box-shadow: 0 0 0 4px rgba(253, 216, 53, 0.2);
}

.timeline-item__punto.magnitud-moderada {
    border-color: var(--color-acento);
    background: var(--color-acento);
}

.timeline-item__conn {
    width: 2px;
    flex: 1;
    min-height: 24px;
    background: var(--color-borde);
}

.timeline-item__contenido {
    flex: 1;
    padding-bottom: var(--espacio-xl);
    min-width: 0;
}

.timeline-item:last-child .timeline-item__contenido {
    padding-bottom: 0;
}

.timeline-item__header {
    display: flex;
    align-items: center;
    gap: var(--espacio-sm);
    margin-bottom: 0.25rem;
    flex-wrap: wrap;
}

.timeline-item__mag {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-family: var(--fuente-titulos);
    font-weight: var(--font-extrabold);
    font-size: 0.85rem;
    padding: 0.15rem 0.5rem;
    border-radius: var(--radio-sm);
    color: white;
    line-height: 1;
}

.timeline-item__mag.magnitud-grave {
    background: var(--color-critico);
}

.timeline-item__mag.magnitud-fuerte {
    background: var(--color-advertencia-oscuro);
    color: #1a1a1a;
}

.timeline-item__mag.magnitud-moderada {
    background: var(--color-acento);
    color: #0a0c1e;
}

.timeline-item__lugar {
    font-weight: var(--font-bold);
    font-size: 0.95rem;
    color: var(--color-texto);
}

.timeline-item__fecha {
    display: block;
    font-size: 0.75rem;
    color: var(--color-texto-secundario);
    margin-bottom: 0.5rem;
    font-weight: var(--font-medium);
}

.timeline-item__desc {
    font-size: 0.9rem;
    color: var(--color-texto);
    line-height: 1.5;
    margin: 0 0 0.25rem;
}

.timeline-item__impacto {
    font-size: 0.8rem;
    color: var(--color-texto-secundario);
    line-height: 1.4;
    margin: 0;
    font-style: italic;
}

@media (max-width: 480px) {
    .timeline-item__lugar {
        font-size: 0.85rem;
    }
}
</style>
