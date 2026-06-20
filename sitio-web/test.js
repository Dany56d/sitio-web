function validarNombre() {
    const nombre = "Madisson Danisa Garcia Ramirez";

    if (nombre === "Madisson Danisa Garcia Ramirez") {
        console.log("Prueba Exitosa");
        return true;
    }

    return false;
}

console.assert(validarNombre() === true, "La prueba falló");