function mostrarDatos(){

document.getElementById("mostrarNombre").innerHTML =
"Nombre: " + document.getElementById("nombre").value;

document.getElementById("mostrarCarnet").innerHTML =
"Carnet: " + document.getElementById("carnet").value;

document.getElementById("mostrarFecha").innerHTML =
"Fecha: " + document.getElementById("fecha").value;

}

mostrarDatos();
