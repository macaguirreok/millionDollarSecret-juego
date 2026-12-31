
// ================================
// ELEMENTOS DEL HTML
// ================================

const cantidad = document.getElementById("cantidad");
const listaNombres = document.getElementById("lista-nombres");

const configuracion = document.getElementById("configuracion");
const revelacion = document.getElementById("revelacion");
const finalSorteo = document.getElementById("final-sorteo");

const btnPreparar = document.getElementById("btn-preparar");
const btnRevelar = document.getElementById("btn-revelar");
const btnSiguiente = document.getElementById("btn-siguiente");

const nombreParticipante = document.getElementById("nombre-participante");
const resultado = document.getElementById("resultado");
const equipoRevelado = document.getElementById("equipo-revelado");


// ================================
// VARIABLES DEL SORTEO
// ================================

let participantes = [];
let equipos = [];
let turnoActual = 0;


// ================================
// GENERAR CAMPOS PARA LOS NOMBRES
// ================================

function generarCampos() {

    const total = Number(cantidad.value);

    listaNombres.innerHTML = "";

    // Verificar que la cantidad sea válida
    if (total < 2 || total > 11 || !Number.isInteger(total)) {
        return;
    }

    // Crear un campo por participante
    for (let i = 0; i < total; i++) {

        const input = document.createElement("input");

        input.type = "text";
        input.placeholder = `Nombre del participante ${i + 1}`;
        input.classList.add("campo-nombre");

        listaNombres.appendChild(input);
    }
}


// GENERAR CAMPOS AL CARGAR LA PÁGINA
generarCampos();


// ACTUALIZAR CAMPOS CUANDO CAMBIA LA CANTIDAD
cantidad.addEventListener("change", generarCampos);


// ================================
// MEZCLAR LOS EQUIPOS ALEATORIAMENTE
// ================================

function mezclar(array) {

    for (let i = array.length - 1; i > 0; i--) {

        const j = Math.floor(Math.random() * (i + 1));

        [array[i], array[j]] = [array[j], array[i]];
    }

    return array;
}


// ================================
// PREPARAR EL SORTEO
// ================================

btnPreparar.addEventListener("click", function () {

    const total = Number(cantidad.value);

    // VALIDAR CANTIDAD
    if (!Number.isInteger(total) || total < 2 || total > 11) {

        alert("La cantidad debe estar entre 2 y 11 participantes.");

        return;
    }

    const campos = document.querySelectorAll(".campo-nombre");

    participantes = [];

    // RECUPERAR LOS NOMBRES
    campos.forEach(campo => {

        participantes.push(campo.value.trim());

    });

    // VALIDAR QUE TODOS LOS CAMPOS ESTÉN COMPLETOS
    if (participantes.some(nombre => nombre === "")) {

        alert("¡Faltan nombres! Completá todos los participantes.");

        return;
    }

    // EVITAR NOMBRES REPETIDOS
    const nombresUnicos = participantes.map(nombre =>
        nombre.toLowerCase()
    );

    if (new Set(nombresUnicos).size !== participantes.length) {

        alert("Hay nombres repetidos. Revisalos antes de continuar.");

        return;
    }


    // ================================
    // CREAR LOS DOS EQUIPOS
    // ================================

    const mitad = Math.floor(total / 2);

    let cantidadImperiales = mitad;
    let cantidadSoberanos = mitad;

    // SI HAY UN PARTICIPANTE IMPAR,
    // DECIDIR ALEATORIAMENTE QUÉ EQUIPO
    // RECIBE UNA PERSONA MÁS

    if (total % 2 !== 0) {

        if (Math.random() < 0.5) {

            cantidadImperiales++;

        } else {

            cantidadSoberanos++;

        }
    }

    // CREAR LA LISTA DE EQUIPOS
    equipos = [];

    for (let i = 0; i < cantidadImperiales; i++) {

        equipos.push("LOS IMPERIALES");

    }

    for (let i = 0; i < cantidadSoberanos; i++) {

        equipos.push("LOS SOBERANOS");

    }

    // MEZCLAR LOS EQUIPOS
    mezclar(equipos);


    // ================================
    // COMENZAR EL SORTEO
    // ================================

    turnoActual = 0;

    configuracion.hidden = true;
    revelacion.hidden = false;

    mostrarParticipante();

});


// ================================
// MOSTRAR PARTICIPANTE ACTUAL
// ================================

function mostrarParticipante() {

    nombreParticipante.textContent = participantes[turnoActual];

    // OCULTAR RESULTADO ANTERIOR
    resultado.hidden = true;

    // MOSTRAR BOTÓN DE REVELACIÓN
    btnRevelar.hidden = false;

    // OCULTAR BOTÓN SIGUIENTE
    btnSiguiente.hidden = true;

}


// ================================
// REVELAR EQUIPO
// ================================

btnRevelar.addEventListener("click", function () {

    equipoRevelado.textContent = equipos[turnoActual];

    resultado.hidden = false;

    btnRevelar.hidden = true;

    btnSiguiente.hidden = false;

});


// ================================
// PASAR AL SIGUIENTE PARTICIPANTE
// ================================

btnSiguiente.addEventListener("click", function () {

    turnoActual++;

    // SI YA PARTICIPARON TODOS
    if (turnoActual >= participantes.length) {

        revelacion.hidden = true;

        finalSorteo.hidden = false;

        return;
    }

    // MOSTRAR SIGUIENTE PARTICIPANTE
    mostrarParticipante();

});
