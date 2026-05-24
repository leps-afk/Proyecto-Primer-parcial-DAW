console.log("JS cargó correctamente");
let imagenesGaleria= [
    'Imagenes/IMGcrochet Girasol.jpeg',
    "Imagenes/IMGcrochet MIni-ramo.jpeg",
    "Imagenes/IMGcrochet Monedero-basico.jpeg",
    "Imagenes/IMGcrochet muñeca-Ramo.jpeg",
    "Imagenes/IMGcrochet MochilaConejo.jpeg",
    "Imagenes/IMGcrochet ramoFlores.jpeg",
    "Imagenes/IMGcrochet Ramo-Hombrearaña.jpeg"
];
let indice = 0;

function mostrarImagen(){
    document.getElementById("imagen").src = imagenesGaleria[indice];
}

function siguiente(){
    indice++;
    if(indice >= imagenesGaleria.length){
        indice = 0;
    }
    mostrarImagen();
}

function anterior(){
    indice--;
    if(indice < 0){
        indice = imagenesGaleria.length - 1;
    }
    mostrarImagen();
}



const nombre = document.querySelector(".nombre");
const email = document.querySelector(".email");
const mensaje = document.querySelector(".mensaje");
const telefono = document.querySelector(".telefono");

nombre.addEventListener("change", function () {
  //change se activa cuando dejo de escribir y salgo del input
  console.log("escribiendo");
});

nombre.addEventListener("input", function (e) {
  //input se activa con cada tecla
  console.log("Escribiendo en tiempo real");
  console.log(e.data); //imprimo el caracter que se esta escribiendo
  console.log(e.target.value); //imprimo el valor completo
});

nombre.addEventListener("input", leerTexto);
email.addEventListener("input", leerTexto);
mensaje.addEventListener("input", leerTexto);
telefono.addEventListener("input", leerTexto);
function leerTexto(e) {
  datos[e.target.id] = e.target.value;
  console.log(datos);
}
const datos = {
  nombre: "",
  email: "",
  mensaje: "",
  telefono: "",
};

const formulario = document.querySelector(".formulario");
formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();
  //Validar el formulario
  const { nombre, email, mensaje, telefono } = datos; //destructuring
  console.log(telefono);
  if (nombre === "" || email === "" || mensaje === "" || telefono === "") {
    console.log("Todos los campos son obligatorios");
    mostrarError("Todos los campos son obligatorios");
    return; //return corta la ejecución del codigo
  }
  //Enviar el formulario
  console.log("Enviando formulario");
  mostrarOK("Formulario enviado correctamente");
});

function mostrarError(mensaje) {
  const error = document.createElement("P");
  error.textContent = mensaje;
  error.classList.add("error");
  formulario.appendChild(error);

  setTimeout(() => {
    error.remove();
  }, 5000);
}

function mostrarOK(mensaje) {
  const correcto = document.createElement("P");
  correcto.textContent = mensaje;
  correcto.classList.add("correcto");
  formulario.appendChild(correcto);

  setTimeout(() => {
    correcto.remove();
  }, 5000);
}