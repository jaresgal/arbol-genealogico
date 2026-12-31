/* PERSONAS. Cada persona aparece UNA sola vez; toda la web sale de aquí. Ver LEEME.txt */
window.YO = "jose-antonio";

window.FUENTE_FAMILIA = "Lo cuenta la familia ({jose-antonio|José Antonio}, diciembre de 2026)";

const DEFUNCION2023 = "Certificado literal de defunción, Registro Civil de Sevilla (copia en casa)";
const ARBOL = "Árbol de Andrés García-Baquero León en Geneanet, consultado el 30/12/2026";
const ORAL = "Testimonio oral recogido en el árbol de Andrés García-Baquero León (Geneanet)";
const EPOCA = "Se deduce de la época: tuvieron un hijo hacia 1889";

const PRENSA = "CosasDeCome Sevilla, «El bar de las tapas de cine», 29/10/2021";

const BOE = "Gaceta de Madrid, 8/8/1934, p. 1360, y Boletín Oficial del Estado, 4/9/1938, anexo 2: listas oficiales de exportadores";
const CENSO1900 = "Padrón de Sevilla de 1900, parroquia de San Román (Archivo Municipal de Sevilla, visto en FamilySearch)";
const CENSO1902 = "Padrón de Sevilla de 1902, parroquia de San Román (Archivo Municipal de Sevilla, visto en FamilySearch)";
const GACETA1903 = "Gaceta de Madrid, 28/10/1903, p. 397";
const DOLAR1904 = "Expediente de la maestra Encarnación Rodríguez Linares, Dólar, septiembre de 1904 (visto en FamilySearch)";
const BOP1904 = "Boletín Oficial de la Provincia de Cáceres, 3/5/1904, p. 5: Junta del censo electoral, Arroyo del Puerco";
const EPOCA_TIOS = "Se deduce de la época: nació en el siglo XIX";

