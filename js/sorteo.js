
// ELEMENTOS DEL HTML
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
const rolRevelado = document.getElementById("rol-revelado");

// VARIABLES DEL SORTEO
let participantes = [];
let roles = [];
let turnoActual = 0;


// GENERAR LOS CAMPOS PARA LOS NOMBRES
function generarCampos() {
    const total = Number(cantidad.value);

    listaNombres.innerHTML = "";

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


// PREPARAR EL SORTEO
btnPreparar.addEventListener("click", function () {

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
    const nombresUnicos = participantes.map(nombre => nombre.toLowerCase());

    if (new Set(nombresUnicos).size !== participantes.length) {
        alert("Hay nombres repetidos. Revisalos antes de continuar.");
        return;
    }

    // CREAR LOS ROLES
    roles = Array(participantes.length - 1).fill("CIVIL");

    // AGREGAR UN ÚNICO MILLONARIO
    roles.push("MILLONARIO");

    // MEZCLAR LOS ROLES ALEATORIAMENTE
    for (let i = roles.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [roles[i], roles[j]] = [roles[j], roles[i]];
    }

    // COMENZAR EL SORTEO
    turnoActual = 0;

    configuracion.hidden = true;
    revelacion.hidden = false;

    mostrarParticipante();
});


// MOSTRAR AL PARTICIPANTE ACTUAL
function mostrarParticipante() {

    nombreParticipante.textContent = participantes[turnoActual];

    // OCULTAR EL RESULTADO ANTERIOR
    resultado.hidden = true;

    // MOSTRAR EL BOTÓN DE REVELAR
    btnRevelar.hidden = false;

    // OCULTAR EL BOTÓN SIGUIENTE HASTA REVELAR
    btnSiguiente.hidden = true;
}


// REVELAR EL ROL
btnRevelar.addEventListener("click", function () {

    rolRevelado.textContent = roles[turnoActual];

    resultado.hidden = false;

    btnRevelar.hidden = true;
    btnSiguiente.hidden = false;

});


// PASAR AL SIGUIENTE PARTICIPANTE
btnSiguiente.addEventListener("click", function () {

    turnoActual++;

    // SI YA PARTICIPARON TODOS
    if (turnoActual >= participantes.length) {

        revelacion.hidden = true;
        finalSorteo.hidden = false;

        return;
    }

    // MOSTRAR EL SIGUIENTE
    mostrarParticipante();

});
