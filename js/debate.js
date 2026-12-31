
// =====================================
// MILLION DOLLAR SECRET - DEBATE
// =====================================

// IDENTIFICAR LA RONDA

const parametros = new URLSearchParams(window.location.search);
const numeroRonda = parametros.get("ronda") || "1";


// CONTENIDO DE CADA RONDA

const debates = {

    1: {
        titulo: "PRIMERAS SOSPECHAS",
        tiempo: 10,
        contenido: `
            <p>
                Tenemos muy poca información sobre el millonario, pero eso no
                significa que no podamos empezar a investigar.
            </p>

            <p>
                Durante este espacio, podrán compartir pequeños detalles,
                observaciones y sospechas que hayan surgido hasta el momento.
                Cada comentario puede ser una pista, o quizás una simple
                coincidencia...
            </p>

            <p>
                Mientras tanto, el millonario intentará cumplir con su misión
                secreta sin levantar sospechas.
            </p>

            <div class="nota-debate">
                <strong>TIEMPO DE DEBATE:</strong> 10 minutos de charla grupal.
            </div>
        `
    },

    2: {
        titulo: "DOS EQUIPOS, DOS VERSIONES",
        tiempo: 10,
        contenido: `
            <p>
                Se utilizará el sorteo de la aplicación para dividir a los
                participantes en dos equipos. Uno permanecerá en el sillón
                y el otro se ubicará en la mesa.
            </p>

            <p>
                Una vez realizado el sorteo, deberán regresar a esta página.
                El anfitrión iniciará el contador cuando la persona que haya
                ingresado a la Sala de los Trofeos regrese al salón.
            </p>

            <p>
                Cada equipo tendrá su propio espacio para debatir, compartir
                teorías y analizar las sospechas que hayan surgido. Mientras
                tanto, el millonario continuará intentando cumplir su misión
                secreta.
            </p>

            <div class="nota-debate">
                <strong>IMPORTANTE:</strong> Cada equipo dispone de 10 minutos.
                El tiempo transcurrirá de igual manera para ambos, por lo que 
                hay que estar atentos, tener una oreja en el equipo que nos tocó
                y la otra en el otro equipo, por las dudas.
            </div>
        `
    },

    3: {
        titulo: "CARA A CARA: LAS PALABRAS HABLAN",
        tiempo: 5,
        contenido: `
            <p>
                En esta ronda, el anfitrión organizará encuentros individuales
                de cinco minutos entre los participantes.
            </p>

            <p>
                Cada persona tendrá primero cinco minutos para conversar con
                quien le tocó a su derecha, es decir, la persona a la que votó.
                Luego tendrá otros cinco minutos para conversar con quien
                la votó.
            </p>

            <p>
                Durante cada encuentro, el anfitrión revelará la palabra
                con la que esa persona fue descrita.
            </p>

            <p>
                Podrán preguntar por qué eligieron esa palabra, discutir
                la pista, intentar interpretarla, formar alianzas o compartir
                sus sospechas sobre los demás.
            </p>

            <div class="nota-debate">
                <strong>TIEMPO:</strong> Cinco minutos por encuentro.
                El anfitrión deberá reiniciar el contador para cada nueva charla.
            </div>
        `
    },

    4: {
        titulo: "PREGUNTAS SIN AUTOR",
        tiempo: 10,
        contenido: `
            <p>
                Al igual que en la ronda anterior, los participantes se
                dividirán en dos equipos: uno permanecerá en el sillón
                y el otro en la mesa.
            </p>

            <p>
                Además, el anfitrión enviará un mensaje privado a cada
                participante para preguntar si desea hacerle una pregunta
                a alguien del grupo.
            </p>

            <p>
                El anfitrión transmitirá cada pregunta a la persona
                correspondiente, sin revelar quién la formuló.
                Quien reciba la pregunta podrá decidir libremente
                si desea responderla o no.
            </p>

            <p>
                Responder puede beneficiarlo o perjudicarlo: cada participante
                deberá evaluar si la información que comparte juega a su favor.
                Si decide contestar, el anfitrión le hará llegar su respuesta
                a quien formuló la pregunta.
            </p>

            <div class="nota-debate">
                <strong>TIEMPO:</strong> Cada equipo dispone de 10 minutos
                de debate. El anfitrión organizará los turnos y reiniciará
                el contador para el segundo equipo. En este debate, si podremos
                escuchar por turnos a cada equipo debatir por separado.
            </div>
        `
    },

    5: {
        titulo: "CONVERSACIONES ESTRATÉGICAS",
        tiempo: 10,
        contenido: `
            <p>
                Llegó el momento de elegir con quién hablar.
                Cada participante deberá solicitar una conversación
                con al menos dos personas. (Solo es para que el
                anfitrión tenga para elegir, pero solo se decidirá por una).
            </p>

            <p>
                A medida que los participantes acepten las invitaciones,
                el anfitrión organizará y asignará los encuentros.
                Cada conversación tendrá una duración máxima de diez minutos,
                aunque podrá finalizar antes si ambas personas consideran
                que ya no tienen nada más para compartir.
            </p>

            <p>
                Cuando el anfitrión lo indique, mediante un mensaje,
                deberán regresar a la mesa.
            </p>

            <div class="nota-debate">
                <strong>RECUERDEN:</strong> Cada charla es una oportunidad
                para descubrir información, construir alianzas o sembrar dudas.
                En esta ronda solo se podrá hablar con una persona. 
            </div>
        `
    },

    6: {
        titulo: "VERDADES, MENTIRAS Y SOSPECHAS",
        tiempo: 10,
        contenido: `
            <p>
                Antes de comenzar, el anfitrión contará con diez minutos
                para coordinar esta dinámica con sus colaboradores.
                Previamente, el millonario le habrá enviado varias verdades
                sobre sí mismo.
            </p>

            <p>
                Luego, el anfitrión enviará a cada participante un mensaje
                privado con una verdad y una mentira sobre el millonario.
                ¡Pero atención! No todos recibirán la misma información.
            </p>

            <p>
                El objetivo será intentar descubrir quién es el millonario
                a partir de las pistas recibidas, las sospechas acumuladas
                y la información que puedan obtener de los demás.
            </p>

            <p>
                Cada participante podrá decidir si comparte sus pistas,
                si las guarda para sí mismo o si utiliza esa información
                para intentar confundir a los demás.
            </p>

            <p>
                Al igual que en la ronda anterior, cada persona podrá solicitar
                hablar con alguien. Si no logra coordinar un encuentro,
                el anfitrión se encargará de asignarle uno.
            </p>

            <div class="nota-debate">
                <strong>TIEMPO:</strong> El anfitrión dispone de 10 minutos
                para coordinar la dinámica con sus colaboradores antes
                de comenzar las conversaciones. En esta ronda se podrá decidir hablar 
                con una sola persona, o máximo dos.
            </div>
        `
    },

    7: {
        titulo: "LA ÚLTIMA GRAN CONVERSACIÓN",
        tiempo: 10,
        contenido: `
            <p>
                Ya quedan muy pocos participantes y cada palabra puede
                marcar la diferencia.
            </p>

            <p>
                En esta oportunidad, todos los que continúan en juego
                podrán conversar libremente entre sí, compartir sus últimas
                teorías, confrontar sospechas y tratar de llegar a una
                conclusión sobre la identidad del millonario.
            </p>

            <p>
                Aprovechen este último espacio para escuchar, observar
                y decidir en quién confiar antes de que llegue el momento
                de la verdad.
            </p>

            <div class="nota-debate">
                <strong>TIEMPO:</strong> 10 minutos de debate grupal.
            </div>
        `
    },

    8: {
        titulo: "EL MOMENTO DE LA VERDAD",
        tiempo: 5,
        contenido: `
            <p>
                En esta ronda no habrá espacio de debate si es que el millonario
                sigue siendo el de la ronda anterior.
                Una vez finalizado el juego y definido el podio
                con el primer, segundo y tercer puesto, llegará
                el momento de pasar al desafío final.

                En el caso de que haya un nuevo millonario en esta última ronda, 
                se dará un debate de cinco minutos, sin pistas.
            </p>

            <div class="nota-debate">
                <strong>PRÓXIMO DESAFÍO:</strong> ¡EL JUEGO DE LAS TRES CAJAS!
            </div>
        `
    }

};


