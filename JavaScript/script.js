let personas = JSON.parse(localStorage.getItem("Personas")) || [];

document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("personaForm");
  const btnLimpiar = document.getElementById("btnLimpiar");
  const verUsuariosBtn = document.getElementById("verUsuariosBtn");

  // GUARDAR PERSONA
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const persona = {
      cedula: document.getElementById("cedula").value.toUpperCase(),
      nombres: document.getElementById("nombres").value.toUpperCase(),
      apellidos: document.getElementById("apellidos").value.toUpperCase(),
      email: document.getElementById("email").value.toUpperCase(),
      fechaNacimiento: document.getElementById("fechaNacimiento").value,
      telefono: document.getElementById("telefono").value.toUpperCase(),
      sexo: document.getElementById("sexo").value.toUpperCase(),
      rol: document.getElementById("rol").value.toUpperCase(),
    };

    personas.push(persona);
    localStorage.setItem("Personas", JSON.stringify(personas));

    alert("✅ Persona guardada correctamente");
    form.reset();
  });

  // LIMPIAR FORMULARIO
  btnLimpiar.addEventListener("click", function () {
    form.reset();
  });

  // VER USUARIOS REGISTRADOS
  verUsuariosBtn.addEventListener("click", function () {
    const usuarios = JSON.parse(localStorage.getItem("Personas")) || [];

    if (usuarios.length === 0) {
      alert("⚠️ No hay usuarios registrados.");
      return;
    }

    let mensaje = "👥 Usuarios Registrados:\n\n";
    usuarios.forEach((u, i) => {
      mensaje += `${i + 1}. ${u.nombres} ${u.apellidos} (${u.cedula}) - ${u.email} - ${u.rol}\n`;
    });

    alert(mensaje);
  });
});
