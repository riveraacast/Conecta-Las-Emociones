
// =====================================
// INFORMACIÓN DE LAS EMOCIONES
// =====================================

const emociones = {

    alegria: {
        nombre: "Alegría",
        color: "#F5E66B",
        descripcion: "La alegría es una emoción que aparece cuando vivimos experiencias agradables, conseguimos algo que deseábamos o compartimos momentos especiales.",

        porque: [
            "Cuando obtienes una buena calificación.",
            "Cuando compartes tiempo con tus amigos.",
            "Cuando consigues una meta personal.",
            "Cuando haces algo que realmente disfrutas."
        ],

        identificar: [
            "Tienes ganas de compartir tus experiencias.",
            "Te sientes motivado para realizar actividades.",
            "Disfrutas más los momentos que estás viviendo.",
            "Te sientes satisfecho con algún logro."
        ],

        hacer: [
            "Disfruta el momento sin preocuparte por lo que sigue.",
            "Comparte tu felicidad con las personas que aprecias.",
            "Reconoce tus logros, incluso los pequeños.",
            "Guarda recuerdos de las experiencias positivas."
        ]
    },

    miedo: {
        nombre: "Miedo",
        color: "#078C18",
        descripcion: "El miedo aparece cuando percibimos una situación como amenazante, desconocida o difícil de enfrentar.",

        porque: [
            "Cuando tienes que hablar frente a todo el salón.",
            "Cuando enfrentas una situación desconocida.",
            "Cuando te preocupa cometer un error.",
            "Cuando tienes que tomar una decisión importante."
        ],

        identificar: [
            "Piensas constantemente en lo que podría salir mal.",
            "Evitas algunas situaciones por inseguridad.",
            "Sientes preocupación ante algo desconocido.",
            "Te cuesta decidir qué hacer."
        ],

        hacer: [
            "Identifica exactamente qué situación te preocupa.",
            "Habla con alguien en quien confíes.",
            "Infórmate sobre aquello que te genera inseguridad.",
            "Enfrenta las situaciones poco a poco y pide apoyo cuando lo necesites."
        ]
    },

    tristeza: {
        nombre: "Tristeza",
        color: "#3734C9",
        descripcion: "La tristeza puede aparecer cuando experimentamos pérdidas, decepciones, dificultades o situaciones que nos afectan emocionalmente.",

        porque: [
            "Cuando tienes problemas con tus amigos.",
            "Cuando una situación no sale como esperabas.",
            "Cuando extrañas a alguien.",
            "Cuando tienes dificultades personales o familiares."
        ],

        identificar: [
            "Tienes menos ganas de realizar algunas actividades.",
            "Piensas mucho en una situación que te afectó.",
            "Necesitas más tiempo para estar tranquilo.",
            "Sientes deseos de hablar sobre lo que te sucede."
        ],

        hacer: [
            "Permítete expresar lo que estás sintiendo.",
            "Habla con una persona de confianza.",
            "Realiza alguna actividad que disfrutes.",
            "Si la tristeza continúa o afecta tu vida diaria, busca apoyo de un orientador o profesional."
        ]
    },

    enojo: {
        nombre: "Ira",
        color: "#F01419",
        descripcion: "La ira aparece cuando sentimos que algo nos molesta, nos parece injusto o afecta nuestros límites personales.",

        porque: [
            "Cuando tienes una discusión con un compañero.",
            "Cuando alguien no respeta tus opiniones.",
            "Cuando las cosas no salen como esperabas.",
            "Cuando sientes que no te están escuchando."
        ],

        identificar: [
            "Piensas constantemente en lo que te molestó.",
            "Te cuesta mantener la calma.",
            "Tienes ganas de responder inmediatamente.",
            "Te resulta difícil concentrarte en otra actividad."
        ],

        hacer: [
            "Haz una pausa antes de responder.",
            "Respira lentamente y date un momento.",
            "Explica lo que te molestó sin agredir a nadie.",
            "Busca una solución cuando estés más tranquilo."
        ]
    },

    ansiedad: {
        nombre: "Ansiedad",
        color: "#6655D9",
        descripcion: "La ansiedad puede aparecer cuando tenemos muchas preocupaciones sobre lo que podría pasar o cuando enfrentamos situaciones que nos generan incertidumbre.",

        porque: [
            "Cuando tienes muchas tareas o exámenes pendientes.",
            "Cuando tienes que hablar frente a tus compañeros.",
            "Cuando esperas una noticia importante.",
            "Cuando piensas demasiado en lo que podría salir mal."
        ],

        identificar: [
            "Te cuesta dejar de pensar en una situación.",
            "Sientes preocupación por cosas que todavía no suceden.",
            "Te resulta difícil concentrarte.",
            "Te cuesta sentir tranquilidad ante ciertas situaciones."
        ],

        hacer: [
            "Identifica qué situación está provocando tu preocupación.",
            "Organiza tus pendientes en pequeños pasos.",
            "Prueba respirar lentamente y tomar una pausa.",
            "Habla con alguien de confianza si necesitas apoyo."
        ]
    },

    frustracion: {
        nombre: "Frustración",
        color: "#B96D4B",
        descripcion: "La frustración aparece cuando algo no sale como esperabas, cuando encuentras dificultades para conseguir una meta o cuando sientes que tus esfuerzos no están dando el resultado que deseas.",

        porque: [
            "Cuando estudias mucho y no obtienes la calificación esperada.",
            "Cuando una actividad te resulta difícil.",
            "Cuando cometes un error después de intentarlo varias veces.",
            "Cuando sientes que no avanzas como quisieras."
        ],

        identificar: [
            "Te cuesta aceptar que algo no salió como esperabas.",
            "Sientes desánimo ante una dificultad.",
            "Te resulta difícil continuar con una actividad.",
            "Piensas mucho en lo que podrías haber hecho diferente."
        ],

        hacer: [
            "Date un momento para tranquilizarte.",
            "Divide el problema en pasos más pequeños.",
            "Recuerda que equivocarte forma parte del aprendizaje.",
            "Pide ayuda cuando una actividad se vuelva demasiado complicada."
        ]
    }

};


