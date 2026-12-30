// --- Tema claro / oscuro ---
const THEME_KEY = 'mi-agenda-docente-theme';
function applyTheme(t) {
  const th = t === 'dark' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', th);
  try { localStorage.setItem(THEME_KEY, th); } catch (e) {}
  const btn = document.getElementById('themeBtn');
  if (btn) btn.textContent = th === 'dark' ? '☀️ Claro' : '🌙 Oscuro';
}
applyTheme((() => { try { return localStorage.getItem(THEME_KEY) || 'light'; } catch (e) { return 'light'; } })());
document.getElementById('themeBtn').onclick = () => {
  applyTheme(document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
};

// --- Catálogos ---
const NIV = ['Inicial', 'Primaria', 'Secundaria'];
const DIAS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
const EV = ['', 'Logrado', 'En proceso', 'Inicia'];
const PLAN_TIPOS = ['Anual', 'Mensual', 'Secuencia', 'Unidad', 'Proyecto', 'Clase'];
const STORAGE_KEY = 'mi-agenda-docente';
const NOTAS_KEY = 'mi-agenda-docente-notas-rapidas';
const SEED_KEY = 'mi-agenda-docente-ejemplos';

const S = {
  escuela: ['Institución', [
    ['titulo', 'Nombre de la institución'],
    ['distrito', 'Distrito'],
    ['cue', 'CUE'],
    ['direccion', 'Dirección'],
    ['telefono', 'Teléfono'],
    ['correo', 'Correo electrónico'],
    ['directivos', 'Equipo directivo y secretaría'],
    ['notas', 'Notas', 'area']
  ]],
  curso: ['Curso', [
    ['titulo', 'Sala / grado / año y sección'],
    ['escuela', 'Institución'],
    ['distrito', 'Distrito'],
    ['nivel', 'Nivel', NIV],
    ['cargo', 'Cargo'],
    ['situacion', 'Situación de revista (titular, provisional, suplente)'],
    ['tipoCarga', 'Tipo de carga', ['', 'Módulos', 'Horas cátedra', 'Cargo']],
    ['cantidadCarga', 'Cantidad (ej.: 2, 4, 1)', 'number'],
    ['cargoDesde', 'Cargo desde', 'date'],
    ['cargoHasta', 'Cargo hasta (opcional)', 'date'],
    ['horario', 'Días y horario'],
    ['frec', 'Se repite', ['Cada semana', 'Cada 15 días', 'Una sola vez']],
    ['notas', 'Notas', 'area']
  ]],
  licencia: ['Licencia', [
    ['titulo', 'Motivo / resumen'],
    ['tipo', 'Tipo', ['Médica', 'Artículo / razones particulares', 'Estudio', 'Examen', 'Maternidad / paternidad', 'Duelo', 'Otra']],
    ['fecha', 'Desde', 'date'],
    ['hasta', 'Hasta (opcional)', 'date'],
    ['escuela', 'Institución / cargo afectado'],
    ['goce', 'Goce de sueldo', ['Con goce', 'Sin goce']],
    ['comprobante', 'N.º de certificado o comprobante'],
    ['estado', 'Estado', ['Pendiente', 'Presentada', 'Aprobada', 'Rechazada']],
    ['notas', 'Observaciones', 'area']
  ]],
  clase: ['Clase', [
    ['fecha', 'Fecha', 'date'],
    ['curso', 'Curso', 'curso'],
    ['planif', 'Planificación (opcional)', 'planif'],
    ['titulo', 'Contenido'],
    ['actividad', 'Actividad', 'area'],
    ['recursos', 'Canciones y recursos', 'area'],
    ['resultado', 'Cómo resultó', 'area']
  ]],
  planificacion: ['Planificación', [
    ['titulo', 'Contenido / Título'],
    ['tipo', 'Tipo', PLAN_TIPOS],
    ['curso', 'Curso (opcional)', 'curso'],
    ['fecha', 'Fecha / período', 'date'],
    ['notas', 'Descripción / observaciones', 'area']
  ]],
  hdoc: ['Horario', [
    ['titulo', 'Sala / grado / año'],
    ['escuela', 'Institución'],
    ['cargo', 'Cargo'],
    ['dia', 'Día', DIAS],
    ['desde', 'Desde', 'time'],
    ['hasta', 'Hasta', 'time']
  ]],
  efemeride: ['Efeméride', [
    ['titulo', 'Nombre'],
    ['fecha', 'Fecha (se repite todos los años)', 'date'],
    ['categoria', 'Categoría', ['Patria / Escolar', 'Música', 'Cultural / Otra']],
    ['paraMusica', '¿Sirve para Música?', ['Sí', 'No']],
    ['notas', 'Ideas de repertorio o actividad', 'area']
  ]],
  acto: ['Acto o reunión', [
    ['titulo', 'Título'],
    ['tipo', 'Tipo', ['Acto escolar', 'Jornada ESI', 'Reunión de padres', 'Reunión de equipo', 'Entrega de informes', 'Otra']],
    ['escuela', 'Institución'],
    ['fecha', 'Fecha', 'date'],
    ['hora', 'Hora', 'time'],
    ['estado', 'Estado', ['Pendiente', 'Hecho']],
    ['notas', 'Notas', 'area']
  ]],
  alumno: ['Alumno/a', [
    ['titulo', 'Apellido y nombre'],
    ['curso', 'Curso', 'curso']
  ]],
  segui: ['Seguimiento', [
    ['titulo', 'Alumno/a'],
    ['curso', 'Curso', 'curso'],
    ['periodo', 'Período', ['1.º cuatrimestre', '2.º cuatrimestre', 'Final']],
    ['part', 'Participación', EV],
    ['ritmo', 'Ritmo', EV],
    ['canto', 'Canto', EV],
    ['escucha', 'Escucha', EV],
    ['instr', 'Instrumentos', EV],
    ['notas', 'Observaciones', 'area']
  ]],
  notaAl: ['Registro de nota', [
    ['titulo', 'Alumno/a'],
    ['curso', 'Curso', 'curso'],
    ['fecha', 'Fecha', 'date'],
    ['periodo', 'Período', ['1.º cuatrimestre', '2.º cuatrimestre', 'Intensificación']],
    ['tipo', 'Tipo', ['Trabajo práctico', 'Examen / Evaluación', 'Exposición / Audición', 'Carpeta / Desempeño', 'Otro']],
    ['actividad', 'Título / tema (ej.: TP N.º 1 - Ritmo)'],
    ['nota', 'Nota / calificación (ej.: 8, MB, Entregado)'],
    ['notas', 'Observaciones', 'area']
  ]],
  verano: ['Cargo de verano', [
    ['titulo', 'Sede / escuela'],
    ['distrito', 'Distrito', ['Zárate', 'Campana']],
    ['cargo', 'Cargo'],
    ['grupo', 'Grupo / edades'],
    ['fecha', 'Desde', 'date'],
    ['hasta', 'Hasta', 'date'],
    ['hora', 'Hora de entrada', 'time'],
    ['salida', 'Hora de salida', 'time'],
    ['estado', 'Estado', ['Inscripta', 'Esperando llamado', 'Cargo tomado', 'Finalizado']],
    ['notas', 'Notas', 'area']
  ]],
  veract: ['Actividad de verano', [
    ['titulo', 'Actividad'],
    ['fecha', 'Fecha', 'date'],
    ['grupo', 'Grupo / edades'],
    ['recursos', 'Materiales, juegos y canciones', 'area'],
    ['resultado', 'Cómo resultó', 'area']
  ]]
};

// --- Datos precargados del JSON del usuario ---
const SEED_DATA = {
  "ejemplo-curso-3a": {
    "k": "curso", "titulo": "3.º A", "escuela": "Escuela N.º 14", "distrito": "Zárate",
    "nivel": "Primaria", "cargo": "Profesor/a de Música", "situacion": "Provisional",
    "tipoCarga": "Módulos", "cantidadCarga": "2",
    "horario": "Martes y Jueves de 13:30 a 15:00", "frec": "Cada semana",
    "notas": "Curso de ejemplo cargado automáticamente."
  },
  "ejemplo-alumno-mateo": {
    "k": "alumno", "titulo": "Mateo Gómez", "curso": "ejemplo-curso-3a",
    "asis": { "2026-12-28": "P", "2026-12-26": "P", "2026-12-21": "T", "2026-12-19": "A" }
  },
  "ejemplo-segui-mateo": {
    "k": "segui", "titulo": "Mateo Gómez", "curso": "ejemplo-curso-3a",
    "periodo": "1.º cuatrimestre", "part": "Logrado", "ritmo": "En proceso",
    "canto": "Logrado", "escucha": "Logrado", "instr": "En proceso",
    "notas": "Participa con entusiasmo en las canciones grupales."
  },
  "efem-doc-1": { "k": "efemeride", "titulo": "Día Nacional de la Memoria por la Verdad y la Justicia", "fecha": "2026-03-24", "categoria": "Patria / Escolar", "paraMusica": "Sí", "notas": "Canciones de memoria y derechos humanos (ej.: \"Como la cigarra\", \"La memoria\")." },
  "efem-doc-2": { "k": "efemeride", "titulo": "Día del Veterano y de los Caídos en la Guerra de Malvinas", "fecha": "2026-04-02", "categoria": "Patria / Escolar", "paraMusica": "Sí", "notas": "Marcha de las Malvinas, análisis de la letra y canciones folklóricas alusivas." },
  "efem-doc-3": { "k": "efemeride", "titulo": "Día Mundial del Arte", "fecha": "2026-04-15", "categoria": "Cultural / Otra", "paraMusica": "Sí", "notas": "Producción interdisciplinaria con Plástica y Danza." },
  "efem-doc-4": { "k": "efemeride", "titulo": "Día del Trabajador", "fecha": "2026-05-01", "categoria": "Patria / Escolar", "paraMusica": "No", "notas": "Efeméride patria y conmemoración internacional." },
  "efem-doc-5": { "k": "efemeride", "titulo": "Día del Himno Nacional Argentino", "fecha": "2026-05-11", "categoria": "Música", "paraMusica": "Sí", "notas": "Historia de Blas Parera y Vicente López y Planes, forma musical y práctica coral/instrumental." },
  "efem-doc-6": { "k": "efemeride", "titulo": "Día de la Escarapela", "fecha": "2026-05-18", "categoria": "Patria / Escolar", "paraMusica": "Sí", "notas": "Canciones patrias y juegos rítmicos de bienvenida." },
  "efem-doc-7": { "k": "efemeride", "titulo": "Revolución de Mayo", "fecha": "2026-05-25", "categoria": "Patria / Escolar", "paraMusica": "Sí", "notas": "Pregones coloniales, minué, cielito, pericón y repertorio rioplatense." },
  "efem-doc-8": { "k": "efemeride", "titulo": "Paso a la Inmortalidad del Gral. Martín Miguel de Güemes", "fecha": "2026-06-17", "categoria": "Patria / Escolar", "paraMusica": "Sí", "notas": "Zambas y bagualas del norte argentino (Salta)." },
  "efem-doc-9": { "k": "efemeride", "titulo": "Día de la Bandera (Paso a la Inmortalidad de Manuel Belgrano)", "fecha": "2026-06-20", "categoria": "Patria / Escolar", "paraMusica": "Sí", "notas": "Saludo a la Bandera (\"Aurora\"), \"Sube, sube, sube\" y ritmos argentinos." },
  "efem-doc-10": { "k": "efemeride", "titulo": "Día de la Independencia", "fecha": "2026-07-09", "categoria": "Patria / Escolar", "paraMusica": "Sí", "notas": "Chacarera, zamba, gato y repertorio del NOA." },
  "efem-doc-11": { "k": "efemeride", "titulo": "Paso a la Inmortalidad del Gral. José de San Martín", "fecha": "2026-08-17", "categoria": "Patria / Escolar", "paraMusica": "Sí", "notas": "Marcha de San Lorenzo, \"Yatasto\" y canciones cuyanas." },
  "efem-doc-12": { "k": "efemeride", "titulo": "Día Mundial del Folklore", "fecha": "2026-08-22", "categoria": "Música", "paraMusica": "Sí", "notas": "Especies folklóricas argentinas, instrumentos autóctonos y danzas tradicionales." },
  "efem-doc-13": { "k": "efemeride", "titulo": "Día del Maestro", "fecha": "2026-09-11", "categoria": "Patria / Escolar", "paraMusica": "Sí", "notas": "Himno a Sarmiento y canciones dedicadas a la escuela." },
  "efem-doc-14": { "k": "efemeride", "titulo": "Día del Estudiante y de la Primavera", "fecha": "2026-09-21", "categoria": "Cultural / Otra", "paraMusica": "Sí", "notas": "Muestra musical al aire libre y ensamble grupal." },
  "efem-doc-15": { "k": "efemeride", "titulo": "Día del Respeto a la Diversidad Cultural", "fecha": "2026-10-12", "categoria": "Patria / Escolar", "paraMusica": "Sí", "notas": "Música de pueblos originarios (sikuris, baguala, huayno, loncomeo)." },
  "efem-doc-16": { "k": "efemeride", "titulo": "Día de la Tradición", "fecha": "2026-11-10", "categoria": "Música", "paraMusica": "Sí", "notas": "Payadas, milonga, zamba, chacarera y guitarras." },
  "efem-doc-17": { "k": "efemeride", "titulo": "Día de la Soberanía Nacional", "fecha": "2026-11-20", "categoria": "Patria / Escolar", "paraMusica": "Sí", "notas": "Canciones sobre el Río Paraná y la Vuelta de Obligado." },
  "efem-doc-18": { "k": "efemeride", "titulo": "Día de la Música", "fecha": "2026-11-22", "categoria": "Música", "paraMusica": "Sí", "notas": "Muestra anual de talleres, ensambles e improvisación." },
  "efem-doc-19": { "k": "efemeride", "titulo": "Día Nacional del Tango", "fecha": "2026-12-11", "categoria": "Música", "paraMusica": "Sí", "notas": "Homenaje a Carlos Gardel y Julio De Caro; marcación de 4/4 y síncopa." }
};

// --- Contenidos informativos PBA (Educación Artística - Música) ---
const SEED_CONTENIDOS_PBA = [
  // INICIAL · SALA DE 3
  { nivel: 'Inicial', anio: 'Sala de 3', eje: 'El sonido y la escucha', titulo: 'Entorno sonoro cercano y lejano', notas: 'Identificación de sonidos naturales y artificiales; contraste sonido/silencio; reconocimiento de fuentes sonoras del jardín y del hogar.' },
  { nivel: 'Inicial', anio: 'Sala de 3', eje: 'La voz y el canto', titulo: 'Exploración vocal y repertorio lúdico', notas: 'Juegos vocales, onomatopeyas, ecos sencillos, canciones de saludo, rutina y juegos corporales.' },
  { nivel: 'Inicial', anio: 'Sala de 3', eje: 'El cuerpo y el movimiento', titulo: 'Expresión corporal y carácter', notas: 'Desplazamientos libres y pautados según el carácter y la velocidad de la música; rondas sencillas.' },
  { nivel: 'Inicial', anio: 'Sala de 3', eje: 'Instrumentos y producción', titulo: 'Exploración de objetos sonoros', notas: 'Manipulación libre y exploración de modos de acción (sacudir, golpear, frotar) con pequeña percusión y cotidiáfonos.' },
  { nivel: 'Inicial', anio: 'Sala de 3', eje: 'El lenguaje musical', titulo: 'Contrastes básicos', notas: 'Percepción corporal y auditiva de fuerte/suave, rápido/lento y pausas en canciones breves.' },
  { nivel: 'Inicial', anio: 'Sala de 3', eje: 'Contexto y cultura', titulo: 'Canciones de cuna y rondas', notas: 'Escucha y disfrute de músicas tradicionales infantiles, juegos de manos y repertorio cercano a las familias.' },

  // INICIAL · SALA DE 4
  { nivel: 'Inicial', anio: 'Sala de 4', eje: 'El sonido y la escucha', titulo: 'Cualidades del sonido', notas: 'Discriminación de fuerte/suave, largo/corto, agudo/grave y timbres de objetos e instrumentos cotidianos.' },
  { nivel: 'Inicial', anio: 'Sala de 4', eje: 'La voz y el canto', titulo: 'Canto grupal e individual', notas: 'Repertorio infantil variado, juegos de pregunta-respuesta vocal, exploración de registros y matices expresivos.' },
  { nivel: 'Inicial', anio: 'Sala de 4', eje: 'El cuerpo y el movimiento', titulo: 'Pulso y ritmo corporal', notas: 'Acompañamiento de canciones con palmas, pies y movimientos; diferenciación entre rápido/lento y pausa/movimiento.' },
  { nivel: 'Inicial', anio: 'Sala de 4', eje: 'Instrumentos y producción', titulo: 'Cotidiáfonos y acompañamiento', notas: 'Construcción sencilla y ejecución grupal con instrumentos no convencionales y de percusión escolar.' },
  { nivel: 'Inicial', anio: 'Sala de 4', eje: 'El lenguaje musical', titulo: 'Repetición y cambio', notas: 'Reconocimiento auditivo de frases que se repiten (estribillo) y frases nuevas (estrofa); entradas y finales.' },
  { nivel: 'Inicial', anio: 'Sala de 4', eje: 'Apreciación y escucha', titulo: 'Escucha atenta y carácter', notas: 'Evocación de sensaciones, imágenes o personajes a partir de obras instrumentales y vocales breves.' },
  { nivel: 'Inicial', anio: 'Sala de 4', eje: 'Contexto y cultura', titulo: 'Música de la comunidad', notas: 'Escucha de músicas tradicionales argentinas, canciones de cuna, rondas y celebraciones.' },

  // INICIAL · SALA DE 5
  { nivel: 'Inicial', anio: 'Sala de 5', eje: 'El sonido y la escucha', titulo: 'Paisajes sonoros y direccionalidad', notas: 'Escucha atenta, localización espacial de la fuente sonora, superposición de sonidos y registro con grafías no convencionales.' },
  { nivel: 'Inicial', anio: 'Sala de 5', eje: 'La voz y el canto', titulo: 'Interpretación y expresividad vocal', notas: 'Afinación progresiva en canciones de mayor extensión, juegos rítmicos cantados y pequeñas dramatizaciones musicales.' },
  { nivel: 'Inicial', anio: 'Sala de 5', eje: 'El cuerpo y el movimiento', titulo: 'Coreografías y danzas sencillas', notas: 'Organización del movimiento en el espacio total y parcial; rondas, desplazamientos y cambios de dirección.' },
  { nivel: 'Inicial', anio: 'Sala de 5', eje: 'Lenguaje musical', titulo: 'Forma y estructura (A-B / Estrofa-Estribillo)', notas: 'Reconocimiento de partes que se repiten y partes que cambian; cambios de velocidad e intensidad.' },
  { nivel: 'Inicial', anio: 'Sala de 5', eje: 'Instrumentos y producción', titulo: 'Sonorización de relatos e imágenes', notas: 'Creación colectiva de sonorizaciones para cuentos, poesías o títeres; organización de entradas y finales.' },
  { nivel: 'Inicial', anio: 'Sala de 5', eje: 'Apreciación e interpretación', titulo: 'Escucha de distintos ensambles', notas: 'Identificación de voces (adultas/infantiles) e instrumentos de distintas familias en obras grabadas o en vivo.' },
  { nivel: 'Inicial', anio: 'Sala de 5', eje: 'Contexto y cultura', titulo: 'Diversidad musical y ESI', notas: 'Apreciación de distintos géneros y culturas; disfrute compartido, respeto por los turnos y el canto colectivo.' },

  // PRIMARIA · 1.º AÑO
  { nivel: 'Primaria', anio: '1.º año', eje: 'El sonido', titulo: 'Entorno sonoro y cualidades', notas: 'Altura, intensidad, duración y timbre en situaciones lúdicas; discriminación auditiva y silencio como elemento musical.' },
  { nivel: 'Primaria', anio: '1.º año', eje: 'Ritmo y organización temporal', titulo: 'Pulso, acento y ritmo', notas: 'Ejecución corporal de pulso y acento; juegos de eco rítmico y secuencias binarias sencillas.' },
  { nivel: 'Primaria', anio: '1.º año', eje: 'La voz y el canto', titulo: 'Canto al unísono y repertorio infantil', notas: 'Canto al unísono, eco melódico, rondas, canciones acumulativas y juegos tradicionales.' },
  { nivel: 'Primaria', anio: '1.º año', eje: 'Instrumentos y producción', titulo: 'Percusión corporal e instrumental', notas: 'Modos de acción sobre objetos sonoros e instrumentos de percusión escolar; sonorización de relatos.' },
  { nivel: 'Primaria', anio: '1.º año', eje: 'Grafías y lectura', titulo: 'Grafías no convencionales', notas: 'Representación gráfica de sonidos largos/cortos, fuertes/suaves y secuencias de ruido/silencio.' },
  { nivel: 'Primaria', anio: '1.º año', eje: 'Apreciación y escucha', titulo: 'Escucha activa de obras breves', notas: 'Identificación de estados de ánimo, velocidad y cambios de intensidad en distintas piezas musicales.' },
  { nivel: 'Primaria', anio: '1.º año', eje: 'Contextualización', titulo: 'La música en la vida cotidiana', notas: 'Música en fiestas, actos escolares, juegos y familia; respeto por las producciones propias y ajenas.' },

  // PRIMARIA · 2.º AÑO
  { nivel: 'Primaria', anio: '2.º año', eje: 'El sonido', titulo: 'Gradaciones y matices', notas: 'Reconocimiento de sonidos más agudos/graves, crecimientos y decrecimientos de intensidad.' },
  { nivel: 'Primaria', anio: '2.º año', eje: 'Ritmo y organización temporal', titulo: 'Secuencias rítmicas y ostinato', notas: 'División binaria simple, ostinatos corporales e instrumentales, grafías analógicas y no convencionales.' },
  { nivel: 'Primaria', anio: '2.º año', eje: 'Organización musical', titulo: 'Frase y forma', notas: 'Identificación de estrofa y estribillo, introducción y coda; contraste entre secciones.' },
  { nivel: 'Primaria', anio: '2.º año', eje: 'La voz y el canto', titulo: 'Canto expresivo y matices', notas: 'Canto grupal con respiración adecuada, articulación clara y cambios de intensidad y carácter.' },
  { nivel: 'Primaria', anio: '2.º año', eje: 'Instrumentos y producción', titulo: 'Familias instrumentales y ensamble', notas: 'Exploración de timbres por familias (parches, maderas, metales) y acompañamientos grupales.' },
  { nivel: 'Primaria', anio: '2.º año', eje: 'Apreciación y escucha', titulo: 'Roles y texturas simples', notas: 'Diferenciación entre voz principal y acompañamiento; escucha de agrupaciones pequeñas.' },
  { nivel: 'Primaria', anio: '2.º año', eje: 'Contextualización', titulo: 'Música folklórica y regional', notas: 'Escucha y canto de especies cercanas, danzas y canciones populares argentinas y latinoamericanas.' },

  // PRIMARIA · 3.º AÑO
  { nivel: 'Primaria', anio: '3.º año', eje: 'Lenguaje musical', titulo: 'Textura y planos sonoros', notas: 'Melodía con acompañamiento, canon rítmico y melódico sencillo, relación solista-coro y figura-fondo.' },
  { nivel: 'Primaria', anio: '3.º año', eje: 'Ritmo y melodía', titulo: 'Diseños melódicos y rítmicos', notas: 'Movimiento melódico ascendente, descendente y repetido; ritmos con negra, corcheas, blanca y sus silencios.' },
  { nivel: 'Primaria', anio: '3.º año', eje: 'La voz y el canto', titulo: 'Repertorio a voces alternadas', notas: 'Canto grupal en cánones sencillos, quodlibets breves y diálogos vocales.' },
  { nivel: 'Primaria', anio: '3.º año', eje: 'Producción', titulo: 'Ensambles vocales e instrumentales', notas: 'Acompañamientos rítmicos con cotidiáfonos y pequeña percusión; coordinación de entradas y dinámicas.' },
  { nivel: 'Primaria', anio: '3.º año', eje: 'Grafías y lectura', titulo: 'Aproximación a la notación', notas: 'Partituras analógicas y primeras figuras rítmicas convencionales en compases simples.' },
  { nivel: 'Primaria', anio: '3.º año', eje: 'Apreciación y escucha', titulo: 'Identificación de formas y estilos', notas: 'Escucha comparada de versiones e instrumentos característicos de cada región.' },
  { nivel: 'Primaria', anio: '3.º año', eje: 'Contextualización', titulo: 'Música popular y patrimonio', notas: 'Cancionero argentino y latinoamericano; instrumentos tradicionales y su función en la comunidad.' },

  // PRIMARIA · 4.º AÑO
  { nivel: 'Primaria', anio: '4.º año', eje: 'Ritmo y lectura', titulo: 'Compases simples y notación', notas: 'Compás de 2/4, 3/4 y 4/4; figuras básicas y silencios; iniciación a la lectura rítmica y melódica convencional.' },
  { nivel: 'Primaria', anio: '4.º año', eje: 'Melodía', titulo: 'Grados conjuntos y saltos', notas: 'Diseño melódico, escala pentatónica y diatónica; iniciación a flauta dulce, placas, ukelele o teclado.' },
  { nivel: 'Primaria', anio: '4.º año', eje: 'Forma y textura', titulo: 'Secciones y superposición', notas: 'Análisis de A-B, A-B-A y planos sonoros en obras instrumentales y canciones.' },
  { nivel: 'Primaria', anio: '4.º año', eje: 'La voz y el canto', titulo: 'Técnica vocal básica y repertorio', notas: 'Afinación, proyección y expresividad en canciones patrias, folklóricas y populares.' },
  { nivel: 'Primaria', anio: '4.º año', eje: 'Producción', titulo: 'Arreglos sencillos e improvisación', notas: 'Improvisación rítmica y melódica guiada; acompañamiento de canciones con instrumentos armónicos/melódicos.' },
  { nivel: 'Primaria', anio: '4.º año', eje: 'Apreciación y escucha', titulo: 'Dinámica y carácter', notas: 'Reconocimiento auditivo de crescendo, diminuendo, acentos y cambios de tempo.' },
  { nivel: 'Primaria', anio: '4.º año', eje: 'Contextualización', titulo: 'Instrumentos del mundo y regiones', notas: 'Aerófonos, cordófonos, membranófonos e idiófonos; músicas de distintas regiones de Argentina.' },

  // PRIMARIA · 5.º AÑO
  { nivel: 'Primaria', anio: '5.º año', eje: 'Lenguaje musical', titulo: 'Polirritmia y armonía inicial', notas: 'Superposición de patrones rítmicos, ostinatos, bordones y noción de consonancia/disonancia.' },
  { nivel: 'Primaria', anio: '5.º año', eje: 'Lectura y escritura', titulo: 'Secuencias rítmico-melódicas', notas: 'Lectura y escritura de motivos rítmicos con semicorcheas y síncopa simple; notas en el pentagrama.' },
  { nivel: 'Primaria', anio: '5.º año', eje: 'La voz y el canto', titulo: 'Canto a dos voces o canon', notas: 'Práctica vocal grupal con independencia de líneas y equilibrio sonoro.' },
  { nivel: 'Primaria', anio: '5.º año', eje: 'Producción', titulo: 'Arreglos vocales e instrumentales', notas: 'Acompañamientos rítmico-armónicos y práctica de ensamble grupal con distintos roles.' },
  { nivel: 'Primaria', anio: '5.º año', eje: 'Apreciación', titulo: 'Dinámica, agógica y carácter', notas: 'Matices (p, f, crescendo, diminuendo), cambios de tempo y articulación aplicados al repertorio.' },
  { nivel: 'Primaria', anio: '5.º año', eje: 'Tecnología y medios', titulo: 'Registro sonoro escolar', notas: 'Grabación de ensayos y producciones propias para la escucha crítica y la autoevaluación.' },
  { nivel: 'Primaria', anio: '5.º año', eje: 'Contextualización', titulo: 'Géneros y diversidad cultural', notas: 'Folklore argentino (chacarera, zamba, huayno, chamamé), tango, rock nacional y músicas del mundo.' },

  // PRIMARIA · 6.º AÑO
  { nivel: 'Primaria', anio: '6.º año', eje: 'Lenguaje y forma', titulo: 'Formas musicales y estructura', notas: 'Forma ternaria (A-B-A), rondó, tema con variaciones y análisis de la forma en canciones actuales.' },
  { nivel: 'Primaria', anio: '6.º año', eje: 'Ritmo y textura', titulo: 'Compases compuestos y polifonía', notas: 'Aproximación a 6/8 (chacarera, zamba), síncopa, contratiempo y texturas contrapuntísticas simples.' },
  { nivel: 'Primaria', anio: '6.º año', eje: 'Lectura y escritura', titulo: 'Notación convencional y analógica', notas: 'Lectura y escritura de secuencias rítmicas y melódicas breves; uso de partituras no convencionales.' },
  { nivel: 'Primaria', anio: '6.º año', eje: 'Producción', titulo: 'Ensamble e interpretación final', notas: 'Montaje de repertorio con independencia rítmico-melódica, dirección gestual y dinámicas.' },
  { nivel: 'Primaria', anio: '6.º año', eje: 'Proyecto y tecnología', titulo: 'Composición y registro digital', notas: 'Creación colectiva de canciones o bandas sonoras; grabación y edición sencilla con celular o netbook.' },
  { nivel: 'Primaria', anio: '6.º año', eje: 'Apreciación y escucha', titulo: 'Análisis comparativo de versiones', notas: 'Escucha crítica de arreglos, tímbricas e intenciones expresivas en distintos contextos.' },
  { nivel: 'Primaria', anio: '6.º año', eje: 'Contextualización y ESI', titulo: 'Identidad, medios y estereotipos', notas: 'Análisis crítico de la música en los medios y redes; diversidad de identidades musicales y expresión libre.' },

  // SECUNDARIA · 1.º AÑO
  { nivel: 'Secundaria', anio: '1.º año', eje: 'El sonido y el tiempo', titulo: 'Parámetros y organización rítmica', notas: 'Altura, intensidad, duración y timbre; pulso, acento y compases simples aplicados a canciones actuales.' },
  { nivel: 'Secundaria', anio: '1.º año', eje: 'Organización del lenguaje', titulo: 'Elementos del discurso musical', notas: 'Textura, ritmo y melodía aplicados al análisis de canciones actuales y tradicionales.' },
  { nivel: 'Secundaria', anio: '1.º año', eje: 'Producción', titulo: 'Práctica vocal e instrumental grupal', notas: 'Ejecución de repertorio popular y juvenil; lectura rítmica básica y acompañamiento con percusión o armónicos.' },
  { nivel: 'Secundaria', anio: '1.º año', eje: 'Apreciación y recepción', titulo: 'Escucha reflexiva', notas: 'Identificación de secciones, instrumentos y clima expresivo en músicas de consumo cotidiano.' },
  { nivel: 'Secundaria', anio: '1.º año', eje: 'Contexto', titulo: 'La música y los jóvenes', notas: 'Consumos culturales cotidianos, funciones sociales de la música y patrimonio cercano.' },

  // SECUNDARIA · 2.º AÑO
  { nivel: 'Secundaria', anio: '2.º año', eje: 'El sonido y el tiempo', titulo: 'Organización temporal y espacial', notas: 'Compases simples y compuestos, síncopa, contratiempo, textura polifónica y planos sonoros.' },
  { nivel: 'Secundaria', anio: '2.º año', eje: 'Organización del lenguaje', titulo: 'Armonía y escalas', notas: 'Escalas mayores/menores, acordes tríadas y progresiones simples (I-IV-V-vi).' },
  { nivel: 'Secundaria', anio: '2.º año', eje: 'Producción', titulo: 'Ritmo, armonía básica y ensamble', notas: 'Ejecución grupal vocal e instrumental con roles diferenciados y dinámicas.' },
  { nivel: 'Secundaria', anio: '2.º año', eje: 'Análisis y recepción', titulo: 'Estructuras populares', notas: 'Análisis de estrofa, puente, estribillo, riffs y solos en géneros argentinos y latinoamericanos.' },
  { nivel: 'Secundaria', anio: '2.º año', eje: 'Contexto y cultura', titulo: 'Música latinoamericana y folklore', notas: 'Raíces indígenas, africanas y europeas; especies folklóricas argentinas y latinoamericanas.' },

  // SECUNDARIA · 3.º AÑO
  { nivel: 'Secundaria', anio: '3.º año', eje: 'Organización del lenguaje', titulo: 'Forma, estilo y arreglos', notas: 'Análisis de formas populares y académicas, roles instrumentales y recursos de arreglo musical.' },
  { nivel: 'Secundaria', anio: '3.º año', eje: 'Producción', titulo: 'Interpretación y composición', notas: 'Creación de letras y melodías, improvisación sobre bases armónicas y registro sonoro.' },
  { nivel: 'Secundaria', anio: '3.º año', eje: 'Tecnología musical', titulo: 'Producción y edición básica', notas: 'Grabación multipista escolar, mezcla básica y uso de aplicaciones musicales.' },
  { nivel: 'Secundaria', anio: '3.º año', eje: 'Apreciación y recepción', titulo: 'Discursos musicales y audiovisuales', notas: 'Función de la música en cine, series, videojuegos y publicidad.' },
  { nivel: 'Secundaria', anio: '3.º año', eje: 'Contexto y medios', titulo: 'Música, identidad y medios', notas: 'Consumos culturales juveniles, rock nacional, cumbia, rap/trap, industria musical y función social.' },

  // SECUNDARIA · 4.º AÑO
  { nivel: 'Secundaria', anio: '4.º año', eje: 'Organización del lenguaje', titulo: 'Organización formal y estilística', notas: 'Análisis auditivo y gráfico de estilos históricos y contemporáneos; escritura y lectura convencional.' },
  { nivel: 'Secundaria', anio: '4.º año', eje: 'Producción', titulo: 'Ensamble y arreglos grupales', notas: 'Montaje de repertorio con distribución de voces/instrumentos, dinámica y criterios interpretativos.' },
  { nivel: 'Secundaria', anio: '4.º año', eje: 'Composición e improvisación', titulo: 'Creación de arreglos', notas: 'Reharmonización simple, variación de texturas y construcción de introducciones y finales.' },
  { nivel: 'Secundaria', anio: '4.º año', eje: 'Apreciación y análisis', titulo: 'Escucha crítica y estética', notas: 'Comparación de criterios interpretativos, instrumentación y contextos de producción.' },
  { nivel: 'Secundaria', anio: '4.º año', eje: 'Contexto', titulo: 'Historia social de la música', notas: 'Relación entre procesos históricos, movimientos culturales y transformaciones estéticas.' },

  // SECUNDARIA · 5.º AÑO
  { nivel: 'Secundaria', anio: '5.º año', eje: 'Producción y tecnología', titulo: 'Arreglos y tecnología musical', notas: 'Uso de DAW/apps de grabación, edición de audio, loops, MIDI y producción de arreglos originales.' },
  { nivel: 'Secundaria', anio: '5.º año', eje: 'Lenguaje', titulo: 'Armonía y recursos contemporáneos', notas: 'Extensiones de acordes, escalas modales, texturas electrónicas y sonorización audiovisual.' },
  { nivel: 'Secundaria', anio: '5.º año', eje: 'Composición e improvisación', titulo: 'Diseño sonoro', notas: 'Creación de pistas, paisajes sonoros y música incidental para producciones audiovisuales o teatrales.' },
  { nivel: 'Secundaria', anio: '5.º año', eje: 'Apreciación y análisis', titulo: 'Análisis de producción', notas: 'Planos de mezcla, timbre electrónico/acústico y estética de distintos géneros actuales.' },
  { nivel: 'Secundaria', anio: '5.º año', eje: 'Contexto', titulo: 'Música, industria y derechos', notas: 'Circulación digital, plataformas, derechos de autor, producción independiente y escena local.' },

  // SECUNDARIA · 6.º AÑO
  { nivel: 'Secundaria', anio: '6.º año', eje: 'Proyecto integrado', titulo: 'Producción artística y circulación', notas: 'Planificación, ensayo, grabación y presentación de un proyecto musical propio con fundamentación estética.' },
  { nivel: 'Secundaria', anio: '6.º año', eje: 'Producción y tecnología', titulo: 'Registro, mezcla y difusión', notas: 'Consolidación de maquetas, sonido en vivo básico y publicación en plataformas digitales.' },
  { nivel: 'Secundaria', anio: '6.º año', eje: 'Lenguaje y estética', titulo: 'Análisis crítico y curaduría', notas: 'Reflexión estética sobre la propia obra y la de pares; escritura de programas de mano o reseñas.' },
  { nivel: 'Secundaria', anio: '6.º año', eje: 'Contexto', titulo: 'Música, trabajo y comunidad', notas: 'Articulación con espacios culturales locales, festivales, estudios y salidas formativas o laborales.' }
];

// --- Estado ---
let data = {};
let curTab = 'escuela';
let cursoNivelFiltro = 'Todos';
let alumnoNivelFiltro = 'Todos';
let alumnoCursoSel = '';
let alumnoSub = 'asistencia';
let alumnoQ = '';
let seguiPeriodoFiltro = 'Todos';
let notaPeriodoFiltro = 'Todos';
let asisMes = new Date().toISOString().slice(0, 7);
let planTipoFiltro = 'Todos';
let planQ = '';
let claseQ = '';
let contNivelFiltro = 'Primaria';
let contQ = '';
let efemFiltro = 'Todas';
let armed = false;

const $ = id => document.getElementById(id);
const iso = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const fdate = s => s ? s.split('-').reverse().join('/') : '';
// Efemérides: se repiten cada año, se muestran y ordenan solo por día y mes.
const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const diaMes = s => s ? Number(s.slice(8, 10)) + ' de ' + MESES[Number(s.slice(5, 7)) - 1] : '';
const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

function el(t, a = {}, ...k) {
  const e = document.createElement(t);
  for (const [n, v] of Object.entries(a)) {
    if (n.startsWith('on')) e[n] = v;
    else if (n === 'class') e.className = v;
    else e.setAttribute(n, v);
  }
  e.append(...k.filter(x => x != null && x !== false));
  return e;
}

const list = k => Object.entries(data)
  .filter(([, v]) => v && v.k === k)
  .map(([id, v]) => ({ ...v, id }))
  .sort((a, b) => ((a.fecha || '9') + (a.hora || '') + (a.titulo || '')).localeCompare((b.fecha || '9') + (b.hora || '') + (b.titulo || '')));

const curName = id => {
  const c = data[id];
  return c ? [c.titulo, c.escuela].filter(Boolean).join(' · ') : '';
};

const empty = t => el('div', { class: 'card empty' }, el('small', {}, t));
const addBtn = (k, p = {}, t) => el('button', { class: 'pri no-print', onclick: () => edit(k, null, p) }, t || '+ Agregar');

function persist() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); } catch (e) {}
}

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    data = raw ? JSON.parse(raw) : {};
  } catch (e) {
    data = {};
  }
  let changed = false;
  // Los ejemplos se cargan una sola vez: lo que se borra no vuelve.
  let yaCargado = false;
  try {
    // Si ya había datos guardados, los ejemplos ya se habían cargado antes.
    yaCargado = !!localStorage.getItem(SEED_KEY) || !!localStorage.getItem(STORAGE_KEY);
  } catch (e) {}
  if (!yaCargado) {
    for (const [id, v] of Object.entries(SEED_DATA)) {
      if (!data[id]) { data[id] = v; changed = true; }
    }
  }
  if (changed) persist();
  try { localStorage.setItem(SEED_KEY, '1'); } catch (e) {}
  const nBox = $('notasRapidasTxt');
  if (nBox) {
    try { nBox.value = localStorage.getItem(NOTAS_KEY) || ''; } catch (e) {}
    nBox.oninput = () => {
      try { localStorage.setItem(NOTAS_KEY, nBox.value); } catch (e) {}
    };
  }
}

