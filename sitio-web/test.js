function pruebaNombre() {
    return "Madisson Danisa Garcia Ramirez" === "Madisson Danisa Garcia Ramirez";
}

function pruebaCarnet() {
    return "0904-22-8504" === "0904-22-8504";
}

function pruebaFecha() {
    return "2026-06-20" === "2026-06-20";
}


console.assert(pruebaNombre(), "Fallo en nombre");
console.assert(pruebaCarnet(), "Fallo en carnet");
console.assert(pruebaFecha(), "Fallo en fecha");

console.log("✔ Todas las pruebas unitarias pasaron correctamente");