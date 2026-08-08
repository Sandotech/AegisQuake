<template>
  <div class="landing">
    <!-- Status Bar -->
    <div class="status-bar">
      <div class="status-bar__interior">
        <span class="status-bar__dot"></span>
        <span class="status-bar__texto">Sistema activo</span>
        <span class="status-bar__sep">&middot;</span>
        <span class="status-bar__texto">ESP32 conectado</span>
      </div>
    </div>

    <!-- Hero -->
    <header class="hero">
      <div class="hero__interior">
        <div class="hero__badge">Expo Sucre 2026</div>
        <h1 class="hero__titulo">
          Sistema de Deteccion<br />
          <span class="hero__accent">Temprana de Desastres</span>
        </h1>
        <p class="hero__sub">
          Monitoreo ambiental y sismico en tiempo real impulsado por IoT
          y el controlador ESP32-S3.
        </p>
        <div class="hero__acciones">
          <router-link to="/emergencia" class="hero__btn hero__btn--primario">
            Centro de Emergencia
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
          </router-link>
          <router-link to="/inicio" class="hero__btn hero__btn--secundario">
            Diagnostico rapido
          </router-link>
        </div>
      </div>
      <div class="hero__glow" aria-hidden="true"></div>
    </header>

    <!-- Objetivo -->
    <section class="seccion">
      <div class="seccion__interior">
        <div class="objetivo-card">
          <div class="objetivo-card__icono">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg>
          </div>
          <div class="objetivo-card__contenido">
            <h2 class="objetivo-card__titulo">Objetivo del proyecto</h2>
            <p class="objetivo-card__texto">
              Proveer a la comunidad de una herramienta tecnologica accesible de deteccion
              temprana y monitoreo continuo, capaz de anticipar situaciones de riesgo como
              incendios, fugas de gas, variaciones extremas del clima o movimientos teluricos
              antes de que se conviertan en emergencias mayores.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Unidad Central -->
    <section class="seccion">
      <div class="seccion__interior">
        <h2 class="seccion__titulo">Unidad Central del Sistema</h2>
        <div class="micro-card">
          <div class="micro-card__header">
            <h3 class="micro-card__nombre">ESP32-S3 WROOM-1 N16R8</h3>
            <span class="micro-card__tag">Dual Core</span>
          </div>
          <p class="micro-card__desc">
            Procesamiento de alto rendimiento y conectividad para la adquisicion
            continua de datos telemetricos.
          </p>
          <div class="micro-card__specs">
            <div class="spec">
              <span class="spec__valor">32-bit</span>
              <span class="spec__label">Nucleos</span>
            </div>
            <div class="spec">
              <span class="spec__valor">16 MB</span>
              <span class="spec__label">Flash</span>
            </div>
            <div class="spec">
              <span class="spec__valor">8 MB</span>
              <span class="spec__label">PSRAM</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Sensores -->
    <section class="seccion">
      <div class="seccion__interior">
        <h2 class="seccion__titulo">Modulos y Sensores Integrados</h2>
        <div class="sensores-grid">
          <div class="sensor-card">
            <div class="sensor-card__icono sensor-card__icono--temp">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z"/></svg>
            </div>
            <h3 class="sensor-card__nombre">DHT11</h3>
            <span class="sensor-card__tipo">Temperatura y Humedad</span>
            <p class="sensor-card__desc">
              Monitoreo de condiciones climaticas extremas y prevencion de olas de calor
              o condiciones de sequia.
            </p>
          </div>

          <div class="sensor-card">
            <div class="sensor-card__icono sensor-card__icono--fuego">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>
            </div>
            <h3 class="sensor-card__nombre">Sensor de Llama</h3>
            <span class="sensor-card__tipo">Deteccion Infrarroja</span>
            <p class="sensor-card__desc">
              Deteccion inmediata de brotes de fuego y focos de incendio en fase inicial.
            </p>
          </div>

          <div class="sensor-card">
            <div class="sensor-card__icono sensor-card__icono--gas">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 16l2-6 2 6"/><path d="M6 10h4"/><path d="M15.6 12l2-6 2 6"/><path d="M13.6 6h4"/></svg>
            </div>
            <h3 class="sensor-card__nombre">MQ-2</h3>
            <span class="sensor-card__tipo">Sensor de Gas y Humo</span>
            <p class="sensor-card__desc">
              Identificacion de concentraciones de humo, gases inflamables y combustion
              en el entorno.
            </p>
          </div>

          <div class="sensor-card">
            <div class="sensor-card__icono sensor-card__icono--sismo">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
            </div>
            <h3 class="sensor-card__nombre">MPU6050</h3>
            <span class="sensor-card__tipo">Acelerometro y Giroscopio</span>
            <p class="sensor-card__desc">
              Medicion de vibraciones y movimientos teluricos para la alerta temprana
              de sismos y deslizamientos.
            </p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
