// ==========================================================
// TARJETA PRINCIPAL (index.html)
// ==========================================================
const FORMULARIO_URL = "https://form.jotform.com/260974369548070";
const GOOGLE_REVIEW_URL = "https://search.google.com/local/writereview?placeid=ChIJVeItlV29cEgRly-T_X1wchw";
const WHATSAPP_MENSAJE = "Hola, quiero hablar con un especialista de Klicks Creative";

enlazar("btn-demo", function () { irA("demo.html"); });
enlazar("btn-formulario", function () { abrirNuevaPestana(FORMULARIO_URL); });
enlazar("btn-whatsapp", function () { abrirNuevaPestana(whatsappUrl(WHATSAPP_MENSAJE)); });
enlazar("btn-review", function () { abrirNuevaPestana(GOOGLE_REVIEW_URL); });
enlazar("btn-web", function () { abrirNuevaPestana(SITIO_WEB_URL); });
enlazar("btn-maps", function () { abrirNuevaPestana(GOOGLE_MAPS_URL); });
activarContacto("btn-contacto");
