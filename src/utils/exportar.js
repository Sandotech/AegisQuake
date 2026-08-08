// Utilidades de exportacion: checklist como imagen PNG (canvas 2D)
// y contactos personales como vCard (.vcf). Sin dependencias externas.

const MARCA = {
    navy: "#121358",
    teal: "#36ADA3",
    texto: "#1a1c2e",
    secundario: "#6b7280",
    borde: "#e5e7eb",
    fondo: "#ffffff",
};

function descargarBlob(blob, nombreArchivo) {
    const url = URL.createObjectURL(blob);
    const enlace = document.createElement("a");
    enlace.href = url;
    enlace.download = nombreArchivo;
    document.body.appendChild(enlace);
    enlace.click();
    document.body.removeChild(enlace);
    URL.revokeObjectURL(url);
}

// ============================================================================
// CHECKLIST → PNG
// ============================================================================

/**
 * Genera una imagen PNG de la mochila 72h con el progreso actual.
 * @param {Array} categorias - [{ badge, titulo, items: [{ id, titulo, subtitulo }] }]
 * @param {Array<boolean>} estados - estado de cada item por id
 */
export function exportarChecklistPNG(categorias, estados) {
    const ANCHO = 800;
    const PAD = 48;
    const ALTURA_ITEM = 56;
    const ALTURA_CATEGORIA = 44;
    const ALTURA_HEADER = 170;
    const ALTURA_FOOTER = 60;

    const total = estados.length;
    const hechos = estados.filter(Boolean).length;
    const porcentaje = Math.round((hechos / total) * 100);

    const altura =
        ALTURA_HEADER +
        categorias.reduce(
            (acc, cat) => acc + ALTURA_CATEGORIA + cat.items.length * ALTURA_ITEM,
            0
        ) +
        ALTURA_FOOTER;

    const canvas = document.createElement("canvas");
    const escala = 2; // retina
    canvas.width = ANCHO * escala;
    canvas.height = altura * escala;
    const ctx = canvas.getContext("2d");
    ctx.scale(escala, escala);

    // Fondo
    ctx.fillStyle = MARCA.fondo;
    ctx.fillRect(0, 0, ANCHO, altura);

    let y = PAD;

    // ---- Header ----
    ctx.fillStyle = MARCA.teal;
    ctx.font = "700 13px system-ui, sans-serif";
    ctx.textBaseline = "alphabetic";
    ctx.fillText("A E G I S Q U A K E", PAD, y + 13);
    y += 34;

    ctx.fillStyle = MARCA.navy;
    ctx.font = "800 30px system-ui, sans-serif";
    ctx.fillText("Mi Mochila 72 horas", PAD, y + 30);
    y += 48;

    ctx.fillStyle = MARCA.secundario;
    ctx.font = "500 15px system-ui, sans-serif";
    ctx.fillText(`${hechos} de ${total} elementos listos (${porcentaje}%)`, PAD, y + 15);
    y += 28;

    // Barra de progreso
    const barraAncho = ANCHO - PAD * 2;
    const barraRedondeada = (x, w) => {
        ctx.beginPath();
        if (ctx.roundRect) {
            ctx.roundRect(x, y, w, 10, 5);
        } else {
            ctx.rect(x, y, w, 10);
        }
        ctx.fill();
    };
    ctx.fillStyle = MARCA.borde;
    barraRedondeada(PAD, barraAncho);
    if (porcentaje > 0) {
        ctx.fillStyle = MARCA.teal;
        barraRedondeada(PAD, Math.max(10, (barraAncho * porcentaje) / 100));
    }
    y += 34;

    // ---- Categorias ----
    for (const cat of categorias) {
        ctx.fillStyle = MARCA.teal;
        ctx.font = "800 12px system-ui, sans-serif";
        ctx.fillText(cat.badge, PAD, y + 12);

        ctx.fillStyle = MARCA.texto;
        ctx.font = "700 17px system-ui, sans-serif";
        ctx.fillText(cat.titulo, PAD + ctx.measureText(cat.badge).width + 14, y + 12);
        y += ALTURA_CATEGORIA;

        for (const item of cat.items) {
            const marcado = Boolean(estados[item.id]);
            const cx = PAD + 11;
            const cy = y + 16;

            // Circulo
            ctx.beginPath();
            ctx.arc(cx, cy, 10, 0, Math.PI * 2);
            if (marcado) {
                ctx.fillStyle = MARCA.teal;
                ctx.fill();
                // Check
                ctx.strokeStyle = "#ffffff";
                ctx.lineWidth = 2.5;
                ctx.lineCap = "round";
                ctx.lineJoin = "round";
                ctx.beginPath();
                ctx.moveTo(cx - 4, cy + 0.5);
                ctx.lineTo(cx - 1, cy + 3.5);
                ctx.lineTo(cx + 4.5, cy - 3.5);
                ctx.stroke();
            } else {
                ctx.strokeStyle = "#c6cad3";
                ctx.lineWidth = 2;
                ctx.stroke();
            }

            // Texto del item
            ctx.fillStyle = marcado ? MARCA.texto : MARCA.secundario;
            ctx.font = "600 15px system-ui, sans-serif";
            ctx.fillText(item.titulo, PAD + 34, cy + 1);

            ctx.fillStyle = MARCA.secundario;
            ctx.font = "400 12.5px system-ui, sans-serif";
            ctx.fillText(item.subtitulo, PAD + 34, cy + 18);

            y += ALTURA_ITEM;
        }
    }

    // ---- Footer ----
    y += 8;
    ctx.strokeStyle = MARCA.borde;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(PAD, y);
    ctx.lineTo(ANCHO - PAD, y);
    ctx.stroke();

    ctx.fillStyle = MARCA.secundario;
    ctx.font = "500 12px system-ui, sans-serif";
    ctx.fillText(
        "Generado por AegisQuake · Expo Sucre 2026 · La preparacion salva vidas",
        PAD,
        y + 26
    );

    canvas.toBlob((blob) => {
        if (blob) descargarBlob(blob, "mochila-72h-aegisquake.png");
    }, "image/png");
}

// ============================================================================
// CONTACTOS → vCard (.vcf)
// ============================================================================

/**
 * Genera un archivo .vcf con los contactos personales que tengan telefono.
 * @param {Object} contactos - { contacto1: { nombre, telefono }, ... }
 * @returns {boolean} true si se exporto al menos un contacto
 */
export function exportarContactosVCF(contactos) {
    const tarjetas = Object.values(contactos)
        .filter((c) => c.telefono && c.telefono.trim())
        .map((c) => {
            const nombre = (c.nombre || "Contacto de emergencia").trim();
            const telefono = c.telefono.trim();
            return [
                "BEGIN:VCARD",
                "VERSION:3.0",
                `FN:${nombre}`,
                `TEL;TYPE=CELL,VOICE:${telefono}`,
                "CATEGORIES:Emergencia",
                "END:VCARD",
            ].join("\r\n");
        });

    if (tarjetas.length === 0) return false;

    const blob = new Blob([tarjetas.join("\r\n")], {
        type: "text/vcard;charset=utf-8",
    });
    descargarBlob(blob, "contactos-emergencia.vcf");
    return true;
}
