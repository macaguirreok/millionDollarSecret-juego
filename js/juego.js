
// ==========================================
// MILLION DOLLAR SECRET
// SISTEMA DE JUEGOS POR RONDA
// ==========================================


// Obtener la ronda seleccionada
const parametros = new URLSearchParams(window.location.search);

const numeroRonda = parametros.get("ronda") || "1";


// ==========================================
// CONTENIDO DE LOS OCHO JUEGOS
// ==========================================

const juegos = {

    // ======================================
    // RONDA 1
    // ======================================

    1: {

        titulo: "NO HAY JUEGO",
        contenido: `En la primer ronda, se pasa directamente al debate, se charla entre todos los participantes sobre teorías y sospechosos, mientras el millonario intenta cumplir su misión secreta.`
    },


    // ======================================
    // RONDA 2
    // ======================================

    2: {

        titulo: "DOS VERDADES Y UNA MENTIRA",

        contenido: `

            <h3>CONSIGNA</h3>

            <p>
                Una vez realizado el sorteo de equipos, cada participante
                deberá escribir tres afirmaciones sobre sí mismo:
                dos deberán ser verdaderas y una deberá ser falsa.
            </p>

            <p>
                Los participantes tendrán cinco minutos para pensar
                sus afirmaciones y enviárselas por WhatsApp al anfitrión.
            </p>

            <p>
                Una vez recopiladas todas las respuestas por el anfitrión,
                cada participante dirá en voz alta sus dos verdades y su
                mentira y el equipo contrario intentará
                identificar cuál de las tres afirmaciones es mentira.
            </p>

            <h3>REGLAS DEL JUEGO</h3>

            <ul>
                <li>Cada participante deberá enviar dos verdades y una mentira.</li>
                <li>Las afirmaciones deberán ser sobre uno mismo.</li>
                <li>Los equipos deberán debatir antes de dar sus respuestas.</li>
                <li>Cada identificación correcta sumará un punto.</li>
            </ul>

            <div class="destacado-juego">
                <h3>¿QUIÉN GANA?</h3>

                <p>
                    El equipo que consiga la mayor cantidad de aciertos
                    obtendrá el pase a la
                    <strong>SALA DE LOS TROFEOS</strong>.
                </p>
            </div>

        `
    },


    // ======================================
    // RONDA 3
    // ======================================

    3: {

        titulo: "¿CÓMO TE VEO?",

        contenido: `

            <div class="aviso-juego">
                <strong>ATENCIÓN: ESTA RONDA NO REQUIERE SORTEO DE EQUIPOS.</strong>
            </div>

            <h3>CONSIGNA</h3>

            <p>
                Se formará un círculo por cada equipo, integrado por
                los participantes que continúen en el juego.
            </p>

            <p>
                Cada participante deberá observar a la persona que tiene
                a su derecha y elegir una sola palabra que describa cómo
                cree que se siente o cómo percibe a esa persona en este
                momento, con respecto al juego.
            </p>

            <p>
                Una vez elegida la palabra, deberá enviársela en privado
                al anfitrión, sin revelar a quién está describiendo.
            </p>

            <p>
                Cuando todos hayan enviado sus respuestas, el anfitrión
                las leerá en voz alta y los participantes deberán intentar
                adivinar a quién intentó describir cada persona.
                Cada participante le enviará un mensaje al anfitrión con
                la respuesta.
            </p>

            <h3>REGLAS DEL JUEGO</h3>

            <ul>
                <li>Cada descripción deberá consistir en una sola palabra.</li>
                <li>No se podrá revelar a quién está dirigida.</li>
                <li>Cada identificación correcta sumará un punto.</li>
                <li>Los participantes deberán adivinar a quién describe cada palabra.</li>
            </ul>

            <div class="destacado-juego">
                <h3>¿QUIÉNES GANAN?</h3>

                <p>
                    Los tres participantes que consigan la mayor cantidad
                    de aciertos obtendrán el pase a la
                    <strong>SALA DE LOS TROFEOS</strong>.
                </p>
            </div>

        `
    },


    // ======================================
    // RONDA 4
    // ======================================

    4: {

        titulo: "¿DE QUIÉN ES ESA HISTORIA?",

        contenido: `

            <h3>CONSIGN A</h3>

            <p>
                Cada participante deberá escribir una anécdota personal
                que nunca haya contado al resto del grupo o que muy pocas
                personas conozcan.
            </p>

            <p>
                Una vez recibidas todas las historias, el anfitrión
                las recopilará y las leerá en voz alta, sin revelar
                quién escribió cada una.
            </p>

            <p>
                Cada equipo deberá debatir e intentar descubrir
                quién es el autor de cada anécdota.
            </p>

            <h3>REGLAS DEL JUEGO</h3>

            <ul>
                <li>Las anécdotas deberán enviarse de manera privada al anfitrión.</li>
                <li>No se podrá revelar la identidad del autor.</li>
                <li>Cada identificación correcta sumará un punto.</li>
                <li>Los equipos se enfrentarán en una competencia al mejor de cinco.</li>
            </ul>

            <div class="destacado-juego">
                <h3>¿QUIÉN GANA?</h3>

                <p>
                    El equipo que consiga más aciertos y resulte ganador
                    de la competencia obtendrá el pase a la
                    <strong>SALA DE LOS TROFEOS</strong>.
                </p>
            </div>

        `
    },


    // ======================================
    // RONDA 5
    // ======================================

    5: {

        titulo: "¿QUÉ ELEGIRÍA?",

        contenido: `

            <h3>CONSIGNA</h3>

            <p>
                Una vez realizado el sorteo de equipos, cada grupo
                elegirá a un participante para enfrentarse a un
                representante del equipo contrario.
            </p>

            <p>
                El anfitrión seleccionará previamente a otro integrante
                de cada equipo y propondrá distintas situaciones con
                dos opciones posibles.
            </p>

            <p>
                Cada representante deberá adivinar qué opción elegiría
                ese compañero de su propio equipo.
            </p>

            <h3>REGLAS DEL JUEGO</h3>

            <ul>
                <li>Los representantes deberán responder sin consultar al compañero elegido.</li>
                <li>Cada respuesta acertada sumará un punto.</li>
                <li>Se realizarán varias preguntas hasta completar la competencia.</li>
            </ul>

            <h3>EJEMPLOS DE PREGUNTAS</h3>

            <ol>
                <li>¿Preferiría pelear contra 100 patos del tamaño de un caballo o contra un caballo del tamaño de un pato?</li>

                <li>¿Preferiría cantar todo lo que dice o bailar cada vez que camina?</li>

                <li>¿Preferiría vivir un año sin celular o un año sin poder mentir?</li>

                <li>¿Preferiría poder leer la mente de todos o que todos puedan leer la suya?</li>

                <li>¿Preferiría hacerse famoso por un papelón o pasar desapercibido toda su vida?</li>

                <li>¿Preferiría tener que decir siempre lo que piensa o no poder volver a dar su opinión?</li>

                <li>¿Preferiría despertarse con 10 millones de pesos o poder viajar gratis por el mundo durante un año?</li>

                <li>¿Preferiría usar el mismo conjunto de ropa durante un año o comer siempre la misma comida?</li>

                <li>¿Preferiría que su vida tuviera música de fondo o que alguien narrara en voz alta todo lo que hace?</li>

                <li>¿Preferiría intercambiar cuerpos con alguien de su familia durante una semana o vivir una semana sin poder hablar?</li>
            </ol>

            <div class="destacado-juego">
                <h3>¿QUIÉN GANA?</h3>

                <p>
                    El equipo que demuestre conocer mejor a sus integrantes
                    y consiga la mayor cantidad de aciertos obtendrá el pase
                    a la <strong>SALA DE LOS TROFEOS</strong>.
                </p>
            </div>

        `
    },


    // ======================================
    // RONDA 6
    // ======================================

    6: {

        titulo: "DEFENDÉ LO INDEFENDIBLE",

        contenido: `

            <h3>CONSIGNA</h3>

            <p>
                Una vez realizado el sorteo de equipos, el anfitrión
                propondrá situaciones absurdas o afirmaciones disparatadas.
            </p>

            <p>
                Cada equipo deberá elegir a un representante que tendrá
                diez minutos para preparar, junto con sus compañeros,
                el mejor argumento posible para defender la postura asignada,
                aunque no esté de acuerdo con ella.
            </p>

            <p>
                Una vez terminado el tiempo de preparación, cada
                representante tendrá un minuto para presentar su discurso
                e intentar convencer al público.
            </p>

            <h3>REGLAS DEL JUEGO</h3>

            <ul>
                <li>Cada equipo deberá elegir un representante.</li>
                <li>Los equipos tendrán diez minutos para preparar su defensa.</li>
                <li>Cada representante tendrá un minuto para exponer su argumento.</li>
                <li>El anfitrión y los participantes restantes decidirán cuál fue la defensa más convincente y divertida.</li>
            </ul>

            <h3>EJEMPLOS DE SITUACIONES</h3>

            <ul>
                <li>Convencer a todos de que dormir es una pérdida de tiempo.</li>
                <li>Defender que la pizza con ananá debería ser patrimonio de la humanidad.</li>
                <li>Explicar por qué los gatos serían mejores presidentes que los humanos.</li>
                <li>Convencer a alguien de que gastar dinero es una forma de ahorrar.</li>
            </ul>

            <div class="destacado-juego">
                <h3>¿QUIÉN GANA?</h3>

                <p>
                    El equipo que consiga más victorias en las distintas
                    defensas obtendrá el pase a la
                    <strong>SALA DE LOS TROFEOS</strong>.
                </p>
            </div>

        `
    },


    // ======================================
    // RONDA 7
    // ======================================

    7: {

        titulo: "¡PONETE EN MI LUGAR!",

        contenido: `

            <h3>CONSIGNA</h3>

            <p>
                Una vez realizado el sorteo de equipos, cada grupo
                elegirá a dos representantes para participar.
            </p>

            <p>
                El anfitrión les asignará una situación inesperada
                que deberán representar mediante una pequeña actuación,
                sin revelar directamente de qué se trata.
            </p>

            <p>
                Los integrantes del equipo contrario deberán observar
                la actuación e intentar adivinar cuál es la situación
                que están representando.
            </p>

            <h3>REGLAS DEL JUEGO</h3>

            <ul>
                <li>Cada equipo deberá elegir dos representantes.</li>
                <li>Los participantes deberán representar la situación sin revelar directamente la respuesta.</li>
                <li>Cada situación adivinada correctamente sumará un punto.</li>
                <li>El equipo contrario será el encargado de adivinar.</li>
            </ul>

            <h3>EJEMPLOS DE SITUACIONES</h3>

            <ul>
                <li>Descubrir que ganaste la lotería, pero perdiste el billete.</li>
                <li>Intentar explicar por qué llegaste tarde sin tener excusas.</li>
                <li>Ser descubierto espiando una conversación ajena.</li>
                <li>Convencer a tu familia de que sos un extraterrestre.</li>
                <li>Intentar disimular que rompiste algo muy caro.</li>
            </ul>

            <div class="destacado-juego">

                <h3>EJEMPLO CONCRETO</h3>

                <p>
                    <strong>Convencer a tu familia de que sos un extraterrestre.</strong>
                </p>

                <p>El participante podría:</p>

                <ul>
                    <li>Decir que nunca entendió por qué los humanos comen tres veces al día.</li>
                    <li>Preguntar si alguien más puede escuchar señales provenientes del techo.</li>
                    <li>Inventar que necesita cargar energía durmiendo dentro de un placard.</li>
                    <li>Actuar sorprendido cuando alguien menciona la Tierra.</li>
                </ul>

                <p>
                    <strong>IMPORTANTE:</strong> No podrá decir
                    «soy un extraterrestre» ni mencionar directamente
                    la respuesta.
                </p>

            </div>

            <div class="destacado-juego">
                <h3>¿QUIÉN GANA?</h3>

                <p>
                    El equipo que consiga la mayor cantidad de aciertos
                    obtendrá el pase a la
                    <strong>SALA DE LOS TROFEOS</strong>.
                </p>
            </div>

        `
    },


    // ======================================
    // RONDA 8 - FINAL
    // ======================================

    8: {

        titulo: "EL DESAFÍO VISUAL",

        contenido: `

            <h3>CONSIGNA</h3>

            <p>
                En esta ronda se presentará una imagen con múltiples
                elementos, objetos o situaciones que deberán ser
                identificados por los participantes.
            </p>

            <p>
                El objetivo será observar detenidamente la imagen
                y descubrir la mayor cantidad de elementos posibles.
            </p>

            <h3>REGLAS DEL JUEGO</h3>

            <ul>
                <li>Los participantes deberán observar atentamente la imagen.</li>
                <li>Cada elemento identificado correctamente sumará un punto.</li>
                <li>Gana quien consiga identificar la mayor cantidad de elementos.</li>
            </ul>

            <h3>IMAGEN DEL DESAFÍO</h3>

            <div class="espacio-imagen">
                    <button class="boton-revelar" id="boton-revelar">
        REVELAR IMAGEN
    </button>

    <img
        src="imagenes/imagenFinal.png"
        alt="Imagen del desafío visual"
        id="imagen-final"
        style="display: none;"
    >

            </div>

            <div class="destacado-juego">
                <h3>¡QUE COMIENCE EL DESAFÍO!</h3>

                <p>
                    ¡Observá cada detalle! Puede haber más de una
                    sorpresa escondida en la imagen.
                </p>
            </div>

        `
    }

};


