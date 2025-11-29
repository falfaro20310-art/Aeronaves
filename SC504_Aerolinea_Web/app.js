// ======================================================
//  REFERENCIAS BÁSICAS Y FUNCIÓN PARA CAMBIAR SECCIONES
// ======================================================
const sections = document.querySelectorAll(".section");
const buttons = document.querySelectorAll(".nav-btn");

function activarSeccion(id) {
  sections.forEach((sec) => {
    sec.classList.toggle("active", sec.id === id);
  });

  buttons.forEach((btn) => {
    btn.classList.toggle(
      "active",
      btn.getAttribute("data-section") === id
    );
  });
}

// Estado de sesión (simulado)
let usuarioAutenticado = null;

// Botones "volver al inicio"
const backButtons = document.querySelectorAll("[data-back]");
backButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    activarSeccion("inicio");
  });
});

// ======================================================
//  LOGIN / LOGOUT & NAVEGACIÓN PROTEGIDA
// ======================================================
const formLogin = document.getElementById("form-login");
const loginMensaje = document.getElementById("login-mensaje");
const btnIrUsuarios = document.getElementById("btn-ir-usuarios");
const btnLoginNav = document.getElementById("btn-login");
const btnLogoutNav = document.getElementById("btn-logout");

// secciones que requieren login
const seccionesProtegidas = [
  "usuarios",
  "personal",
  "aeronaves",
  "mantenimiento",
  "vuelos",
  "reservas",
];

// navegación principal con protección
buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const target = btn.getAttribute("data-section");
    if (!target) return;

    if (
      seccionesProtegidas.includes(target) &&
      !usuarioAutenticado
    ) {
      activarSeccion("login");
      if (loginMensaje) {
        loginMensaje.textContent =
          "Debe iniciar sesión para acceder a esta sección.";
        loginMensaje.style.color = "salmon";
      }
      return;
    }

    activarSeccion(target);
  });
});

// LOGIN (usa un usuario existente del arreglo usuarios)
if (formLogin) {
  formLogin.addEventListener("submit", (e) => {
    e.preventDefault();

    const correo = document.getElementById("login-correo").value;
    const pass = document.getElementById("login-pass").value;

    const user = usuarios.find((u) => u.correo === correo);

    if (!user || pass !== "1234") {
      loginMensaje.textContent = "Credenciales incorrectas.";
      loginMensaje.style.color = "salmon";
      return;
    }

    usuarioAutenticado = user;

    loginMensaje.textContent = "";
    formLogin.reset();

    if (btnLoginNav && btnLogoutNav) {
      btnLoginNav.classList.add("hidden");
      btnLogoutNav.classList.remove("hidden");
    }

    activarSeccion("inicio");
  });
}

// botón "Administrar usuarios" desde login
if (btnIrUsuarios) {
  btnIrUsuarios.addEventListener("click", () => {
    if (!usuarioAutenticado) {
      if (loginMensaje) {
        loginMensaje.textContent =
          "Debe iniciar sesión como usuario interno para administrar usuarios.";
        loginMensaje.style.color = "salmon";
      }
      return;
    }
    activarSeccion("usuarios");
  });
}

// botón logout
if (btnLogoutNav) {
  btnLogoutNav.addEventListener("click", () => {
    usuarioAutenticado = null;
    if (btnLoginNav && btnLogoutNav) {
      btnLoginNav.classList.remove("hidden");
      btnLogoutNav.classList.add("hidden");
    }
    activarSeccion("login");
    if (loginMensaje) {
      loginMensaje.textContent = "Sesión finalizada.";
      loginMensaje.style.color = "var(--text-muted)";
    }
  });
}

// ======================================================
//  REGISTRO SIMPLE DESDE LOGIN (CLIENTE)
// ======================================================
const btnCrearCuenta = document.getElementById("btn-crear-cuenta");
const formRegistro = document.getElementById("form-registro");
const msgRegistro = document.getElementById("msg-registro");

const inputRegNombre = document.getElementById("reg-nombre");
const inputRegCorreo = document.getElementById("reg-correo");
const inputRegPass = document.getElementById("reg-pass");

if (btnCrearCuenta && formRegistro) {
  btnCrearCuenta.addEventListener("click", () => {
    formRegistro.classList.toggle("hidden");
  });
}

