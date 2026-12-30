/* ANÉCDOTAS. columna: "pelicula", "suerte" o "casualidad". {id} inserta un nombre pulsable; {id|texto} usa otro texto. */
window.HISTORIAS = [
  { columna:"pelicula", titular:"Rumbo a Suiza", ramas:[0,1],
    texto:"{antonio-abuelo|Antonio} y {milagros-abuela|Milagros} emigraron a Suiza. Allí se crió su hijo {antonio-luis|Antonio Luis}." },
  { columna:"pelicula", titular:"Del corcho al cine", ramas:[2], documento:"blog-pio-xii",
    texto:"{moises-bisabuelo|Moisés} montó el cine Pío XII y {jose-abuelo|José} lo llevó, junto con su bar. {jose-tio|José}, su hijo, sigue hoy con el bar." },
  { columna:"suerte", titular:"Minero en Nerva", ramas:[3],
    texto:"{pedro-munoz|Pedro Muñoz} trabajó de minero en Nerva, en la zona de Riotinto." },
  { columna:"suerte", titular:"Las gambitas del pescadero", ramas:[2], documento:"cosas-2021",
    texto:"Un pescadero animó a {jose-tio|José} a llevarse unas gambitas. Les quitó la cabeza, las frió y en 2021 llevaban más de 40 años siendo la estrella del bar." },
  { columna:"casualidad", titular:"El mismo nombre tras la barra", ramas:[2], documento:"cosas-2021",
    texto:"{moises-bisabuelo|Moisés} montó el cine Pío XII. Su bisnieto, también {moises-primo|Moisés}, trabaja hoy en el bar que nació de él." }
];
