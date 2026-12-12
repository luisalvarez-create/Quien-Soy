// Banco de palabras. Puedes editar, agregar o quitar palabras libremente.
// Cada categoría: { id, nombre, emoji, grupo: "ocio" | "academico", palabras: [...] }
const CATEGORIAS = [
  // ---------------- OCIO ----------------
  {
    id: "navidad", nombre: "Navidad", emoji: "🎄", grupo: "ocio",
    palabras: ["Santa Claus","Rodolfo el reno","El Grinch","Duende","Árbol de Navidad","Esferas","Nacimiento","Piñata","Posada","Pastorela","Reyes Magos","Rosca de Reyes","Nochebuena","Villancico","Muérdago","Bastón de caramelo","Calcetín navideño","Muñeco de nieve","Trineo","Polo Norte","Estrella de Belén","Regalos","Luces navideñas","Corona de adviento","Flor de Nochebuena","Cascanueces","Campanas","Galleta de jengibre","Intercambio de regalos","Mamá Noela","Chimenea","Carta a Santa","Año Nuevo","12 uvas","Suéter navideño"]
  },
  {
    id: "comida", nombre: "Comida navideña", emoji: "🫔", grupo: "ocio",
    palabras: ["Tamales","Ponche","Buñuelos","Bacalao","Romeritos","Pavo","Pierna horneada","Champurrado","Chocolate caliente","Ensalada de manzana","Pozole","Menudo","Atole","Turrón","Polvorones","Pastel de frutas","Espagueti blanco","Empanadas","Puré de papa","Relleno","Sidra","Cacahuates","Tejocotes","Colación","Pan de elote","Galletas de mantequilla","Ensalada navideña","Lomo relleno","Pay de nuez","Café de olla"]
  },
  {
    id: "animales", nombre: "Animales", emoji: "🦋", grupo: "ocio",
    palabras: ["Mariposa","Pingüino","Jirafa","Elefante","Canguro","Pulpo","Flamenco","Camaleón","Tortuga","Delfín","Búho","Koala","Cocodrilo","Ardilla","Murciélago","Tiburón","Gorila","Panda","Caballo","Abeja","Serpiente","Rana","Águila","Ajolote","Mapache","Perezoso","Colibrí","Cangrejo","Reno","Oso polar"]
  },
  {
    id: "peliculas", nombre: "Películas", emoji: "🎬", grupo: "ocio",
    palabras: ["Titanic","Coco","Toy Story","El Rey León","Harry Potter","Shrek","Frozen","Mi pobre angelito","Star Wars","Jurassic Park","Buscando a Nemo","Intensa-Mente","Spider-Man","Batman","Los Increíbles","Avatar","El Grinch","Encanto","Volver al futuro","Matrix","Piratas del Caribe","Cars","Up","Ratatouille","Mi villano favorito","Rápidos y furiosos","El Señor de los Anillos","El extraño mundo de Jack","Elf","El expreso polar"]
  },
  {
    id: "mimica", nombre: "Mímica", emoji: "🎭", grupo: "ocio",
    palabras: ["Bailar","Nadar","Cocinar","Manejar","Dormir","Cantar","Pescar","Patinar en hielo","Envolver regalos","Decorar el árbol","Romper la piñata","Tomar una selfie","Lavar los trastes","Jugar fútbol","Tocar la guitarra","Cepillarse los dientes","Andar en bici","Escalar","Boxear","Meditar","Planchar","Ordeñar una vaca","Barrer","Hacer yoga","Surfear","Bucear","Estornudar","Hacer tamales","Hacer un muñeco de nieve","Abrir regalos"]
  },

  // ---------------- ACADÉMICO ----------------
  {
    id: "paradigmas", nombre: "Paradigmas", emoji: "🧠", grupo: "academico",
    palabras: ["Positivista","Pospositivista","Interpretativo","Sociocrítico","Hermenéutico","Fenomenológico","Constructivista","Pragmático","Paradigma de la complejidad","Transformativo","Conductista","Cognitivista","Humanista","Sociocultural","Ecológico-contextual","Teoría crítica","Escuela Nueva","Pedagogía tradicional","Pedagogía crítica","Conectivismo","Funcionalismo","Estructuralismo","Racionalismo crítico","Empirismo","Materialismo histórico"]
  },
  {
    id: "metodologia", nombre: "Metodología", emoji: "🔬", grupo: "academico",
    palabras: ["Planteamiento del problema","Pregunta de investigación","Objetivo general","Objetivos específicos","Hipótesis","Justificación","Variable independiente","Variable dependiente","Operacionalización","Población","Muestra","Muestreo probabilístico","Muestreo por conveniencia","Validez","Confiabilidad","Alfa de Cronbach","Delimitación","Viabilidad","Consentimiento informado","Prueba piloto","Triangulación","Saturación teórica","Diseño experimental","Diseño no experimental","Estudio transversal","Estudio longitudinal","Alcance exploratorio","Alcance descriptivo","Alcance correlacional","Alcance explicativo"]
  },
  {
    id: "enfoques", nombre: "Enfoques y diseños", emoji: "🧭", grupo: "academico",
    palabras: ["Enfoque cuantitativo","Enfoque cualitativo","Enfoque mixto","Etnografía","Estudio de caso","Teoría fundamentada","Investigación-acción","Fenomenología","Diseño narrativo","Historia de vida","Cuasiexperimento","Experimento puro","Encuesta","Explicativo secuencial","Exploratorio secuencial","Diseño convergente","Investigación documental","Análisis del discurso","Etnometodología","Investigación evaluativa","Sistematización de experiencias","Investigación-acción participativa","Estudio correlacional","Ex post facto","Autoetnografía"]
  },
  {
    id: "marco", nombre: "Marco teórico", emoji: "📚", grupo: "academico",
    palabras: ["Marco teórico","Marco conceptual","Marco referencial","Estado del arte","Antecedentes","Categoría de análisis","Concepto","Constructo","Teoría","Cita textual","Paráfrasis","Formato APA","Revisión de literatura","Fuente primaria","Fuente secundaria","Scopus","Google Académico","Artículo indexado","Revisión sistemática","Plagio","Referencias","Perspectiva teórica","Supuesto teórico","Matriz de congruencia","Revista arbitrada"]
  },
  {
    id: "tecnicas", nombre: "Técnicas e instrumentos", emoji: "📝", grupo: "academico",
    palabras: ["Entrevista semiestructurada","Grupo focal","Cuestionario","Escala Likert","Observación participante","Diario de campo","Guía de entrevista","Rúbrica","Lista de cotejo","Test estandarizado","Análisis documental","Registro anecdótico","Encuesta en línea","Transcripción","Codificación abierta","Codificación axial","Codificación selectiva","Memo analítico","Red semántica","Nube de palabras","ATLAS.ti","SPSS","Juicio de expertos","Bitácora","Fotovoz"]
  },
  {
    id: "estadistica", nombre: "Estadística", emoji: "📊", grupo: "academico",
    palabras: ["Media","Mediana","Moda","Desviación estándar","Varianza","Correlación de Pearson","Rho de Spearman","Valor p","Significancia","Chi cuadrada","Prueba t","ANOVA","Regresión lineal","Distribución normal","Kolmogorov-Smirnov","Shapiro-Wilk","Frecuencia","Percentil","Diagrama de dispersión","Histograma","Variable nominal","Variable ordinal","Variable de razón","Hipótesis nula","Tamaño del efecto","Intervalo de confianza","Error tipo I","Coeficiente de determinación"]
  },
  {
    id: "teorias", nombre: "Teorías del aprendizaje", emoji: "🎓", grupo: "academico",
    palabras: ["Piaget","Vygotsky","Ausubel","Bruner","Skinner","Paulo Freire","John Dewey","Montessori","Bandura","Howard Gardner","Zona de desarrollo próximo","Aprendizaje significativo","Andamiaje","Inteligencias múltiples","Condicionamiento operante","Aprendizaje por descubrimiento","Pedagogía del oprimido","Metacognición","Aprendizaje situado","Taxonomía de Bloom","Competencias","Evaluación formativa","Aprendizaje basado en proyectos","Aula invertida","Gamificación"]
  }
];
