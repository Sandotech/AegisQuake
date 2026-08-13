import { ref } from "vue";

const sismos = ref([]);
const cargando = ref(false);
const error = ref(null);
const usandoEjemplos = ref(false);
const ultimaActualizacion = ref(null);
let intervalo = null;

const API_BASE = "https://earthquake.usgs.gov/fdsnws/event/1/query";
const PARAMS = {
    format: "geojson",
    minlatitude: 5,
    maxlatitude: 15,
    minlongitude: -75,
    maxlongitude: -55,
    limit: 15,
    orderby: "time",
};

function formatearTiempo(timestamp) {
    const ahora = Date.now();
    const diff = ahora - timestamp;
    const minutos = Math.floor(diff / 60000);
    const horas = Math.floor(diff / 3600000);
    const dias = Math.floor(diff / 86400000);

    if (minutos < 1) return "Hace unos segundos";
    if (minutos < 60) return `Hace ${minutos} min`;
    if (horas < 24) return `Hace ${horas}h`;
    if (dias < 7) return `Hace ${dias}d`;
    return new Date(timestamp).toLocaleDateString("es-VE", { day: "numeric", month: "short" });
}

function traducirLugar(place) {
    if (!place) return "Ubicación desconocida";
    return place
        .replace(/\bof\b/gi, "de")
        .replace(/\bN\b(?=\s|$)/g, "N")
        .replace(/\bS\b(?=\s|$)/g, "S")
        .replace(/\bE\b(?=\s|$)/g, "E")
        .replace(/\bW\b/g, "O")
        .replace(/\bNE\b/g, "NE")
        .replace(/\bNW\b/g, "NO")
        .replace(/\bSE\b/g, "SE")
        .replace(/\bSW\b/g, "SO");
}

function clasificarMagnitud(mag) {
    if (mag >= 7) return { nivel: "critico", color: "var(--color-critico)", label: "Fuerte" };
    if (mag >= 5) return { nivel: "advertencia", color: "var(--color-advertencia-oscuro)", label: "Moderado" };
    if (mag >= 3) return { nivel: "normal", color: "var(--color-acento)", label: "Leve" };
    return { nivel: "menor", color: "var(--color-texto-secundario)", label: "Menor" };
}

async function obtenerSismos() {
    cargando.value = true;
    error.value = null;

    try {
        const query = new URLSearchParams(PARAMS).toString();
        const respuesta = await fetch(`${API_BASE}?${query}`);

        if (!respuesta.ok) throw new Error(`HTTP ${respuesta.status}`);

        const datos = await respuesta.json();
        sismos.value = datos.features.map((f) => ({
            id: f.id,
            magnitud: f.properties.mag,
            lugar: traducirLugar(f.properties.place),
            tiempo: f.properties.time,
            tiempoRelativo: formatearTiempo(f.properties.time),
            url: f.properties.url,
            coordenadas: f.geometry.coordinates,
            ...clasificarMagnitud(f.properties.mag),
        }));

        ultimaActualizacion.value = Date.now();
        usandoEjemplos.value = false;
    } catch (e) {
        console.warn("USGS API no disponible, usando datos de ejemplo:", e.message);
        error.value = e.message;
        if (sismos.value.length === 0) {
            sismos.value = datosEjemplo();
            usandoEjemplos.value = true;
        }
    } finally {
        cargando.value = false;
    }
}

function datosEjemplo() {
    const ahora = Date.now();
    return [
        { id: "ej1", magnitud: 4.2, lugar: "25 km NE de Guanare, Portuguesa", tiempo: ahora - 3600000, tiempoRelativo: "Hace 1h", url: "#", coordenadas: [-70.0, 9.3], ...clasificarMagnitud(4.2) },
        { id: "ej2", magnitud: 3.8, lugar: "40 km S de Barquisimeto, Lara", tiempo: ahora - 7200000, tiempoRelativo: "Hace 2h", url: "#", coordenadas: [-69.3, 9.8], ...clasificarMagnitud(3.8) },
        { id: "ej3", magnitud: 5.1, lugar: "60 km NE de Caracas, Distrito Capital", tiempo: ahora - 14400000, tiempoRelativo: "Hace 4h", url: "#", coordenadas: [-66.8, 10.6], ...clasificarMagnitud(5.1) },
        { id: "ej4", magnitud: 2.9, lugar: "15 km W de Merida, Merida", tiempo: ahora - 21600000, tiempoRelativo: "Hace 6h", url: "#", coordenadas: [-71.0, 8.6], ...clasificarMagnitud(2.9) },
        { id: "ej5", magnitud: 3.5, lugar: "30 km SE de San Cristobal, Tachira", tiempo: ahora - 36000000, tiempoRelativo: "Hace 10h", url: "#", coordenadas: [-72.1, 7.7], ...clasificarMagnitud(3.5) },
    ];
}

function iniciar() {
    obtenerSismos();
    intervalo = setInterval(obtenerSismos, 5 * 60 * 1000);
}

function detener() {
    if (intervalo) {
        clearInterval(intervalo);
        intervalo = null;
    }
}

export function useSismosReales() {
    return {
        sismos,
        cargando,
        error,
        usandoEjemplos,
        ultimaActualizacion,
        iniciar,
        detener,
        obtenerSismos,
    };
}
