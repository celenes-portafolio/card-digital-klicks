// ==========================================================
// TARJETA PERSONAL (personal.html)
// ==========================================================
const WHATSAPP_MENSAJE = "Hi Katerin, I'd like to know more about Klicks Creatives UK.";
const CATALOGO_URL = "https://wa.me/c/447521934523"; // catálogo de WhatsApp Business

enlazar("btn-whatsapp", function () { abrirNuevaPestana(whatsappUrl(WHATSAPP_MENSAJE)); });
enlazar("btn-email", function () { irA("mailto:" + EMAIL); });
enlazar("btn-services", function () { abrirNuevaPestana(CATALOGO_URL); });
enlazar("btn-web", function () { abrirNuevaPestana(SITIO_WEB_URL); });
enlazar("btn-maps", function () { abrirNuevaPestana(GOOGLE_MAPS_URL); });
enlazar("btn-demo", function () { irA("demo.html"); });
activarContacto("btn-contacto");
