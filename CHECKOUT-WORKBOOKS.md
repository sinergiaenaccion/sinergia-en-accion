# Checkout digital — Sinergia en Acción

## Producto configurado
- ID: `SIN-WB-001`
- Nombre: Delegar mejor. Construir autonomía.
- Precio base: ARS 19.900
- Transferencia: descuento comercial del 10% (ARS 17.910), gestionada por WhatsApp y entrega manual luego de verificar el ingreso.
- Mercado Pago: confirmación de pago en servidor antes de habilitar el PDF.
- Cupones: códigos porcentuales o de importe fijo configurados en `SINERGIA_COUPONS_JSON`.
- Gift cards: saldo reutilizable con reservas persistentes en Supabase.

## Kit "Atención que fideliza"
- ID: `SIN-KIT-001` (catálogo en `api/_products.js`, compartido por checkout, verificación y descarga).
- Entrega: un ZIP con la guía PDF, el Word de plantillas y prompts y la planilla de métricas.
- Variable propia: `SINERGIA_FILE_URL_KIT_ATENCION` con la ubicación privada del ZIP.
- Precio en pesos: campo `price` del producto (hoy $29.900). Si es 0, el checkout responde "en preparación" y la tarjeta deriva a WhatsApp, sin cobrar.
- Flujo igual al de MUSA: tarjeta → `/api/create-preference` → Mercado Pago → `digital-success.html` → `/api/verify-payment` (solo pagos aprobados) → `/api/download` con enlace firmado de 15 minutos.

## Kit "Conversaciones que lideran"
- ID: `SIN-KIT-002`. Mismo flujo que el kit Atención.
- Entrega: un ZIP con la guía PDF, los guiones y formatos en Word y la planilla de seguimiento del equipo.
- Variable propia: `SINERGIA_FILE_URL_KIT_LIDER` con la ubicación privada del ZIP. Mientras falte, el botón no cobra y deriva a WhatsApp.
- Precio en pesos: $37.900 (propuesto).

## Hotmart (compras desde el exterior)
- Las dos tarjetas conviven: Mercado Pago en pesos para Argentina y un link a Hotmart en dólares para el exterior.
- Atención que fideliza: USD 19, https://go.hotmart.com/L109166967B
- Conversaciones que lideran: USD 24, https://go.hotmart.com/K109189493M
- Hotmart cobra y entrega el acceso por mail; no pasa por las funciones de `api/`.

## Variables de entorno requeridas en Vercel
Configurar en Production y Preview según corresponda; no guardar secretos en el repositorio:
- `MP_ACCESS_TOKEN`: token privado de Mercado Pago.
- `MP_WEBHOOK_SECRET`: secreto de firma de notificaciones de Mercado Pago.
- `SINERGIA_SITE_URL` (opcional): URL pública del sitio, sin barra final. Si falta, se usa https://sinergia-metodo-preview.vercel.app.
- `SINERGIA_API_BASE_URL` (opcional): URL de las funciones API. Si falta, se usa la misma que el sitio.
- `SINERGIA_DOWNLOAD_SECRET` (opcional): secreto para firmar los enlaces de descarga. Si falta, se deriva de `MP_ACCESS_TOKEN`.
- `SINERGIA_PDF_URL_DELEGAR_AUTONOMIA`: URL privada o firmada del PDF final; no usar una URL pública indexable.
- `SINERGIA_COUPONS_JSON`: objeto JSON de cupones, por ejemplo:
  `{"LANZAMIENTO10":{"type":"percent","value":10,"enabled":true},"BONO3000":{"type":"fixed","value":3000,"enabled":true}}`
  Los códigos son ejemplos desactivados hasta que Fabi apruebe los nombres, vigencias y reglas comerciales.
- `SUPABASE_URL` y `SUPABASE_SERVICE_ROLE_KEY`: solo para el backend de gift cards. Nunca exponer la service role key en el navegador.

## Mercado Pago
Configurar el webhook de pagos apuntando a `SINERGIA_API_BASE_URL/api/webhook` y copiar el secreto de firma correspondiente a `MP_WEBHOOK_SECRET`. Verificar que la URL de retorno y la URL de notificación coincidan con el entorno correcto.

## Gift cards
1. Ejecutar `supabase/sinergia-gift-cards.sql` en el SQL Editor del proyecto Supabase destinado a Sinergia.
2. Crear las gift cards insertando el SHA-256 del código normalizado (mayúsculas y sin espacios) en `code_hash`, junto con el saldo inicial en pesos.
3. No publicar códigos ni claves de servicio. Las funciones reservan saldo al iniciar el checkout y lo descuentan cuando el webhook confirma un pago aprobado; los pagos rechazados/cancelados liberan la reserva.

## Antes de publicar
- Cargar el PDF final y validar la URL privada desde la función de descarga.
- Configurar secretos de Mercado Pago, webhook, firma y Supabase.
- Probar en sandbox/credenciales de prueba: aprobación, rechazo, pendiente, cupón inválido, gift card parcial, doble intento, vencimiento del enlace y descarga del PDF.
- Revisar las notificaciones reales de Mercado Pago y la entrega.
- Confirmar acceso al proyecto Vercel, despliegue y dominio. Un commit en GitHub por sí solo no significa que el checkout esté publicado.


## Kit Ventas que avanzan

