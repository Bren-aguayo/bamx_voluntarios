const form = document.getElementById('voluntarioForm');
const lista = document.getElementById('listaVoluntarios');

const API_URL = "http://localhost:5001/voluntarios";

// Función de submit original (crear voluntario)
const submitFormOriginal = async (e) => {
  e.preventDefault();
  const formData = new FormData(form);
  const data = Object.fromEntries(formData.entries());

  try {
    await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    form.reset();
    cargarVoluntarios();
  } catch (error) {
    console.error("Error al crear voluntario:", error);
  }
};

form.addEventListener('submit', submitFormOriginal);

// Función para cargar voluntarios
async function cargarVoluntarios() {
  lista.innerHTML = '';
  try {
    const res = await fetch(API_URL);
    const data = await res.json();

    data.forEach(v => {
      const li = document.createElement('li');

      const span = document.createElement('span');
      span.textContent = `${v.nombre} - ${v.correo} - ${v.telefono} - ${v.disponibilidad}`;

      const botonesDiv = document.createElement('div'); // Div para botones
      botonesDiv.style.display = 'flex';
      botonesDiv.style.gap = '5px';

      // Botón actualizar
      const btnActualizar = document.createElement('button');
      btnActualizar.textContent = 'Actualizar';
      btnActualizar.classList.add('actualizar');
      btnActualizar.onclick = () => {
        form.nombre.value = v.nombre;
        form.correo.value = v.correo;
        form.telefono.value = v.telefono;
        form.disponibilidad.value = v.disponibilidad;

        form.onsubmit = async (e) => {
          e.preventDefault();
          const formData = new FormData(form);
          const data = Object.fromEntries(formData.entries());

          await fetch(`${API_URL}/${v.id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
          });

          form.reset();
          form.onsubmit = submitFormOriginal;
          cargarVoluntarios();
        };
      };

      // Botón eliminar
      const btnEliminar = document.createElement('button');
      btnEliminar.textContent = 'Eliminar';
      btnEliminar.classList.add('eliminar');
      btnEliminar.onclick = async () => {
        await fetch(`${API_URL}/${v.id}`, { method: 'DELETE' });
        cargarVoluntarios();
      };

      botonesDiv.appendChild(btnActualizar);
      botonesDiv.appendChild(btnEliminar);

      li.appendChild(span);
      li.appendChild(botonesDiv);
      lista.appendChild(li);
    });
  } catch (error) {
    console.error("Error al cargar voluntarios:", error);
  }
}

// Cargar voluntarios al iniciar
cargarVoluntarios();
