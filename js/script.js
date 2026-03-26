/* =========================================================
   FORMULARIO DE CONTACTO CON EMAILJS
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {
  const formulario = document.querySelector(".formulario-contacto");

  if (!formulario) return;

  const campoNombre = document.getElementById("nombre");
  const campoCorreo = document.getElementById("correo");
  const campoMensaje = document.getElementById("mensaje");
  const campoEmpresa = document.getElementById("empresa");

  const mensajeFormulario = document.getElementById("mensaje-formulario");
  const botonEnviar = formulario.querySelector(".boton-enviar");

  let enviando = false;

  formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();

    if (enviando) return;

    const nombre = campoNombre.value.trim();
    const correo = campoCorreo.value.trim();
    const mensaje = campoMensaje.value.trim();
    const empresa = campoEmpresa.value.trim();

    mensajeFormulario.classList.remove("exito", "error", "info");

    if (empresa !== "") {
      mostrarMensaje("No fue posible procesar el envío.", "error");
      return;
    }

    if (nombre === "") {
      mostrarMensaje("Por favor, escribe tu nombre.", "error");
      campoNombre.focus();
      return;
    }

    if (correo === "") {
      mostrarMensaje("Por favor, escribe tu correo electrónico.", "error");
      campoCorreo.focus();
      return;
    }

    if (!validarCorreo(correo)) {
      mostrarMensaje(
        "Por favor, escribe un correo electrónico válido.",
        "error",
      );
      campoCorreo.focus();
      return;
    }

    if (mensaje === "") {
      mostrarMensaje("Por favor, escribe tu mensaje.", "error");
      campoMensaje.focus();
      return;
    }

    if (mensaje.length < 10) {
      mostrarMensaje("Tu mensaje debe tener al menos 10 caracteres.", "error");
      campoMensaje.focus();
      return;
    }

    enviando = true;
    botonEnviar.disabled = true;
    botonEnviar.classList.add("enviando");
    mostrarMensaje("Enviando mensaje...", "info");

    emailjs
      .sendForm("service_zfmfp5i", "template_q1ihb6q", formulario, {
        publicKey: "DV2771gyR8UypKaOE",
      })
      .then(function () {
        mostrarMensaje(
          "Mensaje enviado correctamente. Te responderé lo antes posible.",
          "exito",
        );
        formulario.reset();
      })
      .catch(function (error) {
        mostrarMensaje(
          "Hubo un error al enviar el mensaje. Revisa la consola.",
          "error",
        );
        console.error("Error completo de EmailJS:", error);
        console.error("Status:", error?.status);
        console.error("Text:", error?.text);
      })
      .finally(function () {
        enviando = false;
        botonEnviar.disabled = false;
        botonEnviar.classList.remove("enviando");
      });
  });

  function mostrarMensaje(texto, tipo) {
    mensajeFormulario.textContent = texto;
    mensajeFormulario.classList.remove("exito", "error", "info");
    mensajeFormulario.classList.add(tipo);
  }

  function validarCorreo(correo) {
    const expresionCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return expresionCorreo.test(correo);
  }
});