// MOSTRAR LA RONDA CORRESPONDIENTE

const debate = debates[numeroRonda];

const numeroRondaElemento = document.getElementById("numero-ronda");
const tituloDebate = document.getElementById("titulo-debate");
const contenidoDebate = document.getElementById("contenido-debate");
const panelContador = document.getElementById("panel-contador");

if (debate) {

    numeroRondaElemento.textContent = `RONDA ${numeroRonda}`;
    tituloDebate.textContent = debate.titulo;
    contenidoDebate.innerHTML = debate.contenido;

    document.title = `Million Dollar Secret | ${debate.titulo}`;

    if (debate.sinDebate) {
        panelContador.style.display = "none";
    }

} else {

    numeroRondaElemento.textContent = "RONDA NO ENCONTRADA";
    tituloDebate.textContent = "No hay información disponible";
    contenidoDebate.textContent = "Volvé al menú e ingresá a una ronda válida.";
    panelContador.style.display = "none";

}


// =====================================
// CONTADOR REGRESIVO
// =====================================

let tiempoRestante = debate ? debate.tiempo * 60 : 0;
let intervalo = null;

const reloj = document.getElementById("reloj");
const botonIniciar = document.getElementById("iniciar-contador");
const botonPausar = document.getElementById("pausar-contador");
const botonReiniciar = document.getElementById("reiniciar-contador");
const estadoContador = document.getElementById("estado-contador");


// MOSTRAR TIEMPO

function actualizarReloj() {

    const minutos = Math.floor(tiempoRestante / 60);
    const segundos = tiempoRestante % 60;

    reloj.textContent =
        `${String(minutos).padStart(2, "0")}:${String(segundos).padStart(2, "0")}`;

}

actualizarReloj();


// INICIAR

botonIniciar.addEventListener("click", () => {

    if (intervalo !== null || tiempoRestante <= 0) {
        return;
    }

    estadoContador.textContent = "¡El debate está en marcha!";
    
    intervalo = setInterval(() => {

        tiempoRestante--;

        actualizarReloj();

        if (tiempoRestante <= 0) {

            clearInterval(intervalo);
            intervalo = null;

            tiempoRestante = 0;
            actualizarReloj();

            estadoContador.textContent = "¡TIEMPO TERMINADO! Regresen al salón.";

        }

    }, 1000);

});


// PAUSAR

botonPausar.addEventListener("click", () => {

    if (intervalo !== null) {

        clearInterval(intervalo);
        intervalo = null;

        estadoContador.textContent = "Contador pausado.";

    }

});


// REINICIAR

botonReiniciar.addEventListener("click", () => {

    if (intervalo !== null) {
        clearInterval(intervalo);
        intervalo = null;
    }

    tiempoRestante = debate.tiempo * 60;

    actualizarReloj();

    estadoContador.textContent = "Contador reiniciado. Listos para comenzar.";

});