// =====================================
// 1. MOSTRAR INFORMACIÓN DE EMOCIONES
// =====================================

function mostrarEmocion(tipo) {

    const emocion = emociones[tipo];

    if (!emocion) {
        console.error("No se encontró la emoción:", tipo);
        return;
    }

    const resultado = document.getElementById("resultado-emocion");

    if (!resultado) return;

    resultado.style.borderTop = "7px solid " + emocion.color;

    resultado.innerHTML = `

        <div class="detalle-emocion">

            <h2 style="color:${emocion.color}">
                ${emocion.nombre}
            </h2>

            <p class="descripcion-emocion">
                ${emocion.descripcion}
            </p>

            <div class="detalle-grid">

                <div class="detalle-card">
                    <h3>¿Por qué puedo sentirme así?</h3>
                    <ul>
                        ${emocion.porque.map(item =>
                            `<li>${item}</li>`
                        ).join("")}
                    </ul>
                </div>

                <div class="detalle-card">
                    <h3>¿Cómo puedo identificarla?</h3>
                    <ul>
                        ${emocion.identificar.map(item =>
                            `<li>${item}</li>`
                        ).join("")}
                    </ul>
                </div>

                <div class="detalle-card recomendacion">
                    <h3>¿Qué puedo hacer?</h3>
                    <ul>
                        ${emocion.hacer.map(item =>
                            `<li>${item}</li>`
                        ).join("")}
                    </ul>
                </div>

            </div>

            <p class="nota-emocion">
                Recuerda: cada persona experimenta sus emociones
                de manera diferente. No existe una forma única
                de sentirse.
            </p>

        </div>

    `;

    resultado.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
    });

}


// =====================================
// 2. TEST DE EMOCIONES
// =====================================

