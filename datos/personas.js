/* PERSONAS. Cada persona aparece UNA sola vez; toda la web sale de aquí. Ver LEEME.txt */
window.YO = "jose-antonio";

window.FUENTE_FAMILIA = "Lo cuenta la familia ({jose-antonio|José Antonio}, diciembre de 2026)";

const ARBOL = "Árbol de Andrés García-Baquero León en Geneanet, consultado el 30/12/2026";
const ORAL = "Testimonio oral recogido en el árbol de Andrés García-Baquero León (Geneanet)";
const EPOCA = "Se deduce de la época: tuvieron un hijo hacia 1889";

const PRENSA = "CosasDeCome Sevilla, «El bar de las tapas de cine», 29/10/2021";

window.PERSONAS = [
  { id:"jose-antonio", nombre:"José Antonio", apellidos:["Resurrección","Galán"], sexo:"h",
    nacimiento:{fecha:"1992-06-22", lugar:"sevilla"}, padres:["antonio-luis","carmen-galan"],
    oficio:"Arquitectura de software, en Emergya (Sevilla)",
    estado:{ oficio:["probable","Perfil público de LinkedIn visto en un buscador el 30/12/2026"] },
    eseDia:{texto:"Elton John publicó el álbum «The One».", fuente:"Wikipedia en español, «22 de junio»"} },

  { id:"antonio-luis", nombre:"Antonio Luis", apellidos:["Resurrección","Virtudes"], sexo:"h",
    nacimiento:{fecha:"1961-02-14", lugar:"sevilla"}, muerte:{fecha:"2023-09-01"},
    padres:["antonio-abuelo","milagros-abuela"], pareja:"carmen-galan",
    historia:"Se crió en Suiza.",
    eseDia:{texto:"Un equipo de la Universidad de California creó por primera vez el elemento químico 103, el lawrencio.", fuente:"Wikipedia en español, «Lawrencio»"} },

  { id:"carmen-galan", nombre:"Carmen", apellidos:["Galán","Muñoz"], sexo:"m",
    nacimiento:{fecha:"1955-05-20", lugar:"sevilla", sitio:"plaza del Pelícano"},
    padres:["jose-abuelo","carmen-abuela"], pareja:"antonio-luis" },

  { id:"antonio-abuelo", nombre:"Antonio", apellidos:["Resurrección","Carrera"], sexo:"h",
    muerte:{fecha:"2010", aprox:true, lugar:"sevilla"}, pareja:"milagros-abuela",
    estado:{ apellido2:["sin confirmar","La familia cree que era Carrera"] } },

  { id:"milagros-abuela", nombre:"Milagros", apellidos:["Virtudes","Lara"], sexo:"m",
    muerte:{fecha:"2018", texto:"2018 o 2019", lugar:"sevilla"}, pareja:"antonio-abuelo" },

  { id:"jose-abuelo", nombre:"José", apellidos:["Galán","Heras"], sexo:"h",
    muerte:{fecha:"1993", lugar:"sevilla"}, pareja:"carmen-abuela",
    oficio:"Llevó el cine Pío XII y su bar, que convirtió en el bar actual en 1984",
    historia:"La familia cuenta que venía de la plaza del Pelícano, en Sevilla.",
    padres:["moises-bisabuelo","encarnacion-bisabuela"] },

  { id:"carmen-abuela", nombre:"Carmen", apellidos:["Muñoz","Jiménez"], sexo:"m",
    nacimiento:{lugar:"nerva"}, muerte:{fecha:"1960", aprox:true, lugar:"sevilla"}, pareja:"jose-abuelo",
    historia:"La familia cuenta que venía de la plaza del Pelícano, en Sevilla.",
    padres:["pedro-munoz","madre-jimenez"] },

  /* Bisabuelos */
  { id:"moises-bisabuelo", nombre:"Moisés", apellidos:["Galán","Sanguino"], sexo:"h", pareja:"encarnacion-bisabuela",
    nacimiento:{fecha:"1889-02-20", lugar:"arroyo"}, muerte:{fecha:"1981-04-19"},
    padres:["lorenzo","juana"],
    oficio:"Montó el cine Pío XII, en Sevilla",
    historia:"Montó el cine Pío XII. Según el árbol consultado, pasó «del corcho al cine».",
    eseDia:{texto:"Nació en Colombia Laureano Gómez, que llegó a presidir el país.", fuente:"Wikipedia en español, «20 de febrero»"},
    estado:{ nacimiento:["probable",ARBOL], muerte:["probable",ARBOL], padres:["confirmado por la familia",window.FUENTE_FAMILIA], historia:["confirmado por la familia",window.FUENTE_FAMILIA] } },
  { id:"encarnacion-bisabuela", nombre:"Encarnación", apellidos:["Heras","Molina"], sexo:"m", pareja:"moises-bisabuelo",
    nacimiento:{fecha:"1889", aprox:true, lugar:"dolar"}, muerte:{fecha:"1973-12-11"},
    padres:["manuel","madre-molina"],
    estado:{ apellido2:["probable",ARBOL], nacimiento:["probable",ARBOL], muerte:["probable",ARBOL], padres:["confirmado por la familia",window.FUENTE_FAMILIA] } },

  { id:"pedro-munoz", nombre:"Pedro", apellidos:["Muñoz"], sexo:"h", pareja:"madre-jimenez", fallecido:true,
    oficio:"Minero en Nerva, en la zona de Riotinto",
    nacimiento:{lugar:"nerva"},
    estado:{ fallecido:["probable","Se deduce de la época: era el padre de una mujer que murió hacia 1960 dejando hijos"] } },
  { id:"madre-jimenez", nombre:"Manuela", apellidos:["Jiménez"], sexo:"m", pareja:"pedro-munoz", fallecido:true,
    nacimiento:{lugar:"nerva"},
    estado:{ fallecido:["probable","Se deduce de la época"] } },

  /* Tatarabuelos (fallecidos: padres de personas nacidas hacia 1889) */
  { id:"lorenzo", nombre:"Lorenzo", apellidos:["Galán"], sexo:"h", pareja:"juana", fallecido:true,
    nacimiento:{lugar:"toledo"},
    historia:"Su segundo apellido pudo ser Pleguezuelo, según un testimonio oral recogido en el árbol consultado.",
    estado:{ nombre:["confirmado por la familia",window.FUENTE_FAMILIA], nacimiento:["sin confirmar",ORAL], pareja:["confirmado por la familia",window.FUENTE_FAMILIA], historia:["sin confirmar",ORAL], fallecido:["confirmado por la familia",window.FUENTE_FAMILIA] } },
  { id:"juana", nombre:"Juana", apellidos:["Sanguino"], sexo:"m", pareja:"lorenzo", fallecido:true,
    nacimiento:{lugar:"arroyo"},
    estado:{ nombre:["confirmado por la familia",window.FUENTE_FAMILIA], nacimiento:["sin confirmar",ORAL], pareja:["confirmado por la familia",window.FUENTE_FAMILIA], fallecido:["confirmado por la familia",window.FUENTE_FAMILIA] } },
  { id:"manuel", nombre:"Manuel", apellidos:["Heras"], sexo:"h", pareja:"madre-molina", fallecido:true,
    oficio:"Escribiente del Ayuntamiento, quizá de Dólar",
    estado:{ oficio:["sin confirmar",ORAL], nombre:["confirmado por la familia",window.FUENTE_FAMILIA], pareja:["confirmado por la familia",window.FUENTE_FAMILIA], fallecido:["confirmado por la familia",window.FUENTE_FAMILIA] } },
  { id:"madre-molina", nombre:"Sin nombre", apellidos:["Molina"], sexo:"m", pareja:"manuel", fallecido:true,
    estado:{ nombre:["sin confirmar","No se conoce su nombre; solo el apellido, por el de su hija"], pareja:["probable",ARBOL], fallecido:["probable",EPOCA] } },

  /* Hermanos de Encarnación, según el árbol consultado */
  { id:"carmen-heras", nombre:"Carmen", apellidos:["Heras","Molina"], sexo:"m", padres:["manuel","madre-molina"],
    nacimiento:{fecha:"1908", aprox:true}, muerte:{fecha:"2001"}, estado:{ nombre:["probable",ARBOL], apellido2:["probable",ARBOL], padres:["probable",ARBOL], nacimiento:["probable",ARBOL], muerte:["probable",ARBOL] } },
  { id:"concha-heras", nombre:"Concepción", apellidos:["Heras","Molina"], sexo:"m", padres:["manuel","madre-molina"],
    fallecido:true, historia:"La llamaban Concha.", estado:{ nombre:["probable",ARBOL], apellido2:["probable",ARBOL], padres:["probable",ARBOL], historia:["probable",ARBOL], fallecido:["probable","Se deduce de la época"] } },
  { id:"juan-heras", nombre:"Juan", apellidos:["Heras","Molina"], sexo:"h", padres:["manuel","madre-molina"],
    fallecido:true, estado:{ nombre:["probable",ARBOL], apellido2:["probable",ARBOL], padres:["probable",ARBOL], fallecido:["probable","Se deduce de la época"] } },

  /* Tíos */
  { id:"milagros-tia", nombre:"María de los Milagros", apellidos:["Resurrección","Virtudes"], sexo:"m",
    padres:["antonio-abuelo","milagros-abuela"] },
  { id:"jorge", nombre:"Jorge", apellidos:["Galán","Muñoz"], sexo:"h", padres:["jose-abuelo","carmen-abuela"], pareja:"manuela" },
  { id:"manuela", nombre:"Manuela", apellidos:["Retamar"], sexo:"m", pareja:"jorge" },
  { id:"moises", nombre:"Moisés", apellidos:["Galán","Muñoz"], sexo:"h", padres:["jose-abuelo","carmen-abuela"], pareja:"conchi" },
  { id:"conchi", nombre:"Conchi", apellidos:[], sexo:"m", pareja:"moises" },
  { id:"jose-tio", nombre:"José", apellidos:["Galán","Muñoz"], sexo:"h", padres:["jose-abuelo","carmen-abuela"], pareja:"maria-jose",
    oficio:"Cocinero del bar Cine Pío XII, que sigue llevando",
    nacimiento:{fecha:"1957", aprox:true}, estado:{ nacimiento:["probable",PRENSA+" (tenía 64 años)"] } },
  { id:"maria-jose", nombre:"María José", apellidos:["Castro"], sexo:"m", pareja:"jose-tio" },

  /* Primos */
  { id:"jose-jorge", nombre:"José Jorge", apellidos:["Galán","Retamar"], sexo:"h", padres:["jorge","manuela"],
    estado:{ padres:["probable","Se deduce de sus apellidos"] } },
  { id:"carmen-primo", nombre:"Carmen", apellidos:["Galán","Retamar"], sexo:"m", padres:["jorge","manuela"],
    estado:{ padres:["probable","Se deduce de sus apellidos"] } },
  { id:"borja", nombre:"Borja", apellidos:["Galán"], sexo:"h", padres:["moises","conchi"] },
  { id:"moises-primo", nombre:"Moisés", apellidos:["Galán","Castro"], sexo:"h", padres:["jose-tio","maria-jose"],
    nacimiento:{fecha:"1990", aprox:true}, oficio:"Estudió Arquitectura; atiende el bar Cine Pío XII",
    estado:{ padres:["confirmado por documento",PRENSA], nacimiento:["sin confirmar",PRENSA+" le daba 31 años; la familia cree que nació en 1981"], oficio:["confirmado por documento",PRENSA] } },
  { id:"alejandra", nombre:"Alejandra", apellidos:["Galán","Castro"], sexo:"m", padres:["jose-tio","maria-jose"],
    nacimiento:{fecha:"1993"},
    estado:{ padres:["probable","Se deduce de sus apellidos"] } }
];
