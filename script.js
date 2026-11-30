const contenedor = document.getElementById("contenedor");

let todosLosPersonajes = [];

async function obtenerPersonajes() {
    try {

        const respuesta = await fetch("https://rickandmortyapi.com/api/character");

        const data = await respuesta.json();

        console.log(data);

        todosLosPersonajes = data.results;

        mostrar(todosLosPersonajes);

    } catch (error) {

        console.log(error);

    }
}

function mostrar(personajes) {

    contenedor.innerHTML = "";

    document.getElementById("cantidad").textContent = "Cantidad de personajes: " + personajes.length;

    if (personajes.length === 0) {
        const sinResultados = document.createElement("p");
        sinResultados.textContent = "No se encontraron personajes";
        contenedor.appendChild(sinResultados);
        return;
    }

    personajes.forEach((personaje, index) => {

        const tarjeta = document.createElement("div");
        tarjeta.classList.add("tarjeta");

        if (personaje.status === "Alive") {
            tarjeta.style.backgroundColor = "green";
        } else if (personaje.status === "Dead") {
            tarjeta.style.backgroundColor = "red";
        } else {
            tarjeta.style.backgroundColor = "yellow";
        }

        tarjeta.innerHTML = `
            <img src="${personaje.image}" alt="${personaje.name}">
            <div class="tarjeta-info">
                <p class="numero">#${index + 1}</p>
                <h3>${personaje.name.toUpperCase()}</h3>
                <p>${personaje.species}</p>
            </div>
        `;

        tarjeta.addEventListener("click", () => {
            alert(
                "Nombre: " + personaje.name +
                "\nEstado: " + personaje.status +
                "\nGénero: " + personaje.gender +
                "\nOrigen: " + personaje.origin.name +
                "\nUbicación actual: " + personaje.location.name
            );
        });

        const btnFav = document.createElement("button");
        btnFav.textContent = "⭐ Agregar a favoritos";
        btnFav.classList.add("btn-fav");

        btnFav.addEventListener("click", (e) => {
            agregarFavorito(personaje);
        });

        const btnDetalle = document.createElement("button");
        btnDetalle.textContent = "DETALLE";
        btnDetalle.classList.add("btn-fav");

        btnDetalle.addEventListener("click", (e) => {
            const params = new URLSearchParams();
            params.append("id", personaje.id);
            window.location.href = "detalle.html?" + params.toString();
        });

        tarjeta.appendChild(btnFav);
        tarjeta.appendChild(btnDetalle);
        contenedor.appendChild(tarjeta);
    });
}

function buscar() {
    const texto = document.getElementById("buscador").value.toLowerCase();

    const filtrados = todosLosPersonajes.filter(personaje =>
        personaje.name.toLowerCase().includes(texto)
    );

    mostrar(filtrados);
}

function agregarFavorito(personaje) {
    const favoritosGuardados = JSON.parse(localStorage.getItem("favoritos")) || [];

    favoritosGuardados.push(personaje);
    localStorage.setItem("favoritos", JSON.stringify(favoritosGuardados));

    alert(personaje.name + " agregado a favoritos!");
}

function cambiarTema() {
    const body = document.body;
    const btn = document.getElementById("btnTema");

    if (body.classList.contains("light")) {
        body.classList.remove("light");
        body.classList.add("dark");
        btn.textContent = "☀️ Tema claro";
        localStorage.setItem("tema", "dark");
    } else {
        body.classList.remove("dark");
        body.classList.add("light");
        btn.textContent = "🌙 Tema oscuro";
        localStorage.setItem("tema", "light");
    }
}

const temaGuardado = localStorage.getItem("tema");
if (temaGuardado) {
    document.body.classList.remove("light", "dark");
    document.body.classList.add(temaGuardado);

    if (temaGuardado === "dark") {
        document.getElementById("btnTema").textContent = "☀️ Tema claro";
    }
}

/*
1. Mostrar todos los personajes por consola.
   (PRIMERO MIRAR LOS RESULTADOS QUE YA ESTAN EN EL LOG)

2. Mostrar en pantalla:
   - nombre
   - imagen
   - especie

3. Crear una tarjeta HTML para cada personaje.

4. Mostrar todos los nombres en MAYÚSCULAS.

5. Mostrar arriba del contenedor:
   "Cantidad de personajes: X"

6. Implementar un buscador en tiempo real.
    Deben usar FILTER y luego INCLUDES (mirar pdfs anteriores.)
8. Mostrar el mensaje:
   "No se encontraron personajes"
   cuando no existan coincidencias.

9. Hacer que al presionar una tarjeta:
    - se ejecute un alert
    - mostrar allí:
        * nombre
        * imagen
        * estado
        * género
        * origen
        * ubicación actual
10. Cambiar el color de fondo del personaje segun:
Alive = 'green'
Dead = 'red'
Unknow = 'yellow';

Utilizar esta linea, validando esta condicion.
 tarjeta(<---ES EL ELEMENTO QUE USTEDES TENGAN DEFINIDO).style.backgroundColor = 'color'.

 11. Aplicar un lindo estilo, amigable.
    */


obtenerPersonajes();
