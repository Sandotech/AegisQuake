<script setup>
import TimelineRiesgo from "@/components/TimelineRiesgo.vue";
import SismosRecientes from "@/components/SismosRecientes.vue";
import DiagramaSistema from "@/components/DiagramaSistema.vue";
import ArquitecturaVisual from "@/components/ArquitecturaVisual.vue";
import { ref } from 'vue';
</script>

<template>
    <div class="landing">
        <!-- HERO -->
        <header class="hero">
            <div class="hero__interior">
                <div class="hero__badge">Expo Sucre 2026</div>
                <!-- logo removed by request -->
                <h1 class="hero__brand">AegisQuake</h1>
                
                <p class="hero__linea">
                    En un terremoto tienes <strong>10 segundos</strong>.<br />
                    Este sistema esta disenado para que los uses bien.
                </p>
                <p class="hero__sub">
                    Sistema de alerta temprana de desastres naturales con sensores IoT.
                    Detecta incendios, fugas de gas, sismos y clima extremo antes de que los veas.
                </p>
                <div class="hero__acciones">
                    <router-link to="/emergencia" class="hero__btn hero__btn--urgente">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
                        </svg>
                        Centro de Emergencia
                    </router-link>
                    <a href="#como-funciona" class="hero__btn hero__btn--secundario">Ver como funciona</a>
                    <router-link to="/inicio" class="hero__btn hero__btn--terciario">
                        Diagnostico rapido
                    </router-link>
                    <router-link to="/terremoto" class="hero__btn hero__btn--terciario">
                        Conoce la historia
                    </router-link>
                </div>
            </div>
            <div class="hero__glow" aria-hidden="true"></div>
        </header>

        <!-- EL PROBLEMA -->
        <section class="seccion" id="problema">
            <div class="seccion__interior">
                <div class="seccion__header">
                    <span class="seccion__etiqueta">El problema</span>
                    <h2 class="seccion__titulo">El riesgo no es teorico</h2>
                    <p class="seccion__sub">
                        Venezuela y el Caribe estan en una zona de alta actividad sismica.
                        Los desastres no avisan, pero la tecnologia puede dar-te esos segundos que cambian todo.
                    </p>
                </div>

                <div class="problema-stats">
                    <div class="stat-card">
                        <span class="stat-card__numero">15+</span>
                        <span class="stat-card__label">Eventos sismicos significativos al ano en la region</span>
                    </div>
                    <div class="stat-card">
                        <span class="stat-card__numero">72%</span>
                        <span class="stat-card__label">De victimas podrian salvarse con aviso previo (ONU)</span>
                    </div>
                    <div class="stat-card">
                        <span class="stat-card__numero">10s</span>
                        <span class="stat-card__label">Es el tiempo promedio de alerta en un terremoto cercano</span>
                    </div>
                </div>

                <TimelineRiesgo />
            </div>
        </section>

        <!-- SISMOS RECIENTES -->
        <section class="seccion seccion--oscura" id="sismos-recientes">
            <div class="seccion__interior">
                <div class="seccion__header">
                    <span class="seccion__etiqueta">En vivo</span>
                    <h2 class="seccion__titulo">Sismos recientes en tu region</h2>
                    <p class="seccion__sub">
                        Datos en tiempo real del Servicio Geologico de Estados Unidos (USGS).
                        El riesgo es actual, no historico.
                    </p>
                </div>
                <SismosRecientes />
            </div>
        </section>

        <!-- COMO FUNCIONA -->
        <section class="seccion" id="como-funciona">
            <div class="seccion__interior">
                <div class="seccion__header">
                    <span class="seccion__etiqueta">La solucion</span>
                    <h2 class="seccion__titulo">Como funciona AegisQuake</h2>
                    <p class="seccion__sub">
                        Procesamiento local, sin dependencia de internet.
                        Tus datos nunca salen de tu navegador.
                    </p>
                </div>
                <DiagramaSistema />
            </div>
        </section>

        <!-- ARQUITECTURA TECNICA -->
        <section class="seccion" id="arquitectura">
            <div class="seccion__interior">
                <div class="seccion__header">
                    <span class="seccion__etiqueta">Cómo funciona por dentro</span>
                    <h2 class="seccion__titulo">Del sensor a la alerta</h2>
                    <p class="seccion__sub">
                        En menos de un segundo, el sistema detecta un peligro,
                        lo analiza y te avisa qué hacer. Sin depender de internet.
                    </p>
                </div>
                <ArquitecturaVisual />
            </div>
        </section>

        <!-- QUE MONITOREA -->
        <section class="seccion seccion--oscura" id="sensores">
            <div class="seccion__interior">
                <div class="seccion__header">
                    <span class="seccion__etiqueta">Sensores</span>
                    <h2 class="seccion__titulo">Que detecta el sistema</h2>
                    <p class="seccion__sub">
                        Cuatro sensores monitorean amenazas diferentes simultaneamente.
                        Cada uno esta calibrado con umbrales cientificos.
                    </p>
                </div>

                <div class="sensores-grid">
                    <div class="sensor-card">
                        <div class="sensor-card__icono sensor-card__icono--temp">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z"/>
                            </svg>
                        </div>
                        <h3 class="sensor-card__nombre">DHT11</h3>
                        <span class="sensor-card__tipo">Temperatura y Humedad</span>
                        <p class="sensor-card__amenaza">
                            <strong>Amenaza:</strong> Olas de calor, sequias extremas, condiciones para incendios forestales.
                        </p>
                        <p class="sensor-card__desc">
                            Umbral: 38C alerta, 42C critico (OSHA/NWS).
                        </p>
                    </div>

                    <div class="sensor-card">
                        <div class="sensor-card__icono sensor-card__icono--fuego">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>
                            </svg>
                        </div>
                        <h3 class="sensor-card__nombre">Sensor de Llama</h3>
                        <span class="sensor-card__tipo">Deteccion Infrarroja</span>
                        <p class="sensor-card__amenaza">
                            <strong>Amenaza:</strong> Incendios en fase inicial. Detecta fuego antes de que se propage.
                        </p>
                        <p class="sensor-card__desc">
                            Requiere 3 lecturas positivas consecutivas (~6s) para confirmar.
                        </p>
                    </div>

                    <div class="sensor-card">
                        <div class="sensor-card__icono sensor-card__icono--gas">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M8 16l2-6 2 6"/>
                                <path d="M6 10h4"/>
                                <path d="M15.6 12l2-6 2 6"/>
                                <path d="M13.6 6h4"/>
                            </svg>
                        </div>
                        <h3 class="sensor-card__nombre">MQ-2</h3>
                        <span class="sensor-card__tipo">Gas y Humo</span>
                        <p class="sensor-card__amenaza">
                            <strong>Amenaza:</strong> Fugas de gas, humo invisible, combustion.
                        </p>
                        <p class="sensor-card__desc">
                            Calibra automaticamente la linea base. Alerta cuando supera 1.3x (advertencia) o 2.5x (critico).
                        </p>
                    </div>

                    <div class="sensor-card">
                        <div class="sensor-card__icono sensor-card__icono--sismo">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
                            </svg>
                        </div>
                        <h3 class="sensor-card__nombre">MPU6050</h3>
                        <span class="sensor-card__tipo">Acelerometro y Giroscopio</span>
                        <p class="sensor-card__amenaza">
                            <strong>Amenaza:</strong> Sismos, vibraciones anormales, deslizamientos.
                        </p>
                        <p class="sensor-card__desc">
                            Clasifica intensidad segun la escala de Mercalli Modificada (MMI).
                        </p>
                    </div>
                </div>
            </div>
        </section>

        <!-- CTA FINAL -->
        <section class="seccion" id="cta-preparacion">
            <div class="seccion__interior">
                <div class="cta-final">
                    <h2 class="cta-final__titulo">
                        Quieres saber si estas preparado?
                    </h2>
                    <p class="cta-final__sub">
                        Responde 4 preguntas rapidas y descubre tu nivel de preparacion
                        ante emergencias naturales.
                    </p>
                    <div class="cta-final__acciones">
                        <router-link to="/inicio" class="cta-final__btn">
                            Comenzar diagnostico
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                                <line x1="5" y1="12" x2="19" y2="12"/>
                                <polyline points="12 5 19 12 12 19"/>
                            </svg>
                        </router-link>
                        <router-link to="/emergencia" class="cta-final__btn cta-final__btn--secundario">
                            Centro de Emergencia
                        </router-link>
                    </div>
                </div>
            </div>
        </section>

        <!-- ESP32 INFO -->
        <section class="seccion seccion--oscura" id="hardware">
            <div class="seccion__interior">
                <div class="seccion__header">
                    <span class="seccion__etiqueta">Hardware</span>
                    <h2 class="seccion__titulo">El corazon del sistema</h2>
                </div>

                <div class="micro-card">
                    <div class="micro-card__header">
                        <h3 class="micro-card__nombre">ESP32-S3 WROOM-1 N16R8</h3>
                        <span class="micro-card__tag">Dual Core 240MHz</span>
                    </div>
                    <p class="micro-card__desc">
                        Procesamiento de alto rendimiento y conectividad para la adquisicion
                        continua de datos telemetricos. Todo el analisis se realiza localmente.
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
                        <div class="spec">
                            <span class="spec__valor">Wi-Fi</span>
                            <span class="spec__label">2.4 GHz</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </div>