window.PERSONAS = [
  { id:"jose-antonio", nombre:"José Antonio", apellidos:["Resurrección","Galán"], sexo:"h",
    nacimiento:{fecha:"1992-06-22", lugar:"sevilla"}, padres:["antonio-luis","carmen-galan"],
    oficio:"Arquitectura de software, en Emergya (Sevilla)",
    estado:{ oficio:["probable","Perfil público de LinkedIn visto en un buscador el 30/12/2026"] },
    eseDia:{texto:"Elton John publicó el álbum «The One».", fuente:"Wikipedia en español, «22 de junio»"} },

  { id:"antonio-luis", nombre:"Antonio Luis", apellidos:["Resurrección","Virtudes"], sexo:"h",
    nacimiento:{fecha:"1961-02-14", lugar:"sevilla"}, muerte:{fecha:"2023-09-01", lugar:"sevilla"},
    padres:["antonio-abuelo","milagros-abuela"], pareja:"carmen-galan",
    historia:"Se crió en Suiza.",
    estado:{ nombre:["confirmado por documento",DEFUNCION2023], apellido2:["confirmado por documento",DEFUNCION2023], nacimiento:["confirmado por documento",DEFUNCION2023], muerte:["confirmado por documento",DEFUNCION2023], padres:["confirmado por documento",DEFUNCION2023] },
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
    oficio:"Exportador de corcho en Sevilla; después montó el cine Pío XII",
    historia:"En 1912 quedó libre del servicio militar en Sevilla. En 1934 y 1938 figura en las listas oficiales de exportadores; la segunda dice que vendía corcho. Después montó el cine Pío XII.",
    eseDia:{texto:"Nació en Colombia Laureano Gómez, que llegó a presidir el país.", fuente:"Wikipedia en español, «20 de febrero»"},
    estado:{ nacimiento:["probable",ARBOL], muerte:["probable",ARBOL], padres:["confirmado por la familia",window.FUENTE_FAMILIA], oficio:["confirmado por documento",BOE], historia:["confirmado por documento","Alistamiento de Sevilla de 1912 (visto en FamilySearch) y listas oficiales de exportadores de 1934 y 1938; lo del cine lo cuenta la familia"] } },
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
    historia:"Un Manuel Heras era juez municipal suplente de Dólar en septiembre de 1904. Coinciden el nombre, el pueblo y la época, pero falta un papel que demuestre que es él.",
    estado:{ historia:["probable",DOLAR1904], oficio:["sin confirmar",ORAL], nombre:["confirmado por la familia",window.FUENTE_FAMILIA], pareja:["confirmado por la familia",window.FUENTE_FAMILIA], fallecido:["confirmado por la familia",window.FUENTE_FAMILIA] } },
  { id:"madre-molina", nombre:"Sin nombre", apellidos:["Molina"], sexo:"m", pareja:"manuel", fallecido:true,
    estado:{ nombre:["sin confirmar","No se conoce su nombre; solo el apellido, por el de su hija"], pareja:["probable",ARBOL], fallecido:["probable",EPOCA] } },

  /* Hermanos de Moisés, encontrados en documentos */
  { id:"ceferino", nombre:"Ceferino", apellidos:["Galán","Sanguino"], sexo:"h", padres:["lorenzo","juana"], pareja:"sabina", fallecido:true,
    nacimiento:{fecha:"1873", aprox:true}, oficio:"Jornalero",
    historia:"En 1902 llevaba un año en Sevilla con su mujer y dos hijas pequeñas. El padrón dice que venía de Cáceres. Trabajó en el corcho con sus hermanos. En 1904 lo quitaron de la lista de votantes de Arroyo del Puerco.",
    estado:{ nombre:["confirmado por documento",CENSO1902], nacimiento:["confirmado por documento",CENSO1902], padres:["confirmado por documento",CENSO1902+"; la familia reconoce el nombre"], pareja:["confirmado por documento",CENSO1902], oficio:["confirmado por documento",CENSO1902], historia:["confirmado por documento",CENSO1902+"; "+BOP1904+"; lo del corcho lo cuenta la familia"], fallecido:["probable",EPOCA_TIOS] } },
  { id:"sabina", nombre:"Sabina", apellidos:["Rey","Hurtado"], sexo:"m", pareja:"ceferino", fallecido:true, nacimiento:{fecha:"1878", aprox:true},
    estado:{ nombre:["confirmado por documento",CENSO1902], nacimiento:["confirmado por documento",CENSO1902], pareja:["confirmado por documento",CENSO1902], fallecido:["probable",EPOCA_TIOS] } },
  { id:"eleuterio", nombre:"Eleuterio", apellidos:["Galán","Sanguino"], sexo:"h", padres:["lorenzo","juana"], pareja:"ana-centeno", fallecido:true,
    nacimiento:{fecha:"1875", aprox:true, lugar:"arroyo"}, oficio:"Taponero: hacía tapones de corcho",
    historia:"En 1900 llevaba algo más de un año en Sevilla. Sabía leer y escribir, y había entrado en quintas en 1894 en su pueblo.",
    estado:{ nombre:["confirmado por documento",CENSO1900], nacimiento:["confirmado por documento",CENSO1900], padres:["probable","Coinciden los dos apellidos, el pueblo y el nombre de la madre, Juana; el padrón de 1900 deja en blanco el del padre. A la familia le suena, sin seguridad"], pareja:["confirmado por documento",CENSO1900], oficio:["confirmado por documento",CENSO1900], historia:["confirmado por documento",CENSO1900], fallecido:["probable",EPOCA_TIOS] } },
  { id:"ana-centeno", nombre:"Ana", apellidos:["Centeno","Villalba"], sexo:"m", pareja:"eleuterio", fallecido:true, nacimiento:{fecha:"1876", aprox:true, lugar:"arroyo"},
    estado:{ nombre:["confirmado por documento",CENSO1900], nacimiento:["confirmado por documento",CENSO1900], pareja:["confirmado por documento",CENSO1900], fallecido:["probable",EPOCA_TIOS] } },
  { id:"bruno", nombre:"Bruno", apellidos:["Galán","Sanguino"], sexo:"h", padres:["lorenzo","juana"], fallecido:true,
    historia:"En 1904 lo quitaron, junto a su hermano Ceferino, de la lista de votantes de Arroyo del Puerco, hoy Arroyo de la Luz.",
    estado:{ nombre:["confirmado por documento",BOP1904], padres:["confirmado por la familia",window.FUENTE_FAMILIA], historia:["confirmado por documento",BOP1904], fallecido:["probable","Se deduce de la época: ya figura en una lista de 1904"] } },
  { id:"abdon", nombre:"Abdón", apellidos:["Galán","Sanguino"], sexo:"h", padres:["lorenzo","juana"], fallecido:true,
    nacimiento:{fecha:"1885", aprox:true, lugar:"arroyo"}, oficio:"Taponero: hacía tapones de corcho", historia:"Trabajó en el corcho con sus hermanos.",
    estado:{ nombre:["confirmado por documento",GACETA1903], nacimiento:["confirmado por documento",GACETA1903], padres:["confirmado por documento",GACETA1903+"; la familia reconoce el nombre"], oficio:["confirmado por documento",GACETA1903], historia:["confirmado por la familia",window.FUENTE_FAMILIA], fallecido:["probable",EPOCA_TIOS] } },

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
    estado:{ padres:["confirmado por la familia",window.FUENTE_FAMILIA] } },
  { id:"carmen-primo", nombre:"Carmen", apellidos:["Galán","Retamar"], sexo:"m", padres:["jorge","manuela"],
    estado:{ padres:["confirmado por la familia",window.FUENTE_FAMILIA] } },
  { id:"jesus-primo", nombre:"Jesús", apellidos:["Resurrección","Rojas"], sexo:"h", padres:["milagros-tia"] },
  { id:"agustin-primo", nombre:"Agustín", apellidos:["Resurrección","Rojas"], sexo:"h", padres:["milagros-tia"] },
  { id:"borja", nombre:"Borja", apellidos:["Galán"], sexo:"h", padres:["moises","conchi"] },
  { id:"moises-primo", nombre:"Moisés", apellidos:["Galán","Castro"], sexo:"h", padres:["jose-tio","maria-jose"],
    nacimiento:{fecha:"1981"}, oficio:"Estudió Arquitectura; atiende el bar Cine Pío XII",
    estado:{ padres:["confirmado por documento",PRENSA], nacimiento:["confirmado por la familia",window.FUENTE_FAMILIA], oficio:["confirmado por documento",PRENSA] } },
  { id:"alejandra", nombre:"Alejandra", apellidos:["Galán","Castro"], sexo:"m", padres:["jose-tio","maria-jose"],
    nacimiento:{fecha:"1993"},
    estado:{ padres:["confirmado por la familia",window.FUENTE_FAMILIA] } }
];
