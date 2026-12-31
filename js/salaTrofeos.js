
// =====================================
// SALA DE LOS TROFEOS
// =====================================

const opciones = document.querySelectorAll(".opcion-trofeo");

const resultadoEquipo = document.getElementById("resultado-equipo");
const panelAzar = document.getElementById("panel-azar");

const tituloResultado = document.getElementById("titulo-resultado");
const textoResultado = document.getElementById("texto-resultado");

const botonVolverOpciones = document.getElementById("volver-opciones");

const nombres = document.getElementById("nombres");
const cantidadElegidos = document.getElementById("cantidad-elegidos");

const botonSortear = document.getElementById("boton-sortear");
const mensajeError = document.getElementById("mensaje-error");

const resultadoAzar = document.getElementById("resultado-azar");
const nombresElegidos = document.getElementById("nombres-elegidos");
const nuevoSorteo = document.getElementById("nuevo-sorteo");


// SELECCIONAR MODALIDAD

opciones.forEach(opcion => {

    opcion.addEventListener("click", () => {

        const modo = opcion.dataset.modo;

        // Ocultar paneles anteriores
        resultadoEquipo.hidden = true;
        panelAzar.hidden = true;

        if (modo === "dos") {

            tituloResultado.textContent = "¡DOS NUEVOS TROFEOS!";
            textoResultado.textContent =
                "El equipo ganador debe elegir a DOS personas que ingresarán a la Sala de los Trofeos.  NOTA: Los jugadores puede elegir no revelar a nadie la pista, revelarla a todos, a algunos,  o mentir sobre la misma. PISTA: la pista elegida por el anfitrión, siempre tiene que involucrar mínimo a tres personas, a partir de cinco jugadores a dos.";

            resultadoEquipo.hidden = false;

        }

        if (modo === "una") {

            tituloResultado.textContent = "¡UN NUEVO TROFEO!";
            textoResultado.textContent =
                "El equipo ganador debe elegir a UNA persona que ingresará a la Sala de los Trofeos. NOTA: el jugador puede elegir no revelar a nadie la pista, revelarla a todos, a algunos,  o mentir sobre la misma. PISTA: la pista elegida por el anfitrión, siempre tiene que involucrar mínimo a tres personas, a partir de cinco jugadores a dos.";

            resultadoEquipo.hidden = false;

        }

        if (modo === "azar") {

            panelAzar.hidden = false;
            resultadoAzar.hidden = true;
            mensajeError.textContent = "";

        }

    });

});


// VOLVER A LAS OPCIONES

botonVolverOpciones.addEventListener("click", () => {
    resultadoEquipo.hidden = true;
});


// REALIZAR SORTEO

botonSortear.addEventListener("click", () => {

    // Obtener nombres y limpiar espacios
    const listaNombres = nombres.value
        .split("\n")
        .map(nombre => nombre.trim())
        .filter(nombre => nombre !== "");

    const cantidad = Number(cantidadElegidos.value);

    mensajeError.textContent = "";
    resultadoAzar.hidden = true;

    // Validar cantidad de participantes
    if (listaNombres.length === 0) {
        mensajeError.textContent = "Tenés que ingresar al menos un participante.";
        return;
    }

    // Evitar nombres repetidos en la misma lista
    const nombresUnicos = listaNombres.filter(
        (nombre, indice) =>
            listaNombres.findIndex(
                otro => otro.toLowerCase() === nombre.toLowerCase()
            ) === indice
    );

    if (nombresUnicos.length !== listaNombres.length) {
        mensajeError.textContent =
            "Hay nombres repetidos. Revisá la lista antes de sortear.";
        return;
    }

    // Validar que haya suficientes participantes
    if (listaNombres.length < cantidad) {
        mensajeError.textContent =
            `Necesitás ingresar al menos ${cantidad} participantes para realizar este sorteo.`;
        return;
    }

    // Mezclar nombres al azar
    const participantesMezclados = [...listaNombres];

    for (let i = participantesMezclados.length - 1; i > 0; i--) {

        const j = Math.floor(Math.random() * (i + 1));

        [participantesMezclados[i], participantesMezclados[j]] =
            [participantesMezclados[j], participantesMezclados[i]];

    }

    // Seleccionar una o dos personas
    const elegidos = participantesMezclados.slice(0, cantidad);

    // Mostrar resultado
    nombresElegidos.innerHTML = "";

    elegidos.forEach(nombre => {

        const elemento = document.createElement("p");

        elemento.className = "nombre-elegido";
        elemento.textContent = nombre;

        nombresElegidos.appendChild(elemento);

    });

    resultadoAzar.hidden = false;

});


// REALIZAR OTRO SORTEO

nuevoSorteo.addEventListener("click", () => {

    resultadoAzar.hidden = true;
    mensajeError.textContent = "";

});
