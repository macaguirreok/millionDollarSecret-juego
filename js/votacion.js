
// =====================================
// MILLION DOLLAR SECRET - VOTACIÓN
// =====================================

// IDENTIFICAR LA RONDA

const parametros = new URLSearchParams(window.location.search);
const numeroRonda = parametros.get("ronda") || "1";


// CONTENIDO DE CADA RONDA

const votaciones = {

    1: {
        titulo: "EL MOMENTO DE LA VERDAD",
        subtitulo: "Una última oportunidad para defenderse.",
        contenido: `
            <h3>REVELACIÓN DE LAS MISIONES</h3>

            <p>
                Antes de comenzar el debate, el anfitrión revelará si el
                millonario logró completar su misión secreta y cuál era
                el beneficio que obtuvo o el castigo que deberá afrontar.
            </p>

            <p>
                Si algún otro participante tenía una misión secreta,
                el anfitrión también revelará si logró cumplirla o no,
                junto con su correspondiente beneficio o castigo.
            </p>

            <h3>EL ÚLTIMO DEBATE</h3>

            <p>
                Llegó el momento de poner todas las cartas sobre la mesa.
                Cada participante podrá compartir sus conclusiones,
                explicar sus sospechas y expresar a quién considera
                que es el millonario.
            </p>

            <p>
                Las personas acusadas tendrán la oportunidad de defenderse
                y responder a las sospechas del resto. Si alguien cambia
                de opinión después de escuchar una defensa, podrá decirlo
                abiertamente y explicar por qué.
            </p>

            <p>
                Este es el momento de romper alianzas, revelar secretos,
                compartir información y reconsiderar todo lo que creían
                saber.
            </p>

            <div class="alerta-votacion">
                ¡NO SE GUARDEN NADA! Si no logran eliminar al millonario,
                podrían enviar a casa a una persona completamente inocente.
            </div>

            <h3>LA VOTACIÓN</h3>

            <p>
                Una vez finalizado el debate, cada participante emitirá
                su voto según las reglas establecidas por el anfitrión.
                La persona más votada será eliminada de la competencia.
            </p>
        `
    },

    2: {
        titulo: "EL MOMENTO DE LA VERDAD",
        subtitulo: "Las últimas piezas comienzan a encajar.",
        contenido: `
            <h3>REVELACIÓN DE LAS MISIONES</h3>

            <p>
                Antes de comenzar, el anfitrión revelará si el millonario
                logró completar su misión secreta y cuál era el beneficio
                obtenido o el castigo correspondiente.
            </p>

            <p>
                Si algún otro participante tenía una misión secreta,
                también se revelará si logró cumplirla o no, junto con
                su beneficio o castigo.
            </p>

            <h3>EL ÚLTIMO DEBATE</h3>

            <p>
                Cada participante tendrá la oportunidad de compartir
                sus conclusiones, presentar sus sospechas y explicar
                por qué considera que alguien podría ser el millonario.
            </p>

            <p>
                Las personas acusadas podrán defenderse. Cualquier
                participante que cambie de opinión después de escuchar
                una defensa podrá expresarlo en voz alta.
            </p>

            <p>
                Se pueden romper alianzas, revelar secretos y compartir
                información que hasta ahora se había mantenido oculta.
                Es la última oportunidad para convencer a los demás.
            </p>

            <div class="alerta-votacion">
                Recuerden: si el millonario no es eliminado, podrían
                estar expulsando a una persona inocente.
            </div>

            <h3>LA VOTACIÓN</h3>

            <p>
                Al finalizar el debate, todos emitirán su voto.
                La persona más votada será eliminada de la competencia.
            </p>
        `
    },

    3: {
        titulo: "EL MOMENTO DE LA VERDAD",
        subtitulo: "Cada pista cuenta. Cada palabra también.",
        contenido: `
            <h3>REVELACIÓN DE LAS MISIONES</h3>

            <p>
                El anfitrión revelará si el millonario pudo completar
                su misión secreta y cuál era su beneficio o castigo.
                También informará si algún otro participante tenía
                una misión secreta y si logró cumplirla.
            </p>

            <h3>EL ÚLTIMO DEBATE</h3>

            <p>
                Es hora de reunir todas las pistas obtenidas durante
                las conversaciones. Cada participante podrá exponer
                sus conclusiones, compartir información y explicar
                sus sospechas.
            </p>

            <p>
                Quienes hayan sido acusados podrán defenderse y responder
                a las dudas del grupo. Si una defensa logra convencer
                a alguien, podrá manifestar públicamente que cambió
                de opinión.
            </p>

            <p>
                Las alianzas pueden romperse, los secretos pueden salir
                a la luz y cualquier información puede cambiar el rumbo
                de la votación.
            </p>

            <div class="alerta-votacion">
                No olviden que una acusación equivocada puede dejar
                al millonario en juego y eliminar a un inocente.
            </div>

            <h3>LA VOTACIÓN</h3>

            <p>
                Cuando el anfitrión dé por finalizado el debate,
                cada participante emitirá su voto. La persona más votada
                será eliminada.
            </p>
        `
    },

    4: {
        titulo: "EL MOMENTO DE LA VERDAD",
        subtitulo: "Las preguntas ya fueron hechas. Ahora llegan las respuestas.",
        contenido: `
            <h3>REVELACIÓN DE LAS MISIONES</h3>

            <p>
                El anfitrión comenzará revelando si el millonario logró
                cumplir su misión secreta y cuál era su beneficio o castigo.
                Si existió otra misión secreta, también informará si fue
                completada y cuál era su consecuencia.
            </p>

            <h3>EL ÚLTIMO DEBATE</h3>

            <p>
                Es el momento de analizar las respuestas recibidas,
                las preguntas que quedaron sin contestar y toda la
                información acumulada durante la ronda.
            </p>

            <p>
                Cada participante podrá expresar sus conclusiones,
                realizar acusaciones y explicar por qué sospecha
                de determinada persona.
            </p>

            <p>
                Quienes sean acusados tendrán derecho a defenderse.
                Si alguien cambia de opinión después de escuchar
                una explicación, podrá decirlo abiertamente.
            </p>

            <p>
                Pueden revelar secretos, romper alianzas y compartir
                cualquier información que consideren importante.
            </p>

            <div class="alerta-votacion">
                ¡Cuidado con equivocarse! Si el millonario sigue
                en competencia, una persona inocente podría terminar
                eliminada en su lugar.
            </div>

            <h3>LA VOTACIÓN</h3>

            <p>
                Finalizado el debate, cada participante emitirá su voto.
                La persona más votada será eliminada.
            </p>
        `
    },

    5: {
        titulo: "EL MOMENTO DE LA VERDAD",
        subtitulo: "Después de tantas conversaciones, llegó la decisión.",
        contenido: `
            <h3>REVELACIÓN DE LAS MISIONES</h3>

            <p>
                El anfitrión revelará si el millonario logró completar
                su misión secreta y cuál era el beneficio o castigo
                correspondiente. Si algún otro participante tenía
                una misión secreta, también se revelará su resultado.
            </p>

            <h3>EL ÚLTIMO DEBATE</h3>

            <p>
                Después de las conversaciones individuales, llegó
                el momento de compartir las conclusiones.
                Cada persona podrá contar qué descubrió, qué información
                recibió y qué sospechas mantiene.
            </p>

            <p>
                Las personas acusadas tendrán la oportunidad de defenderse.
                Si alguien cambia de opinión después de escuchar
                una explicación, podrá manifestarlo en voz alta.
            </p>

            <p>
                Es momento de romper alianzas, revelar secretos
                y decidir si la información obtenida durante las charlas
                confirma o contradice las sospechas iniciales.
            </p>

            <div class="alerta-votacion">
                Una mala decisión puede dejar al millonario a salvo
                y mandar a casa a un inocente.
            </div>

            <h3>LA VOTACIÓN</h3>

            <p>
                Una vez terminado el debate, cada participante emitirá
                su voto. La persona más votada será eliminada.
            </p>
        `
    },

    6: {
        titulo: "EL MOMENTO DE LA VERDAD",
        subtitulo: "¿Qué era verdad y qué era mentira?",
        contenido: `
            <h3>REVELACIÓN DE LAS MISIONES</h3>

            <p>
                El anfitrión revelará si el millonario logró cumplir
                su misión secreta y cuál era el beneficio o castigo
                correspondiente. También informará si existió otra
                misión secreta y si fue completada.
            </p>

            <h3>EL ÚLTIMO DEBATE</h3>

            <p>
                Cada participante podrá compartir las pistas que recibió,
                explicar cuáles considera verdaderas y cuáles cree
                que eran falsas.
            </p>

            <p>
                Las personas acusadas podrán defenderse y explicar
                sus comportamientos. Si alguien cambia de opinión
                después de escuchar una defensa, podrá expresarlo
                públicamente.
            </p>

            <p>
                Es el momento de revelar información, romper alianzas
                y poner a prueba todas las teorías construidas durante
                la ronda.
            </p>

            <div class="alerta-votacion">
                Recuerden que una pista mal interpretada puede llevarlos
                a eliminar a un inocente mientras el millonario continúa
                en competencia.
            </div>

            <h3>LA VOTACIÓN</h3>

            <p>
                Cuando el anfitrión cierre el debate, todos emitirán
                su voto. La persona más votada será eliminada.
            </p>
        `
    },

    7: {
        titulo: "LA ÚLTIMA ELIMINACIÓN",
        subtitulo: "Solo tres lugares esperan en la gran final.",
        contenido: `
            <h3>REVELACIÓN DE LAS MISIONES</h3>

            <p>
                Antes del último debate, el anfitrión revelará si el
                millonario logró completar su misión secreta y cuál
                era su beneficio o castigo.
            </p>

            <p>
                Si algún otro participante tenía una misión secreta,
                también se informará si pudo cumplirla y cuál era
                su correspondiente beneficio o castigo.
            </p>

            <h3>EL ÚLTIMO DEBATE</h3>

            <p>
                Esta es la última oportunidad para hablar entre todos,
                compartir conclusiones y defenderse de las acusaciones.
                Las personas señaladas podrán explicar su versión
                y tratar de convencer al resto.
            </p>

            <p>
                Se pueden revelar secretos, romper alianzas y cambiar
                de opinión. Todo está permitido dentro del debate:
                lo importante es llegar a la votación con la mayor
                cantidad de información posible.
            </p>

            <div class="alerta-votacion">
                ¡ATENCIÓN! En esta ronda deben quedar solamente TRES
                participantes para la gran final.
            </div>

            <h3>ELIMINACIONES POR ORDEN DE VOTACIÓN</h3>

            <p>
                La cantidad de personas eliminadas dependerá de cuántos
                participantes continúen en competencia. Se eliminarán,
                en orden de votación, tantas personas como sea necesario
                para que queden exactamente tres finalistas.
            </p>

            <p>
                Si se produce un empate entre dos o más participantes,
                se realizará una nueva votación entre las personas
                empatadas. Antes de votar nuevamente, podrán contar
                con una oportunidad adicional para defenderse y
                convencer al resto.
            </p>

            <div class="alerta-votacion">
                Solo tres llegarán a la final. Cada voto puede cambiar
                el destino de la competencia.
            </div>
        `
    },

    8: {
        titulo: "LA GRAN FINAL",
        subtitulo: "Tres finalistas. Tres cajas. Un destino.",
        contenido: `
            <h3>EL PODIO</h3>

            <p>
                Llegó el momento de recordar el podio establecido
                al finalizar el juego: primer, segundo y tercer puesto.
                Cada uno tendrá un papel diferente en el desafío final.
            </p>

            <h3>EL INTERCAMBIO DE LAS CAJAS</h3>

            <p>
                El participante que obtuvo el primer puesto tendrá
                la primera oportunidad de decidir si desea intercambiar
                su caja con la de alguno de los otros dos finalistas.
                Deberá hacerlo públicamente, pero no tiene que explicar
                por qué.
            </p>

            <p>
                Después, el participante que obtuvo el segundo puesto
                tendrá la oportunidad de decidir si desea intercambiar
                su caja con la de alguno de los otros finalistas,
                teniendo en cuenta la posición en la que quedaron
                las cajas después del primer movimiento.
            </p>

            <p>
                El tercer puesto no podrá realizar intercambios:
                deberá observar y esperar el desenlace.
            </p>

            <h3>EL DESTINO FINAL</h3>

            <p>
                Cada intercambio puede cambiar por completo el resultado.
                Una decisión tomada por estrategia, intuición o sospecha
                puede terminar dejando el premio en manos de otra persona.
            </p>

            <div class="alerta-votacion">
                ¡NADIE ESTÁ A SALVO DE UNA ÚLTIMA JUGADA!
                Cuando los intercambios hayan terminado, se abrirán
                las cajas y se revelará el destino del premio.
            </div>

            <p class="frase-final">
                QUE COMIENCE LA GRAN FINAL.
            </p>
        `
    }

};