// ==========================================
// MOSTRAR EL JUEGO DE LA RONDA SELECCIONADA
// ==========================================

const contenedor = document.getElementById("contenido-juego");

const juego = juegos[numeroRonda];


// Si existe la ronda, mostrar su contenido
if (juego) {

    contenedor.innerHTML = `

        <div class="encabezado-juego">

            <p class="numero-ronda">
                RONDA ${numeroRonda}
            </p>

            <h2>${juego.titulo}</h2>

        </div>

        <div class="texto-juego">

            ${juego.contenido}

        </div>

    `;

    document.title = `Million Dollar Secret | ${juego.titulo}`;

} else {

    contenedor.innerHTML = `

        <h2>RONDA NO ENCONTRADA</h2>

        <p>
            No se pudo encontrar el juego correspondiente
            a esta ronda.
        </p>

    `;

}


// ==========================================
// BOTÓN PARA VOLVER AL MENÚ PRINCIPAL
// ==========================================

const botonVolver = document.getElementById("volver");

botonVolver.href = "panel.html";


// REVELAR IMAGEN DE LA RONDA FINAL
const botonRevelar = document.getElementById("boton-revelar");
const imagenFinal = document.getElementById("imagen-final");

if (botonRevelar && imagenFinal) {

    botonRevelar.addEventListener("click", () => {

        // Mostrar imagen
        imagenFinal.style.display = "block";
        botonRevelar.style.display = "none";

        // Crear contador
        const contador = document.createElement("p");
        contador.id = "contador-imagen";
        contador.className = "contador-imagen";
        contador.textContent = "TIEMPO RESTANTE: 60 SEGUNDOS";

        imagenFinal.parentElement.appendChild(contador);

        let segundos = 60;

        const intervalo = setInterval(() => {

            segundos--;

            contador.textContent = `TIEMPO RESTANTE: ${segundos} SEGUNDOS`;

            // Cuando termina el minuto
            if (segundos <= 0) {

                clearInterval(intervalo);

                imagenFinal.style.display = "none";
                contador.textContent = "¡TIEMPO TERMINADO!";

            }

        }, 1000);

    });

}
