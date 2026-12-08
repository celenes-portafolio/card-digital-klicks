// ==========================================================
// TARJETA DEMO (demo.html)
// ==========================================================
const DEMO_QUOTE_URL = "https://tally.so/r/Kp6oBD";
const DEMO_PRODUCTS_URL = "https://klickscreatives.co.uk/explore-our-products";
const DEMO_PAY_URL = "https://buy.stripe.com/test_6oU3cuct37Jc1BwbtBaEE00"; // enlace de PRUEBA
const DEMO_BROCHURE_RUTA = "file/demo-brochure.pdf";
const DEMO_OFFERS_URL = "https://klickscreatives.co.uk/exclusive-offers";
const DEMO_ACCESS_URL = "https://klickscreatives.co.uk/client-access";
const DEMO_BOOK_URL = "https://calendly.com/klickscreativesuk/klicks-creatives-uk-demo-appointment";

enlazar("btn-quote", function () { abrirNuevaPestana(DEMO_QUOTE_URL); });
enlazar("btn-products", function () { abrirNuevaPestana(DEMO_PRODUCTS_URL); });
enlazar("btn-pay", function () { abrirNuevaPestana(DEMO_PAY_URL); });
enlazar("btn-brochure", function () { descargarArchivo(DEMO_BROCHURE_RUTA, "demo-brochure.pdf"); });
enlazar("btn-offers", function () { abrirNuevaPestana(DEMO_OFFERS_URL); });
enlazar("btn-access", function () { abrirNuevaPestana(DEMO_ACCESS_URL); });
enlazar("btn-book", function () { abrirNuevaPestana(DEMO_BOOK_URL); });
enlazar("btn-next", function () { irA("personal.html"); });
