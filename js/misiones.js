
// ========================================
// MILLION DOLLAR SECRET
// SISTEMA DE MISIONES
// ========================================


// ========================================
// ELEMENTOS DEL HTML
// ========================================

const tituloRonda = document.getElementById("titulo-ronda");
const subtituloRonda = document.getElementById("subtitulo-ronda");
const introduccionRonda = document.getElementById("introduccion-ronda");
const contenidoMision = document.getElementById("contenido-mision");


// ========================================
// INFORMACIÓN DE LAS OCHO RONDAS
// ========================================

const misiones = {

    // ====================================
    // RONDA 1
    // ====================================

    1: {
        titulo: "RONDA 1",
        subtitulo: "LA MISIÓN DEL MILLONARIO",

        introduccion:
            "El millonario recibe su primera misión secreta. A partir de este momento, deberá cumplir un desafío sin revelar a los demás cuál es su verdadero objetivo.",

        secciones: [

            {
                titulo: "✦ TU MISIÓN",
                texto:
                    "El millonario deberá inventar una frase de cinco palabras que contenga, como mínimo, cinco letras «A» en total. Su objetivo será conseguir decir esa frase durante el juego sin revelar que se trata de una misión."
            },

            {
                titulo: "✦ PRUEBA DE LA MISIÓN",
                texto:
                    "El millonario deberá escribir su frase en algún chat que tenga disponible. Ese mensaje servirá como prueba para demostrar cuál era la frase que había inventado."
            },

            {
                titulo: "✦ RECOMPENSA",
                texto:
                    "Si el millonario cumple su misión secreta, su voto tendrá valor doble en la ronda siguiente."
            },

            {
                titulo: "✦ CASTIGO",
                texto:
                    "Si no consigue cumplirla, en la siguiente ronda tiene dos votos en contra."
            },

            {
                titulo: "✦ COMIENZA EL SECRETO",
                texto:
                    "A partir de ahora, todos deberán cerrar los ojos durante cuatro minutos para que el millonario pueda escribir su frase y dejar constancia de ella en un chat. Una vez transcurrido ese tiempo y con su misión ya asignada, el millonario podrá comenzar a cumplirla."
            }

        ]
    },


    // ====================================
    // RONDA 2
    // ====================================

    2: {
        titulo: "RONDA 2",
        subtitulo: "EL ANFITRIÓN TOMA EL CONTROL",

        introduccion:
            "A partir de esta ronda, el millonario ya no será quien invente su propio desafío. El anfitrión será el encargado de decidir qué misión deberá cumplir.",

        secciones: [

            {
                titulo: "✦ ASIGNACIÓN DE LA MISIÓN",
                texto:
                    "El anfitrión deberá pensar y determinar cuál será la misión secreta del millonario. Una vez que la tenga definida, todos los participantes deberán cerrar los ojos."
            },

            {
                titulo: "✦ MENSAJE SECRETO",
                texto:
                    "Con todos los demás participantes con los ojos cerrados, el anfitrión le enviará un mensaje de WhatsApp al millonario para comunicarle su misión."
            },

            {
                titulo: "✦ IMPORTANTE",
                texto:
                    "Todos deberán tener su celular en la mano y mantenerlo en silencio. De esta manera, el millonario podrá revisar su WhatsApp sin llamar la atención ni interrumpir el desarrollo del juego.",
                tipo: "nota"
            },

            {
                titulo: "✦ RECOMPENSA Y CASTIGO",
                texto:
                    "Se mantienen las mismas condiciones de la primera ronda: si el millonario cumple su misión, su voto valdrá doble en la votación final. Si no lo consigue, tendrá dos votos en contra."
            }

        ]
    },


    // ====================================
    // RONDA 3
    // ====================================

    3: {
        titulo: "RONDA 3",
        subtitulo: "UN NUEVO DESAFÍO SECRETO",

        introduccion:
            "La dinámica continúa. El millonario deberá enfrentarse a una nueva misión, elegida por el anfitrión.",

        secciones: [

            {
                titulo: "✦ ASIGNACIÓN DE LA MISIÓN",
                texto:
                    "El anfitrión será nuevamente el encargado de determinar qué desafío deberá cumplir el millonario."
            },

            {
                titulo: "✦ MENSAJE SECRETO",
                texto:
                    "Una vez definida la misión, todos los participantes cerrarán los ojos mientras el anfitrión le envía un mensaje de WhatsApp al millonario con las instrucciones."
            },

            {
                titulo: "✦ IMPORTANTE",
                texto:
                    "Todos deberán tener el celular en la mano y mantenerlo en silencio para que el millonario pueda revisar su WhatsApp discretamente.",
                tipo: "nota"
            },

            {
                titulo: "✦ RECOMPENSA Y CASTIGO",
                texto:
                    "Continúan vigentes las condiciones anteriores: si el millonario cumple su misión, su voto valdrá doble en la votación final. Si fracasa, tendrá dos votos en contra."
            }

        ]
    },


    // ====================================
    // RONDA 4
    // ====================================

    4: {
        titulo: "RONDA 4",
        subtitulo: "UNA COMPLICIDAD INESPERADA",

        introduccion:
            "Esta ronda incorpora una nueva figura al juego: una persona recibirá una misión secundaria y tendrá la oportunidad de obtener información privilegiada sobre el millonario.",

        secciones: [

            {
                titulo: "✦ MISIÓN DEL MILLONARIO",
                texto:
                    "El anfitrión continuará siendo el encargado de elegir la misión secreta del millonario. Una vez definida, todos cerrarán los ojos mientras el anfitrión le envía las instrucciones por WhatsApp."
            },

            {
                titulo: "✦ MISIÓN SECUNDARIA",
                texto:
                    "Además del millonario, otra persona recibirá una misión secreta. Su identidad permanecerá oculta: nadie sabrá quién tiene esta misión, a menos que esa misma persona decida revelarlo."
            },

            {
                titulo: "✦ RECOMPENSA",
                texto:
                    "Si la persona cumple su misión secundaria, recibirá una pista sobre quién es el millonario. Podrá compartirla con los demás para generar confianza y demostrar que tiene información valiosa, o podrá guardarla para sí misma y utilizarla estratégicamente."
            },

            {
                titulo: "✦ CASTIGO",
                texto:
                    "Si no consigue cumplir su misión secundaria, comenzará la cena de eliminación con dos votos en contra."
            },

            {
                titulo: "✦ ELECCIÓN DE LA MISIÓN SECUNDARIA",
                texto:
                    "La misión será elegida por el anfitrión y sus colaboradores. Deberá tener un nivel de dificultad equilibrado: lo suficientemente desafiante como para requerir esfuerzo y estrategia, pero posible de cumplir."
            },

            {
                titulo: "✦ RECOMPENSA Y CASTIGO DEL MILLONARIO",
                texto:
                    "El millonario mantiene las condiciones de las rondas anteriores: si cumple su misión, su voto valdrá doble en la votación final. Si no lo consigue, tendrá dos votos en contra."
            }

        ]
    },


    // ====================================
    // RONDA 5
    // ====================================

    5: {
        titulo: "RONDA 5",
        subtitulo: "EL PROTECTOR DEL MILLONARIO",

        introduccion:
            "La competencia se vuelve más peligrosa. En esta ronda, el millonario deberá cumplir su misión para poder mover su dinero, mientras una persona recibirá una misión secundaria con un objetivo muy particular: protegerlo sin ser descubierta.",

        secciones: [

            {
                titulo: "✦ MISIÓN DEL MILLONARIO",
                texto:
                    "El anfitrión será el encargado de elegir la misión del millonario. Esta vez, cumplirla será indispensable: si lo consigue, podrá mover el dinero de su caja a la caja de otra persona y se realizará nuevamente el sorteo para determinar quién será el millonario."
            },

            {
                titulo: "✦ IMPORTANCIA DEL DESAFÍO",
                texto:
                    "El millonario deberá esforzarse por completar su misión. Si no lo consigue, tendrá dos votos en contra en la cena de eliminación."
            },

            {
                titulo: "✦ MISIÓN SECUNDARIA: PROTEGER AL MILLONARIO",
                texto:
                    "Otra persona recibirá una misión secreta y se le revelará quién es el millonario. Su objetivo será protegerlo y conseguir que los demás participantes sospechen de otra persona, permitiendo que el millonario supere esta ronda sin levantar sospechas."
            },

            {
                titulo: "✦ RECOMPENSA",
                texto:
                    "Si la persona consigue proteger al millonario y completar su misión, obtendrá inmunidad durante esta ronda."
            },

            {
                titulo: "✦ CASTIGO",
                texto:
                    "Si no logra cumplir su cometido, se revelará a todos los presentes que era la persona que tenía la misión de complicidad y de proteger al millonario."
            },

            {
                titulo: "✦ UN SECRETO COMPARTIDO",
                texto:
                    "La persona que tenga la misión secundaria deberá actuar con discreción. Su objetivo es proteger al millonario sin que los demás descubran que está trabajando a su favor."
            },
            {
                titulo: "✦ NOTA",
                texto:
                   "En caso que el millonario no cumpla su misión, la persona con misión secundaria sabe quién es el actual millonario, suponiendo que pueda pasar de ronda. De ninguna manera podrá acusarlo en las siguientes rondas, sino quedará elimiada. Si puede intentar a convencer a los demás (con pruebas) de quién es el millonario."
            }

        ]
    },


    // ====================================
    // RONDA 6
    // ====================================

    6: {
        titulo: "RONDA 6",
        subtitulo: "EL ANFITRIÓN VUELVE A ELEGIR",

        introduccion:
            "Una nueva ronda, una nueva misión y otra oportunidad para que el millonario demuestre su habilidad para pasar desapercibido.",

        secciones: [

            {
                titulo: "✦ ASIGNACIÓN DE LA MISIÓN",
                texto:
                    "El anfitrión será el encargado de elegir el nuevo desafío secreto que deberá cumplir el millonario."
            },

            {
                titulo: "✦ MENSAJE SECRETO",
                texto:
                    "Una vez definida la misión, todos cerrarán los ojos mientras el anfitrión le envía las instrucciones al millonario por WhatsApp."
            },

            {
                titulo: "✦ IMPORTANTE",
                texto:
                    "Todos deberán tener el celular en la mano y mantenerlo en silencio para que el millonario pueda revisar su WhatsApp sin inconvenientes.",
                tipo: "nota"
            },

            {
                titulo: "✦ RECOMPENSA Y CASTIGO",
                texto:
                    "Se mantienen las condiciones de las rondas anteriores: si el millonario cumple su misión, su voto valdrá doble en la votación final. Si no lo consigue, tendrá dos votos en contra."
            }

        ]
    },


    // ====================================
    // RONDA 7
    // ====================================

    7: {
        titulo: "RONDA 7",
        subtitulo: "LA IDENTIDAD DEL CÓMPLICE",

        introduccion:
            "En esta etapa, tanto el millonario como la persona con la misión secundaria tendrán objetivos propios. El éxito de cada uno puede cambiar el rumbo de la eliminación.",

        secciones: [

            {
                titulo: "✦ MISIÓN DEL MILLONARIO",
                texto:
                    "El anfitrión determinará una nueva misión secreta para el millonario. Si consigue cumplirla, descubrirá quién es la persona que tiene asignada la misión secundaria."
            },

            {
                titulo: "✦ CASTIGO DEL MILLONARIO",
                texto:
                    "Si el millonario no logra cumplir su misión, comenzará la cena de eliminación con dos votos en contra."
            },

            {
                titulo: "✦ MISIÓN SECUNDARIA",
                texto:
                    "Otra persona recibirá una misión secreta. Su objetivo será cumplir el desafío asignado para poder transferir el dinero a su propia caja."
            },

            {
                titulo: "✦ RECOMPENSA DE LA MISIÓN SECUNDARIA",
                texto:
                    "Si consigue cumplir su misión, podrá mover el dinero a su caja. Esta será su recompensa."
            },

            {
                titulo: "✦ CASTIGO DE LA MISIÓN SECUNDARIA",
                texto:
                    "Si no consigue completar su misión, comenzará la cena de eliminación con dos votos en contra."
            },
            {
                titulo: "✦ NOTA",
                texto:
                    "En el caso de que la persona que tiene la misión secundaria complete su misión correctamente, pasará a ser quién tiene el dinero. Si el millonario también cumple con su misión, sabrá quién es el nuevo millonario. En ninguna circunstancia, podrá revelar quién es el nuevo millonario, pero si podrá (mediante fundamentos) intentar convencer a los demás, quién es el nuevo millonario. De lo contrario, quedará eliminada."
            }

        ]
    },


    // ====================================
    // RONDA 8 - FINAL
    // ====================================

    8: {
        titulo: "RONDA FINAL",
        subtitulo: "SOLO TRES PUEDEN LLEGAR AL FINAL",

        introduccion:
            "La competencia está llegando a su desenlace. Ya no habrá nuevas misiones secretas: es momento de prepararse para la última etapa del juego.",

        secciones: [

            {
                titulo: "✦ ANTES DE LA FINAL",
                texto:
                    "Una vez realizadas las eliminaciones y cuando solamente queden tres jugadores, se llevará a cabo una nueva ronda de «El juego del impostor» antes de avanzar hacia la instancia final."
            },

            {
                titulo: "✦ SIN NUEVAS MISIONES",
                texto:
                    "En esta instancia no se asignarán misiones al millonario ni misiones secundarias. Los tres jugadores restantes deberán afrontar el desenlace del juego."
            },

            {
                titulo: "✦ EL MOMENTO DE LA VERDAD",
                texto:
                    "Las misiones han terminado. Ahora solo queda descubrir quién logrará llegar hasta el final y quedarse con la victoria."
            }

        ]
    }

};


