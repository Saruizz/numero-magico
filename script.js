
//* VARIABLES GLOBALES DEL JUEGO */

let numeroMagico = 0;           // Número aleatorio a adivinar
let intentoActual = 1;          // Intento actual del jugador
let maximosIntentos = 10;       // Máximo número de intentos permitidos
let intentosAnteriores = [];    // Array para almacenar los intentos previos
let juegoTerminado = false;     // Flag para controlar si el juego ha terminado

//* REFERENCIAS A ELEMENTOS DEL DOM */

const entradaConjetura = document.getElementById('entradaConjetura');
const botonEnviar = document.getElementById('botonEnviar');
const botonReiniciar = document.getElementById('botonReiniciar');
const mensajeRetroalimentacion = document.getElementById('mensajeRetroalimentacion');
const mostrarIntentoActual = document.getElementById('intentoActual');
const mostrarIntentosRestantes = document.getElementById('intentosRestantes');
const listaIntentos = document.getElementById('listaIntentos');

//* FUNCIONES PRINCIPALES DEL JUEGO */

//Genera un número aleatorio entre 1 y 100
function generarNumeroMagico() {
    return Math.floor(Math.random() * 100) + 1;
}

/* Inicializa el juego estableciendo todos los valores por defecto
Se ejecuta al cargar la página y al reiniciar el juego */
function inicializarJuego() {
    // Generar nuevo número mágico
    numeroMagico = generarNumeroMagico();
    
    // Resetear variables del juego
    intentoActual = 1;
    intentosAnteriores = [];
    juegoTerminado = false;
    
    // Resetear interfaz de usuario
    actualizarInformacionJuego();
    actualizarListaIntentos();
    mostrarRetroalimentacion('¡Bienvenido! Ingresa un número entre 1 y 100', 'predeterminado');
    
    // Remover clases especiales del contenedor
    const contenedorJuego = document.querySelector('.contenedor-juego');
    contenedorJuego.classList.remove('juego-ganado', 'juego-perdido');
    
    // Habilitar controles del juego
    habilitarControlesJuego();
    
    // Enfocar el campo de entrada para mejor UX
    entradaConjetura.focus();
}

/* Actualiza la información del juego mostrada en la interfaz
Muestra el intento actual y los intentos restantes */
function actualizarInformacionJuego() {
    mostrarIntentoActual.textContent = intentoActual;
    mostrarIntentosRestantes.textContent = maximosIntentos - intentoActual + 1;
}

/* Actualiza la lista visual de intentos anteriores
Muestra todos los números que el jugador ha intentado */
function actualizarListaIntentos() {
    if (intentosAnteriores.length === 0) {
        listaIntentos.innerHTML = '<span class="intentos-vacios">Aún no has hecho ningún intento</span>';
    } else {
        listaIntentos.innerHTML = intentosAnteriores
            .map(intento => `<span class="elemento-intento">${intento}</span>`)
            .join('');
    }
}

/**
 * Muestra un mensaje de retroalimentación al jugador con el estilo apropiado
 * @param {string} mensaje - Mensaje a mostrar
 * @param {string} tipo - Tipo de mensaje (exito, error, informacion, predeterminado)
 */
function mostrarRetroalimentacion(mensaje, tipo) {
    mensajeRetroalimentacion.textContent = mensaje;
    mensajeRetroalimentacion.className = `retroalimentacion ${tipo}`;
    
    // Agregar efecto de pulsación para mensajes importantes
    if (tipo === 'exito' || tipo === 'error') {
        mensajeRetroalimentacion.classList.add('pulsando');
        setTimeout(() => {
            mensajeRetroalimentacion.classList.remove('pulsando');
        }, 2000);
    }
}

//* VALIDACIÓN Y PROCESAMIENTO */

/**
 * Valida que la entrada del usuario sea correcta
 * @param {string} entrada - Valor ingresado por el usuario
 * @returns {object} Objeto con esValida (boolean) y mensaje (string)
 */
