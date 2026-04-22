// ========================================
// Variables globales
// ========================================
let contador = 0;
const mensajes = [
    '¡Hola! ¿Cómo estás?',
    '🎉 ¡Esto es JavaScript en OpenShift!',
    '💻 Aplicación completamente estática',
    '🚀 Desplegada en un contenedor Docker',
    '🐳 Ejecutándose en Nginx',
    '⚡ Sin backend, ¡puro JavaScript!',
    '✨ ¡Qué genial es esto!'
];

let indiceActual = 0;

// ========================================
// Funciones principales
// ========================================

/**
 * Cambiar mensaje de forma aleatoria
 */
function cambiarMensaje() {
    const elementoMensaje = document.getElementById('mensaje');
    
    // Alternar entre mensajes
    indiceActual = (indiceActual + 1) % mensajes.length;
    const nuevoMensaje = mensajes[indiceActual];
    
    // Añadir clase de animación
    elementoMensaje.classList.remove('fade-in');
    
    // Forzar redibujado del navegador
    void elementoMensaje.offsetWidth;
    
    // Cambiar el mensaje
    elementoMensaje.textContent = nuevoMensaje;
    elementoMensaje.classList.add('fade-in');
    
    console.log(`Mensaje ${indiceActual + 1} mostrado: ${nuevoMensaje}`);
}

/**
 * Mostrar alerta personalizada
 */
function mostrarAlerta() {
    const hora = new Date().toLocaleTimeString('es-ES');
    alert(`⏰ ¡Hola! Ahora es las ${hora}\n\n✨ ¡Tu aplicación en OpenShift funciona perfectamente!`);
    console.log('Alerta mostrada a las', hora);
}

/**
 * Incrementar contador
 */
function incrementarContador() {
    contador++;
    const elementoContador = document.getElementById('contador');
    elementoContador.textContent = contador;
    
    // Animación visual
    elementoContador.style.transform = 'scale(1.2)';
    setTimeout(() => {
        elementoContador.style.transform = 'scale(1)';
    }, 200);
    
    console.log('Contador actualizado a:', contador);
}

/**
 * Actualizar la hora en tiempo real
 */
function actualizarHora() {
    const elementoHora = document.getElementById('hora');
    const ahora = new Date();
    const horas = String(ahora.getHours()).padStart(2, '0');
    const minutos = String(ahora.getMinutes()).padStart(2, '0');
    const segundos = String(ahora.getSeconds()).padStart(2, '0');
    
    elementoHora.textContent = `${horas}:${minutos}:${segundos}`;
}

/**
 * Detectar navegador
 */
function detectarNavegador() {
    const elementoNavegador = document.getElementById('navegador');
    const userAgent = navigator.userAgent;
    let navegador = 'Desconocido';
    
    if (userAgent.indexOf('Firefox') > -1) {
        navegador = '🦊 Mozilla Firefox';
    } else if (userAgent.indexOf('Chrome') > -1) {
        navegador = '🌐 Google Chrome';
    } else if (userAgent.indexOf('Safari') > -1) {
        navegador = '🧭 Apple Safari';
    } else if (userAgent.indexOf('Edge') > -1) {
        navegador = '🔷 Microsoft Edge';
    } else if (userAgent.indexOf('Opera') > -1 || userAgent.indexOf('OPR') > -1) {
        navegador = '🎭 Opera';
    }
    
    elementoNavegador.textContent = navegador;
    console.log('Navegador detectado:', navegador);
}

/**
 * Mostrar información de la aplicación
 */
function mostrarInformacionApp() {
    console.clear();
    console.log('%c🚀 Aplicación Web en OpenShift', 'font-size: 20px; font-weight: bold; color: #0066cc;');
    console.log('%c━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━', 'color: #0066cc;');
    console.log('%cAplicación completamente estática', 'font-size: 14px; color: #333;');
    console.log('%cTecnologías: HTML, CSS, JavaScript', 'font-size: 14px; color: #333;');
    console.log('%cServidor: Nginx en Docker', 'font-size: 14px; color: #333;');
    console.log('%cPlataforma: OpenShift', 'font-size: 14px; color: #333;');
    console.log('%c━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━', 'color: #0066cc;');
    console.log('%cℹ️ Abre la consola para ver más detalles', 'font-size: 12px; color: #666; font-style: italic;');
}

// ========================================
// Event Listeners - Se ejecutan cuando el DOM está listo
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    console.log('✓ DOM cargado completamente');
    
    // Inicializar información
    mostrarInformacionApp();
    detectarNavegador();
    actualizarHora();
    
    // Actualizar hora cada segundo
    setInterval(actualizarHora, 1000);
    
    // Asignar eventos a botones
    const btnCambiar = document.getElementById('btnCambiar');
    const btnAlerta = document.getElementById('btnAlerta');
    const btnContador = document.getElementById('btnContador');
    
    if (btnCambiar) {
        btnCambiar.addEventListener('click', cambiarMensaje);
        console.log('✓ Botón "Cambiar Mensaje" inicializado');
    }
    
    if (btnAlerta) {
        btnAlerta.addEventListener('click', mostrarAlerta);
        console.log('✓ Botón "Mostrar Alerta" inicializado');
    }
    
    if (btnContador) {
        btnContador.addEventListener('click', incrementarContador);
        console.log('✓ Botón "Contador" inicializado');
    }
    
    console.log('✓ Todos los eventos inicializados correctamente');
});

// Registrar cuando la página se descarga
window.addEventListener('beforeunload', function() {
    console.log('Página descargada - Hasta pronto! 👋');
});

// Registrar errores globales (para debugging)
window.addEventListener('error', function(event) {
    console.error('Error capturado:', event.error);
});

console.log('✓ Script cargado correctamente');
