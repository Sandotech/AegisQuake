const APP_URL = "https://aegisquake.netlify.app";

export default {
    async fetch(request, env) {
        if (request.method === "OPTIONS") {
            return new Response(null, {
                headers: {
                    "Access-Control-Allow-Origin": "*",
                    "Access-Control-Allow-Methods": "POST, OPTIONS",
                    "Access-Control-Allow-Headers": "Content-Type",
                },
            });
        }

        if (request.method !== "POST") {
            return new Response(JSON.stringify({ ok: false, description: "Method not allowed" }), {
                status: 405,
                headers: { "Content-Type": "application/json" },
            });
        }

        try {
            const body = await request.json();

            // Webhook de Telegram: mensaje entrante del bot
            if (body.message && body.message.chat) {
                return await handleTelegramUpdate(body, env);
            }

            // Solicitud de la app: enviar mensaje
            return await handleSendMessage(body, env);
        } catch (e) {
            return new Response(
                JSON.stringify({ ok: false, description: "Internal server error" }),
                { status: 500, headers: { "Content-Type": "application/json" } }
            );
        }
    },
};

async function handleTelegramUpdate(update, env) {
    const { message } = update;
    const chatId = message.chat.id;
    const text = message.text || "";

    if (text.startsWith("/start")) {
        const link = `${APP_URL}/emergencia?chatId=${chatId}`;
        const reply =
            `👋 ¡Hola! Soy AegisQuakeBot.\n\n` +
            `Soy el sistema de alertas de AegisQuake, una plataforma de monitoreo de desastres naturales en tiempo real.\n\n` +
            `🔔 <b>¿Qué hago?</b>\n` +
            `Te envío alertas instantáneas cuando los sensores detectan una emergencia crítica:\n` +
            `• 🌡️ Temperatura peligrosa (incendio o ola de calor)\n` +
            `• 🌊 Humedad crítica (inundación)\n` +
            `• 🫀 Vibración fuerte (terremoto)\n` +
            `• 💨 Gas en niveles peligrosos\n` +
            `• 🔥 Llama detectada (incendio activo)\n\n` +
            `⚙️ <b>Características:</b>\n` +
            `• Solo te alerto en nivel crítico, no con falsas alarmas\n` +
            `• Sistema anti-spam: máximo 1 alerta cada 5 minutos\n` +
            `• Sin cuentas ni registro — funciona directo desde el navegador\n\n` +
            `🔗 <b>Paso único:</b> haz clic en el enlace para activar las alertas:\n${link}`;

        await sendMessage(env.TELEGRAM_BOT_TOKEN, chatId, reply);
    }

    return new Response(JSON.stringify({ ok: true }), {
        headers: { "Content-Type": "application/json" },
    });
}

async function handleSendMessage(body, env) {
    const { chatId, message } = body;

    if (!chatId || !message) {
        return new Response(
            JSON.stringify({ ok: false, description: "chatId and message are required" }),
            { status: 400, headers: { "Content-Type": "application/json" } }
        );
    }

    const data = await sendMessage(env.TELEGRAM_BOT_TOKEN, chatId, message);

    return new Response(JSON.stringify(data), {
        status: data.ok ? 200 : 400,
        headers: {
            "Content-Type": "application/json",
            "Access-Control-Allow-Origin": "*",
        },
    });
}

async function sendMessage(token, chatId, text) {
    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            chat_id: chatId,
            text,
            parse_mode: "HTML",
        }),
    });

    return await res.json();
}
