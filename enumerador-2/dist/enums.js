"use strict";
var Genero;
(function (Genero) {
    Genero["Accion"] = "Acci\u00F3n";
    Genero["Comedia"] = "Comedia";
    Genero["Drama"] = "Drama";
    Genero["Fantasia"] = "Fantas\u00EDa";
    Genero["Terror"] = "Terror";
    Genero["CienciaFiccion"] = "Ciencia Ficci\u00F3n";
})(Genero || (Genero = {}));
var Pais;
(function (Pais) {
    Pais["Mexico"] = "M\u00E9xico";
    Pais["Espana"] = "Espa\u00F1a";
    Pais["EstadosUnidos"] = "Estados Unidos";
    Pais["Japon"] = "Jap\u00F3n";
    Pais["Francia"] = "Francia";
    Pais["Venezuela"] = "Venezuela";
})(Pais || (Pais = {}));
const peliculas = [
    { titulo: "Matrix", genero: Genero.CienciaFiccion, pais: Pais.EstadosUnidos, año: 1999 },
    { titulo: "El viaje de Chihiro", genero: Genero.Fantasia, pais: Pais.Japon, año: 2001 },
    { titulo: "Amélie", genero: Genero.Comedia, pais: Pais.Francia, año: 2001 },
    { titulo: "No se aceptan devoluciones", genero: Genero.Comedia, pais: Pais.Mexico, año: 2013 },
    { titulo: "El laberinto del fauno", genero: Genero.Drama, pais: Pais.Espana, año: 2006 },
    { titulo: "Relatos salvajes", genero: Genero.Comedia, pais: Pais.Espana, año: 2014 }
];
console.log("=== Géneros de Películas ===");
Object.values(Genero).forEach(g => console.log("- " + g));
console.log("\n=== Países de Películas ===");
Object.values(Pais).forEach(p => console.log("- " + p));
console.log("\n=== Lista de Películas de Ejemplo ===");
peliculas.forEach(p => {
    const añoStr = p.año ? ` (${p.año})` : "";
    console.log(`- ${p.titulo}${añoStr} — ${p.genero} — ${p.pais}`);
});