// ========================================
// LEER LA RONDA DESDE LA DIRECCIÓN
// ========================================

const parametros = new URLSearchParams(window.location.search);

const numeroRonda = Number(parametros.get("ronda")) || 1;


// ========================================
// MOSTRAR EL CONTENIDO DE LA RONDA
// ========================================

function mostrarMision() {

    const mision = misiones[numeroRonda];

    // SI LA RONDA NO EXISTE
    if (!mision) {

        tituloRonda.textContent = "RONDA NO DISPONIBLE";

        subtituloRonda.textContent = "No se encontró esta misión.";

        introduccionRonda.textContent =
            "Volvé al panel del juego y seleccioná una ronda disponible.";

        return;
    }

    // MOSTRAR TÍTULOS
    tituloRonda.textContent = mision.titulo;

    subtituloRonda.textContent = mision.subtitulo;

    introduccionRonda.textContent = mision.introduccion;

    // LIMPIAR CONTENIDO ANTERIOR
    contenidoMision.innerHTML = "";


    // CREAR CADA SECCIÓN DE LA MISIÓN
    mision.secciones.forEach(seccion => {

        const tarjeta = document.createElement("article");

        tarjeta.classList.add("bloque-mision");

        if (seccion.tipo === "nota") {
            tarjeta.classList.add("bloque-nota");
        }

        const titulo = document.createElement("h3");

        titulo.textContent = seccion.titulo;

        const texto = document.createElement("p");

        texto.textContent = seccion.texto;

        tarjeta.appendChild(titulo);

        tarjeta.appendChild(texto);

        contenidoMision.appendChild(tarjeta);

    });

}


// ========================================
// INICIAR
// ========================================

mostrarMision();
