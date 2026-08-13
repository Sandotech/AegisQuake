# AegisQuake - Plan de Transformacion

> De "proyecto sin alma" a "sistema de alerta temprana que puede salvar vidas"

---

## Contexto

Este proyecto nacio como respuesta al terremoto que impacto Venezuela. Es un sistema de deteccion temprana de desastres naturales basado en ESP32-S3 con sensores IoT, presentado en Expo Sucre 2026.

**El problema original:** El proyecto se sentia como una app generica de IoT. Sin contexto emocional, sin credibilidad, sin narrativa. Un profesional en la feria lo miraria y diria: "Ok, otro proyecto con sensores."

**El objetivo:** Transformarlo en algo que comunique, eduque y demuestre funcionalidad real.

---

## Arquitectura del Proyecto

```
AegisQuake/
├── src/
│   ├── components/          # 23 componentes Vue
│   │   ├── AppHeader.vue    # Navegacion sticky con brand AegisQuake
│   │   ├── AppFooter.vue    # Footer con links y emergencia 911
│   │   ├── BtnTema.vue      # Toggle dark/light
│   │   ├── FabEmergencia.vue # Boton flotante 911
│   │   ├── DisasterDetector.vue  # Landing page (narrativa sismica)
│   │   ├── TimelineRiesgo.vue    # Timeline de terremotos historicos
│   │   ├── SismosRecientes.vue   # Sismos USGS en vivo
│   │   ├── DiagramaSistema.vue   # Flowchart del sistema
│   │   ├── HeroCard.vue          # BannerReusable
│   │   ├── HeroMiniTarjeta.vue   # Mini card dentro de HeroCard
│   │   ├── GuiaCard.vue          # Guias de emergencia
│   │   ├── TarjetaAuxilio.vue    # Primeros auxilios
│   │   ├── ContactoCard.vue      # Contactos de emergencia
│   │   ├── ContadorProgreso.vue  # Anillo SVG de progreso
│   │   ├── CategoriaChecklist.vue # Categorias de la mochila 72h
│   │   ├── ChecklistItem.vue     # Item individual del checklist
│   │   ├── MedidorCircular.vue   # Gauge circular para sensores
│   │   ├── GraficaMini.vue       # Sparkline SVG
│   │   ├── OpcionCuestionario.vue # Opcion del quiz
│   │   ├── SemaforoResultado.vue # Semaforo de resultados
│   │   └── BotonReiniciar.vue    # Boton reiniciar quiz
│   ├── views/               # 5 vistas
│   │   ├── LandingExpoView.vue   # Wrapper de la landing
│   │   ├── VistaInicio.vue       # Quiz diagnostico
│   │   ├── VistaEmergencia.vue   # Centro de emergencia
│   │   ├── VistaDashboard.vue    # Dashboard ESP32 (con simulacion/real)
│   │   └── VistaPrincipal.vue    # Monitor serial (legacy/debug)
│   ├── composables/         # 7 composables
│   │   ├── useTema.js            # Dark/light mode
│   │   ├── useContactos.js       # Contactos personales (localStorage)
│   │   ├── useChecklist.js       # Mochila 72h (localStorage)
│   │   ├── useCuestionario.js    # Motor del quiz
│   │   ├── useResultados.js      # Clasificacion de resultados
│   │   ├── useMonitoreo.js       # Sensores + WebSocket + simulacion
│   │   └── useSismosReales.js    # Fetch USGS Earthquake API
│   ├── stores/              # 2 stores Pinia
│   ├── data/                # Datos estaticos
│   │   ├── preguntas.js          # 4 preguntas del quiz
│   │   └── datos_arduino_placeholder.json  # Datos base para simulacion
│   └── styles/              # Sistema de diseno
│       ├── variables.css     # Tokens de diseño
│       ├── base.css          # Tipografia + botones
│       ├── tema-oscuro.css   # Overrides dark/light
│       └── reset.css         # CSS reset
├── public/
│   └── favicon.svg          # Escudo con onda sismica
└── index.html               # Title: AegisQuake
```

---

## Estado Actual

### Completado

#### FASE 1: La narrativa (el alma)

| Archivo | Cambio |
|---|---|
| `index.html` | Title "AegisQuake \| Sistema de Alerta Temprana" |
| `public/favicon.svg` | Nuevo icono: escudo con onda sismica (navy->teal) |
| `AppHeader.vue` | Brand "AegisQuake", logo nuevo |
| `AppFooter.vue` | Brand "AegisQuake", "Expo Sucre 2026" |
| `DisasterDetector.vue` | Landing page completa reescrita |
| `TimelineRiesgo.vue` | **NUEVO** - Timeline de 5 terremotos historicos |
| `SismosRecientes.vue` | **NUEVO** - Sismos USGS en vivo |
| `DiagramaSistema.vue` | **NUEVO** - Flowchart del sistema |
| `useSismosReales.js` | **NUEVO** - Fetch USGS API cada 5 min |