if (formRegistro) {
  formRegistro.addEventListener("submit", (e) => {
    e.preventDefault();

    const nuevoUsuario = {
      id: usuarios.length + 1,
      nombre: inputRegNombre.value,
      correo: inputRegCorreo.value,
      rol: "CLIENTE",
      pass: inputRegPass.value, // solo simulado
    };

    usuarios.push(nuevoUsuario);
    renderUsuarios();

    msgRegistro.textContent =
      "Cuenta creada correctamente. Ahora puedes iniciar sesión (simulado).";
    msgRegistro.style.color = "lightgreen";

    formRegistro.reset();
  });
}

// ======================================================
//  USUARIOS
// ======================================================
let usuarios = [
  {
    id: 1,
    nombre: "Juan Pérez",
    correo: "juan@aerofide.com",
    rol: "ADMIN",
  },
  {
    id: 2,
    nombre: "Ana Gómez",
    correo: "ana@aerofide.com",
    rol: "AGENTE",
  },
  {
    id: 3,
    nombre: "Carlos Ruiz",
    correo: "carlos@correo.com",
    rol: "CLIENTE",
  },
];

const tablaUsuariosBody = document.querySelector(
  "#tabla-usuarios tbody"
);
const formUsuario = document.getElementById("form-usuario");
const inputUsuarioNombre = document.getElementById("usuario-nombre");
const inputUsuarioCorreo = document.getElementById("usuario-correo");
const selectUsuarioRol = document.getElementById("usuario-rol");

function renderUsuarios() {
  if (!tablaUsuariosBody) return;
  tablaUsuariosBody.innerHTML = "";

  usuarios.forEach((u) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${u.id}</td>
      <td>${u.nombre}</td>
      <td>${u.correo}</td>
      <td>${u.rol}</td>
    `;
    tablaUsuariosBody.appendChild(tr);
  });
}

if (formUsuario) {
  formUsuario.addEventListener("submit", (e) => {
    e.preventDefault();

    const nuevoUsuario = {
      id: usuarios.length + 1,
      nombre: inputUsuarioNombre.value,
      correo: inputUsuarioCorreo.value,
      rol: selectUsuarioRol.value,
    };

    usuarios.push(nuevoUsuario);
    renderUsuarios();
    formUsuario.reset();
  });
}

// ======================================================
//  VUELOS
// ======================================================
let vuelos = [
  {
    id: 1,
    codigo: "AF101",
    ruta: "SJO - LAX",
    horario: "08:30",
    aeronave: "Boeing 737",
  },
  {
    id: 2,
    codigo: "AF202",
    ruta: "SJO - MEX",
    horario: "13:15",
    aeronave: "Airbus A320",
  },
];

const tablaVuelosBody = document.querySelector(
  "#tabla-vuelos tbody"
);
const formVuelo = document.getElementById("form-vuelo");
const inputVueloCodigo = document.getElementById("vuelo-codigo");
const inputVueloRuta = document.getElementById("vuelo-ruta");
const inputVueloHorario = document.getElementById("vuelo-horario");
const inputVueloAeronave = document.getElementById("vuelo-aeronave");

function renderVuelos() {
  if (!tablaVuelosBody) return;
  tablaVuelosBody.innerHTML = "";

  vuelos.forEach((v) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${v.id}</td>
      <td>${v.codigo}</td>
      <td>${v.ruta}</td>
      <td>${v.horario}</td>
      <td>${v.aeronave}</td>
    `;
    tablaVuelosBody.appendChild(tr);
  });
}

if (formVuelo) {
  formVuelo.addEventListener("submit", (e) => {
    e.preventDefault();

    const nuevoVuelo = {
      id: vuelos.length + 1,
      codigo: inputVueloCodigo.value,
      ruta: inputVueloRuta.value,
      horario: inputVueloHorario.value,
      aeronave: inputVueloAeronave.value,
    };

    vuelos.push(nuevoVuelo);
    renderVuelos();
    formVuelo.reset();
  });
}

// ======================================================
//  RESERVAS
// ======================================================
let reservas = [
  { id: 1, idUsuario: 3, idVuelo: 1, estado: "RESERVADO" },
  { id: 2, idUsuario: 2, idVuelo: 2, estado: "CONFIRMADO" },
];