function calcularTest() {

    const respuestas = [
        document.getElementById("pregunta1").value,
        document.getElementById("pregunta2").value,
        document.getElementById("pregunta3").value,
        document.getElementById("pregunta4").value
    ];

    const resultado = document.getElementById("resultado-test");

    if (!resultado) return;

    if (respuestas.includes("")) {
        resultado.innerHTML = `
            <p>Contesta las cuatro preguntas para conocer tus resultados.</p>
        `;
        return;
    }

    const nombres = {
        alegria: "Alegría",
        tristeza: "Tristeza",
        enojo: "Ira",
        miedo: "Miedo",
        ansiedad: "Ansiedad",
        frustracion: "Frustración"
    };

    const conteo = {};

    respuestas.forEach(function(emocion) {
        conteo[emocion] = (conteo[emocion] || 0) + 1;
    });

    const mayor = Math.max(...Object.values(conteo));

    const principales = Object.keys(conteo).filter(function(emocion) {
        return conteo[emocion] === mayor;
    });

    const resultadoNombres = principales.map(function(emocion) {
        return nombres[emocion] || "Emoción seleccionada";
    });

    resultado.innerHTML = `
        <h4>¡Terminaste el test!</h4>
        <p>En tus respuestas aparecieron principalmente estas emociones:</p>
        <strong>${resultadoNombres.join(", ")}</strong>
        <p>Este resultado solamente resume las opciones que seleccionaste. No define tu personalidad ni significa que siempre sientas esas emociones.</p>
    `;
}


// =====================================
// 3. SITUACIONES ESCOLARES
// =====================================

function revisarSituaciones() {

    const respuestasCorrectas = {
        situacion1: "frustracion",
        situacion2: "ansiedad",
        situacion3: "alegria"
    };

    const nombres = {
        frustracion: "Frustración",
        ansiedad: "Ansiedad",
        alegria: "Alegría"
    };

    let puntos = 0;
    let contestadas = 0;

    for (let id in respuestasCorrectas) {

        const elemento = document.getElementById(id);

        if (!elemento) continue;

        const respuesta = elemento.value;

        if (respuesta !== "") {

            contestadas++;

            if (respuesta === respuestasCorrectas[id]) {
                puntos++;
            }
        }
    }

    const resultado = document.getElementById("resultado-situaciones");

    if (!resultado) return;

    if (contestadas < 3) {

        resultado.innerHTML = `
            <p>Necesitas responder las tres situaciones antes de comprobarlas.</p>
        `;

        return;
    }

    resultado.innerHTML = `
        <h4>Resultado de la actividad</h4>
        <p>Coincidiste con ${puntos} de las 3 respuestas esperadas.</p>
        <p><strong>Respuestas posibles:</strong></p>
        <p>Situación 1: ${nombres.frustracion}</p>
        <p>Situación 2: ${nombres.ansiedad}</p>
        <p>Situación 3: ${nombres.alegria}</p>
        <p>Recuerda que estas son respuestas posibles. Cada estudiante puede experimentar emociones diferentes ante una misma situación.</p>
    `;
}


// =====================================
// 4. DIARIO EMOCIONAL
// =====================================

function mostrarReflexion() {

    const emocion = document.getElementById("diario-emocion").value;

    const texto = document.getElementById("diario-texto").value.trim();

    const aprendizaje = document.getElementById("diario-aprendizaje").value.trim();

    const resultado = document.getElementById("resultado-diario");

    if (emocion === "" || texto === "" || aprendizaje === "") {

        resultado.innerHTML = `
            <p>Completa los tres apartados para terminar tu reflexión.</p>
        `;

        return;
    }

    resultado.innerHTML = `
        <h4>¡Terminaste tu reflexión!</h4>
        <p>Hoy reconociste la emoción de: <strong>${escaparTexto(emocion)}</strong>.</p>
        <p>Tomarte un momento para reconocer tus emociones es un buen paso para conocerte mejor.</p>
        <p>Recuerda que puedes hablar con una persona adulta de confianza si necesitas apoyo.</p>
    `;

}


function limpiarDiario() {

    document.getElementById("diario-emocion").value = "";

    document.getElementById("diario-texto").value = "";

    document.getElementById("diario-aprendizaje").value = "";

    document.getElementById("resultado-diario").innerHTML = "";

}


