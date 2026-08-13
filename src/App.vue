<script setup>
import AppHeader from "@/components/AppHeader.vue";
import AppFooter from "@/components/AppFooter.vue";
import FabEmergencia from "@/components/FabEmergencia.vue";
</script>

<template>
    <div class="app">
        <AppHeader />
        <main class="app__main">
            <router-view v-slot="{ Component }">
                <transition name="fade" mode="out-in">
                    <component :is="Component" />
                </transition>
            </router-view>
        </main>
        <AppFooter />
        <FabEmergencia />
    </div>
</template>

<style>
.app {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    background-color: var(--color-fondo);
}

.app__main {
    flex: 1;
    width: 100%;
    max-width: 1080px;
    margin: 0 auto;
    box-shadow: 0 0 0 1px var(--color-borde);
    border-radius: 8px;
    overflow: hidden;
}

/* Make layout fluid on smaller screens */
@media (max-width: 768px) {
    .app {
        align-items: stretch;
    }

    .app__main {
        max-width: 100%;
        margin: 0;
        box-shadow: none;
        border-radius: 0;
        overflow: visible;
    }
}

@media (max-width: 480px) {
    .app__main {
        padding: 0;
    }
}

.fade-enter-active,
.fade-leave-active {
    transition: opacity 0.2s ease, transform 0.2s ease;
}

.fade-enter-from {
    opacity: 0;
    transform: translateY(8px);
}

.fade-leave-to {
    opacity: 0;
    transform: translateY(-8px);
}
</style>
