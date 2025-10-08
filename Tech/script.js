// Datos simulados (10 servicios)
let servicios = JSON.parse(localStorage.getItem('servicios')) || [
  {id:1, nombre:'Desarrollo Web', precio:800, cantidad:10, descripcion:'Sitios modernos y rápidos.', promo:true, imagen:'desarrollo_web.jpg'},
  {id:2, nombre:'Soporte Técnico', precio:400, cantidad:15, descripcion:'Asistencia remota y presencial.', promo:false, imagen:'soporte.jpg'},
  {id:3, nombre:'Mantenimiento Equipos', precio:300, cantidad:8, descripcion:'Revisión y optimización de PC.', promo:false, imagen:'equipos.jpg'},
  {id:4, nombre:'Consultoría IT', precio:900, cantidad:5, descripcion:'Mejora tus sistemas empresariales.', promo:true, imagen:'desarrollo_web.jpg'},
  {id:5, nombre:'Desarrollo App Móvil', precio:1500, cantidad:3, descripcion:'Aplicaciones Android y iOS.', promo:true, imagen:'desarrollo_web.jpg'},
  {id:6, nombre:'Redes y Cableado', precio:700, cantidad:12, descripcion:'Instalación y configuración de redes.', promo:false, imagen:'desarrollo_web.jpg'},
  {id:7, nombre:'Ciberseguridad', precio:1100, cantidad:6, descripcion:'Protege tus datos y sistemas.', promo:true, imagen:'desarrollo_web.jpg'},
  {id:8, nombre:'Marketing Digital', precio:600, cantidad:9, descripcion:'SEO, redes sociales y campañas.', promo:false, imagen:'desarrollo_web.jpg'},
  {id:9, nombre:'Capacitación IT', precio:500, cantidad:7, descripcion:'Cursos técnicos personalizados.', promo:false, imagen:'desarrollo_web.jpg'},
  {id:10, nombre:'Diseño Gráfico', precio:350, cantidad:10, descripcion:'Logotipos, banners y branding.', promo:true, imagen:'desarrollo_web.jpg'}
];

// Guardar en localStorage
localStorage.setItem('servicios', JSON.stringify(servicios));

// Mostrar lista de servicios
if (document.getElementById('service-list')) {
  const cont = document.getElementById('service-list');
  servicios.forEach(s => {
    cont.innerHTML += `
      <div class="card">
        <img src="${s.imagen}" alt="${s.nombre}">
        <h4>${s.nombre}</h4>
        <p>$${s.precio}</p>
        <a href="detalle.html?id=${s.id}">Ver detalle</a>
      </div>`;
      console.log(s.imagen);
  });
}

// Mostrar detalle
if (document.getElementById('detalle-container')) {
  const id = new URLSearchParams(window.location.search).get('id');
  const s = servicios.find(x => x.id == id);
  if (s) {
    document.getElementById('detalle-container').innerHTML = `
      <h2>${s.nombre}</h2>
      <img src="${s.imagen}" alt="${s.nombre}">
      <p>Precio: $${s.precio}</p>
      <p>Cantidad disponible: ${s.cantidad}</p>
      <p>${s.descripcion}</p>
      ${s.promo ? '<p><b>¡En promoción!</b></p>' : ''}
    `;
  }
}

// Login admin
if (document.getElementById('login-form')) {
  const form = document.getElementById('login-form');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const u = document.getElementById('user').value;
    const p = document.getElementById('pass').value;
    if (u === 'admin' && p === '1234') {
      localStorage.setItem('logged', 'true');
      window.location.href = 'crud.html';
    } else {
      document.getElementById('msg').textContent = 'Credenciales incorrectas';
    }
  });
}

// CRUD admin
if (document.getElementById('admin-list')) {
  if (localStorage.getItem('logged') !== 'true') {
    alert('Debe iniciar sesión');
    window.location.href = 'admin.html';
  }

  const render = () => {
    const list = document.getElementById('admin-list');
    list.innerHTML = '';
    servicios.forEach((s, i) => {
      list.innerHTML += `
        <div class="card">
          <img src="${s.imagen}" alt="${s.nombre}">
          <h4>${s.nombre}</h4>
          <p>$${s.precio}</p>
          <button onclick="borrar(${i})">Eliminar</button>
        </div>`;
    });
  };
  render();

  document.getElementById('add-service-form').addEventListener('submit', e => {
    e.preventDefault();
    const nuevo = {
      id: servicios.length + 1,
      nombre: name.value,
      precio: Number(price.value),
      cantidad: Number(quantity.value),
      imagen: image.value || 'soporte.jpg',
      descripcion: description.value,
      promo: promo.checked
    };
    servicios.push(nuevo);
    localStorage.setItem('servicios', JSON.stringify(servicios));
    render();
    e.target.reset();
  });

  document.getElementById('logout').addEventListener('click', () => {
    localStorage.removeItem('logged');
    window.location.href = 'index.html';
  });

  window.borrar = (i) => {
    servicios.splice(i, 1);
    localStorage.setItem('servicios', JSON.stringify(servicios));
    render();
  };
}
