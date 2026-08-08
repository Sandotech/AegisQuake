import { defineStore } from "pinia";
import { useTema } from "@/composables/useTema";
import { useContactos } from "@/composables/useContactos";

export const useConfiguracionStore = defineStore("configuracion", () => {
    const { tema, alternar: alternarTema, establecer: establecerTema } = useTema();
    const { contactos, actualizar: actualizarContacto } = useContactos();

    return {
        tema,
        alternarTema,
        establecerTema,
        contactos,
        actualizarContacto,
    };
});