function validarEntrada(entrada) {
    // Verificar si el campo está vacío
    if (!entrada || entrada.trim() === '') {
        return {
            esValida: false,
            mensaje: '⚠️ Por favor, ingresa un número'
        };
    }

    const numero = parseInt(entrada);

    // Verificar si es un número válido
    if (isNaN(numero)) {
        return {
            esValida: false,
            mensaje: '⚠️ Debes ingresar un número válido'
        };
    }

    // Verificar si está en el rango permitido (1-100)
    if (numero < 1 || numero > 100) {
        return {
            esValida: false,
            mensaje: '⚠️ El número debe estar entre 1 y 100'
        };
    }

    // Verificar si ya fue intentado anteriormente
    if (intentosAnteriores.includes(numero)) {
        return {
            esValida: false,
            mensaje: `⚠️ Ya intentaste el número ${numero}. Prueba con otro`
        };
    }

    // Si pasa todas las validaciones
    return {
        esValida: true,
        mensaje: ''
    };
}

/**
 * Procesa la conjetura del jugador y determina el siguiente paso
 * @param {number} conjetura - Número conjeturado por el jugador
 */
function procesarConjetura(conjetura) {
    // Agregar el intento a la lista de intentos anteriores
    intentosAnteriores.push(conjetura);
    actualizarListaIntentos();

    // Verificar si el jugador acertó
    if (conjetura === numeroMagico) {
        manejarConjeturaCorrecta();
        return;
    }

    // Verificar si se agotaron los intentos
    if (intentoActual >= maximosIntentos) {
        manejarFinDelJuego();
        return;
    }

    // Si no acertó pero quedan intentos, dar pistas
    manejarConjeturaIncorrecta(conjetura);
}

//* MANEJO DE DIFERENTES ESCENARIOS */

// Maneja el escenario cuando el jugador acierta el número
function manejarConjeturaCorrecta() {
    // Mensajes aleatorios de felicitación
    const mensajesFelicitacion = [
        `🎉 ¡Excelente! Adivinaste en ${intentoActual} intento${intentoActual > 1 ? 's' : ''}`,
        `🏆 ¡Increíble! El número era ${numeroMagico}`,
        '🎊 ¡Eres un genio de los números!',
        `🌟 ¡Fantástico! Lo lograste en el intento ${intentoActual}`,
        '🎯 ¡Perfecto! Tienes muy buena intuición'
    ];
    
    const mensajeAleatorio = mensajesFelicitacion[Math.floor(Math.random() * mensajesFelicitacion.length)];
    mostrarRetroalimentacion(mensajeAleatorio, 'exito');
    
    // Efectos visuales de celebración
    const contenedorJuego = document.querySelector('.contenedor-juego');
    contenedorJuego.classList.add('celebrando', 'juego-ganado');
    
    // Remover efecto de celebración después de la animación
    setTimeout(() => {
        contenedorJuego.classList.remove('celebrando');
    }, 1800);
    
    // Finalizar el juego
    terminarJuego();
}

// Maneja el escenario cuando se agotan todos los intentos
function manejarFinDelJuego() {
    mostrarRetroalimentacion(
        `😔 ¡Se acabaron los intentos! El número era ${numeroMagico}. ¡Inténtalo de nuevo!`,
        'error'
    );
    
    // Agregar clase visual para juego perdido
    const contenedorJuego = document.querySelector('.contenedor-juego');
    contenedorJuego.classList.add('juego-perdido');
    
    // Finalizar el juego
    terminarJuego();
}

/**
 * Maneja el escenario cuando la conjetura es incorrecta pero quedan intentos
 * @param {number} conjetura - Número conjeturado por el jugador
 */
function manejarConjeturaIncorrecta(conjetura) {
    let pista = '';
    
    // Determinar si el número es mayor o menor
    if (conjetura < numeroMagico) {
        pista = '📈 El número es MAYOR';
    } else {
        pista = '📉 El número es MENOR';
    }

    // Calcular qué tan cerca está el jugador
    const diferencia = Math.abs(conjetura - numeroMagico);
    let pistaProximidad = '';
    
    if (diferencia <= 5) {
        pistaProximidad = ' 🔥 ¡Estás muy cerca!';
    } else if (diferencia <= 15) {
        pistaProximidad = ' 🎯 Te estás acercando';
    } else if (diferencia <= 30) {
        pistaProximidad = ' 🌡️ Estás tibio';
    } else {
        pistaProximidad = ' ❄️ Aún estás frío';
    }

    const mensaje = pista + pistaProximidad;
    mostrarRetroalimentacion(mensaje, 'informacion');

    // Incrementar contador de intentos y actualizar interfaz
    intentoActual++;
    actualizarInformacionJuego();
}