export default {
  name: 'DisasterDetector'
}
</script>

<style scoped>
.landing {
  max-width: 1100px;
  margin: 0 auto;
  padding: 0 1.5rem 4rem;
  background: var(--color-fondo);
  min-height: 100vh;
  color: var(--color-texto);
}

/* ===== STATUS BAR ===== */
.status-bar {
  background: var(--color-superficie);
  border-bottom: 1px solid var(--color-borde);
  margin: 0 -1.5rem;
  padding: 0.5rem 1.5rem;
}

.status-bar__interior {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  font-size: 0.75rem;
  font-weight: var(--font-medium);
  color: var(--color-texto-secundario);
}

.status-bar__dot {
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

.status-bar__sep {
  opacity: 0.3;
}

/* ===== HERO ===== */
.hero {
  position: relative;
  text-align: center;
  padding: 5rem 0 4rem;
  overflow: hidden;
}

.hero__interior {
  position: relative;
  z-index: 1;
}

.hero__badge {
  display: inline-block;
  background: var(--color-acento);
  color: #0a0c1e;
  font-weight: var(--font-bold);
  font-size: 0.75rem;
  padding: 0.3rem 1rem;
  border-radius: var(--radio-completo);
  margin-bottom: 1.5rem;
  letter-spacing: 0.02em;
}

.hero__titulo {
  font-size: clamp(2rem, 5vw, 3.25rem);
  font-weight: var(--font-extrabold);
  line-height: 1.1;
  margin: 0 0 1.25rem;
  color: var(--color-texto);
}

.hero__accent {
  background: linear-gradient(135deg, #36ADA3 0%, #2F578A 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.hero__sub {
  font-size: 1.05rem;
  color: var(--color-texto-secundario);
  max-width: 560px;
  margin: 0 auto 2rem;
  line-height: 1.6;
}

.hero__acciones {
  display: flex;
  justify-content: center;
  gap: 0.75rem;
  flex-wrap: wrap;
}

.hero__btn {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.5rem;
  border-radius: var(--radio-lg);
  font-weight: var(--font-semibold);
  font-size: 0.9rem;
  text-decoration: none;
  transition: all var(--transicion-rapida);
  font-family: var(--fuente-principal);
}

.hero__btn--primario {
  background: var(--color-acento);
  color: #0a0c1e;
  box-shadow: 0 4px 16px rgba(54, 173, 163, 0.25);
}

.hero__btn--primario:hover {
  background: #4dc4b9;
  transform: translateY(-1px);
  box-shadow: 0 6px 20px rgba(54, 173, 163, 0.35);
}

.hero__btn--secundario {
  background: transparent;
  color: var(--color-texto-secundario);
  border: 1px solid var(--color-borde);
}

.hero__btn--secundario:hover {
  border-color: var(--color-acento);
  color: var(--color-acento);
}

.hero__glow {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 600px;
  height: 600px;
  background: radial-gradient(circle, rgba(54, 173, 163, 0.08) 0%, transparent 70%);
  pointer-events: none;
}

/* ===== SECCIONES ===== */
.seccion {
  margin-bottom: 3rem;
}

.seccion__interior {
  max-width: 960px;
  margin: 0 auto;
}

.seccion__titulo {
  font-size: clamp(1.25rem, 3vw, 1.5rem);
  font-weight: var(--font-bold);
  margin-bottom: 1.25rem;
  color: var(--color-texto);
}

/* ===== OBJETIVO ===== */
.objetivo-card {
  display: flex;
  gap: 1.25rem;
  background: var(--color-superficie);
  border: 1px solid var(--color-borde);
  border-radius: var(--radio-xl);
  padding: 1.5rem;
}

.objetivo-card__icono {
  flex-shrink: 0;
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-acento);
  color: #0a0c1e;
  border-radius: var(--radio-lg);
}

.objetivo-card__titulo {
  font-size: 1rem;
  font-weight: var(--font-bold);
  margin: 0 0 0.5rem;
  color: var(--color-texto);
}

.objetivo-card__texto {
  font-size: 0.9rem;
  line-height: 1.6;
  color: var(--color-texto-secundario);
  margin: 0;
}

/* ===== MICROCONTROLADOR ===== */
.micro-card {
  background: var(--color-superficie);
  border: 1px solid var(--color-borde);
  border-radius: var(--radio-xl);
  padding: 1.5rem;
}

.micro-card__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 0.75rem;
}

