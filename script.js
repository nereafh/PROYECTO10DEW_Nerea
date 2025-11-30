// ==============================
// VARIABLES Y SELECTORES
// ==============================
let usuarios = []; // Array de usuarios
let usuarioSeleccionado = null;

// Expresiones regulares
const regex = {
    nombre: /^[A-Za-zÁÉÍÓÚÑ ]{3,}$/,
    email: /^[\w.-]+@[\w.-]+\.\w+$/
};

// Inputs y botones
const inputNombre = document.querySelector("#inputNombre");
const inputEmail = document.querySelector("#inputEmail");
const errorNombre = document.querySelector("#errorNombre");
const errorEmail = document.querySelector("#errorEmail");
const formUsuario = document.querySelector("#formUsuario");
const listaUsuariosDIV = document.querySelector("#listaUsuarios");

const seccionLibros = document.querySelector("#seccionLibros");
const usuarioActivoSPAN = document.querySelector("#usuarioActivo");
const inputTitulo = document.querySelector("#inputTitulo");
const inputAutor = document.querySelector("#inputAutor");
const btnAgregarLibro = document.querySelector("#btnAgregarLibro");
const listaLibrosUL = document.querySelector("#listaLibros");

// ==============================
// CONSTRUCTOR DE USUARIO
// ==============================
function Usuario(nombre, email) {
    this.nombre = nombre;
    this.email = email;
    this.libros = []; // Array de libros
}

// ==============================
// VALIDAR CAMPOS
// ==============================
function validarCampo(input, patron, errorElemento, mensaje) {
    if(patron.test(input.value)) {
        input.classList.add("correcto");
        input.classList.remove("incorrecto");
        errorElemento.textContent = "";
        return true;
    } else {
        input.classList.add("incorrecto");
        input.classList.remove("correcto");
        errorElemento.textContent = mensaje;
        return false;
    }
}

// ==============================
// REGISTRAR USUARIO
// ==============================
formUsuario.addEventListener("submit", function(e){
    e.preventDefault();

    if(!validarCampo(inputNombre, regex.nombre, errorNombre, "Nombre mínimo 3 letras") ||
       !validarCampo(inputEmail, regex.email, errorEmail, "Email inválido")) return;

    const nuevoUsuario = new Usuario(inputNombre.value, inputEmail.value);
    usuarios.push(nuevoUsuario);
    localStorage.setItem("usuarios", JSON.stringify(usuarios));

    inputNombre.value = "";
    inputEmail.value = "";

    mostrarUsuarios();
});

// ==============================
// MOSTRAR USUARIOS
// ==============================
function mostrarUsuarios(){
    listaUsuariosDIV.innerHTML = "";
    usuarios.forEach((user, index)=>{
        const div = document.createElement("div");
        div.textContent = user.nombre + " (" + user.email + ")";
        div.className = "usuario-item p-2 border mb-1";
        div.addEventListener("click", ()=> seleccionarUsuario(index));
        listaUsuariosDIV.appendChild(div);
    });
}

// ==============================
// SELECCIONAR USUARIO
// ==============================
function seleccionarUsuario(index){
    usuarioSeleccionado = usuarios[index];
    usuarioActivoSPAN.textContent = usuarioSeleccionado.nombre;
    seccionLibros.style.display = "block";
    sessionStorage.setItem("usuarioActivo", JSON.stringify(usuarioSeleccionado));
    mostrarLibros();
}

// ==============================
// AGREGAR LIBRO
// ==============================
btnAgregarLibro.addEventListener("click", ()=>{
    if(!usuarioSeleccionado) return;

    const titulo = inputTitulo.value.trim();
    const autor = inputAutor.value.trim();
    if(titulo==="" || autor==="") return;

    usuarioSeleccionado.libros.push({titulo: titulo, autor: autor, leido: false});
    localStorage.setItem("usuarios", JSON.stringify(usuarios));
    inputTitulo.value="";
    inputAutor.value="";
    mostrarLibros();
});

// ==============================
// MOSTRAR LIBROS
// ==============================
function mostrarLibros(){
    listaLibrosUL.innerHTML="";
    usuarioSeleccionado.libros.forEach((libro, index)=>{
        const li = document.createElement("li");
        li.textContent = libro.titulo + " - " + libro.autor + " [" + (libro.leido ? "Leído":"Pendiente") + "]";
        li.className="libro-item list-group-item";
        li.addEventListener("click", ()=>{
            libro.leido = !libro.leido;
            localStorage.setItem("usuarios", JSON.stringify(usuarios));
            mostrarLibros();
        });
        listaLibrosUL.appendChild(li);
    });
}

// ==============================
// CARGAR DATOS AL INICIAR
// ==============================
window.addEventListener("load", ()=>{
    const datos = localStorage.getItem("usuarios");
    if(datos) usuarios = JSON.parse(datos);

    const usuarioActivoLS = sessionStorage.getItem("usuarioActivo");
    if(usuarioActivoLS){
        usuarioSeleccionado = JSON.parse(usuarioActivoLS);
        usuarioActivoSPAN.textContent = usuarioSeleccionado.nombre;
        seccionLibros.style.display = "block";
        mostrarLibros();
    }
    mostrarUsuarios();
});