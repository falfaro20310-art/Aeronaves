// -------- Navegación entre secciones ----------
const buttons = document.querySelectorAll('.nav-btn');
const sections = document.querySelectorAll('.section');

buttons.forEach(btn => {
  btn.addEventListener('click', () => {
    const target = btn.getAttribute('data-section');

    // Mostrar solo la sección seleccionada
    sections.forEach(sec => {
      sec.classList.toggle('active', sec.id === target);
    });

    // Actualizar botón activo del menú
    buttons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  });
});

// -------- Login SIMULADO (solo front) ----------
const formLogin = document.getElementById('form-login');
const loginMensaje = document.getElementById('login-mensaje');

formLogin.addEventListener('submit', (e) => {
  e.preventDefault();

  const correo = document.getElementById('login-correo').value;
  const pass = document.getElementById('login-pass').value;

  // Aquí solo simulamos. Luego esto llamará a Java/Oracle.
  if (correo === 'admin@aerofide.com' && pass === '1234') {
    loginMensaje.textContent = 'Inicio de sesión correcto (simulado).';
    loginMensaje.style.color = 'lightgreen';
  } else {
    loginMensaje.textContent = 'Credenciales incorrectas (simulado).';
    loginMensaje.style.color = 'salmon';
  }
});

// -------- Datos simulados Usuarios ----------
let usuarios = [
  { id: 1, nombre: 'Juan Pérez', correo: 'juan@aerofide.com', rol: 'ADMIN' },
  { id: 2, nombre: 'Ana Gómez', correo: 'ana@aerofide.com', rol: 'AGENTE' },
  { id: 3, nombre: 'Carlos Ruiz', correo: 'carlos@correo.com', rol: 'CLIENTE' }
];

const tablaUsuariosBody = document.querySelector('#tabla-usuarios tbody');
const formUsuario = document.getElementById('form-usuario');
const inputUsuarioNombre = document.getElementById('usuario-nombre');
const inputUsuarioCorreo = document.getElementById('usuario-correo');
const selectUsuarioRol = document.getElementById('usuario-rol');

function renderUsuarios() {
  tablaUsuariosBody.innerHTML = '';

  usuarios.forEach(u => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${u.id}</td>
      <td>${u.nombre}</td>
      <td>${u.correo}</td>
      <td>${u.rol}</td>
    `;
    tablaUsuariosBody.appendChild(tr);
  });
}

formUsuario.addEventListener('submit', (e) => {
  e.preventDefault();

  const msg = document.getElementById('msg-usuario');

  const nuevoUsuario = {
    id: usuarios.length + 1,
    nombre: inputUsuarioNombre.value,
    correo: inputUsuarioCorreo.value,
    rol: selectUsuarioRol.value
  };

  usuarios.push(nuevoUsuario);
  renderUsuarios();
  formUsuario.reset();

  msg.textContent = "Usuario guardado exitosamente.";
  msg.className = "msg ok";
  msg.style.display = "block";

  setTimeout(() => msg.style.display = "none", 2500);
});


// -------- Datos simulados Vuelos ----------
let vuelos = [
  { id: 1, codigo: 'AF101', ruta: 'SJO - LAX', horario: '08:30', aeronave: 'Boeing 737' },
  { id: 2, codigo: 'AF202', ruta: 'SJO - MEX', horario: '13:15', aeronave: 'Airbus A320' }
];
const tablaVuelosBody = document.querySelector('#tabla-vuelos tbody');
const formVuelo = document.getElementById('form-vuelo');
const inputVueloCodigo = document.getElementById('vuelo-codigo');
const inputVueloRuta = document.getElementById('vuelo-ruta');
const inputVueloHorario = document.getElementById('vuelo-horario');
const inputVueloAeronave = document.getElementById('vuelo-aeronave');




function renderVuelos() {
  tablaVuelosBody.innerHTML = '';

  vuelos.forEach(v => {
    const tr = document.createElement('tr');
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


formVuelo.addEventListener('submit', (e) => {
  e.preventDefault();

  const msg = document.getElementById('msg-vuelo');

  const nuevoVuelo = {
    id: vuelos.length + 1,
    codigo: inputVueloCodigo.value,
    ruta: inputVueloRuta.value,
    horario: inputVueloHorario.value,
    aeronave: inputVueloAeronave.value
  };

  vuelos.push(nuevoVuelo);
  renderVuelos();
  formVuelo.reset();

  msg.textContent = "Vuelo registrado con éxito.";
  msg.className = "msg ok";
  msg.style.display = "block";

  setTimeout(() => msg.style.display = "none", 2500);
});


// -------- Datos simulados Reservas ----------
let reservas = [
  { id: 1, idUsuario: 3, idVuelo: 1, estado: 'RESERVADO' },
  { id: 2, idUsuario: 2, idVuelo: 2, estado: 'CONFIRMADO' }
];

const tablaReservasBody = document.querySelector('#tabla-reservas tbody');
const formReserva = document.getElementById('form-reserva');
const inputReservaUsuario = document.getElementById('reserva-usuario');
const inputReservaVuelo = document.getElementById('reserva-vuelo');
const selectReservaEstado = document.getElementById('reserva-estado');

function renderReservas() {
  tablaReservasBody.innerHTML = '';

  reservas.forEach(r => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${r.id}</td>
      <td>${r.idUsuario}</td>
      <td>${r.idVuelo}</td>
      <td>${r.estado}</td>
    `;
    tablaReservasBody.appendChild(tr);
  });
}