const tablaReservasBody = document.querySelector(
  "#tabla-reservas tbody"
);
const formReserva = document.getElementById("form-reserva");
const inputReservaUsuario = document.getElementById("reserva-usuario");
const inputReservaVuelo = document.getElementById("reserva-vuelo");
const selectReservaEstado = document.getElementById(
  "reserva-estado"
);

function renderReservas() {
  if (!tablaReservasBody) return;
  tablaReservasBody.innerHTML = "";

  reservas.forEach((r) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${r.id}</td>
      <td>${r.idUsuario}</td>
      <td>${r.idVuelo}</td>
      <td>${r.estado}</td>
    `;
    tablaReservasBody.appendChild(tr);
  });
}

if (formReserva) {
  formReserva.addEventListener("submit", (e) => {
    e.preventDefault();

    const nuevaReserva = {
      id: reservas.length + 1,
      idUsuario: Number(inputReservaUsuario.value),
      idVuelo: Number(inputReservaVuelo.value),
      estado: selectReservaEstado.value,
    };

    reservas.push(nuevaReserva);
    renderReservas();
    formReserva.reset();
  });
}

// ======================================================
//  AERONAVES
// ======================================================
let aeronaves = [
  {
    id: 1,
    matricula: "AF-101",
    modelo: "Boeing 737",
    capacidad: 180,
    estado: "ACTIVA",
  },
  {
    id: 2,
    matricula: "AF-202",
    modelo: "Airbus A320",
    capacidad: 160,
    estado: "EN_MANTENIMIENTO",
  },
];

const tablaAeronavesBody = document.querySelector(
  "#tabla-aeronaves tbody"
);
const formAeronave = document.getElementById("form-aeronave");
const inputAeronaveMatricula = document.getElementById(
  "aeronave-matricula"
);
const inputAeronaveNombre = document.getElementById(
  "aeronave-nombre"
);
const inputAeronaveCapacidad = document.getElementById(
  "aeronave-capacidad"
);
const selectAeronaveEstado = document.getElementById(
  "aeronave-estado"
);

function renderAeronaves() {
  if (!tablaAeronavesBody) return;
  tablaAeronavesBody.innerHTML = "";

  aeronaves.forEach((a) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${a.id}</td>
      <td>${a.matricula}</td>
      <td>${a.modelo}</td>
      <td>${a.capacidad}</td>
      <td>${a.estado}</td>
    `;
    tablaAeronavesBody.appendChild(tr);
  });
}

if (formAeronave) {
  formAeronave.addEventListener("submit", (e) => {
    e.preventDefault();

    const nuevaAeronave = {
      id: aeronaves.length + 1,
      matricula: inputAeronaveMatricula.value,
      modelo: inputAeronaveNombre.value,
      capacidad: Number(inputAeronaveCapacidad.value),
      estado: selectAeronaveEstado.value,
    };

    aeronaves.push(nuevaAeronave);
    renderAeronaves();
    formAeronave.reset();
  });
}

// ======================================================
//  MANTENIMIENTO / REVISIONES
// ======================================================
let revisiones = [
  {
    id: 1,
    idAeronave: 1,
    fecha: "2025-01-15",
    tipo: "Mantenimiento preventivo",
    estado: "COMPLETADA",
  },
  {
    id: 2,
    idAeronave: 2,
    fecha: "2025-02-10",
    tipo: "Inspección de motores",
    estado: "EN_PROCESO",
  },
];

const tablaRevisionesBody = document.querySelector(
  "#tabla-revisiones tbody"
);
const formRevision = document.getElementById("form-revision");
const inputRevisionAeronave = document.getElementById(
  "revision-aeronave"
);
const inputRevisionFecha = document.getElementById("revision-fecha");
const inputRevisionTipo = document.getElementById("revision-tipo");
const selectRevisionEstado = document.getElementById(
  "revision-estado"
);

