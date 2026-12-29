// Todo lo que cambia en la página está aquí: datos de la empresa, servicios y proyectos.
// Un dato vacío ("") aparece en la página como "por completar".
const SITIO = {
  borrador: false, // false quita el aviso, los proyectos con "ejemplo: true" y los datos sin completar
  nombre: "Gibbor",
  apellido: "Construcciones y Remodelaciones",
  whatsapp: "",   // con código de país, solo números
  telefono: "",
  correo: "",
  zona: "",
  horario: "",
  // Etapas de un proyecto completo, en orden.
  servicios: [
    { titulo: "Diseño del proyecto", icono: "plano", lista: ["Visita y medidas del terreno", "Anteproyecto y distribución", "Planos arquitectónicos", "Vistas en 3D"] },
    { titulo: "Ingeniería y permisos", icono: "calculo", lista: ["Estudio de suelo", "Cálculo estructural", "Planos eléctricos, de agua y drenaje", "Trámite de licencias"] },
    { titulo: "Presupuesto y programa", icono: "cuentas", lista: ["Cantidades de materiales", "Presupuesto por etapas", "Calendario de obra", "Compra de materiales"] },
    { titulo: "Terreno y cimientos", icono: "suelo", lista: ["Demolición y limpieza", "Movimiento de tierra", "Trazo y nivelación", "Cimentación"] },
    { titulo: "Estructura y obra gris", icono: "ladrillo", lista: ["Columnas, vigas y losas", "Levantado de muros", "Techos y cubiertas", "Repellos y pisos base"] },
    { titulo: "Instalaciones", icono: "luz", lista: ["Electricidad e iluminación", "Agua potable y drenajes", "Aire acondicionado", "Internet y cámaras"] },
    { titulo: "Acabados", icono: "rodillo", lista: ["Pisos y azulejos", "Pintura y cielos falsos", "Puertas y ventanas", "Cocinas, clósets y baños"] },
    { titulo: "Entrega llave en mano", icono: "llave", lista: ["Jardines y exteriores", "Limpieza final", "Revisión contigo, espacio por espacio", "Entrega de llaves"] }
  ],
  remodelacion: ["Cocinas y baños", "Ampliaciones y segundos niveles", "Cambios de distribución", "Fachadas y techos", "Locales y oficinas", "Patios, terrazas y piscinas"],
  // El proyecto más reciente va primero.
  // medios: [{ tipo: "foto", src: "medios/casa-1.jpg", texto: "Fachada" }, { tipo: "video", src: "medios/casa.mp4", texto: "Recorrido" }]
  // La primera foto es la portada. Sin medios se muestra el dibujo.
  proyectos: [
    { ejemplo: true, titulo: "Proyecto de ejemplo 1", tipo: "Obra nueva", estado: "En obra", lugar: "", anio: "", dibujo: "edificio", texto: "Aquí va una descripción corta: qué se construyó, cuántos metros y qué pidió el cliente.", medios: [] },
    { ejemplo: true, titulo: "Proyecto de ejemplo 2", tipo: "Obra nueva", estado: "Entregado", lugar: "", anio: "", dibujo: "casa", texto: "Aquí va una descripción corta de la casa y de los trabajos realizados.", medios: [] },
    { ejemplo: true, titulo: "Proyecto de ejemplo 3", tipo: "Remodelación", estado: "Entregado", lugar: "", anio: "", dibujo: "bano", texto: "Aquí va qué se cambió. Las fotos del antes y el después lucen muy bien en este espacio.", medios: [] },
    { ejemplo: true, titulo: "Proyecto de ejemplo 4", tipo: "Locales y oficinas", estado: "Entregado", lugar: "", anio: "", dibujo: "local", texto: "Aquí va el tipo de negocio y el trabajo de adecuación que se hizo.", medios: [] },
    { ejemplo: true, titulo: "Proyecto de ejemplo 5", tipo: "Exteriores", estado: "En obra", lugar: "", anio: "", dibujo: "piscina", texto: "Aquí va el avance de la obra. Se puede ir actualizando con fotos y videos nuevos.", medios: [] }
  ]
};