**La landing page ahora cuenta esta historia:**
1. Hero: "En un terremoto tienes 10 segundos. Este sistema esta disenado para que los uses bien."
2. El problema: 3 estadisticas + timeline de terremotos reales
3. Sismos recientes: Datos USGS en vivo de la region
4. Como funciona: Flowchart visual
5. Sensores: 4 cards con amenaza real y umbrales cientificos
6. CTA: "Quieres saber si estas preparado?" -> quiz
7. Hardware: ESP32-S3 con contexto

#### FASE 2: Dashboard honesto

| Archivo | Cambio |
|---|---|
| `useMonitoreo.js` | WebSocket descomentado, `modoSimulacion`, `conectarESP32()` |
| `VistaDashboard.vue` | Banner "SIMULACION", boton conectar, status honesto |
| `VistaPrincipal.vue` | Renombrado a "Monitoreo Serial", nota aclaratoria |
| `router/index.js` | Titulos "AegisQuake", ruta `/monitoreo` eliminada |

**El dashboard ahora:**
- Dice "SIMULACION" cuando no hay ESP32 (no "En vivo")
- Tiene boton "Conectar ESP32" que activa WebSocket
- Muestra errores de conexion amigablemente
- Vuelve a simulacion si se pierde la conexion

---

### Pendiente

**NADA — Todas las fases completadas.**

#### FASE 3: Funcionalidad que impacta — COMPLETADA

**3.1 Quiz con plan personalizado**
- Archivo: `src/views/VistaInicio.vue`
- Cambio: Despues del resultado, generar "Plan de Preparacion Personal"
- Acciones priorizadas basadas en respuestas y ubicacion
- Boton "Compartir resultado" (generar imagen o link)

**3.2 Flashlight real** — IMPLEMENTADO Y LUEGO ELIMINADO (decision de diseno)
- Se implemento `navigator.mediaDevices.getUserMedia` con `torch: true` + fallback pantalla blanca
- Se elimino porque: todo telefono tiene linterna nativa mas rapida, el torch pedia permiso de camara (mala UX en emergencia) y solo funcionaba en Chrome/Android
- El boton no aportaba nada sobre la funcion nativa del telefono

**3.3 Vista "Acerca del terremoto"**
- Archivo nuevo: `src/views/VistaTerremoto.vue` (o seccion en landing)
- Contenido: Historia del terremoto que motivo el proyecto
- Timeline visual con imagenes/descripciones
- Por que decidimos hacer esto

**3.4 Router: agregar ruta `/terremoto`**
- Archivo: `src/router/index.js`
- Agregar la nueva vista

#### FASE 4: Pulido profesional

**4.1 Arquitectura visual** — COMPLETADO
- Componente: `src/components/ArquitecturaVisual.vue`
- Reescrito para usuario general: pipeline animado de 4 pasos (Detecta → Analiza → Alerta → Actúa) con líneas de flujo de datos animadas
- Simulación en vivo: sensores suben gradualmente hasta umbral crítico, alerta roja aparece, luego reset y repite
- 3 diferenciadores sin jerga: Sin internet, Privacidad primero, Umbrales científicos
- Detalles técnicos secundarios (ESP32, WebSocket, Vue 3, localStorage)
- Responsive: pipeline se apila verticalmente en móvil con líneas de flujo verticales

**4.2 Exportar resultados** — COMPLETADO
- Compartir resultado del quiz: navigator.share / portapapeles
- Checklist como imagen: canvas 2D → `mochila-72h-aegisquake.png` (sin dependencias)
- Guardar contactos: vCard `.vcf` descargable

**4.3 Error handling** — COMPLETADO
- ESP32 → simulación se reanuda + mensaje amigable
- USGS → datos de ejemplo etiquetados con banner
- localStorage → try/catch silencioso

#### FASE 5: Preparacion para la feria

**5.1 Modo presentacion** — NO APLICABLE
- El proyecto se accede via QR en dispositivos moviles, no en laptop proyectada
- El modo presentacion fue implementado y luego eliminado por decision de diseno

**5.2 Limpieza final** — COMPLETADO
- `css/responsive.css` eliminado
- SVGs placeholder eliminados (5 archivos)
- `BotonReiniciar.vue` eliminado (bug de instancia resuelto con eliminacion)
- `VistaPrincipal.vue` eliminada (huérfana)
- `usePresentacion.js` y `PanelPresentacion.vue` eliminados
- Imports sin usar removidos (AppHeader, AppFooter, FabEmergencia)
- Funciones muertas removidas (useCuestionario.saltar, useChecklist.offset/colorAnillo/circunferencia)
- CSS variables muertas removidas (--title-bg, --title-color, --sombra-xl)
- VistaTerremoto: CSS variables indefinidas corregidas
- AppFooter: link Diagnóstico corregido a /inicio
- Build pasa sin errores

