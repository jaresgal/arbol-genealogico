/* DOCUMENTOS. Ejemplo:
window.DOCUMENTOS = [ {
  id:"defuncion-x", anio:1993, titulo:"Partida de defunción", archivo:"documentos/x.jpg",   (sin archivo = solo ficha)
  que:"Qué es", personas:["jose-abuelo"], origen:"De dónde sale", ramas:[2],
  resaltado:{x:10, y:40, ancho:80, alto:5}   (en % de la imagen: la línea de la familia, en amarillo)
} ]; */
window.DOCUMENTOS = [
  { id:"blog-pio-xii", anio:2013, titulo:"El cine Pío XII en un blog de Sevilla", ramas:[2],
    personas:["moises-bisabuelo","jose-abuelo","jose-tio"],
    que:"Entrada «Cines de verano en 1982, a vista de pájaro». Cuenta que el cine abrió hacia 1959 y cerró en 1981, y que un José Galán llevaba su bar desde el principio. La familia aclara que mezcla a dos: {jose-abuelo|José}, el padre, y {jose-tio|José}, el hijo, que sigue con el bar.",
    origen:"Blog Sevilla Desaparecida, 23 de junio de 2013" },
  { id:"cosas-2021", anio:2021, titulo:"El bar de las tapas de cine", ramas:[2], personas:["jose-abuelo","jose-tio","moises-primo"],
    que:"Reportaje sobre el bar: cuenta que {jose-abuelo|José Galán Heras} convirtió en bar el ambigú del cine en 1984, que allí trabajaba su hijo {jose-tio|José} y el origen de las gambas fritas.",
    origen:"CosasDeCome Sevilla, 29 de octubre de 2021, firmado por Pepe Monforte" },
  { id:"apolo-baco", titulo:"Bar Cine Pío XII, en una guía de barrios", ramas:[2], personas:["jose-abuelo","jose-tio"],
    que:"Cuenta que fue el ambigú del cine de verano desde 1959 y que siguió abierto cuando el cine desapareció, a principios de los ochenta.",
    origen:"Asociación Apolo y Baco, sin fecha" }
];
