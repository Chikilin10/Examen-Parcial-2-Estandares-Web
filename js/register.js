/* register.js
   - Valida el formulario
   - Lleva los datos al resumen (página izquierda)
   - Abre el libro con animación
   - Toggle de contraseña
*/

const formRegistro   = document.getElementById('formRegistro');
const libro          = document.getElementById('libro');
const paginaIzq      = document.getElementById('paginaIzquierda');

const inputNombre    = document.getElementById('nombre');
const inputCorreo    = document.getElementById('correo');
const inputPass      = document.getElementById('contrasena');

const resumenNombre  = document.getElementById('resumen-nombre');
const resumenCorreo  = document.getElementById('resumen-correo');
const resumenPass    = document.getElementById('resumen-pass');

const togglePassBtn  = document.getElementById('togglePass');
const iconoOjo       = document.getElementById('iconoOjo');
const finalizarBtn   = document.getElementById('finalizarBtn');

// ── Toggle mostrar/ocultar contraseña ──────────────────────────────────────
togglePassBtn.addEventListener('click', () => {
    const esOculta = inputPass.type === 'password';
    inputPass.type = esOculta ? 'text' : 'password';
    iconoOjo.className = esOculta ? 'bx bx-show' : 'bx bx-hide';
});

// ── Continuar: validar y abrir libro ──────────────────────────────────────
formRegistro.addEventListener('submit', (e) => {
    e.preventDefault();

    const nombre    = inputNombre.value.trim();
    const correo    = inputCorreo.value.trim();
    const contrasena = inputPass.value;

    // Validaciones básicas
    if (!nombre) {
        marcarError(inputNombre, 'Ingresa tu nombre completo');
        return;
    }
    if (!correo || !correo.includes('@')) {
        marcarError(inputCorreo, 'Ingresa un correo válido');
        return;
    }
    if (contrasena.length < 6) {
        marcarError(inputPass, 'La contraseña debe tener al menos 6 caracteres');
        return;
    }

    // Llenar resumen
    resumenNombre.textContent = nombre;
    resumenCorreo.textContent = correo;
    // Contraseña: mostrar solo asteriscos
    resumenPass.textContent   = '•'.repeat(Math.min(contrasena.length, 12));

    // Abrir libro
    libro.classList.add('abierto');

    // Scroll suave para asegurar que el libro sea visible en pantallas pequeñas
    libro.scrollIntoView({ behavior: 'smooth', block: 'center' });
});

// ── Finalizar: aquí conectarías con tu backend / lógica real ───────────────
finalizarBtn.addEventListener('click', () => {
    // Animación de feedback
    finalizarBtn.textContent = '✓ ¡Registrado!';
    finalizarBtn.disabled = true;
    finalizarBtn.style.background = 'var(--color-5)';

    // Redirigir al login después de 1.5 s
    setTimeout(() => {
        window.location.href = 'login.html';
    }, 1500);
});

// ── Helpers ────────────────────────────────────────────────────────────────

function marcarError(input, mensaje) {
    input.style.borderColor = '#e05252';
    input.style.boxShadow   = '0 0 0 3px rgba(224,82,82,0.18)';
    input.focus();

    // Pequeña animación shake
    input.classList.add('shake');
    setTimeout(() => input.classList.remove('shake'), 400);

    // Tooltip de error temporal
    mostrarTooltip(input, mensaje);
}

function mostrarTooltip(input, texto) {
    // Eliminar tooltip previo si existe
    const prev = input.parentElement.querySelector('.tooltip-error');
    if (prev) prev.remove();

    const tip = document.createElement('span');
    tip.className   = 'tooltip-error';
    tip.textContent = texto;
    tip.style.cssText = `
        position: absolute;
        bottom: -18px;
        left: 22px;
        font-size: 11px;
        color: #e05252;
        font-family: 'Poppins', sans-serif;
        white-space: nowrap;
        z-index: 10;
    `;
    input.parentElement.appendChild(tip);

    // Limpiar al escribir
    input.addEventListener('input', () => {
        tip.remove();
        input.style.borderColor = '';
        input.style.boxShadow   = '';
    }, { once: true });
}

// ── Shake keyframe (inyectado por JS para no necesitar otro CSS) ────────────
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%,100% { transform: translateX(0); }
        20%      { transform: translateX(-6px); }
        40%      { transform: translateX(6px); }
        60%      { transform: translateX(-4px); }
        80%      { transform: translateX(4px); }
    }
    .shake { animation: shake 0.4s ease; }
`;
document.head.appendChild(style);