// =====================================
// 5. PROTEGER TEXTO DEL DIARIO
// =====================================

function escaparTexto(texto) {

    const elemento = document.createElement("div");

    elemento.textContent = texto;

    return elemento.innerHTML;
}


// =====================================
// 6. JUEGO DE EMOCIONES
// =====================================

const preguntasJuego = [

    {
        pregunta: "Situación: logras una meta por la que trabajaste mucho.",
        respuesta: "alegria",
        explicacion: "La alegría puede aparecer cuando conseguimos algo importante."
    },

    {
        pregunta: "Situación: tienes que enfrentar algo que te preocupa.",
        respuesta: "miedo",
        explicacion: "El miedo puede aparecer cuando percibimos una situación como amenazante o incierta."
    },

    {
        pregunta: "Situación: algo que ocurrió te hizo sentir muy molesto.",
        respuesta: "enojo",
        explicacion: "La ira puede aparecer cuando algo nos molesta o nos parece injusto."
    },

    {
        pregunta: "Situación: extrañas algo o a alguien importante para ti.",
        respuesta: "tristeza",
        explicacion: "La tristeza puede aparecer cuando extrañamos a alguien o atravesamos una situación difícil."
    },

    {
        pregunta: "Situación: tienes muchas preocupaciones sobre lo que podría pasar.",
        respuesta: "ansiedad",
        explicacion: "La ansiedad puede relacionarse con la preocupación por situaciones futuras."
    },

    {
        pregunta: "Situación: algo no sale como esperabas después de intentarlo.",
        respuesta: "frustracion",
        explicacion: "La frustración puede aparecer cuando encontramos dificultades para conseguir una meta."
    }

];

let numeroJuego = 0;


function comprobarJuego() {

    const respuesta = document.getElementById("respuesta-juego").value;

    const resultado = document.getElementById("resultado-juego");

    if (respuesta === "") {

        resultado.innerHTML = `
            <p>Selecciona una emoción antes de comprobar.</p>
        `;

        return;
    }

    const preguntaActual = preguntasJuego[numeroJuego];

    if (respuesta === preguntaActual.respuesta) {

        resultado.innerHTML = `
            <h4>¡Muy bien!</h4>
            <p>${preguntaActual.explicacion}</p>
        `;

    } else {

        resultado.innerHTML = `
            <h4>¡Sigue aprendiendo!</h4>
            <p>La respuesta esperada es ${preguntaActual.respuesta}. ${preguntaActual.explicacion}</p>
            <p>Recuerda que una misma situación puede provocar emociones distintas.</p>
        `;

    }

}


function siguienteJuego() {

    numeroJuego++;

    if (numeroJuego >= preguntasJuego.length) {
        numeroJuego = 0;
    }

    document.getElementById("texto-juego").textContent =
        preguntasJuego[numeroJuego].pregunta;

    document.getElementById("respuesta-juego").value = "";

    document.getElementById("resultado-juego").innerHTML = "";

}


// =====================================
// 7. ACTIVIDAD: ¿CÓMO TE SIENTES HOY?
// =====================================

function elegirEmocion(emocion) {

    const consejos = {

        alegria: "¡Qué bueno que estés sintiendo alegría! Disfruta los momentos positivos y, si quieres, compártelos con alguien.",

        tristeza: "Permítete reconocer lo que sientes. Hablar con alguien de confianza puede ayudarte.",

        enojo: "Haz una pausa, respira con calma y piensa cómo expresar lo que te molestó sin lastimar a nadie.",

        miedo: "Es válido sentir miedo. Intenta identificar qué te preocupa y habla con alguien de confianza.",

        ansiedad: "Es válido sentir preocupación. Identifica qué te inquieta, organiza tus pendientes y busca apoyo si lo necesitas.",

        frustracion: "Cuando algo no sale como esperabas, puedes hacer una pausa, intentarlo de otra manera y pedir ayuda."

    };

    const nombres = {

        alegria: "Alegría",
        tristeza: "Tristeza",
        enojo: "Ira",
        miedo: "Miedo",
        ansiedad: "Ansiedad",
        frustracion: "Frustración"

    };

    const resultado = document.getElementById("respuesta-emocion");

    if (!consejos[emocion] || !resultado) return;

    resultado.innerHTML = `
        <h4>Hoy elegiste: ${nombres[emocion]}</h4>
        <p>${consejos[emocion]}</p>
        <p><strong>Recuerda:</strong> Todas las emociones son válidas. Lo importante es aprender a reconocerlas y expresarlas de manera saludable.</p>
    `;

}


