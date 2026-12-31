/* DOCUMENTOS. Ejemplo:
window.DOCUMENTOS = [ {
  id:"defuncion-x", anio:1993, titulo:"Partida de defunción", archivo:"documentos/x.jpg",   (sin archivo = solo ficha)
  soloEnCasa:true,   (la copia está en documentos/solo-en-casa/, que no se sube a internet: se abre solo desde el ordenador)
  cita:"Frase corta copiada del original",   (opcional; para artículos de otros autores)
  que:"Qué es", personas:["jose-abuelo"], origen:"De dónde sale", ramas:[2],
  resaltado:{x:10, y:40, ancho:80, alto:5}   (en % de la imagen: la línea de la familia, en amarillo)
} ]; */
window.DOCUMENTOS = [
  { id:"padron-1900", archivo:"documentos/padron-1900.jpg", resaltado:{x:9, y:41.8, ancho:79, alto:4.6}, anio:1900, titulo:"Eleuterio, taponero, en el padrón de Sevilla", ramas:[2], personas:["eleuterio","ana-centeno"],
    que:"Hoja del padrón de 1900. {eleuterio|Eleuterio}, de 25 años y nacido en Arroyo del Puerco, como se llamaba entonces Arroyo de la Luz, vive en la parroquia de San Román con su mujer, {ana-centeno|Ana}, también de Arroyo e hija de Juan y Teresa. Oficio: taponero. Llevaban un año y dos meses en Sevilla. Él entró en quintas en 1894, en su pueblo, y sabía leer y escribir.",
    origen:"Archivo Municipal de Sevilla, visto en FamilySearch" },
  { id:"padron-1902", archivo:"documentos/padron-1902.jpg", resaltado:{x:9.5, y:40, ancho:79, alto:4}, anio:1902, titulo:"Ceferino, hijo de Lorenzo y Juana", ramas:[2], personas:["ceferino","sabina","lorenzo","juana"],
    que:"Hoja del padrón de 1902, también en la parroquia de San Román. Dice que los padres de {ceferino|Ceferino} se llamaban {lorenzo|Lorenzo} y {juana|Juana}, y que llevaba un año en Sevilla. {sabina|Sabina} era hija de Rufino y María. Con ellos vivían dos hijas, de 7 y 4 años: la encuadernación tapa el principio de sus nombres, que acaban en «-ria» y «-tura» (quizá Ventura).",
    origen:"Archivo Municipal de Sevilla, visto en FamilySearch" },
  { id:"gaceta-1903", archivo:"documentos/gaceta-1903-abdon.jpg", resaltado:{x:6.6, y:71, ancho:28, alto:13.9}, anio:1903, titulo:"El juzgado de Huelva busca a Abdón", ramas:[2], personas:["abdon","lorenzo","juana"],
    que:"Un juez de Huelva cita a {abdon|Abdón}, de 18 años, soltero y taponero, procesado en una causa por hurto, y ordena buscarlo. Dice que es hijo de {lorenzo|Lorenzo} y {juana|Juana}, natural y vecino de Arroyo del Puerco. No se ha encontrado cómo acabó la causa ni consta que lo condenaran.",
    origen:"Gaceta de Madrid, 28 de octubre de 1903, p. 397" },
  { id:"dolar-1904", archivo:"documentos/dolar-1904.jpg", anio:1904, titulo:"El juez suplente de Dólar", ramas:[2], personas:["manuel"],
    que:"Una maestra pide que varios vecinos declaren que dio clase en Dólar. Firma como juez municipal suplente un Manuel Heras, probablemente {manuel|el de la familia}.",
    origen:"Expediente de Encarnación Rodríguez Linares, visto en FamilySearch" },
  { id:"boletin-1904", archivo:"documentos/boletin-caceres-1904.jpg", resaltado:{x:9, y:64.1, ancho:20.8, alto:2}, anio:1904, titulo:"Bruno y Ceferino, fuera de la lista de votantes", ramas:[2], personas:["bruno","ceferino"],
    que:"La Junta del censo electoral de Cáceres acuerda quitar de las listas de Arroyo del Puerco, hoy Arroyo de la Luz, a quienes no reúnen las condiciones para votar. Entre ellos están los hermanos {bruno|Bruno} y {ceferino|Ceferino} Galán Sanguino. No se sabe qué condición les faltaba.",
    origen:"Boletín Oficial de la Provincia de Cáceres, 3 de mayo de 1904, página 5 (Biblioteca Virtual de Prensa Histórica)" },
  { id:"alistamiento-1912", archivo:"documentos/alistamiento-1912.jpg", anio:1912, titulo:"Moisés, libre del servicio militar", ramas:[2], personas:["moises-bisabuelo"],
    que:"Lista de mozos de Sevilla, número 204: «Moisés Galán Sanguino. Resultó inútil. Libre». «Inútil» era la palabra oficial para quien no hacía el servicio militar por motivos físicos.",
    origen:"Expedientes de alistamiento de Sevilla, visto en FamilySearch" },
  { id:"gaceta-1934", anio:1934, titulo:"Moisés, en la lista de exportadores", archivo:"documentos/gaceta-1934-exportadores.jpg", ramas:[2], personas:["moises-bisabuelo"],
    que:"Registro Oficial de Exportadores. {moises-bisabuelo|Moisés Galán Sanguino} tiene el número 4.547, en Sevilla.",
    origen:"Gaceta de Madrid, 8 de agosto de 1934, página 1360", resaltado:{x:11, y:62.9, ancho:83, alto:1.4} },
  { id:"boe-1938", anio:1938, titulo:"Moisés, exportador de corcho", archivo:"documentos/boe-1938-exportadores.jpg", ramas:[2], personas:["moises-bisabuelo"],
    que:"Registro provisional de exportadores. Con el número 242 figura {moises-bisabuelo|Moisés Galán Sanguino}, de Sevilla: «Corcho labrado y sin labrar».",
    origen:"Boletín Oficial del Estado, 4 de septiembre de 1938, anexo 2", resaltado:{x:63.8, y:40.7, ancho:27.5, alto:6.5} },
  { id:"blog-pio-xii",
    cita:"En 1985 se construyó un edificio en el solar del cine, salvo el ambigú, que aún se conserva y funciona como Bar Cine Pío XII, regentándolo {jose-tio|José Galán} […]",
    archivo:"documentos/solo-en-casa/blog-pio-xii.pdf", soloEnCasa:true, enlace:"https://sevilladesaparecida.blogspot.com/2013/06/cines-de-verano-en-1982-vista-de-pajaro.html", anio:2013, titulo:"El cine Pío XII en un blog de Sevilla", ramas:[2],
    personas:["moises-bisabuelo","jose-abuelo","jose-tio"],
    que:"Entrada «Cines de verano en 1982, a vista de pájaro». Cuenta que el cine abrió hacia 1959 y cerró en 1981, y que un José Galán llevaba su bar desde el principio. La familia aclara que mezcla a dos: {jose-abuelo|José}, el padre, y {jose-tio|José}, el hijo, que sigue con el bar.",
    origen:"Blog Sevilla Desaparecida, 23 de junio de 2013" },
  { id:"cosas-2021",
    cita:"El nombre del bar se debe a que empezó siendo el ambigú del Cine Pio XII, un cine de verano que funcionaba en la zona. En 1984 {jose-abuelo|José Galán Heras}, el abuelo de {moises-primo|Moisés}, lo convirtió en un bar […]",
    archivo:"documentos/solo-en-casa/cosas-2021.pdf", soloEnCasa:true, enlace:"https://sevilla.cosasdecome.es/el-bar-de-las-tapas-de-cine/", anio:2021, titulo:"El bar de las tapas de cine", ramas:[2], personas:["jose-abuelo","jose-tio","moises-primo"],
    que:"Reportaje sobre el bar: cuenta que {jose-abuelo|José Galán Heras} convirtió en bar el ambigú del cine en 1984, que allí trabajaba su hijo {jose-tio|José} y el origen de las gambas fritas.",
    origen:"CosasDeCome Sevilla, 29 de octubre de 2021, firmado por Pepe Monforte" },
  { id:"apolo-baco",
    cita:"El Bar Cine Pío XII conserva el sabor de la Sevilla que se fue. La Sevilla de los cines de verano, la Sevilla de jazmín y albero […]",
    archivo:"documentos/solo-en-casa/apolo-baco.pdf", soloEnCasa:true, enlace:"https://apoloybaco.com/gastronomia/bar-cine-pio-xii/", titulo:"Bar Cine Pío XII, en una guía de barrios", ramas:[2], personas:["jose-abuelo","jose-tio"],
    que:"Cuenta que fue el ambigú del cine de verano desde 1959 y que siguió abierto cuando el cine desapareció, a principios de los ochenta.",
    origen:"Asociación Apolo y Baco, sin fecha" },
  { id:"defuncion-antonio-luis", archivo:"documentos/solo-en-casa/defuncion-antonio-luis-2023.pdf", soloEnCasa:true, anio:2023, lugar:"sevilla", titulo:"Certificado de defunción de Antonio Luis", ramas:[0], personas:["antonio-luis","antonio-abuelo","milagros-abuela"],
    que:"Confirma que {antonio-luis|Antonio Luis} nació en Sevilla el 14 de febrero de 1961, que murió en Sevilla el 1 de septiembre de 2023 y que era hijo de {antonio-abuelo|Antonio} y {milagros-abuela|Milagros}.",
    origen:"Registro Civil de Sevilla, certificación literal" }
];