//* CONTROL DEL ESTADO DEL JUEGO */

// Finaliza el juego deshabilitando controles y mostrando opción de reinicio
function terminarJuego() {
    juegoTerminado = true;
    deshabilitarControlesJuego();
    botonReiniciar.style.display = 'block';
}

// Deshabilita los controles del juego (entrada y botón)
function deshabilitarControlesJuego() {
    entradaConjetura.disabled = true;
    botonEnviar.disabled = true;
    entradaConjetura.style.opacity = '0.6';
}

// Habilita los controles del juego para permitir nuevos intentos
function habilitarControlesJuego() {
    entradaConjetura.disabled = false;
    botonEnviar.disabled = false;
    entradaConjetura.style.opacity = '1';
    entradaConjetura.value = '';
    botonReiniciar.style.display = 'none';
}

//* MANEJO DE EVENTOS */

// Maneja el evento principal cuando el jugador envía una conjetura
function manejarEnvio() {
    // No procesar si el juego ya terminó
    if (juegoTerminado) return;

    const entrada = entradaConjetura.value;
    const validacion = validarEntrada(entrada);

    // Si la validación falla, mostrar error y mantener foco
    if (!validacion.esValida) {
        mostrarRetroalimentacion(validacion.mensaje, 'error');
        entradaConjetura.focus();
        return;
    }

    // Procesar la conjetura válida
    const conjetura = parseInt(entrada);
    procesarConjetura(conjetura);
    
    // Limpiar entrada y mantener foco si el juego continúa
    if (!juegoTerminado) {
        entradaConjetura.value = '';
        entradaConjetura.focus();
    }
}

//* ESCUCHADORES DE EVENTOS */

// Cuando se hace clic en el botón de enviar
botonEnviar.addEventListener('click', manejarEnvio);

// Cuando se presiona Enter en el campo de entrada
entradaConjetura.addEventListener('keypress', function(evento) {
    if (evento.key === 'Enter') {
        manejarEnvio();
    }
});

// Cuando se hace clic en el botón de reinicio
botonReiniciar.addEventListener('click', function() {
    inicializarJuego();
});

// Validación en tiempo real de la entrada para mantener valores en rango
entradaConjetura.addEventListener('input', function(evento) {
    const valor = parseInt(evento.target.value);
    
    // Limitar automáticamente los valores fuera del rango permitido
    if (valor > 100) {
        evento.target.value = 100;
    } else if (valor < 1 && evento.target.value !== '') {
        evento.target.value = 1;
    }
});

// Prevenir entrada de valores negativos con el teclado
entradaConjetura.addEventListener('keydown', function(evento) {
    // Prevenir el signo menos y más
    if (evento.key === '-' || evento.key === '+') {
        evento.preventDefault();
    }
});

//* INICIALIZACIÓN DEL JUEGO */

// Inicializar el juego cuando se carga completamente la página
document.addEventListener('DOMContentLoaded', function() {
    console.log('🎮 Juego del Número Mágico iniciado correctamente');
    inicializarJuego();
});

//* HUEVOS DE PASCUA Y CARACTERÍSTICAS ADICIONALES */

// Huevo de pascua: Código Konami para revelar la respuesta
let codigoKonami = [];
const secuenciaKonami = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65]; // ↑ ↑ ↓ ↓ ← → ← → B A

document.addEventListener('keydown', function(evento) {
    codigoKonami.push(evento.keyCode);
    codigoKonami = codigoKonami.slice(-10); // Mantener solo los últimos 10 códigos
    
    // Verificar si coincide con la secuencia Konami
    if (codigoKonami.join(',') === secuenciaKonami.join(',')) {
        if (!juegoTerminado) {
            mostrarRetroalimentacion('🎮 ¡Código Konami activado! El número es: ' + numeroMagico, 'informacion');
        }
        codigoKonami = []; // Resetear la secuencia
    }
});

