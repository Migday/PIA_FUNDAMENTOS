// ====== SCRIPT DE HUGO (FIABLE) ======
document.addEventListener('DOMContentLoaded', () => {

  // variables
  let focoEncendido = false;
  const colores = ["#ADEFD1", "#FAD02E", "#F28F3B", "#C8553D", "#8AB6D6", "#B8E1FF"];

  // referencias seguras (comprobamos existencia)
  const btnColor = document.getElementById('btnColor');
  const btnFoco = document.getElementById('btnFoco');
  const imgFoco = document.getElementById('foco');
  const btnEnviar = document.getElementById('btnEnviar');
  const btnBorrar = document.getElementById('btnBorrar');

  // cambiar color: actualiza variables CSS para evitar ser anulado por CSS
  function cambiarColor() {
    const aleatorio = colores[Math.floor(Math.random() * colores.length)];
    // cambiamos la variable CSS --bg-end para que el gradient tome el nuevo color
    document.documentElement.style.setProperty('--bg-end', aleatorio);
    // opcional: mostrar pequeño mensaje no intrusivo (console)
    console.log('Color de fondo cambiado a', aleatorio);
  }

  // foco on/off
  function toggleFoco() {
    if (!imgFoco) return console.warn('Elemento foco no encontrado.');
    if (!focoEncendido) {
      imgFoco.src = 'https://www.w3schools.com/js/pic_bulbon.gif';
      focoEncendido = true;
    } else {
      imgFoco.src = 'https://www.w3schools.com/js/pic_bulboff.gif';
      focoEncendido = false;
    }
  }

  // enviar formulario (validación simple)
  function enviarFormulario() {
    const nombre = (document.getElementById('nombre') || {}).value || '';
    const correo = (document.getElementById('correo') || {}).value || '';
    const mensaje = (document.getElementById('mensaje') || {}).value || '';

    if (nombre.trim() === '' || correo.trim() === '' || mensaje.trim() === '') {
      alert('⚠️ Por favor, completa todos los campos antes de enviar.');
      return;
    }
    alert(`✅ Gracias ${nombre}, tu mensaje fue enviado con éxito.`);
  }

  // borrar campos
  function borrarCampos() {
    if (document.getElementById('nombre')) document.getElementById('nombre').value = '';
    if (document.getElementById('correo')) document.getElementById('correo').value = '';
    if (document.getElementById('mensaje')) document.getElementById('mensaje').value = '';
    alert('🧹 Campos borrados correctamente.');
  }

  // listeners solo si existen los elementos
  if (btnColor) btnColor.addEventListener('click', cambiarColor);
  else console.warn('btnColor no encontrado');

  if (btnFoco) btnFoco.addEventListener('click', toggleFoco);
  else console.warn('btnFoco no encontrado');

  if (btnEnviar) btnEnviar.addEventListener('click', enviarFormulario);
  else console.warn('btnEnviar no encontrado');

  if (btnBorrar) btnBorrar.addEventListener('click', borrarCampos);
  else console.warn('btnBorrar no encontrado');

});
