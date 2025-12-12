enum Genero {
  Accion = "Acción",
  Comedia = "Comedia",
  Drama = "Drama",
  Fantasia = "Fantasía",
  Terror = "Terror",
  CienciaFiccion = "Ciencia Ficción"
}

enum Pais {
  Mexico = "México",
  Espana = "España",
  EstadosUnidos = "Estados Unidos",
  Japon = "Japón",
  Francia = "Francia",
  Venezuela = "Venezuela"
}

interface Pelicula {
  titulo: string;
  genero: Genero;
  pais: Pais;
  año?: number;
}

const peliculas: Pelicula[] = [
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