function renderRevisiones() {
  if (!tablaRevisionesBody) return;
  tablaRevisionesBody.innerHTML = "";

  revisiones.forEach((r) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${r.id}</td>
      <td>${r.idAeronave}</td>
      <td>${r.fecha}</td>
      <td>${r.tipo}</td>
      <td>${r.estado}</td>
    `;
    tablaRevisionesBody.appendChild(tr);
  });
}

if (formRevision) {
  formRevision.addEventListener("submit", (e) => {
    e.preventDefault();

    const nuevaRevision = {
      id: revisiones.length + 1,
      idAeronave: Number(inputRevisionAeronave.value),
      fecha: inputRevisionFecha.value,
      tipo: inputRevisionTipo.value,
      estado: selectRevisionEstado.value,
    };

    revisiones.push(nuevaRevision);
    renderRevisiones();
    formRevision.reset();
  });
}

// ======================================================
//  PERSONAL
// ======================================================
let empleados = [
  {
    id: 1,
    nombre: "María López",
    puesto: "PILOTO",
    area: "Operaciones",
    estado: "ACTIVO",
  },
  {
    id: 2,
    nombre: "Luis Herrera",
    puesto: "TRIPULANTE",
    area: "Operaciones",
    estado: "ACTIVO",
  },
  {
    id: 3,
    nombre: "Sofía Rojas",
    puesto: "SOPORTE_CLIENTE",
    area: "Atención al cliente",
    estado: "ACTIVO",
  },
];

const tablaPersonalBody = document.querySelector(
  "#tabla-personal tbody"
);
const formPersonal = document.getElementById("form-personal");
const inputPersonalNombre = document.getElementById("personal-nombre");
const selectPersonalPuesto = document.getElementById("personal-puesto");
const inputPersonalArea = document.getElementById("personal-area");
const selectPersonalEstado = document.getElementById("personal-estado");

function renderPersonal() {
  if (!tablaPersonalBody) return;
  tablaPersonalBody.innerHTML = "";

  empleados.forEach((e) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${e.id}</td>
      <td>${e.nombre}</td>
      <td>${e.puesto}</td>
      <td>${e.area}</td>
      <td>${e.estado}</td>
    `;
    tablaPersonalBody.appendChild(tr);
  });
}

if (formPersonal) {
  formPersonal.addEventListener("submit", (e) => {
    e.preventDefault();

    const nuevoEmpleado = {
      id: empleados.length + 1,
      nombre: inputPersonalNombre.value,
      puesto: selectPersonalPuesto.value,
      area: inputPersonalArea.value,
      estado: selectPersonalEstado.value,
    };

    empleados.push(nuevoEmpleado);
    renderPersonal();
    formPersonal.reset();
  });
}

// ======================================================
//  FACTURACIÓN
// ======================================================
let facturas = [
  {
    id: 1,
    idReserva: 1,
    monto: 250.0,
    metodo: "TARJETA_CREDITO",
    fecha: "2025-01-20",
    estado: "PAGADO",
  },
  {
    id: 2,
    idReserva: 2,
    monto: 180.5,
    metodo: "TARJETA_DEBITO",
    fecha: "2025-01-25",
    estado: "PENDIENTE",
  },
];

const tablaFacturasBody = document.querySelector(
  "#tabla-facturas tbody"
);
const formFactura = document.getElementById("form-factura");
const inputFacturaReserva = document.getElementById("factura-reserva");
const inputFacturaMonto = document.getElementById("factura-monto");
const selectFacturaMetodo = document.getElementById("factura-metodo");
const inputFacturaFecha = document.getElementById("factura-fecha");
const selectFacturaEstado = document.getElementById("factura-estado");

function renderFacturas() {
  if (!tablaFacturasBody) return;
  tablaFacturasBody.innerHTML = "";

  facturas.forEach((f) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${f.id}</td>
      <td>${f.idReserva}</td>
      <td>${f.monto.toFixed(2)}</td>
      <td>${f.metodo}</td>
      <td>${f.fecha}</td>
      <td>${f.estado}</td>
    `;
    tablaFacturasBody.appendChild(tr);
  });
}

if (formFactura) {
  formFactura.addEventListener("submit", (e) => {
    e.preventDefault();

    const nuevaFactura = {
      id: facturas.length + 1,
      idReserva: Number(inputFacturaReserva.value),
      monto: Number(inputFacturaMonto.value),
      metodo: selectFacturaMetodo.value,
      fecha: inputFacturaFecha.value,
      estado: selectFacturaEstado.value,
    };

    facturas.push(nuevaFactura);
    renderFacturas();
    formFactura.reset();
  });
}

// ======================================================
//  RENDER INICIAL
// ======================================================
renderUsuarios();
renderVuelos();
renderReservas();
renderAeronaves();
renderRevisiones();
renderPersonal();
renderFacturas();