function save(id, v) {
  data[id] = v;
  persist();
  render();
}

function del(id) {
  delete data[id];
  persist();
  render();
}

function dup(v) {
  const { id, ...rest } = v;
  save(newId(), { ...rest, titulo: (rest.titulo || '') + ' (copia)' });
}

function itemRow(v, info, extraBtns = []) {
  const row = el('div', { class: 'it' },
    el('span', { class: 'tag' }),
    el('button', { class: 'tx sp', onclick: () => edit(v.k, v.id) },
      v.titulo || '(sin título)',
      el('small', {}, info || '')
    )
  );
  if (extraBtns.length) row.append(el('div', { class: 'it-actions' }, ...extraBtns));
  return row;
}

function downloadCsv(filename, rows) {
  const csv = rows.map(r => r.map(c => `"${String(c ?? '').replace(/"/g, '""')}"`).join(',')).join('\n');
  const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

// --- Modal de edición / creación ---
function edit(k, id, preset = {}) {
  const v = id ? { ...data[id] } : { k, ...preset };
  const f = $('form');
  armed = false;
  f.replaceChildren(el('h2', {}, (id ? 'Editar: ' : 'Nuevo: ') + S[k][0]));
  const esAlumnoLookup = k === 'segui' || k === 'notaAl';
  const esClaseCont = k === 'clase' || k === 'planificacion';
  const campos = (esAlumnoLookup || esClaseCont)
    ? [S[k][1].find(c => c[0] === 'curso'), ...S[k][1].filter(c => c[0] !== 'curso')]
    : S[k][1];
  const inputs = {};
  let otroAlumnoInp = null;
  let otroContInp = null;
  const syncAlumnos = (cursoId, keepVal) => {
    const sel = inputs.titulo;
    if (!sel || sel.tagName !== 'SELECT') return;
    const alms = list('alumno').filter(a => !cursoId || a.curso === cursoId);
    const valActual = keepVal != null ? keepVal : sel.value;
    sel.replaceChildren(
      el('option', { value: '' }, alms.length ? 'Elegí un alumno/a…' : (cursoId ? 'No hay alumnos en este curso' : 'Elegí primero un curso…')),
      ...alms.map(a => el('option', { value: a.titulo }, a.titulo)),
      el('option', { value: '__otro__' }, 'Otro / escribir nombre…')
    );
    if (valActual && alms.some(a => a.titulo === valActual)) {
      sel.value = valActual;
      if (otroAlumnoInp) otroAlumnoInp.style.display = 'none';
    } else if (valActual && valActual !== '__otro__') {
      sel.value = '__otro__';
      if (otroAlumnoInp) { otroAlumnoInp.value = valActual; otroAlumnoInp.style.display = 'block'; }
    } else {
      sel.value = '';
      if (otroAlumnoInp) otroAlumnoInp.style.display = 'none';
    }
  };
  const syncContenidos = (cursoId, keepVal) => {
    const sel = inputs.titulo;
    if (!sel || sel.tagName !== 'SELECT') return;
    const cursoObj = cursoId ? data[cursoId] : null;
    const nivel = cursoObj ? cursoObj.nivel : '';
    const conts = nivel
      ? SEED_CONTENIDOS_PBA.filter(c => c.nivel === nivel)
      : SEED_CONTENIDOS_PBA;
    const valActual = keepVal != null ? keepVal : sel.value;
    const fmt = c => `${c.anio} · ${c.eje}: ${c.titulo}`;
    sel.replaceChildren(
      el('option', { value: '' }, nivel ? `Elegí un contenido de ${nivel}…` : 'Elegí un curso o un contenido…'),
      ...conts.map(c => el('option', { value: fmt(c) }, fmt(c))),
      el('option', { value: '__otro__' }, 'Otro / escribir contenido…')
    );
    if (valActual && conts.some(c => fmt(c) === valActual)) {
      sel.value = valActual;
      if (otroContInp) otroContInp.style.display = 'none';
    } else if (valActual && valActual !== '__otro__') {
      sel.value = '__otro__';
      if (otroContInp) { otroContInp.value = valActual; otroContInp.style.display = 'block'; }
    } else {
      sel.value = '';
      if (otroContInp) otroContInp.style.display = 'none';
    }
  };
  const syncPlanifs = (cursoId, keepVal) => {
    const sel = inputs.planif;
    if (!sel || sel.tagName !== 'SELECT') return;
    const tiposOk = new Set(['Secuencia', 'Unidad', 'Proyecto', 'Clase']);
    const todas = list('planificacion').filter(p => tiposOk.has(p.tipo));
    const filtradas = cursoId ? todas.filter(p => !p.curso || p.curso === cursoId) : todas;
    const valActual = keepVal != null ? keepVal : sel.value;
    sel.replaceChildren(
      el('option', { value: '' }, filtradas.length ? 'Sin planificación vinculada' : 'No hay planificaciones de este tipo'),
      ...filtradas.map(p => el('option', { value: p.id }, `${p.tipo}: ${p.titulo || '(sin título)'}`))
    );
    sel.value = (valActual && filtradas.some(p => p.id === valActual)) ? valActual : '';
  };
  for (const [n, lab, type] of campos) {
    let i;
    if (Array.isArray(type) || type === 'curso' || type === 'planif') {
      const o = type === 'curso'
        ? [['', 'Sin curso'], ...list('curso').map(c => [c.id, curName(c.id)])]
        : type === 'planif'
          ? [['', 'Sin planificación vinculada']]
          : type.map(x => [x, x || '—']);
      i = el('select', { name: n }, ...o.map(([val, t]) => el('option', { value: val }, t)));
    } else if (type === 'area') {
      i = el('textarea', { name: n, rows: 3 });
    } else if (esAlumnoLookup && n === 'titulo') {
      i = el('select', { name: n });
      otroAlumnoInp = el('input', {
        type: 'text',
        placeholder: 'Escribí el apellido y nombre…',
        style: 'display:none;margin-top:6px'
      });
      i.onchange = () => {
        if (i.value === '__otro__') {
          otroAlumnoInp.style.display = 'block';
          otroAlumnoInp.focus();
        } else {
          otroAlumnoInp.style.display = 'none';
        }
      };
    } else if (esClaseCont && n === 'titulo') {
      i = el('select', { name: n });
      otroContInp = el('input', {
        type: 'text',
        placeholder: 'Escribí el contenido de la clase…',
        style: 'display:none;margin-top:6px'
      });
      i.onchange = () => {
        if (i.value === '__otro__') {
          otroContInp.style.display = 'block';
          otroContInp.focus();
        } else {
          otroContInp.style.display = 'none';
        }
      };
    } else {
      i = el('input', { name: n, type: type || 'text' });
    }
    if (v[n] != null && !((esAlumnoLookup || esClaseCont) && n === 'titulo')) i.value = v[n];
    if (n === 'titulo' && k !== 'clase' && k !== 'planificacion') i.required = true;
    inputs[n] = i;
    const extraInp = esAlumnoLookup && n === 'titulo' ? otroAlumnoInp : (esClaseCont && n === 'titulo' ? otroContInp : null);
    f.append(el('label', {}, lab, i, extraInp));
  }
  if (esAlumnoLookup && inputs.curso) {
    syncAlumnos(inputs.curso.value, v.titulo || '');
    inputs.curso.onchange = () => syncAlumnos(inputs.curso.value, '');
  }
  if (esClaseCont && inputs.curso) {
    syncContenidos(inputs.curso.value, v.titulo || '');
    if (k === 'clase' && inputs.planif) syncPlanifs(inputs.curso.value, v.planif || '');
    inputs.curso.onchange = () => {
      if (otroContInp) otroContInp.value = '';
      syncContenidos(inputs.curso.value, '');
      if (k === 'clase' && inputs.planif) syncPlanifs(inputs.curso.value, '');
    };
  }
  const b = el('div', { class: 'row' });
  if (id) {
    b.append(el('button', {
      type: 'button',
      onclick: e => {
        if (!armed) { armed = true; e.target.textContent = 'Tocá otra vez para borrar'; return; }
        $('dlg').close();
        del(id);
      }
    }, 'Borrar'));
  }
  b.append(
    el('span', { class: 'sp' }),
    el('button', { type: 'button', onclick: () => $('dlg').close() }, 'Cancelar'),
    el('button', { class: 'pri' }, 'Guardar')
  );
  f.append(b);
  f.onsubmit = e => {
    e.preventDefault();
    for (const [n, x] of new FormData(f)) v[n] = x;
    if (esAlumnoLookup && v.titulo === '__otro__') {
      v.titulo = (otroAlumnoInp && otroAlumnoInp.value.trim()) || '';
    }
    if (esClaseCont && v.titulo === '__otro__') {
      v.titulo = (otroContInp && otroContInp.value.trim()) || '';
    }
    if (esAlumnoLookup && !v.titulo) {
      if (inputs.titulo) inputs.titulo.focus();
      return;
    }
    $('dlg').close();
    save(id || newId(), v);
  };
  $('dlg').showModal();
}

// --- Visor / carga de PDFs ---
function openPdf(rec, field, nameField, label) {
  const dlg = $('pdfDlg');
  const fileUrl = rec[field] || '';
  const fileName = rec[nameField] || `${label}.pdf`;
  const fileInput = el('input', {
    type: 'file', accept: 'application/pdf,.pdf', style: 'display:none',
    onchange: e => {
      const f = e.target.files && e.target.files[0];
      if (!f) return;
      const r = new FileReader();
      r.onload = () => {
        const { id, ...rest } = rec;
        const up = { ...rest, [field]: r.result, [nameField]: f.name };
        save(id, up);
        openPdf({ ...up, id }, field, nameField, label);
      };
      r.readAsDataURL(f);
    }
  });
  const head = el('div', { class: 'row', style: 'margin-bottom:10px' },
    el('h2', { class: 'sp', style: 'margin:0' }, `${label} · ${rec.titulo || ''}`),
    el('button', { type: 'button', onclick: () => dlg.close() }, 'Cerrar')
  );
  const body = fileUrl
    ? el('iframe', { src: fileUrl, class: 'pdf-frame', title: label })
    : el('div', { class: 'card', style: 'text-align:center;padding:24px' }, el('small', {}, 'Todavía no cargaste un PDF.'));
  const actions = el('div', { class: 'row', style: 'margin-top:10px' },
    fileInput,
    el('button', { type: 'button', class: 'pri', onclick: () => fileInput.click() }, fileUrl ? 'Reemplazar PDF' : '+ Subir PDF')
  );
  if (fileUrl) {
    actions.append(
      el('a', { href: fileUrl, download: fileName, style: 'text-decoration:none;border:1px solid var(--line);border-radius:10px;padding:7px 12px' }, 'Descargar'),
      el('button', {
        type: 'button',
        onclick: () => {
          const { id, ...rest } = rec;
          delete rest[field]; delete rest[nameField];
          save(id, rest);
          openPdf({ ...rest, id }, field, nameField, label);
        }
      }, 'Quitar PDF')
    );
  }
  dlg.replaceChildren(head, body, actions);
  if (!dlg.open) dlg.showModal();
}

// --- Guía de protocolo PBA ---
function guiaProtocolo() {
  const b = (t, items, ord) => el('details', { class: 'guia-b' }, el('summary', {}, t), el(ord ? 'ol' : 'ul', {}, ...items.map(x => el('li', {}, x))));
  return el('div', { class: 'card guia' },
    el('details', {},
      el('summary', {}, 'Guía de protocolo de actos (Provincia de Buenos Aires)'),
      b('Orden habitual de un acto', [
        'Recepción y ubicación de autoridades e invitados.',
        'Ingreso de la Bandera de Ceremonia (de pie y con aplauso).',
        'Himno Nacional Argentino.',
        'Palabras alusivas.',
        'Números artísticos de los alumnos.',
        'Retiro de la Bandera de Ceremonia (de pie y con aplauso).'
      ], true),
      b('Checklist rápido', [
        'Confirmar fecha y horario con dirección.',
        'Revisar banderas, sonido, himno y marcha.',
        'Avisar a abanderados y escoltas.',
        'Firmar el registro de actos.'
      ])
    )
  );
}

// --- Guía informativa de Inclusión / NEE ---
function guiaInclusion() {
  const items = [
    ['TEA (Trastorno del Espectro Autista)', [
      'Anticipar la estructura de la clase (inicio, actividad, cierre) con apoyos visuales o pictogramas.',
      'Evitar cambios bruscos y ruidos excesivamente fuertes; anticipar momentos de volumen alto en Música.',
      'Usar consignas claras, concretas y directas; dar tiempo extra de respuesta.',
      'Respetar sus tiempos de regulación y ofrecer un espacio tranquilo si se sobreestimula.'
    ]],
    ['TDAH', [
      'Proponer actividades cortas, dinámicas y con cambios de foco planificados.',
      'Ubicar cerca del docente y lejos de distractores visuales o ventanas.',
      'Dar consignas de a una por vez y reforzar los logros en el momento.',
      'Incluir el movimiento y la percusión corporal como aliados para canalizar la energía.'
    ]],
    ['Discapacidad auditiva / Hipoacusia', [
      'Hablar siempre de frente, con buena iluminación y articulación clara (sin taparse la boca).',
      'Apoyar las explicaciones con gestos, señas, imágenes y texto escrito.',
      'En Música, priorizar el trabajo con vibraciones (parches, piso de madera, parlantes), ritmo visual y pulso corporal.'
    ]],
    ['Discapacidad visual / Baja visión', [
      'Anticipar oralmente qué va a suceder y dónde está cada objeto o instrumento.',
      'Usar macrotipo (letra grande) y alto contraste en letras de canciones o partituras.',
      'Aprovechar la escucha atenta, la memoria auditiva y la exploración táctil de los instrumentos.'
    ]],
    ['Discapacidad motora / Movilidad reducida', [
      'Asegurar accesibilidad física y espacio para circular cómodamente con silla de ruedas o andador.',
      'Adaptar instrumentos o usar soportes, baquetas engrosadas o apps musicales en tablet/celular.',
      'Valorar la participación expresiva y rítmica con el rango de movimiento disponible.'
    ]],
    ['Discapacidad intelectual', [
      'Presentar consignas paso a paso, con modelado concreto y ejemplos prácticos.',
      'Reforzar mediante repetición lúdica, rutinas estables y trabajo cooperativo con pares.',
      'Celebrar el proceso y los pequeños avances en cada clase.'
    ]],
    ['Dificultades específicas del aprendizaje (Dislexia, Disgrafía)', [
      'Evitar copiar largos textos del pizarrón; entregar letras o consignas impresas en fuente clara.',
      'No evaluar la ortografía ni la lectura en voz alta forzada en actividades artísticas.',
      'Permitir respuestas orales, grabaciones o producciones musicales como evaluación.'
    ]]
  ];
  return el('div', {},
    el('h2', {}, 'Inclusión y atención a la diversidad'),
    el('small', { style: 'margin-bottom:10px' }, 'Guía práctica de consulta rápida para el aula y la clase de Música.'),
    el('div', { class: 'grid-cards' },
      ...items.map(([t, pts]) => el('div', { class: 'card guia' },
        el('details', {},
          el('summary', {}, t),
          el('ul', {}, ...pts.map(p => el('li', {}, p)))
        )
      ))
    )
  );
}

// --- Respaldo y restauración ---
$('expBtn').onclick = () => {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `mi-agenda-docente-${iso(new Date())}.json`;
  a.click();
  URL.revokeObjectURL(url);
  $('msg').textContent = 'Respaldo descargado.';
};
$('impBtn').onclick = () => $('impFile').click();
$('impFile').onchange = e => {
  const f = e.target.files && e.target.files[0];
  if (!f) return;
  const r = new FileReader();
  r.onload = () => {
    try {
      const parsed = JSON.parse(r.result);
      if (!parsed || typeof parsed !== 'object') throw new Error('inv');
      Object.entries(parsed).forEach(([id, v]) => { if (v && typeof v === 'object' && v.k) data[id] = v; });
      persist();
      render();
      $('msg').textContent = 'Respaldo restaurado.';
    } catch (err) {
      $('msg').textContent = 'Archivo JSON inválido.';
    }
    e.target.value = '';
  };
  r.readAsText(f);
};

// --- Pestañas (orden solicitado) ---
const TABS = [
  ['escuela', 'Institución'],
  ['cargo', 'Cargos'],
  ['licencia', 'Licencias'],
  ['curso', 'Cursos'],
  ['contenido', 'Contenidos'],
  ['clase', 'Clases'],
  ['planificacion', 'Planificaciones'],
  ['hdoc', 'Horarios'],
  ['efemeride', 'Efemérides'],
  ['acto', 'Actos/Reuniones'],
  ['alumno', 'Alumnos'],
  ['inclusion', 'Inclusión'],
  ['verano', 'Escuela de verano']
];

function render() {
  const nav = $('nav');
  nav.replaceChildren(...TABS.map(([k, t]) =>
    el('button', {
      type: 'button',
      'aria-current': curTab === k ? 'page' : 'false',
      onclick: () => { curTab = k; render(); window.scrollTo(0, 0); }
    }, t)
  ));
  // En móvil la barra de pestañas se desliza: mantener visible la activa.
  if (nav.scrollWidth > nav.clientWidth) {
    const active = nav.querySelector('[aria-current="page"]');
    if (active) {
      const nr = nav.getBoundingClientRect();
      const ar = active.getBoundingClientRect();
      nav.scrollLeft += (ar.left - nr.left) - (nr.width - ar.width) / 2;
    }
  }
  const app = $('app');
  app.replaceChildren();

  // INSTITUCIÓN
  if (curTab === 'escuela') {
    app.append(addBtn('escuela', {}, '+ Institución'));
    const l = list('escuela');
    app.append(l.length ? el('div', { class: 'card lista' }, ...l.map(v => itemRow(v, [v.distrito, v.cue ? 'CUE ' + v.cue : '', v.direccion, v.telefono, v.directivos].filter(Boolean).join(' · ')))) : empty('Cargá los datos y contactos de tus instituciones.'));
    return;
  }

  // CARGOS
  if (curTab === 'cargo') {
    app.append(addBtn('curso', {}, '+ Agregar cargo y curso'));
    const cursos = list('curso');
    if (!cursos.length) { app.append(empty('Cargá cada curso con su cargo para ver la carga horaria.')); return; }
    let mod = 0, hs = 0;
    cursos.forEach(v => {
      const c = parseFloat(v.cantidadCarga) || 0;
      if (v.tipoCarga === 'Módulos') mod += c;
      else if (v.tipoCarga === 'Horas cátedra') hs += c;
    });
    const eq = Math.round((mod + hs / 1.5) * 100) / 100;
    const pct = Math.min(100, Math.round((eq / 20) * 100));
    app.append(el('div', { class: 'card' },
      el('div', { class: 'row' },
        el('strong', { class: 'sp' }, 'Carga horaria total (límite: 20 módulos)'),
        el('strong', { style: 'color:' + (eq > 20 ? 'var(--mus)' : 'var(--aprob)') }, `${eq} / 20`)
      ),
      el('div', { class: 'prog-bar' }, el('div', { class: 'prog-fill', style: `width:${pct}%;background:${eq > 20 ? 'var(--mus)' : 'var(--aprob)'}` })),
      el('small', {}, `Módulos: ${mod} · Horas cátedra: ${hs}`)
    ));
    const g = new Map();
    cursos.forEach(v => {
      const n = (v.cargo || 'Sin cargo').trim();
      if (!g.has(n)) g.set(n, []);
      g.get(n).push(v);
    });
    for (const [n, arr] of g) {
      app.append(el('h2', {}, n), el('div', { class: 'card lista' }, ...arr.map(v => itemRow(v, [
        v.escuela, v.situacion,
        v.cargoDesde ? `${fdate(v.cargoDesde)}${v.cargoHasta ? ' al ' + fdate(v.cargoHasta) : ''}` : '',
        v.cantidadCarga && v.tipoCarga ? `${v.cantidadCarga} ${v.tipoCarga}` : ''
      ].filter(Boolean).join(' · ')))));
    }
    return;
  }

  // LICENCIAS
  if (curTab === 'licencia') {
    app.append(addBtn('licencia', { fecha: iso(new Date()) }, '+ Licencia'));
    const l = list('licencia').reverse();
    const yr = String(new Date().getFullYear());
    let totalDias = 0;
    const porTipo = {};
    l.forEach(v => {
      if (!v.fecha || !v.fecha.startsWith(yr)) return;
      const d1 = new Date(v.fecha + 'T12:00');
      const d2 = new Date((v.hasta || v.fecha) + 'T12:00');
      const diff = Math.max(1, Math.round((d2 - d1) / 86400000) + 1);
      totalDias += diff;
      const t = v.tipo || 'Otra';
      porTipo[t] = (porTipo[t] || 0) + diff;
    });
    if (l.length) {
      const desglose = Object.entries(porTipo).map(([t, n]) => `${t}: ${n}`).join(' · ');
      app.append(el('div', { class: 'card' },
        el('strong', {}, `Días de licencia en ${yr}: ${totalDias}`),
        desglose ? el('small', {}, desglose) : null
      ));
    }
    app.append(l.length ? el('div', { class: 'card lista' }, ...l.map(v => itemRow(v, [v.tipo, fdate(v.fecha) + (v.hasta ? ' al ' + fdate(v.hasta) : ''), v.escuela, v.estado].filter(Boolean).join(' · ')))) : empty('No tenés licencias cargadas.'));
    return;
  }

  // CURSOS
  if (curTab === 'curso') {
    app.append(
      el('div', { class: 'row subs' }, ...['Todos', ...NIV].map(n => el('button', { 'aria-pressed': cursoNivelFiltro === n, onclick: () => { cursoNivelFiltro = n; render(); } }, n))),
      addBtn('curso', {}, '+ Curso')
    );
    const l = list('curso').filter(v => cursoNivelFiltro === 'Todos' || v.nivel === cursoNivelFiltro);
    if (!l.length) { app.append(empty('No hay cursos cargados en este filtro.')); return; }
    const nivs = cursoNivelFiltro === 'Todos' ? NIV : [cursoNivelFiltro];
    for (const n of nivs) {
      const arr = l.filter(v => v.nivel === n);
      if (!arr.length) continue;
      app.append(el('h2', {}, n));
      const card = el('div', { class: 'card lista' });
      arr.forEach(v => {
        card.append(itemRow(v, [v.cargo, v.escuela, v.horario].filter(Boolean).join(' · '), [
          el('button', { type: 'button', class: 'btn-sm', onclick: () => openPdf(v, 'planAnualPdf', 'planAnualPdfName', 'Plan. anual') }, v.planAnualPdf ? '📄 Anual' : '+ Anual'),
          el('button', { type: 'button', class: 'btn-sm', onclick: () => openPdf(v, 'planMensualPdf', 'planMensualPdfName', 'Plan. mensual') }, v.planMensualPdf ? '📄 Mensual' : '+ Mensual')
        ]));
      });
      app.append(card);
    }
    return;
  }

  // CONTENIDOS (Guía informativa PBA)
  if (curTab === 'contenido') {
    app.append(
      el('div', { class: 'row subs' }, ...NIV.map(n => el('button', { 'aria-pressed': contNivelFiltro === n, onclick: () => { contNivelFiltro = n; render(); } }, n))),
      el('input', {
        id: 'contSearch', type: 'search', placeholder: 'Buscar eje, tema o contenido…', value: contQ,
        style: 'width:100%;padding:8px 10px;border:1px solid var(--line);border-radius:10px;background:var(--card);margin-bottom:10px',
        oninput: e => { contQ = e.target.value; render(); const el2 = $('contSearch'); if (el2) { el2.focus(); el2.setSelectionRange(el2.value.length, el2.value.length); } }
      })
    );
    const q = contQ.trim().toLowerCase();
    const filtrados = SEED_CONTENIDOS_PBA.filter(c =>
      c.nivel === contNivelFiltro &&
      (!q || [c.anio, c.eje, c.titulo, c.notas].join(' ').toLowerCase().includes(q))
    );
    if (!filtrados.length) { app.append(empty('No hay contenidos que coincidan con la búsqueda.')); return; }
    const porAnio = new Map();
    filtrados.forEach(c => {
      if (!porAnio.has(c.anio)) porAnio.set(c.anio, []);
      porAnio.get(c.anio).push(c);
    });
    const cardsCont = [];
    for (const [anio, arr] of porAnio) {
      cardsCont.push(
        el('div', { class: 'card guia' },
          el('details', { open: Boolean(q) },
            el('summary', {}, `${anio} (${arr.length} bloques)`),
            ...arr.map(c => el('div', { class: 'guia-b' },
              el('strong', {}, `${c.eje}: ${c.titulo}`),
              el('small', {}, c.notas)
            ))
          )
        )
      );
    }
    app.append(el('div', { class: 'grid-cards' }, ...cardsCont));
    return;
  }

  // CLASES
  if (curTab === 'clase') {
    app.append(
      el('div', { class: 'row', style: 'margin-bottom:8px' },
        addBtn('clase', { fecha: iso(new Date()) }, '+ Clase'),
        el('input', {
          id: 'claseSearch', type: 'search', placeholder: 'Buscar clase…', value: claseQ,
          style: 'flex:1;min-width:160px;padding:7px 10px;border:1px solid var(--line);border-radius:10px;background:var(--card)',
          oninput: e => { claseQ = e.target.value; render(); const el2 = $('claseSearch'); if (el2) { el2.focus(); el2.setSelectionRange(el2.value.length, el2.value.length); } }
        })
      )
    );
    const q = claseQ.trim().toLowerCase();
    const l = list('clase').reverse().filter(v => {
      const pName = v.planif && data[v.planif] ? `${data[v.planif].tipo}: ${data[v.planif].titulo}` : '';
      return !q || [v.titulo, v.actividad, v.recursos, curName(v.curso), pName].filter(Boolean).join(' ').toLowerCase().includes(q);
    });
    app.append(l.length ? el('div', { class: 'card lista' }, ...l.map(v => {
      const pName = v.planif && data[v.planif] ? `${data[v.planif].tipo}: ${data[v.planif].titulo}` : '';
      return itemRow(v, [fdate(v.fecha), curName(v.curso), pName].filter(Boolean).join(' · '), [
        el('button', { type: 'button', class: 'btn-sm', onclick: () => dup(v) }, '⧉ Duplicar'),
        el('button', { type: 'button', class: 'btn-sm', onclick: () => openPdf(v, 'planPdf', 'planPdfName', 'Planificación') }, v.planPdf ? '📄 PDF' : '+ PDF')
      ]);
    })) : empty('No hay clases cargadas.'));
    return;
  }

  // PLANIFICACIONES
  if (curTab === 'planificacion') {
    app.append(
      el('div', { class: 'row subs' }, ...['Todos', ...PLAN_TIPOS].map(t => el('button', { 'aria-pressed': planTipoFiltro === t, onclick: () => { planTipoFiltro = t; render(); } }, t))),
      el('div', { class: 'row', style: 'margin-bottom:8px' },
        addBtn('planificacion', { fecha: iso(new Date()) }, '+ Planificación'),
        el('input', {
          id: 'planSearch', type: 'search', placeholder: 'Buscar planificación…', value: planQ,
          style: 'flex:1;min-width:160px;padding:7px 10px;border:1px solid var(--line);border-radius:10px;background:var(--card)',
          oninput: e => { planQ = e.target.value; render(); const el2 = $('planSearch'); if (el2) { el2.focus(); el2.setSelectionRange(el2.value.length, el2.value.length); } }
        })
      )
    );
    const q = planQ.trim().toLowerCase();
    const l = list('planificacion').reverse().filter(v =>
      (planTipoFiltro === 'Todos' || v.tipo === planTipoFiltro) &&
      (!q || [v.titulo, v.tipo, v.notas, curName(v.curso)].filter(Boolean).join(' ').toLowerCase().includes(q))
    );
    app.append(l.length ? el('div', { class: 'card lista' }, ...l.map(v => itemRow(v, [v.tipo, fdate(v.fecha), curName(v.curso)].filter(Boolean).join(' · '), [
      el('button', { type: 'button', class: 'btn-sm', onclick: () => dup(v) }, '⧉ Duplicar'),
      el('button', { type: 'button', class: 'btn-sm', onclick: () => openPdf(v, 'pdf', 'pdfName', 'Planificación') }, v.pdf ? '📄 PDF' : '+ PDF')
    ]))) : empty('No hay planificaciones cargadas.'));
    return;
  }

  // HORARIOS
  if (curTab === 'hdoc') {
    app.append(addBtn('hdoc', {}, '+ Horario'));
    const l = list('hdoc');
    if (!l.length) { app.append(empty('Cargá tus días y horarios docentes.')); return; }
    for (const d of DIAS) {
      const arr = l.filter(v => v.dia === d).sort((a, b) => (a.desde || '').localeCompare(b.desde || ''));
      if (!arr.length) continue;
      app.append(el('h2', {}, d), el('div', { class: 'card lista' }, ...arr.map(v => itemRow(v, [v.desde && v.hasta ? v.desde + ' a ' + v.hasta : '', v.escuela, v.cargo].filter(Boolean).join(' · ')))));
    }
    return;
  }

  // EFEMÉRIDES
  if (curTab === 'efemeride') {
    app.append(
      el('div', { class: 'row subs' }, ...['Todas', 'Música', 'Patria / Escolar'].map(f => el('button', { 'aria-pressed': efemFiltro === f, onclick: () => { efemFiltro = f; render(); } }, f))),
      addBtn('efemeride', { fecha: iso(new Date()) }, '+ Efeméride')
    );
    const l = list('efemeride').filter(v =>
      efemFiltro === 'Todas' ||
      (efemFiltro === 'Música' && (v.paraMusica === 'Sí' || v.categoria === 'Música')) ||
      (efemFiltro === 'Patria / Escolar' && v.categoria === 'Patria / Escolar')
    ).sort((a, b) => (a.fecha || '').slice(5).localeCompare((b.fecha || '').slice(5)));
    app.append(l.length ? el('div', { class: 'card lista' }, ...l.map(v => itemRow(v, `${diaMes(v.fecha)} · ${v.categoria || ''}${v.paraMusica === 'Sí' ? ' · 🎵 Música' : ''}${v.notas ? ' — ' + v.notas : ''}`))) : empty('Sin efemérides.'));
    return;
  }

  // ACTOS / REUNIONES
  if (curTab === 'acto') {
    app.append(guiaProtocolo(), addBtn('acto', { fecha: iso(new Date()) }, '+ Acto / Reunión'));
    const l = list('acto').reverse();
    app.append(l.length ? el('div', { class: 'card lista' }, ...l.map(v => itemRow(v, [v.tipo, fdate(v.fecha), v.hora, v.escuela, v.estado].filter(Boolean).join(' · ')))) : empty('No tenés actos ni reuniones cargados.'));
    return;
  }

  // ALUMNOS
  if (curTab === 'alumno') {
    const cursosFiltrados = list('curso').filter(c => alumnoNivelFiltro === 'Todos' || c.nivel === alumnoNivelFiltro);
    const selCurso = el('select', {
      style: 'padding:6px 10px;border:1px solid var(--line);border-radius:8px;background:var(--card)',
      onchange: e => { alumnoCursoSel = e.target.value; render(); }
    }, el('option', { value: '' }, 'Todos los cursos'), ...cursosFiltrados.map(c => el('option', { value: c.id }, curName(c.id))));
    selCurso.value = alumnoCursoSel;

    app.append(
      el('div', { class: 'row subs no-print' }, ...['Todos', ...NIV].map(n => el('button', { 'aria-pressed': alumnoNivelFiltro === n, onclick: () => { alumnoNivelFiltro = n; alumnoCursoSel = ''; render(); } }, n))),
      el('div', { class: 'row no-print', style: 'margin-bottom:8px' },
        selCurso,
        el('input', {
          id: 'alumnoSearch', type: 'search', placeholder: 'Buscar alumno/a…', value: alumnoQ,
          style: 'flex:1;min-width:140px;padding:6px 10px;border:1px solid var(--line);border-radius:8px;background:var(--card)',
          oninput: e => { alumnoQ = e.target.value; render(); const el2 = $('alumnoSearch'); if (el2) { el2.focus(); el2.setSelectionRange(el2.value.length, el2.value.length); } }
        }),
        addBtn('alumno', { curso: alumnoCursoSel }, '+ Alumno/a')
      ),
      el('div', { class: 'row subs no-print' },
        ...[['asistencia', 'Asistencia'], ['seguimiento', 'Seguimiento'], ['notas', 'Registro de notas'], ['calif', 'Calificaciones']].map(([k, t]) =>
          el('button', { 'aria-pressed': alumnoSub === k, onclick: () => { alumnoSub = k; render(); } }, t)
        )
      )
    );

    const q = alumnoQ.trim().toLowerCase();
    const idsCursos = new Set(cursosFiltrados.map(c => c.id));
    const alumnos = list('alumno').filter(a =>
      (!a.curso || idsCursos.has(a.curso) || alumnoNivelFiltro === 'Todos') &&
      (!alumnoCursoSel || a.curso === alumnoCursoSel) &&
      (!q || (a.titulo || '').toLowerCase().includes(q))
    );

    if (alumnoSub === 'asistencia') {
      const [yy, mm] = asisMes.split('-').map(Number);
      const daysInMonth = new Date(yy, mm, 0).getDate();
      const daysArr = Array.from({ length: daysInMonth }, (_, i) => i + 1);
      app.append(el('div', { class: 'row no-print', style: 'margin-bottom:8px' },
        el('input', { type: 'month', value: asisMes, style: 'padding:6px 10px;border:1px solid var(--line);border-radius:8px;background:var(--card)', onchange: e => { asisMes = e.target.value || asisMes; render(); } }),
        el('button', { type: 'button', onclick: () => {
          const rows = [['Alumno/a', 'Curso', ...daysArr.map(String), 'Faltas (A)']];
          alumnos.forEach(al => {
            const as = al.asis || {};
            const vals = daysArr.map(d => as[`${asisMes}-${String(d).padStart(2, '0')}`] || '');
            rows.push([al.titulo, curName(al.curso), ...vals, vals.filter(x => x === 'A').length]);
          });
          downloadCsv(`asistencia-${asisMes}.csv`, rows);
        } }, '⬇ CSV'),
        el('button', { type: 'button', onclick: () => window.print() }, '🖨 Imprimir / PDF')
      ));
      if (!alumnos.length) { app.append(empty('No hay alumnos para mostrar.')); return; }
      const cycle = { '': 'P', 'P': 'A', 'A': 'T', 'T': '' };
      const tbl = el('table', {},
        el('thead', {}, el('tr', {}, el('th', { style: 'text-align:left;position:sticky;left:0;background:var(--card)' }, 'Alumno/a'), ...daysArr.map(d => el('th', {}, String(d))), el('th', {}, 'A'))),
        el('tbody', {}, ...alumnos.map(al => {
          const as = al.asis || {};
          const faltas = daysArr.filter(d => as[`${asisMes}-${String(d).padStart(2, '0')}`] === 'A').length;
          return el('tr', {},
            el('td', { class: 'nom' + (faltas >= 3 ? ' alerta-falta' : '') },
              (faltas >= 3 ? '⚠ ' : '') + al.titulo
            ),
            ...daysArr.map(d => {
              const key = `${asisMes}-${String(d).padStart(2, '0')}`;
              const val = as[key] || '';
              return el('td', {
                style: `cursor:pointer;font-weight:700;${val === 'P' ? 'color:var(--aprob)' : val === 'A' ? 'color:var(--mus)' : ''}`,
                onclick: () => {
                  const m = { ...as };
                  const nxt = cycle[val];
                  if (nxt) m[key] = nxt; else delete m[key];
                  const { id, ...rest } = al;
                  save(id, { ...rest, asis: m });
                }
              }, val || '·');
            }),
            el('td', { class: faltas >= 3 ? 'alerta-falta' : '' }, String(faltas))
          );
        }))
      );
      app.append(el('div', { class: 'tbl-wrap' }, tbl));
      return;
    }

    if (alumnoSub === 'seguimiento') {
      const segs = list('segui').filter(s =>
        (!s.curso || idsCursos.has(s.curso) || alumnoNivelFiltro === 'Todos') &&
        (!alumnoCursoSel || s.curso === alumnoCursoSel) &&
        (seguiPeriodoFiltro === 'Todos' || s.periodo === seguiPeriodoFiltro) &&
        (!q || (s.titulo || '').toLowerCase().includes(q))
      );
      const estColor = val => val === 'Logrado' ? 'var(--aprob)' : (val === 'En proceso' ? 'var(--D)' : (val === 'Inicia' ? 'var(--mus)' : 'var(--mut)'));
      const chip = (lab, val) => val ? el('span', {
        class: 'badge',
        style: `border-color:${estColor(val)};color:${estColor(val)};font-weight:700;margin:2px 4px 2px 0`
      }, `${lab}: ${val}`) : null;

      app.append(
        el('div', { class: 'row subs no-print' },
          ...['Todos', '1.º cuatrimestre', '2.º cuatrimestre', 'Final'].map(p =>
            el('button', { 'aria-pressed': seguiPeriodoFiltro === p, onclick: () => { seguiPeriodoFiltro = p; render(); } }, p)
          )
        ),
        el('div', { class: 'row no-print', style: 'margin-bottom:8px' },
          addBtn('segui', { curso: alumnoCursoSel, periodo: seguiPeriodoFiltro === 'Todos' ? '1.º cuatrimestre' : seguiPeriodoFiltro }, '+ Seguimiento')
        )
      );

      if (!segs.length) {
        app.append(empty('No hay seguimientos cargados para este filtro.'));
        return;
      }

      app.append(el('div', { class: 'grid-cards' },
        ...segs.map(v => el('div', {
          class: 'card',
          style: 'cursor:pointer',
          onclick: () => edit('segui', v.id)
        },
          el('div', { class: 'row', style: 'margin-bottom:6px' },
            el('strong', { class: 'sp', style: 'font-size:16px' }, v.titulo || '(sin nombre)'),
            v.periodo ? el('span', { class: 'badge', style: 'font-weight:700' }, v.periodo) : null
          ),
          v.curso ? el('small', { style: 'margin-bottom:6px' }, curName(v.curso)) : null,
          el('div', { style: 'display:flex;flex-wrap:wrap;margin-bottom:4px' },
            chip('Participación', v.part),
            chip('Ritmo', v.ritmo),
            chip('Canto', v.canto),
            chip('Escucha', v.escucha),
            chip('Instrumentos', v.instr)
          ),
          v.notas ? el('small', { style: 'margin-top:4px;color:var(--ink)' }, v.notas) : null
        ))
      ));
      return;
    }

    if (alumnoSub === 'notas') {
      const regNotas = list('notaAl').filter(n =>
        (!n.curso || idsCursos.has(n.curso) || alumnoNivelFiltro === 'Todos') &&
        (!alumnoCursoSel || n.curso === alumnoCursoSel) &&
        (notaPeriodoFiltro === 'Todos' || n.periodo === notaPeriodoFiltro) &&
        (!q || [n.titulo, n.actividad, n.tipo, n.nota, n.notas].filter(Boolean).join(' ').toLowerCase().includes(q))
      ).sort((a, b) => (b.fecha || '').localeCompare(a.fecha || ''));

      app.append(
        el('div', { class: 'row subs no-print' },
          ...['Todos', '1.º cuatrimestre', '2.º cuatrimestre', 'Intensificación'].map(p =>
            el('button', { 'aria-pressed': notaPeriodoFiltro === p, onclick: () => { notaPeriodoFiltro = p; render(); } }, p)
          )
        ),
        el('div', { class: 'row no-print', style: 'margin-bottom:8px' },
          addBtn('notaAl', {
            curso: alumnoCursoSel,
            fecha: iso(new Date()),
            periodo: notaPeriodoFiltro === 'Todos' ? '1.º cuatrimestre' : notaPeriodoFiltro
          }, '+ Nueva nota'),
          el('button', { type: 'button', onclick: () => {
            const rows = [['Fecha', 'Alumno/a', 'Curso', 'Período', 'Tipo', 'Actividad / Tema', 'Nota', 'Observaciones']];
            regNotas.forEach(n => rows.push([fdate(n.fecha), n.titulo || '', curName(n.curso), n.periodo || '', n.tipo || '', n.actividad || '', n.nota || '', n.notas || '']));
            downloadCsv('registro-de-notas.csv', rows);
          } }, '⬇ CSV'),
          el('button', { type: 'button', onclick: () => window.print() }, '🖨 Imprimir / PDF')
        )
      );

      if (!regNotas.length) {
        app.append(empty('No hay notas registradas para este filtro. Tocá "+ Nueva nota" para cargar trabajos prácticos, exámenes o evaluaciones.'));
        return;
      }

      const tbl = el('table', { style: 'min-width:680px' },
        el('thead', {}, el('tr', {},
          el('th', {}, 'Fecha'),
          el('th', { style: 'text-align:left' }, 'Alumno/a'),
          el('th', {}, 'Período'),
          el('th', {}, 'Tipo'),
          el('th', { style: 'text-align:left' }, 'Actividad / Tema'),
          el('th', {}, 'Nota'),
          el('th', { class: 'no-print' }, 'Editar')
        )),
        el('tbody', {}, ...regNotas.map(n => el('tr', {},
          el('td', {}, fdate(n.fecha) || '—'),
          el('td', { style: 'text-align:left;font-weight:700' }, n.titulo || '—', n.curso ? el('small', {}, curName(n.curso)) : null),
          el('td', {}, n.periodo || '—'),
          el('td', {}, n.tipo || '—'),
          el('td', { style: 'text-align:left' }, n.actividad || '—', n.notas ? el('small', {}, n.notas) : null),
          el('td', { style: 'font-weight:700;color:var(--acc)' }, n.nota || '—'),
          el('td', { class: 'no-print' }, el('button', {
            type: 'button',
            class: 'btn-sm',
            onclick: () => edit('notaAl', n.id)
          }, 'Editar'))
        )))
      );
      app.append(el('div', { class: 'tbl-wrap' }, tbl));
      return;
    }

    if (alumnoSub === 'calif') {
      const mkSel = (al, key, opts) => {
        const cf = al.calif || {};
        const s = el('select', {
          style: 'padding:4px 6px;border:1px solid var(--line);border-radius:6px;background:var(--bg);font-weight:700;font-size:12px',
          onchange: e => { const { id, ...rest } = al; save(id, { ...rest, calif: { ...cf, [key]: e.target.value } }); }
        }, ...opts.map(o => el('option', { value: o }, o || '—')));
        s.value = cf[key] || '';
        return s;
      };
      const mkInp = (al, key, ph, w = '68px') => {
        const cf = al.calif || {};
        return el('input', {
          type: 'text', value: cf[key] || '', placeholder: ph,
          style: `width:${w};padding:4px 6px;border:1px solid var(--line);border-radius:6px;background:var(--bg);text-align:center;font-size:12px`,
          onchange: e => { const { id, ...rest } = al; save(id, { ...rest, calif: { ...cf, [key]: e.target.value } }); }
        });
      };

      const openCalifDetalle = al => {
        const cf = { ...(al.calif || {}) };
        const dlg = $('dlg');
        const f = $('form');
        f.replaceChildren(
          el('h2', {}, `Calificaciones · ${al.titulo}`),
          el('small', { style: 'margin:-4px 0 10px' }, curName(al.curso) || 'Sin curso'),
          el('div', { class: 'form-grid' },
            el('label', {}, '1.º Cuat. (Valoración)', el('select', { name: 'c1' }, ...['', 'TEA', 'TEP', 'TED'].map(o => el('option', { value: o, selected: (cf.c1 || '') === o }, o || '—')))),
            el('label', {}, '1.º Cuat. (Nota)', el('input', { name: 'n1', value: cf.n1 || '', placeholder: 'Ej.: 8 / MB' })),
            el('label', {}, '2.º Cuat. (Valoración)', el('select', { name: 'c2' }, ...['', 'TEA', 'TEP', 'TED'].map(o => el('option', { value: o, selected: (cf.c2 || '') === o }, o || '—')))),
            el('label', {}, '2.º Cuat. (Nota)', el('input', { name: 'n2', value: cf.n2 || '', placeholder: 'Ej.: 9 / S' })),
            el('label', {}, 'Intensif. Diciembre', el('input', { name: 'intDic', value: cf.intDic || '', placeholder: 'Nota / estado' })),
            el('label', {}, 'Intensif. Feb./Mar.', el('input', { name: 'intFeb', value: cf.intFeb || '', placeholder: 'Nota / estado' })),
            el('label', {}, 'Calificación Final', el('input', { name: 'fin', value: cf.fin || '', placeholder: 'Ej.: 8' })),
            el('label', {}, 'Estado final', el('select', { name: 'estadoFin' }, ...['', 'Aprobado/a', 'En intensificación', 'Pendiente'].map(o => el('option', { value: o, selected: (cf.estadoFin || '') === o }, o || '—'))))
          ),
          el('label', {}, 'Trabajos prácticos / Parciales', el('textarea', { name: 'tps', rows: 2, placeholder: 'Ej.: TP1: 8 · TP2: Entregado · Evaluación rítmica: 9' }, cf.tps || '')),
          el('label', {}, 'Observaciones generales', el('textarea', { name: 'int', rows: 3, placeholder: 'Avances, acuerdos con la familia, apoyos…' }, cf.int || '')),
          el('div', { class: 'row' },
            el('span', { class: 'sp' }),
            el('button', { type: 'button', onclick: () => dlg.close() }, 'Cancelar'),
            el('button', { class: 'pri' }, 'Guardar')
          )
        );
        f.onsubmit = e => {
          e.preventDefault();
          const up = { ...cf };
          for (const [n, x] of new FormData(f)) up[n] = x;
          dlg.close();
          const { id, ...rest } = al;
          save(id, { ...rest, calif: up });
        };
        dlg.showModal();
      };

      app.append(el('div', { class: 'row no-print', style: 'margin-bottom:8px' },
        el('button', { type: 'button', onclick: () => {
          const rows = [['Alumno/a', 'Curso', '1.º Cuat (Val.)', '1.º Cuat (Nota)', '2.º Cuat (Val.)', '2.º Cuat (Nota)', 'TPs / Parciales', 'Intensif. Dic.', 'Intensif. Feb./Mar.', 'Final', 'Estado Final', 'Observaciones']];
          alumnos.forEach(al => {
            const cf = al.calif || {};
            rows.push([al.titulo, curName(al.curso), cf.c1 || '', cf.n1 || '', cf.c2 || '', cf.n2 || '', cf.tps || '', cf.intDic || '', cf.intFeb || '', cf.fin || '', cf.estadoFin || '', cf.int || '']);
          });
          downloadCsv('calificaciones.csv', rows);
        } }, '⬇ CSV'),
        el('button', { type: 'button', onclick: () => window.print() }, '🖨 Imprimir / PDF')
      ));
      if (!alumnos.length) { app.append(empty('No hay alumnos para mostrar.')); return; }
      const tbl = el('table', { style: 'min-width:820px' },
        el('thead', {}, el('tr', {},
          el('th', { style: 'text-align:left;position:sticky;left:0;background:var(--card)' }, 'Alumno/a'),
          el('th', {}, '1.º Val.'),
          el('th', {}, '1.º Nota'),
          el('th', {}, '2.º Val.'),
          el('th', {}, '2.º Nota'),
          el('th', {}, 'Int. Dic.'),
          el('th', {}, 'Int. Feb.'),
          el('th', {}, 'Final'),
          el('th', {}, 'Estado'),
          el('th', { class: 'no-print' }, 'Ficha')
        )),
        el('tbody', {}, ...alumnos.map(al => el('tr', {},
          el('td', { class: 'nom' }, al.titulo),
          el('td', {}, mkSel(al, 'c1', ['', 'TEA', 'TEP', 'TED'])),
          el('td', {}, mkInp(al, 'n1', 'Nota', '58px')),
          el('td', {}, mkSel(al, 'c2', ['', 'TEA', 'TEP', 'TED'])),
          el('td', {}, mkInp(al, 'n2', 'Nota', '58px')),
          el('td', {}, mkInp(al, 'intDic', 'Dic.', '58px')),
          el('td', {}, mkInp(al, 'intFeb', 'Feb.', '58px')),
          el('td', {}, mkInp(al, 'fin', 'Final', '58px')),
          el('td', {}, mkSel(al, 'estadoFin', ['', 'Aprobado/a', 'En intensificación', 'Pendiente'])),
          el('td', { class: 'no-print' }, el('button', {
            type: 'button',
            class: 'btn-sm',
            onclick: () => openCalifDetalle(al)
          }, 'Editar'))
        )))
      );
      app.append(el('div', { class: 'tbl-wrap' }, tbl));
      return;
    }
  }

  // INCLUSIÓN
  if (curTab === 'inclusion') {
    app.append(guiaInclusion());
    return;
  }

  // ESCUELA DE VERANO
  if (curTab === 'verano') {
    app.append(el('h2', {}, 'Cargos e inscripciones'), addBtn('verano'));
    const c = list('verano');
    app.append(c.length ? el('div', { class: 'card lista' }, ...c.map(v => itemRow(v, [v.distrito, v.cargo, v.grupo, fdate(v.fecha), v.estado].filter(Boolean).join(' · ')))) : empty('Cargá tu inscripción o cargo en Zárate o Campana.'));
    app.append(el('h2', {}, 'Actividades'), addBtn('veract', { fecha: iso(new Date()) }));
    const va = list('veract').reverse();
    app.append(va.length ? el('div', { class: 'card lista' }, ...va.map(v => itemRow(v, [fdate(v.fecha), v.grupo].filter(Boolean).join(' · ')))) : empty('Planificá juegos, canciones y actividades por día.'));
  }
}

load();
render();
