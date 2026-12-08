// ==========================================================
// DATOS COMPARTIDOS (cámbialos aquí si algo se actualiza)
// ==========================================================
const WHATSAPP_NUMERO = "447521934523"; // sin + ni espacios
const EMAIL = "hello@klickscreatives.co.uk";
const SITIO_WEB_URL = "https://klickscreatives.co.uk";
const GOOGLE_MAPS_URL = "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("Klicks Creatives UK, 60 Frederick St, Birmingham B1 3HS, United Kingdom");

// Tarjeta de contacto (vCard)
const VCARD = `BEGIN:VCARD
VERSION:3.0
FN;CHARSET=UTF-8:Katerin Guerrero
N;CHARSET=UTF-8:Guerrero;Katerin;;;
ORG;CHARSET=UTF-8:Klicks Creative UK
TITLE;CHARSET=UTF-8:Creative Director
TEL;TYPE=CELL:+447521934523
EMAIL;CHARSET=UTF-8;TYPE=WORK,INTERNET:hello@klickscreatives.co.uk
ADR;CHARSET=UTF-8;TYPE=WORK:;;60 Frederick St;Birmingham;;B1 3HS;United Kingdom
URL;TYPE=WORK;CHARSET=UTF-8:https://klickscreatives.co.uk
END:VCARD`;

// ==========================================================
// FUNCIONES AUXILIARES
// ==========================================================
function esMovil() {
    return /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);
}

function whatsappUrl(mensaje) {
    return "https://wa.me/" + WHATSAPP_NUMERO + "?text=" + encodeURIComponent(mensaje);
}

// Abre un enlace en una pestaña nueva
function abrirNuevaPestana(url) {
    window.open(url, "_blank", "noopener");
}

// Va a otra página en la misma pestaña (también sirve para mailto:)
function irA(url) {
    window.location.href = url;
}

// Descarga un archivo del propio sitio (por ejemplo un PDF)
function descargarArchivo(ruta, nombre) {
    const enlace = document.createElement("a");
    enlace.href = ruta;
    enlace.download = nombre;
    document.body.appendChild(enlace);
    enlace.click();
    document.body.removeChild(enlace);
}

// Conecta un elemento (por su id) con una acción al hacer clic
// o al presionar Enter / Espacio con el teclado
function enlazar(id, accion) {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener("click", accion);
    el.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            accion();
        }
    });
}

// ==========================================================
// AGREGAR A CONTACTOS
// Celular: descarga la vCard. Computadora: muestra un QR.
// ==========================================================
function descargarVCard() {
    const blob = new Blob([VCARD], { type: "text/vcard" });
    const url = URL.createObjectURL(blob);
    descargarArchivo(url, "Katerin_Guerrero_Klicks.vcf");
    URL.revokeObjectURL(url);
}

function mostrarModalQR() {
    const qrSrc = "https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=" +
        encodeURIComponent(window.location.href);
    document.getElementById("qr-img").src = qrSrc;
    document.getElementById("modal-qr").classList.remove("oculto");
}

function activarContacto(id) {
    enlazar(id, function () {
        if (esMovil()) {
            descargarVCard();
        } else {
            mostrarModalQR();
        }
    });

    const modal = document.getElementById("modal-qr");
    const cerrar = document.getElementById("cerrar-modal");
    if (cerrar) {
        cerrar.addEventListener("click", function () {
            modal.classList.add("oculto");
        });
    }
    if (modal) {
        modal.addEventListener("click", function (e) {
            if (e.target === modal) modal.classList.add("oculto");
        });
    }
}

// ==========================================================
// AJUSTE A LA PANTALLA: la tarjeta se escala para verse
// completa sin hacer scroll (celular o computadora baja)
// ==========================================================
function ajustarTarjeta() {
    const tarjeta = document.querySelector(".tarjeta");
    if (!tarjeta) return;

    const movil = window.innerWidth <= 480;
    const margenVertical = movil ? 0 : 48;

    tarjeta.style.zoom = 1;                      // medir tamaño real
    const anchoReal = tarjeta.offsetWidth;
    const altoReal = tarjeta.offsetHeight;

    const escalaAlto = (window.innerHeight - margenVertical) / altoReal;
    const escalaAncho = window.innerWidth / anchoReal;
    const escalaMax = movil ? escalaAncho : 1;   // en PC nunca agrandar

    const escala = Math.min(escalaMax, escalaAlto, escalaAncho);
    tarjeta.style.zoom = escala;

    // En celular se bloquea el scroll para que no se mueva la tarjeta
    document.documentElement.style.overflow = movil ? "hidden" : "";
    document.body.style.overflow = movil ? "hidden" : "";
}

window.addEventListener("load", ajustarTarjeta);
window.addEventListener("resize", ajustarTarjeta);
window.addEventListener("orientationchange", ajustarTarjeta);
document.addEventListener("DOMContentLoaded", ajustarTarjeta);
if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(ajustarTarjeta);
}
