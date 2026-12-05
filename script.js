const formulario = document.querySelector("#formulario-cita");

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const nombre = document.getElementById("nombre").value;
    const telefono = document.getElementById("telefono").value;
    const servicio = document.getElementById("servicio").value;

    alert(
        "¡Gracias por agendar tu cita en Sahara Beauty & Ink!\n\n" +
        "Nombre: " + nombre + "\n" +
        "Teléfono: " + telefono + "\n" +
        "Servicio: " + servicio + "\n\n" +
        "Hemos recibido tus datos."
    );

    formulario.reset();

});