.micro-card__nombre {
  font-size: 1.1rem;
  font-weight: var(--font-bold);
  color: var(--color-texto);
  margin: 0;
}

.micro-card__tag {
  font-size: 0.7rem;
  font-weight: var(--font-bold);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  padding: 0.2rem 0.6rem;
  background: var(--color-acento);
  color: #0a0c1e;
  border-radius: var(--radio-completo);
}

.micro-card__desc {
  font-size: 0.9rem;
  color: var(--color-texto-secundario);
  margin: 0 0 1.25rem;
  line-height: 1.5;
}

.micro-card__specs {
  display: flex;
  gap: 2rem;
  padding-top: 1rem;
  border-top: 1px solid var(--color-borde);
}

.spec {
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
}

.spec__valor {
  font-family: var(--fuente-titulos);
  font-weight: var(--font-extrabold);
  font-size: 1.25rem;
  color: var(--color-acento);
}

.spec__label {
  font-size: 0.75rem;
  font-weight: var(--font-medium);
  color: var(--color-texto-secundario);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

/* ===== SENSORES ===== */
.sensores-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 1rem;
}

.sensor-card {
  background: var(--color-superficie);
  border: 1px solid var(--color-borde);
  border-radius: var(--radio-xl);
  padding: 1.5rem;
  transition: all var(--transicion-rapida);
}

.sensor-card:hover {
  border-color: var(--color-acento);
  transform: translateY(-2px);
  box-shadow: 0 4px 20px rgba(54, 173, 163, 0.1);
}

.sensor-card__icono {
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--radio-lg);
  margin-bottom: 1rem;
}

.sensor-card__icono--temp {
  background: rgba(54, 173, 163, 0.12);
  color: var(--color-acento);
}

.sensor-card__icono--fuego {
  background: var(--color-critico-claro);
  color: var(--color-critico);
}

.sensor-card__icono--gas {
  background: var(--color-advertencia-claro);
  color: var(--color-advertencia-oscuro);
}

.sensor-card__icono--sismo {
  background: rgba(47, 87, 138, 0.15);
  color: #5b8fc4;
}

.sensor-card__nombre {
  font-size: 1rem;
  font-weight: var(--font-bold);
  margin: 0 0 0.25rem;
  color: var(--color-texto);
}

.sensor-card__tipo {
  display: block;
  font-size: 0.75rem;
  font-weight: var(--font-semibold);
  color: var(--color-acento);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin-bottom: 0.75rem;
}

.sensor-card__desc {
  font-size: 0.85rem;
  color: var(--color-texto-secundario);
  line-height: 1.5;
  margin: 0;
}

@media (max-width: 640px) {
  .hero {
    padding: 3rem 0 2.5rem;
  }

  .micro-card__specs {
    flex-wrap: wrap;
    gap: 1rem;
  }

  .objetivo-card {
    flex-direction: column;
  }
}
</style>
