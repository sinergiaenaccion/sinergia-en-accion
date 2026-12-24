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
    // Precio en pesos argentinos que cobra Mercado Pago. Mientras sea 0, el checkout no cobra y deriva a WhatsApp.
    price: 0,
    env: "SINERGIA_FILE_URL_KIT_ATENCION",
    filename: "Sinergia_Kit_Atencion_que_fideliza.zip",
    contentType: "application/zip",
    label: "Descargar el kit completo (ZIP)"
  }
};