// MOSTRAR CONTENIDO

const votacion = votaciones[numeroRonda];

const numeroRondaElemento = document.getElementById("numero-ronda");
const tituloVotacion = document.getElementById("titulo-votacion");
const subtituloVotacion = document.getElementById("subtitulo-votacion");
const contenidoVotacion = document.getElementById("contenido-votacion");

if (votacion) {

    numeroRondaElemento.textContent = `RONDA ${numeroRonda}`;
    tituloVotacion.textContent = votacion.titulo;
    subtituloVotacion.textContent = votacion.subtitulo;
    contenidoVotacion.innerHTML = votacion.contenido;

    document.title = `Million Dollar Secret | ${votacion.titulo}`;

} else {

    numeroRondaElemento.textContent = "RONDA NO ENCONTRADA";
    tituloVotacion.textContent = "No hay información disponible";
    subtituloVotacion.textContent = "";
    contenidoVotacion.textContent =
        "Volvé al menú e ingresá a una ronda válida.";

}


// =====================================
// DESPEDIDA FINAL
// =====================================

const botonDespedida = document.getElementById("boton-despedida");
const mensajeFinal = document.getElementById("mensaje-final");

// El botón de despedida aparece solamente en la ronda 8
if (Number(numeroRonda) !== 8) {
    botonDespedida.style.display = "none";
}