// =====================================
// 8. SEGUNDO TEST: REFLEXIÓN PERSONAL
// =====================================

function evaluarTest() {

    const p1 = document.getElementById("pregunta-general1").value;

    const p2 = document.getElementById("pregunta-general2").value;

    const p3 = document.getElementById("pregunta-general3").value;

    const resultado = document.getElementById("resultado-test-general");

    if (!resultado) return;

    if (p1 === "" || p2 === "" || p3 === "") {

        resultado.innerHTML = `
            <p>Por favor, responde las tres preguntas para continuar.</p>
        `;

        return;
    }

    let mensaje = "";

    if (p1 === "feliz" || p1 === "alegria") {

        mensaje = "¡Qué bueno! Disfruta tus buenos momentos y reconoce las cosas positivas de tu día.";

    }

    else if (p1 === "triste" || p1 === "tristeza") {

        mensaje = "Está bien tener días difíciles. Date tiempo para reconocer lo que sientes y habla con alguien de confianza si lo necesitas.";

    }

    else if (p1 === "estresado" || p1 === "ansiedad") {

        mensaje = "Parece que tienes muchas cosas en mente. Intenta organizar tus pendientes y tomar pequeños descansos.";

    }

    else if (p1 === "enojado" || p1 === "enojo") {

        mensaje = "Reconoce qué te molestó y date un momento antes de responder.";

    }

    else if (p1 === "miedo") {

        mensaje = "Es válido sentir miedo. Identifica qué te preocupa y busca apoyo si lo necesitas.";

    }

    else if (p1 === "frustracion") {

        mensaje = "Cuando algo no sale como esperabas, date un momento y piensa en otra manera de resolverlo.";

    }

    else {

        mensaje = "No siempre es fácil entender lo que sentimos. Date tiempo para descubrir qué necesitas.";

    }

    if (p2 === "escuela") {

        mensaje += " Recuerda que tus calificaciones no definen tu valor como persona.";

    }

    else if (p2 === "familia") {

        mensaje += " Si algo te preocupa en casa, busca un adulto de confianza con quien puedas hablar.";

    }

    else if (p2 === "amigos") {

        mensaje += " Las amistades también pueden tener momentos difíciles. Mereces relaciones basadas en el respeto.";

    }

    else if (p2 === "personal") {

        mensaje += " No tienes que resolver todo al mismo tiempo.";

    }

    if (p3 === "no") {

        mensaje += " Intenta reservar unos minutos para realizar algo que disfrutes.";

    }

    else if (p3 === "poco") {

        mensaje += " Puedes intentar dedicarte un poco más de tiempo durante el día.";

    }

    resultado.innerHTML = `
        <h3>Una reflexión para ti ♡</h3>
        <p>${mensaje}</p>
        <p><strong>Recuerda:</strong> Este ejercicio es una reflexión personal, no un diagnóstico psicológico.</p>
    `;

}


// =====================================
// 9. MENSAJES POSITIVOS
// =====================================

const mensajes = [

    "No tienes que tener todo resuelto para seguir adelante.",

    "Tus emociones son importantes y merecen ser escuchadas.",

    "Está bien pedir ayuda cuando la necesitas.",

    "Un mal día no significa que tengas una mala vida.",

    "No te compares con los demás, cada persona tiene su propio proceso.",

    "También es un logro descansar y cuidar de ti.",

    "No necesitas ser perfecto para ser suficiente."

];


function cambiarMensaje() {

    const numero = Math.floor(Math.random() * mensajes.length);

    document.getElementById("mensaje").textContent = mensajes[numero];

}

