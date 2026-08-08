export const preguntas = [
    {
        id: 1,
        categoria: "Sismos",
        pregunta: "Si ocurre un temblor fuerte mientras estas en un piso alto, que haces primero?",
        opciones: [
            { texto: "Salir corriendo por las escaleras", correcta: false },
            { texto: "Agacharte, cubrirte y alejarte de ventanas", correcta: true },
            { texto: "Abrir todas las puertas de par en par", correcta: false },
            { texto: "Subirte a una mesa para protegerte", correcta: false },
        ],
        explicacion:
            "Lo correcto es agacharse, cubrirse la cabeza y alejarse de ventanas y objetos que puedan caer.",
        accion: "Aprende el protocolo Agachate-Cubrete-Sujeta. Practica con tu familia donde se escondan en cada habitacion.",
    },
    {
        id: 2,
        categoria: "Tsunamis / Costa",
        pregunta: "Si estas en la playa y ves que el mar se retira repentinamente, cual es tu accion?",
        opciones: [
            { texto: "Quedarte a observar el fenomeno", correcta: false },
            { texto: "Bajar al arena para recoger conchas", correcta: false },
            { texto: "Ir inmediatamente a un lugar alto", correcta: true },
            { texto: "Llamar a tus amigos para que vengan a ver", correcta: false },
        ],
        explicacion:
            "El retiro repentino del mar es una senal de tsunami. Debes alejarte de la costa y subir a un lugar alto de inmediato.",
        accion: "Identifica las rutas hacia zonas altas desde la costa mas cercana. Recuerda: el mar que se retira ES la alarma.",
    },
    {
        id: 3,
        categoria: "Inundaciones",
        pregunta:
            "Si vives cerca de una quebrada y llueve torrencialmente por mas de 45 minutos, que debes verificar?",
        opciones: [
            { texto: "El nivel del agua en la quebrada", correcta: true },
            { texto: "Si hay senal para usar el celular", correcta: false },
            { texto: "El estado de tu jardin", correcta: false },
            { texto: "Si la luz electrica funciona bien", correcta: false },
        ],
        explicacion:
            "Debes monitorear el nivel del agua en la quebrada y estar preparado para evacuar si es necesario.",
        accion: "Limpia los desagues y canaletas de tu casa. Si vives cerca de una quebrada, ten una ruta de evacuacion hacia zona alta.",
    },
    {
        id: 4,
        categoria: "Plan Familiar",
        pregunta: "Tu hogar cuenta con un punto de encuentro y una mochila de las 72 horas?",
        opciones: [
            { texto: "No, nunca hemos considerado eso", correcta: false },
            { texto: "Solo tenemos un punto de encuentro", correcta: false },
            { texto: "Solo tenemos una mochila de emergencia", correcta: false },
            { texto: "Si, contamos con ambos", correcta: true },
        ],
        explicacion:
            "Un plan familiar completo debe incluir un punto de encuentro designado y una mochila de emergencia para 72 horas.",
        accion: "Crea tu mochila 72h con agua, comida, linterna, botiquin y documentos. Designa un punto de encuentro fuera de casa.",
    },
];

export const nivelesResultado = [
    {
        rango: [0, 40],
        nivel: "critico",
        etiqueta: "Nivel Critico",
        mensaje: "Vulnerable ante emergencias. Necesitas repasar los protocolos basicos.",
        consejos: [
            "Aprende los protocolos basicos de cada emergencia",
            "Identifica las rutas de evacuacion de tu zona",
            "Crea un plan familiar de emergencia",
            "Prepara una mochila de emergencia basica",
        ],
    },
    {
        rango: [41, 75],
        nivel: "advertencia",
        etiqueta: "Nivel Medio",
        mensaje: "Conocimiento basico, pero tu hogar aun no esta protegido.",
        consejos: [
            "Mejora tu plan familiar con puntos de encuentro",
            "Practica simulacros en casa con tu familia",
            "Compra suministros para la mochila de emergencia",
            "Informate sobre riesgos especificos de tu zona",
        ],
    },
    {
        rango: [76, 100],
        nivel: "exito",
        etiqueta: "Nivel Preparado",
        mensaje: "Excelente! Eres una persona bastante preparada.",
        consejos: [
            "Comparte tus conocimientos con vecinos",
            "Actualiza tu plan familiar periodicamente",
            "Capacita a otros en tu comunidad",
            "Mantén tu mochila de emergencia actualizada",
        ],
    },
];