</template>

<style scoped>
.landing {
    background: var(--color-fondo);
    min-height: 100vh;
    color: var(--color-texto);
}

/* ===== HERO ===== */
.hero {
    position: relative;
    text-align: center;
    padding: 5rem 1.5rem 4rem;
    overflow: hidden;
    background: linear-gradient(180deg, var(--color-fondo) 0%, var(--color-superficie) 100%);
}

.hero__interior {
    position: relative;
    z-index: 1;
    max-width: 700px;
    margin: 0 auto;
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

.hero__brand {
    font-family: var(--fuente-titulos);
    font-size: clamp(2.5rem, 6vw, 4rem);
    font-weight: var(--font-extrabold);
    line-height: 1;
    margin: 0 0 1.25rem;
    background: linear-gradient(135deg, #121358 0%, #2F578A 50%, #36ADA3 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
}

.hero__linea {
    font-size: clamp(1.1rem, 2.5vw, 1.35rem);
    color: var(--color-texto);
    margin: 0 0 1rem;
    line-height: 1.5;
}

.hero__linea strong {
    color: var(--color-critico);
    font-weight: var(--font-extrabold);
}

.hero__sub {
    font-size: 0.95rem;
    color: var(--color-texto-secundario);
    max-width: 540px;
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

.hero__btn--urgente {
    background: var(--color-critico);
    color: white;
    box-shadow: 0 4px 16px rgba(229, 57, 53, 0.3);
}

.hero__btn--urgente:hover {
    background: #c62828;
    transform: translateY(-1px);
    box-shadow: 0 6px 20px rgba(229, 57, 53, 0.4);
}

.hero__btn--secundario {
    background: var(--color-acento);
    color: #0a0c1e;
    border: 1px solid rgba(10,12,30,0.06);
}

.hero__btn--secundario:hover {
    background: #2fa596;
    color: #071017;
    transform: translateY(-1px);
}

/* Dark theme: use subtle light fill and white text for contrast */
:global([data-theme="dark"]) .hero__btn--secundario {
    background: rgba(255, 255, 255, 0.06);
    color: var(--color-texto);
    border: 1px solid rgba(255,255,255,0.06);
}

:global([data-theme="dark"]) .hero__btn--secundario:hover {
    background: rgba(255, 255, 255, 0.06);
}

.hero__btn--terciario {
    background: var(--color-acento);
    color: #0a0c1e;
    box-shadow: 0 4px 16px rgba(54, 173, 163, 0.25);
}

.hero__btn--terciario:hover {
    background: #4dc4b9;
    transform: translateY(-1px);
}

.hero__glow {
    position: absolute;
    top: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 800px;
    height: 400px;
    background: radial-gradient(ellipse, rgba(54, 173, 163, 0.06) 0%, transparent 70%);
    pointer-events: none;
}

.hero__logo-full {
    display: block;
    margin: 0.6rem auto 1rem;
    width: 100%;
    max-width: 480px;
    height: auto;
    object-fit: contain;
}

/* restored: hero uses external /logo.jpg */

.debug-logo-url {
    text-align: center;
    font-size: 0.75rem;
    color: rgba(255,255,255,0.6);
    margin-bottom: 0.5rem;
}

/* ===== SECCIONES ===== */
.seccion {
    padding: 4rem 1.5rem;
}

.seccion--oscura {
    background: var(--color-superficie);
    border-top: 1px solid var(--color-borde);
    border-bottom: 1px solid var(--color-borde);
}

.seccion__interior {
    max-width: 960px;
    margin: 0 auto;
}

.seccion__header {
    text-align: center;
    margin-bottom: 2.5rem;
}

.seccion__etiqueta {
    display: inline-block;
    font-size: 0.7rem;
    font-weight: var(--font-bold);
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: var(--color-acento);
    background: rgba(54, 173, 163, 0.1);
    padding: 0.25rem 0.75rem;
    border-radius: var(--radio-completo);
    margin-bottom: 0.75rem;
}

.seccion__titulo {
    font-size: clamp(1.5rem, 3.5vw, 2rem);
    font-weight: var(--font-extrabold);
    margin: 0 0 0.75rem;
    color: var(--color-texto);
    line-height: 1.15;
}

.seccion__sub {
    font-size: 1rem;
    color: var(--color-texto-secundario);
    max-width: 560px;
    margin: 0 auto;
    line-height: 1.6;
}

/* ===== PROBLEMA STATS ===== */
.problema-stats {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1rem;
    margin-bottom: 2.5rem;
}

.stat-card {
    text-align: center;
    padding: 1.5rem 1rem;
    background: var(--color-superficie);
    border: 1px solid var(--color-borde);
    border-radius: var(--radio-xl);
}

.stat-card__numero {
    display: block;
    font-family: var(--fuente-titulos);
    font-weight: var(--font-extrabold);
    font-size: 2rem;
    color: var(--color-acento);
    line-height: 1;
    margin-bottom: 0.5rem;
}

.stat-card__label {
    font-size: 0.8rem;
    color: var(--color-texto-secundario);
    line-height: 1.4;
}

/* ===== SENSORES ===== */
.sensores-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: 1rem;
}

.sensor-card {
    background: var(--color-fondo);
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
    margin: 0 0 0.2rem;
    color: var(--color-texto);
}

.sensor-card__tipo {
    display: block;
    font-size: 0.7rem;
    font-weight: var(--font-semibold);
    color: var(--color-acento);
    text-transform: uppercase;
    letter-spacing: 0.05em;
    margin-bottom: 0.75rem;
}

.sensor-card__amenaza {
    font-size: 0.85rem;
    color: var(--color-texto);
    line-height: 1.5;
    margin: 0 0 0.5rem;
}

.sensor-card__desc {
    font-size: 0.8rem;
    color: var(--color-texto-secundario);
    line-height: 1.4;
    margin: 0;
}

/* ===== CTA FINAL ===== */
.cta-final {
    text-align: center;
    padding: 3rem 0;
}

.cta-final__titulo {
    font-size: clamp(1.5rem, 3.5vw, 2rem);
    font-weight: var(--font-extrabold);
    margin: 0 0 0.75rem;
    color: var(--color-texto);
}

.cta-final__sub {
    font-size: 1rem;
    color: var(--color-texto-secundario);
    margin: 0 0 2rem;
    max-width: 440px;
    margin-left: auto;
    margin-right: auto;
    line-height: 1.6;
}

.cta-final__acciones {
    display: flex;
    justify-content: center;
    gap: 0.75rem;
    flex-wrap: wrap;
}

.cta-final__btn {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.85rem 1.75rem;
    border-radius: var(--radio-lg);
    font-weight: var(--font-bold);
    font-size: 1rem;
    text-decoration: none;
    transition: all var(--transicion-rapida);
    background: var(--color-acento);
    color: #0a0c1e;
    box-shadow: 0 4px 16px rgba(54, 173, 163, 0.25);
}

.cta-final__btn:hover {
    background: #4dc4b9;
    transform: translateY(-1px);
    box-shadow: 0 6px 20px rgba(54, 173, 163, 0.35);
}

.cta-final__btn--secundario {
    background: transparent;
    color: var(--color-texto-secundario);
    border: 1px solid var(--color-borde);
    box-shadow: none;
}

.cta-final__btn--secundario:hover {
    border-color: var(--color-acento);
    color: var(--color-acento);
    background: rgba(54, 173, 163, 0.08);
}

/* ===== MICROCONTROLADOR ===== */
.micro-card {
    background: var(--color-fondo);
    border: 1px solid var(--color-borde);
    border-radius: var(--radio-xl);
    padding: 1.5rem;
}

.micro-card__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 0.75rem;
    flex-wrap: wrap;
    gap: 0.5rem;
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
    flex-wrap: wrap;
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

/* ===== RESPONSIVE ===== */
@media (max-width: 640px) {
    .hero {
        padding: 3rem 1.5rem 2.5rem;
    }

    .problema-stats {
        grid-template-columns: 1fr;
    }

    .stat-card {
        padding: 1rem;
    }

    .stat-card__numero {
        font-size: 1.5rem;
    }

    .micro-card__specs {
        gap: 1rem;
    }

    .hero__acciones {
        flex-direction: column;
        align-items: center;
    }

    .hero__btn {
        width: 100%;
        max-width: 280px;
        justify-content: center;
    }
}
</style>