botonDespedida.addEventListener("click", () => {

    // Ocultar el contenido anterior
    document.querySelector(".contenido-interno").style.display = "none";
    botonDespedida.style.display = "none";

    // Mostrar la despedida
    mensajeFinal.hidden = false;

    // Cambiar el encabezado
    document.querySelector(".encabezado-interno").style.display = "none";

    // Actualizar el título de la página
    document.title = "Million Dollar Secret | Gracias por jugar";

});


// ==========================================
// MARCAR RONDA COMO JUGADA
// ==========================================

const botonMarcarJugada = document.getElementById("boton-marcar-jugada");

// En la ronda 8 no se marca como jugada: se finaliza la aventura
if (Number(numeroRonda) === 8) {
    botonMarcarJugada.style.display = "none";
}

if (botonMarcarJugada) {

    if (rondaYaJugada(numeroRonda)) {
        botonMarcarJugada.textContent = "✓ RONDA YA COMPLETADA";
        botonMarcarJugada.disabled = true;
    }

    botonMarcarJugada.addEventListener("click", () => {

        const confirmar = confirm(
            `¿Querés marcar la ronda ${numeroRonda} como jugada? Ya no se podrá volver a acceder a ella.`
        );

        if (!confirmar) return;

        marcarRondaComoJugada(numeroRonda);

        botonMarcarJugada.textContent = "✓ RONDA COMPLETADA";
        botonMarcarJugada.disabled = true;

        alert("¡Ronda completada! Volvamos al panel.");
        window.location.href = "../panel.html";
    });
}
