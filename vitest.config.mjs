// CONFIGURACION DE VITEST
import { defineConfig } from "vitest/config";

export default defineConfig({
    test: {
        globals: true,          // describe, it, expect, beforeAll... disponibles sin importarlos
        fileParallelism: false  // los archivos de test corren de a uno (comparten la misma BD)
    }
});
