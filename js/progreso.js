
// ==========================================
// MILLION DOLLAR SECRET - PROGRESO
// ==========================================

const CLAVE_PROGRESO = "millionDollarRondasJugadas";

// Obtener rondas completadas
function obtenerRondasJugadas() {
    return JSON.parse(localStorage.getItem(CLAVE_PROGRESO) || "[]");
}

// Comprobar si una ronda ya fue jugada
function rondaYaJugada(numero) {
    return obtenerRondasJugadas().includes(Number(numero));
}

// Marcar ronda como completada
function marcarRondaComoJugada(numero) {
    const rondas = obtenerRondasJugadas();

    if (!rondas.includes(Number(numero))) {
        rondas.push(Number(numero));
        localStorage.setItem(CLAVE_PROGRESO, JSON.stringify(rondas));
    }
}

// Reiniciar partida
function reiniciarPartida() {
    localStorage.removeItem(CLAVE_PROGRESO);
    window.location.href = "panel.html";
}

// Detectar si estamos en una página dentro de /paginas/
const estaEnPaginas = window.location.pathname.includes("/paginas/");

// Detectar ronda actual
const parametrosProgreso = new URLSearchParams(window.location.search);
let rondaActual = parametrosProgreso.get("ronda");

// Detectar también páginas individuales como ronda1.html
if (!rondaActual) {
    const coincidencia = window.location.pathname.match(/ronda(\d+)\.html$/i);

    if (coincidencia) {
        rondaActual = coincidencia[1];
    }
}

// Detectar panel principal
const esPanel = window.location.pathname.endsWith("panel.html");

// Bloquear acceso a rondas completadas
if (!esPanel && rondaActual && rondaYaJugada(rondaActual)) {
    alert("¡Esta ronda ya fue jugada! Elegí otra para continuar.");

    window.location.replace(
        estaEnPaginas ? "../panel.html" : "panel.html"
    );
}

// Pintar las tarjetas completadas en el panel
if (esPanel) {

    document.querySelectorAll(".ronda").forEach(tarjeta => {

        const numero = Number(tarjeta.dataset.ronda);

        if (rondaYaJugada(numero)) {

            tarjeta.classList.add("ronda-jugada");
            tarjeta.setAttribute("aria-disabled", "true");
            tarjeta.setAttribute("tabindex", "-1");

            tarjeta.addEventListener("click", evento => {
                evento.preventDefault();
            });

            const texto = tarjeta.querySelector(".texto");

            if (texto && !texto.textContent.includes("✓")) {
                texto.textContent += " ✓";
            }
        }
    });
}