- ID: `SIN-KIT-003`. Mismo flujo que los otros kits. Precio propuesto: $37.900 (pendiente de confirmar).
- Variable propia: `SINERGIA_FILE_URL_KIT_VENTAS` con la ubicación privada del ZIP. Mientras falte, el botón no cobra y deriva a WhatsApp.
- Link de Hotmart: pendiente hasta que el producto se apruebe en Hotmart. Mientras tanto, el enlace del exterior va a WhatsApp (`#kitVentasHotmart`, `data-hotmart-pending`).


## Kit Cobranzas que cuidan

- ID: `SIN-KIT-COBRANZAS`. Mismo flujo que los otros kits. Precio propuesto: $29.900 (pendiente de confirmar).
- Variable propia: `SINERGIA_FILE_URL_KIT_COBRANZAS` con la ubicación privada del ZIP. Mientras falte, el botón no cobra y deriva a WhatsApp.
- Link de Hotmart: pendiente hasta que el producto se apruebe en Hotmart. Mientras tanto, el enlace del exterior va a WhatsApp (`#kitCobranzasHotmart`, `data-hotmart-pending`).

## Kit Bienvenidas que retienen

- ID: `SIN-KIT-BIENVENIDAS` (ID con nombre y no con número, para no chocar con otros kits que se preparan en paralelo). Mismo flujo que los otros kits. Precio propuesto: $37.900 (pendiente de confirmar).
- Entrega: un ZIP con la guía PDF, los mensajes, formatos y prompts en PDF y Word, y la planilla de seguimiento de ingresos.
- Variable propia: `SINERGIA_FILE_URL_KIT_BIENVENIDAS` con la ubicación privada del ZIP. Mientras falte, el botón no cobra y deriva a WhatsApp.
- Link de Hotmart: pendiente hasta que el producto se apruebe en Hotmart. Mientras tanto, el enlace del exterior va a WhatsApp (`#kitBienvHotmart`, `data-hotmart-pending`).

## Kit Cada contacto cuenta

- ID: `SIN-KIT-CANALES`. Mismo flujo que los otros kits. Precio propuesto: $29.900 (pendiente de confirmar).
- Entrega: un ZIP con la guía PDF, los guiones, formatos y prompts en PDF y Word, y la planilla de calidad por canal.
- Variable propia: `SINERGIA_FILE_URL_KIT_CANALES` con la ubicación privada del ZIP. Mientras falte, el botón no cobra y deriva a WhatsApp.
- Link de Hotmart: pendiente hasta que el producto se apruebe en Hotmart. Mientras tanto, el enlace del exterior va a WhatsApp (`#kitCanalesHotmart`, `data-hotmart-pending`).

## Kit Quedarse por elección

- ID: `SIN-KIT-BAJAS`. Mismo flujo que los otros kits. Precio propuesto: $37.900 (pendiente de confirmar).
- Entrega: un ZIP con la guía PDF, los guiones, formatos y prompts en PDF y Word, y la planilla de pedidos de baja.
- Variable propia: `SINERGIA_FILE_URL_KIT_BAJAS` con la ubicación privada del ZIP. Mientras falte, el botón no cobra y deriva a WhatsApp.
- Link de Hotmart: pendiente hasta que el producto se apruebe en Hotmart. Mientras tanto, el enlace del exterior va a WhatsApp (`#kitBajasHotmart`, `data-hotmart-pending`).

## Kit Reuniones que rinden

- ID: `SIN-KIT-REUNIONES`. Mismo flujo que los otros kits. Precio propuesto: $29.900 (pendiente de confirmar).
- Entrega: un ZIP con la guía PDF, los formatos, frases y prompts en PDF y Word, y la planilla de reuniones y acuerdos.
- Variable propia: `SINERGIA_FILE_URL_KIT_REUNIONES` con la ubicación privada del ZIP. Mientras falte, el botón no cobra y deriva a WhatsApp.
- Link de Hotmart: pendiente hasta que el producto se apruebe en Hotmart. Mientras tanto, el enlace del exterior va a WhatsApp (`#kitReunionesHotmart`, `data-hotmart-pending`).

## Kit Manuales que se usan

- ID: `SIN-KIT-MANUALES`. Mismo flujo que los otros kits. Precio: $29.900 (USD 19 en Hotmart).
- Entrega: un ZIP con la guía PDF, las plantillas, modelos y prompts en PDF y Word, y la planilla de mapa de procesos y capacitación.
- Variable propia: `SINERGIA_FILE_URL_KIT_MANUALES` con la ubicación privada del ZIP. Mientras falte, el botón no cobra y deriva a WhatsApp.
- Link de Hotmart: pendiente hasta que el producto se apruebe en Hotmart. Mientras tanto, el enlace del exterior va a WhatsApp (`#kitManualesHotmart`, `data-hotmart-pending`).

## Kit Clientes que te encuentran

- ID: `SIN-KIT-CLIENTES`. Mismo flujo que los otros kits. Precio: $37.900 (USD 24 en Hotmart).
- Entrega: un ZIP con la guía PDF, los guiones, formatos y prompts en PDF y Word, y la planilla de nuevos clientes.
- Variable propia: `SINERGIA_FILE_URL_KIT_CLIENTES` con la ubicación privada del ZIP. Mientras falte, el botón no cobra y deriva a WhatsApp.
- Link de Hotmart: pendiente hasta que el producto se apruebe en Hotmart. Mientras tanto, el enlace del exterior va a WhatsApp (`#kitClientesHotmart`, `data-hotmart-pending`).