formReserva.addEventListener('submit', (e) => {
  e.preventDefault();

  const msg = document.getElementById('msg-reserva');

  const nuevaReserva = {
    id: reservas.length + 1,
    idUsuario: Number(inputReservaUsuario.value),
    idVuelo: Number(inputReservaVuelo.value),
    estado: selectReservaEstado.value
  };

  reservas.push(nuevaReserva);
  renderReservas();
  formReserva.reset();

  msg.textContent = "Reservación creada correctamente.";
  msg.className = "msg ok";
  msg.style.display = "block";

  setTimeout(() => msg.style.display = "none", 2500);
});


// -------- Datos simulados Aeronaves ----------
let aeronaves = [
  { id: 1, matricula: 'AF-101', modelo: 'Boeing 737', capacidad: 180, estado: 'ACTIVA' },
  { id: 2, matricula: 'AF-202', modelo: 'Airbus A320', capacidad: 160, estado: 'EN_MANTENIMIENTO' }
];

const tablaAeronavesBody = document.querySelector('#tabla-aeronaves tbody');
const formAeronave = document.getElementById('form-aeronave');
const inputAeronaveMatricula = document.getElementById('aeronave-matricula');
const inputAeronaveNombre = document.getElementById('aeronave-nombre');
const inputAeronaveCapacidad = document.getElementById('aeronave-capacidad');
const selectAeronaveEstado = document.getElementById('aeronave-estado');

function renderAeronaves() {
  tablaAeronavesBody.innerHTML = '';

  aeronaves.forEach(a => {
    const tr = document.createElement('tr');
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

formAeronave.addEventListener('submit', (e) => {
  e.preventDefault();

  const msg = document.getElementById('msg-aeronave');

  const nuevaAeronave = {
    id: aeronaves.length + 1,
    matricula: inputAeronaveMatricula.value,
    modelo: inputAeronaveNombre.value,
    capacidad: Number(inputAeronaveCapacidad.value),
    estado: selectAeronaveEstado.value
  };

  aeronaves.push(nuevaAeronave);
  renderAeronaves();
  formAeronave.reset();

  msg.textContent = "Aeronave registrada con éxito.";
  msg.className = "msg ok";
  msg.style.display = "block";

  setTimeout(() => msg.style.display = "none", 2500);
});


// -------- Render inicial --------
renderUsuarios();
renderVuelos();
renderReservas();
renderAeronaves();
