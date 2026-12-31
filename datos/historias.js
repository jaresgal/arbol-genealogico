/* ANÉCDOTAS. columna: "pelicula", "suerte" o "casualidad". {id} inserta un nombre pulsable; {id|texto} usa otro texto. */
window.HISTORIAS = [
  { columna:"pelicula", titular:"Rumbo a Suiza", ramas:[0,1],
    texto:"{antonio-abuelo|Antonio} y {milagros-abuela|Milagros} emigraron a Suiza. Allí se crió su hijo {antonio-luis|Antonio Luis}." },
  { columna:"pelicula", titular:"Del corcho al cine", ramas:[2], documento:"boe-1938",
    texto:"En 1938 {moises-bisabuelo|Moisés} exportaba corcho desde Sevilla. Después montó el cine Pío XII, y {jose-abuelo|José} lo llevó junto con su bar. {jose-tio|José}, su hijo, sigue hoy con el bar." },
  { columna:"suerte", titular:"Hermanos del corcho", ramas:[2], documento:"padron-1900",
    texto:"{abdon|Abdón}, {ceferino|Ceferino} y {moises-bisabuelo|Moisés} trabajaron juntos en el corcho, según la familia. {abdon|Abdón} ya hacía tapones a los 18 años. {eleuterio|Eleuterio}, probablemente otro hermano, era taponero en Sevilla en 1900. Su pueblo era entonces un gran centro de fábricas de tapones, según el cronista de Arroyo de la Luz." },
  { columna:"casualidad", titular:"De la plaza del corcho", ramas:[2],
    texto:"La familia viene de la plaza del Pelícano. El Pelícano, hoy lugar de trabajo de artistas, fue una fábrica de corcho de los años veinte. No consta que {moises-bisabuelo|Moisés} trabajara en ella." },
  { columna:"suerte", titular:"Minero en Nerva", ramas:[3],
    texto:"{pedro-munoz|Pedro Muñoz} trabajó de minero en Nerva, en la zona de Riotinto." },
  { columna:"suerte", titular:"Las gambitas del pescadero", ramas:[2], documento:"cosas-2021",
    texto:"Un pescadero animó a {jose-tio|José} a llevarse unas gambitas. Les quitó la cabeza, las frió y en 2021 llevaban más de 40 años siendo la estrella del bar." },
  { columna:"casualidad", titular:"El mismo nombre tras la barra", ramas:[2], documento:"cosas-2021",
    texto:"{moises-bisabuelo|Moisés} montó el cine Pío XII. Su bisnieto, también {moises-primo|Moisés}, trabaja hoy en el bar que nació de él." }
];
