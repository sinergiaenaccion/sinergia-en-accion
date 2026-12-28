// Catálogo único de productos digitales. El precio y el archivo siempre salen de acá,
// nunca de lo que manda el navegador. Para sumar un producto nuevo, agregalo en este objeto.
module.exports = {
  "SIN-WB-001": {
    name: "Delegar mejor. Construir autonomía.",
    description: "Workbook digital de Sinergia en Acción",
    price: 19900,
    env: "SINERGIA_PDF_URL_DELEGAR_AUTONOMIA",
    filename: "Sinergia_Delegar_mejor_Construir_autonomia.pdf",
    contentType: "application/pdf",
    label: "Descargar workbook en PDF"
  },
  "SIN-KIT-001": {
    name: "Atención que fideliza · Kit de WhatsApp + IA para pymes",
    description: "Kit digital de Sinergia en Acción: guía PDF, plantillas y prompts en Word y planilla de métricas",
    // Precio en pesos argentinos que cobra Mercado Pago (elegido por Fabi el 25/12/2026).
    price: 29900,
    env: "SINERGIA_FILE_URL_KIT_ATENCION",
    filename: "Sinergia_Kit_Atencion_que_fideliza.zip",
    contentType: "application/zip",
    label: "Descargar el kit completo (ZIP)"
  },
  "SIN-KIT-002": {
    name: "Conversaciones que lideran · Kit de feedback, conflictos y desempeño",
    description: "Kit digital de Sinergia en Acción: guía PDF, guiones y formatos en Word y planilla de seguimiento del equipo",
    // Precio en pesos argentinos que cobra Mercado Pago (propuesto, pendiente de confirmar por Fabi).
    price: 37900,
    env: "SINERGIA_FILE_URL_KIT_LIDER",
    filename: "Sinergia_Kit_Conversaciones_que_lideran.zip",
    contentType: "application/zip",
    label: "Descargar el kit completo (ZIP)"
  },
  "SIN-KIT-003": {
    name: "Ventas que avanzan · Kit de técnicas de venta para el local, WhatsApp y redes",
    description: "Kit digital de Sinergia en Acción: guía PDF, guiones, formatos y prompts en PDF y Word y planilla de ventas",
    // Precio en pesos argentinos que cobra Mercado Pago (propuesto, pendiente de confirmar por Fabi).
    price: 37900,
    env: "SINERGIA_FILE_URL_KIT_VENTAS",
    filename: "Sinergia_Kit_Ventas_que_avanzan.zip",
    contentType: "application/zip",
    label: "Descargar el kit completo (ZIP)"
  },
  "SIN-KIT-BIENVENIDAS": {
    name: "Bienvenidas que retienen · Kit de incorporación de personal para los primeros 90 días",
    description: "Kit digital de Sinergia en Acción: guía PDF, mensajes, formatos y prompts en PDF y Word y planilla de seguimiento de ingresos",
    // Precio en pesos argentinos que cobra Mercado Pago (propuesto, pendiente de confirmar por Fabi).
    price: 37900,
    env: "SINERGIA_FILE_URL_KIT_BIENVENIDAS",
    filename: "Sinergia_Kit_Bienvenidas_que_retienen.zip",
    contentType: "application/zip",
    label: "Descargar el kit completo (ZIP)"
  }
};