---

## La API de USGS ( datos reales )

**Endpoint:**
```
GET https://earthquake.usgs.gov/fdsnws/event/1/query
  ?format=geojson
  &minlatitude=5
  &maxlatitude=15
  &minlongitude=-75
  &maxlongitude=-55
  &limit=15
  &orderby=time
```

**No necesita API key.** Es publica y gratuita.

**Respuesta:** JSON con `features[]`, cada uno con:
- `properties.mag` - Magnitud
- `properties.place` - Ubicacion
- `properties.time` - Timestamp
- `properties.url` - Link a USGS
- `geometry.coordinates` - [lon, lat, depth]

---

## Conexion del ESP32

### Protocolo: WebSocket

El ESP32 levanta un servidor WebSocket en el puerto 81 y transmite JSON cada 200ms.

**Formato de datos esperado:**
```json
{
  "dht": { "temperatura": 30.5, "humedad": 58.0 },
  "mq2": { "gas": 420 },
  "llama": { "detectada": true },
  "mpu6050": {
    "ax": 0.05, "ay": -0.12, "az": 9.81,
    "gx": 0.01, "gy": -0.02, "gz": 0.00
  }
}
```

### Pasos para conectar

1. Obtener la IP del ESP32 (la imprime en monitor serial)
2. Cambiar `IP_ESP32` en `src/composables/useMonitoreo.js`
3. Asegurarse de que ESP32 y PC/celular esten en la misma red
4. Abrir el Dashboard y clickear "Conectar ESP32"

### Codigo en `useMonitoreo.js`

```javascript
const IP_ESP32 = "ws://192.168.225.33:81"; // CAMBIAR A LA IP REAL

function conectarESP32() {
    socket = new WebSocket(IP_ESP32);
    socket.onopen = () => { conectado.value = true; modoSimulacion.value = false; };
    socket.onmessage = (e) => { aplicarDatos(JSON.parse(e.data)); };
    socket.onerror = () => { /* fallback a simulacion */ };
    socket.onclose = () => { modoSimulacion.value = true; };
}
```

---

## Sistema de Diseno

### Paleta de colores

| Token | Valor | Uso |
|---|---|---|
| `--color-principal` | `#121358` | Navy profundo, fondos de hero |
| `--color-secundario` | `#232F72` | Navy medio |
| `--color-terciario` | `#2F578A` | Steel blue |
| `--color-acento` | `#36ADA3` | Teal, acentos, CTAs |

### Fuentes

- **Principal:** DM Sans (400-800)
- **Titulos:** DM Sans 700-800

### Tema

- **Dark mode por defecto** (configurable)
- Tokens CSS para ambos temas en `tema-oscuro.css`

---

## Comandos Utiles

```bash
# Desarrollo
npm run dev

# Build producción
npm run build

# Preview producción
npm run preview

# Accesible en LAN (para mostrar en feria)
npm run serve
```

---

## Notas para la Feria

### Antes de presentar

1. Verificar que el build pase (`npm run build`)
2. Probar en Chrome (Web Serial API solo funciona ahi)
3. Tener el ESP32 configurado con la IP correcta
4. Verificar conexion WiFi del ESP32 y la laptop
5. Tener un plan B: si el ESP32 no conecta, la simulacion funciona sola

### Que demostrar

1. **Landing page:** Mostrar la narrativa, los sismos reales de USGS
2. **Quiz:** Hacer el diagnostico en vivo, mostrar el plan personalizado
3. **Centro de emergencia:** Mostrar guias, mochila 72h, primeros auxilios
4. **Dashboard:** Si hay ESP32, conectar en vivo. Si no, mostrar simulacion honesta
5. **Resiliencia:** Desconectar el ESP32 a mitad de demo y mostrar que la simulacion se reanuda sola

### Frases clave

- "No es un alarma mas. Es inteligente: calibra, confirma, clasifica."
- "El procesamiento es local. Sin internet. Tus datos nunca salen del navegador."
- "Basado en umbrales cientificos: OSHA, USGS Mercalli, datasheet MQ-2."
- "En un terremoto tienes 10 segundos. Este sistema te los da."

---

## Cronograma

| Dia | Fase | Estado |
|---|---|---|
| 1-2 | FASE 1 | ✅ Landing page narrativa, USGS API, icono, branding |
| 2-3 | FASE 2 | ✅ Dashboard honesto, WebSocket, indicadores |
| 3-5 | FASE 3 | ✅ Quiz mejorado, vista terremoto, linterna implementada y eliminada por decision de diseno |
| 5-6 | FASE 4 | ✅ Arquitectura visual, export PNG + vCard, error handling |
| 7 | FASE 5 | ✅ Modo presentacion, limpieza final, build limpio |
