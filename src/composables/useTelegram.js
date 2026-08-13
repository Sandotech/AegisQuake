import { ref, computed } from "vue";

const WORKER_URL = "https://telegram-alert.aegisquake.workers.dev";

const STORAGE_KEY = "aegisquake_telegram";
const ULTIMA_ALERTA_KEY = "aegisquake_ultima_alerta";
const COOLDOWN_MS = 5 * 60 * 1000; // 5 minutos entre alertas

const chatId = ref(localStorage.getItem(STORAGE_KEY) || "");
const enviando = ref(false);
const ultimoError = ref(null);
const ultimaAlertaTs = ref(Number(localStorage.getItem(ULTIMA_ALERTA_KEY)) || 0);

// Auto-capturar Chat ID desde el query param (deep link del bot de Telegram)
const params = new URLSearchParams(window.location.search);
const chatIdParam = params.get("chatId");
if (chatIdParam) {
    localStorage.setItem(STORAGE_KEY, chatIdParam);
    chatId.value = chatIdParam;
    window.history.replaceState({}, "", window.location.pathname);
}

function guardarChatId(valor) {
    chatId.value = valor.trim();
    if (chatId.value) {
        localStorage.setItem(STORAGE_KEY, chatId.value);
    } else {
        localStorage.removeItem(STORAGE_KEY);
    }
}

const configurado = computed(() => chatId.value.length > 0);

const enCooldown = computed(() => {
    return Date.now() - ultimaAlertaTs.value < COOLDOWN_MS;
});

async function enviarMensaje(mensaje) {
    if (!configurado.value) {
        ultimoError.value = "No hay Chat ID configurado";
        return false;
    }

    enviando.value = true;
    ultimoError.value = null;

    try {
        const respuesta = await fetch(WORKER_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                chatId: chatId.value,
                message: mensaje,
            }),
        });

        const data = await respuesta.json();

        if (!data.ok) {
            ultimoError.value = data.description || "Error al enviar mensaje";
            return false;
        }

        return true;
    } catch (e) {
        ultimoError.value = "No se pudo conectar con el servidor";
        return false;
    } finally {
        enviando.value = false;
    }
}

async function enviarAlerta(motivo) {
    if (enCooldown.value) return false;

    const mensaje =
        `🚨 <b>ALERTA CRÍTICA — AegisQuake</b>\n\n` +
        `${motivo}\n\n` +
        `⚡ Verifica el estado de tus sensores en el dashboard.\n` +
        `📞 En caso de emergencia, llama al 911.`;

    const enviado = await enviarMensaje(mensaje);
    if (enviado) {
        ultimaAlertaTs.value = Date.now();
        localStorage.setItem(ULTIMA_ALERTA_KEY, String(ultimaAlertaTs.value));
    }
    return enviado;
}

async function probarConexion() {
    const mensaje =
        `✅ <b>Conexión exitosa</b>\n\n` +
        `AegisQuake está conectado a tu Telegram.\n` +
        `Recibirás alertas cuando se detecte una emergencia crítica.`;

    return await enviarMensaje(mensaje);
}

export function useTelegram() {
    return {
        chatId,
        enviando,
        ultimoError,
        configurado,
        enCooldown,
        guardarChatId,
        enviarAlerta,
        probarConexion,
    };
}
