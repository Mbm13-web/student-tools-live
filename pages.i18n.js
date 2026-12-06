// Guides, informational and legal pages for Spanish, German and French.
// Content mirrors the English pages, adapted rather than word-for-word.

const es = {
  guides: [
    {
      slug: "how-weighted-grades-work",
      title: "Cómo funcionan realmente las notas ponderadas",
      blurb: "Por qué un 95% en tareas puede importar menos que un 78% en un examen y cómo ver qué categoría baja tu nota.",
      minutes: 5,
      description:
        "Explicación clara de las notas ponderadas: cómo el peso de cada categoría convierte varias notas en una nota de clase, con un ejemplo resuelto y los errores más frecuentes.",
      body: [
        {
          h: "Una nota, varios pesos",
          p: "La mayoría de las asignaturas no promedian todas las notas por igual. El programa divide la calificación en categorías —tareas, cuestionarios, exámenes— y da a cada una un peso. Tu nota es la suma de la media de cada categoría multiplicada por su peso. Una categoría del 40% decide el doble que una del 20%.",
        },
        {
          h: "Un ejemplo resuelto",
          p: "Tareas 20% con media 95 aportan 19 puntos. Cuestionarios 20% con 88 aportan 17,6. Exámenes 35% con 78 aportan 27,3. Final 25% con 90 aportan 22,5. Total: 86,4%. Fíjate en que los exámenes, tu categoría más floja, aportaron más que las tareas excelentes, porque pesan más.",
        },
        {
          h: "Dónde se pierden puntos",
          p: "Hay dos errores habituales. El primero es promediar porcentajes como si todo contara igual: un cuestionario del 100% y un examen del 60% no valen lo mismo. El segundo es olvidar una categoría: si tus pesos suman 85%, el 15% que falta probablemente decida tu nota al final.",
        },
        {
          h: "Usa los pesos para decidir dónde esforzarte",
          p: "Compara el peso de cada categoría con tu media en ella. Una categoría con mucho peso y nota baja es donde una hora más de trabajo da más puntos. Una categoría del 5% no mueve tu nota por mucho que insistas.",
        },
      ],
      faqs: [
        {
          q: "¿Qué significa «puntos posibles» en una asignatura ponderada?",
          a: "Dentro de una categoría, la media suele ser puntos obtenidos ÷ puntos posibles. Esa media es la que se multiplica por el peso de la categoría.",
        },
        {
          q: "¿Y si los pesos suman más de 100%?",
          a: "Puede ocurrir con crédito extra. Si figura en el programa, inclúyelo; si no, pregunta a tu profesor, porque normalmente deben sumar 100%.",
        },
      ],
    },
    {
      slug: "how-gpa-is-calculated",
      title: "Cómo se calcula el GPA (y por qué cambia según el centro)",
      blurb: "Créditos, puntos de nota, GPA ponderado y sin ponderar, y las cuatro escalas más habituales.",
      minutes: 6,
      description:
        "Cómo se calcula un promedio de calificaciones a partir de créditos y puntos de nota, por qué los centros usan escalas distintas y en qué se diferencian el GPA ponderado y el simple.",
      body: [
        {
          h: "Puntos de nota × créditos",
          p: "Cada letra equivale a unos puntos: normalmente A = 4,0, B = 3,0, C = 2,0, D = 1,0 y F = 0, con valores intermedios para los signos. Los puntos de cada asignatura se multiplican por sus créditos y dan los puntos de calidad. El GPA es el total de puntos de calidad dividido entre los créditos totales.",
        },
        {
          h: "Por qué una asignatura pesada mueve más tu GPA",
          p: "Porque los créditos son el multiplicador. Una B en una asignatura de cuatro créditos cuesta más GPA que una B en una optativa de dos. El sistema está diseñado para reflejar cuánto tiempo ocupa cada asignatura.",
        },
        {
          h: "Cuatro escalas habituales",
          p: "La escala 4,0 estándar, donde la A+ suele seguir siendo 4,0. La 4,3, donde la A+ vale 4,3. La 5,0 ponderada de muchos institutos, con puntos extra para cursos avanzados. Y los sistemas solo de porcentaje, donde el GPA se deriva por bandas.",
        },
        {
          h: "Ponderado frente a sin ponderar",
          p: "El GPA sin ponderar trata todas las asignaturas igual y no supera 4,0. El ponderado añade puntos por dificultad y puede llegar a 5,0. Muchas universidades recalculan un GPA sin ponderar a partir del expediente.",
        },
      ],
      faqs: [
        {
          q: "¿Un 3,5 de GPA es bueno?",
          a: "Es una media de B+ sólida y supera el umbral habitual de muchas becas. Si es «bueno» depende de tu centro y tus objetivos, no solo del número.",
        },
        {
          q: "¿Cuánto puede cambiar mi GPA acumulado en un semestre?",
          a: "Cada vez menos a medida que acumulas créditos. Con 60 créditos, un periodo de 15 solo representa un quinto del peso.",
        },
      ],
    },
    {
      slug: "what-grade-do-i-need-on-my-final",
      title: "¿Qué nota necesito en mi examen final?",
      blurb: "La fórmula exacta, con tres objetivos reales y qué hacer cuando el número es imposible.",
      minutes: 5,
      description:
        "La fórmula para saber qué nota necesitas en el examen final, tres ejemplos resueltos y cómo interpretar un resultado por encima de 100% o por debajo de cero.",
      body: [
        {
          h: "La fórmula",
          p: "Nota necesaria = (Nota global deseada − Nota actual × (1 − peso del examen)) ÷ peso del examen. El peso se usa en decimal: 30% es 0,30. La primera parte calcula los puntos que ya tienes; la división convierte la diferencia restante en una nota sobre el examen.",
        },
        {
          h: "Tres ejemplos",
          p: "Con 85% actual, examen del 30% y objetivo 87%, necesitas (87 − 59,5) ÷ 0,30 = 91,7%. El mismo estudiante con objetivo 90% necesita 101,7%: imposible. Con un examen del 50%, el objetivo de 90% pide (90 − 42,5) ÷ 0,50 = 95%, difícil pero posible.",
        },
        {
          h: "Cómo interpretar el resultado",
          p: "Por encima de 100% el objetivo no se alcanza solo con el examen. Cero o menos significa que la nota ya está asegurada. Entre 90 y 100 exige un examen excelente: comprueba si hay crédito extra o sustitución de nota.",
        },
        {
          h: "Antes de alarmarte",
          p: "Comprueba tres cosas: si tu nota es por puntos o ponderada, si el programa elimina la nota más baja y si tu centro redondea hacia arriba. Cada una puede cambiar varios puntos la nota necesaria.",
        },
      ],
      faqs: [
        {
          q: "¿Vale la pena estudiar si solo necesito un 40%?",
          a: "Sí: un requisito bajo supone mantener la nota en el resto de categorías, y el examen final suele contener materia que vuelve en el curso siguiente.",
        },
        {
          q: "¿Funciona si el examen vale el 100%?",
          a: "Sí. Con un examen del 100%, la nota necesaria es exactamente tu objetivo.",
        },
      ],
    },
    {
      slug: "attendance-and-your-grade",
      title: "Cómo la asistencia afecta a tu nota",
      blurb: "Cómo se calcula el porcentaje de asistencia, cuántas clases puedes faltar y por qué cada centro lo regula distinto.",
      minutes: 4,
      description:
        "Cómo se calculan los porcentajes de asistencia, cómo saber cuántas clases puedes faltar todavía y por qué las normas cambian entre centros.",
      body: [
        {
          h: "La relación básica",
          p: "El porcentaje de asistencia es clases asistidas dividido entre clases impartidas, multiplicado por 100. Treinta y cuatro de cuarenta son 85%. Cada clase a la que asistes suma al numerador y al denominador; cada falta solo al denominador.",
        },
        {
          h: "Calcular tu margen",
          p: "Si tu centro exige un 90%, puedes faltar hasta el 10% de las clases impartidas. Con 40 clases son cuatro faltas, redondeando hacia abajo. Si ya llevas seis, estás dos por encima del límite.",
        },
        {
          h: "Las normas varían",
          p: "Algunos centros cuentan solo faltas sin justificar, otros los retrasos como fracción de falta y otros exigen asistencia para presentarse al examen. Ninguna regla es universal: la calculadora hace aritmética con tus números, no aplica la política de tu centro.",
        },
      ],
      faqs: [
        {
          q: "¿Una falta arruina mi asistencia?",
          a: "Al principio sí en proporción: una falta en diez clases es un 10%. Más adelante, una falta en cien clases es un 1%.",
        },
        {
          q: "¿Puedo recuperar una falta?",
          a: "Algunos centros permiten recuperar sesiones o justificar la ausencia con documentos. Pregunta antes de la fecha límite.",
        },
      ],
    },
  ],
  about: {
    title: "Sobre StudentTools",
    description:
      "StudentTools crea calculadoras gratuitas y exactas de notas, GPA y estudio para estudiantes de secundaria, bachillerato y universidad, sin cuentas ni recogida de datos personales.",
    h1: "Para que una duda sobre notas tarde diez segundos, no diez minutos",
    lede: "StudentTools es un conjunto independiente de calculadoras escolares. Cada herramienta responde una pregunta con precisión, muestra la fórmula que ha usado y no pide nada a cambio.",
    body: [
      {
        h: "Qué hacemos",
        p: "Creamos calculadoras para las preguntas que los estudiantes hacen de verdad: qué necesito en el final, cuál es mi nota ahora, qué hará este semestre con mi GPA, cuántas clases puedo faltar y cómo organizar la semana antes de un examen.",
      },
      {
        h: "Para quién es",
        p: "Estudiantes de secundaria, bachillerato y universidad, y también las familias, profesores particulares y docentes que les ayudan. Usamos lenguaje claro, funciona en cualquier móvil y no damos por hecho un único sistema de calificación.",
      },
      {
        h: "Cómo calculamos",
        p: "Cada resultado sale de una fórmula estándar publicada en la misma página: las notas ponderadas usan Σ(peso × nota) ÷ 100, el GPA usa Σ(puntos × créditos) ÷ Σ créditos y la nota final usa la fórmula del examen ponderado. Si un objetivo es imposible, lo decimos.",
      },
      {
        h: "Sin cuenta y sin recogida de datos",
        p: "No hay nada que registrar. Las notas que escribes nunca se nos envían: se procesan en tu dispositivo. Las herramientas guardadas, los resultados recientes, los planes y las cuentas atrás se guardan en tu navegador.",
      },
      {
        h: "Cómo se financia el sitio",
        p: "StudentTools se financia con publicidad. Los anuncios solo aparecen en posiciones fijas entre secciones de contenido —nunca junto a un campo, un botón Calcular o un resultado— y solo si aceptas las cookies publicitarias. Si las rechazas, todas las calculadoras funcionan igual.",
      },
    ],
  },
  contact: {
    title: "Contacto — StudentTools",
    description:
      "Contacta con StudentTools para dudas, correcciones, comentarios sobre traducciones o propuestas de colaboración. Leemos todos los mensajes.",
    h1: "Contacto",
    lede: "Dudas, correcciones, comentarios sobre traducciones o una herramienta que te gustaría tener: escríbenos. Leemos todo.",
    body: [
      {
        h: "Qué incluir",
        p: "Para una duda de cálculo, dinos la herramienta, los números que introdujiste y el resultado que esperabas. No envíes capturas de la plataforma de tu centro con tu nombre, expediente o notas visibles: no las necesitamos.",
      },
      {
        h: "En qué podemos ayudar",
        p: "Cómo funciona una fórmula, por qué un resultado difiere del de tu centro, un problema de accesibilidad, una traducción que suena rara o una idea para una nueva calculadora. No podemos acceder a los sistemas de tu centro ni cambiar tus notas.",
      },
    ],
  },
  faqs: {
    title: "Preguntas frecuentes",
    description:
      "Respuestas sobre las calculadoras de StudentTools, las escalas de GPA, la precisión, la privacidad, la publicidad y los idiomas.",
    h1: "Preguntas frecuentes",
    lede: "Las preguntas más habituales, agrupadas para que encuentres la tuya rápido.",
    groups: [
      {
        title: "Usar las calculadoras",
        items: [
          { q: "¿Son gratis?", a: "Sí. Las dieciséis herramientas son gratuitas y sin límite de uso. Sin cuenta, sin correo y sin registro." },
          { q: "¿Tengo que instalar algo?", a: "No. Todo funciona en el navegador, también en el móvil. Algunas herramientas guardan tus datos en el dispositivo." },
          { q: "¿Qué precisión tienen?", a: "Cada herramienta aplica una fórmula publicada a los números que introduces, sin redondear hasta el resultado final." },
          { q: "¿Puedo imprimir o copiar un resultado?", a: "Sí. Cada calculadora tiene botones de copiar e imprimir, y la versión impresa omite navegación y publicidad." },
        ],
      },
      {
        title: "Notas y GPA",
        items: [
          { q: "¿Por qué mi GPA no coincide?", a: "Las reglas son locales: escalas de 4,0 a 5,0, puntos extra para cursos avanzados y redondeos distintos. Edita los puntos en la herramienta para ajustarlos a tu centro." },
          { q: "¿GPA ponderado o sin ponderar?", a: "El sin ponderar trata todas las asignaturas igual y llega a 4,0. El ponderado da puntos extra por dificultad y puede superar 4,0." },
          { q: "Mi nota necesaria pasa de 100%, ¿y ahora?", a: "Ese objetivo no se alcanza solo con el examen. Apunta a la nota máxima posible, pregunta por crédito extra o mejora otra categoría." },
        ],
      },
      {
        title: "Privacidad",
        items: [
          { q: "¿Guardan mis notas?", a: "No. Los cálculos ocurren en tu dispositivo. Solo se guardan en tu navegador los favoritos, resultados recientes, tareas y cuentas atrás." },
          { q: "¿Necesito una cuenta?", a: "No, y no es posible crear una. StudentTools no tiene inicio de sesión ni expedientes." },
          { q: "¿Hay anuncios?", a: "El sitio se financia con publicidad, mostrada solo en posiciones fijas entre secciones y solo si aceptas las cookies publicitarias." },
        ],
      },
    ],
  },
  privacy: {
    title: "Política de privacidad",
    description:
      "Cómo trata StudentTools los datos: los cálculos se hacen en tu navegador, sin cuentas, sin expedientes y con almacenamiento local que tú controlas.",
    h1: "Política de privacidad",
    lede: "En resumen: tus notas se quedan en tu dispositivo. No tenemos cuentas, no recogemos expedientes y no vendemos datos.",
    updated: "5 de diciembre de 2026",
    body: [
      {
        h: "Qué cubre esta política",
        p: "Explica qué ocurre con la información cuando usas StudentTools: las calculadoras, las herramientas de estudio y las guías de este sitio.",
      },
      {
        h: "Los números que escribes",
        p: "Todos los cálculos se ejecutan en tu navegador con JavaScript. Notas, puntos, créditos, fechas de examen y planes de estudio nunca se transmiten a nuestros servidores ni se guardan en una base de datos.",
      },
      {
        h: "Qué se guarda en tu dispositivo",
        p: "Para que las herramientas sean cómodas, guardamos en el almacenamiento local del navegador tus herramientas favoritas, el último resultado de cada calculadora, tus tareas, tus cuentas atrás y la escala de notas que edites. Puedes borrarlo cuando quieras desde el navegador.",
      },
      {
        h: "Registros técnicos",
        p: "Como cualquier sitio web, el proveedor de alojamiento procesa información técnica estándar al servir una página: dirección IP, tipo de navegador, página solicitada y hora. Se usa para entregar el sitio, mantenerlo seguro y diagnosticar fallos.",
      },
      {
        h: "Publicidad y cookies",
        p: "Si la publicidad está activa y aceptas las cookies publicitarias, Google AdSense puede usar cookies o identificadores para seleccionar y medir anuncios. Si las rechazas, no se instalan cookies publicitarias y todas las calculadoras siguen funcionando.",
      },
      {
        h: "Privacidad de menores",
        p: "StudentTools es una herramienta de uso general que no recoge información personal de nadie, tampoco de menores. No hay cuentas ni se pide edad o identidad en ninguna parte del sitio.",
      },
    ],
  },
  terms: {
    title: "Términos del servicio",
    description:
      "Condiciones de uso de StudentTools: una calculadora educativa, tal cual, sin vinculación con ningún centro ni organismo oficial.",
    h1: "Términos del servicio",
    lede: "Condiciones claras para una herramienta gratuita. Úsala para aprender y planificar; para lo oficial, consulta las normas de tu centro.",
    updated: "5 de diciembre de 2026",
    body: [
      {
        h: "Uso del sitio",
        p: "StudentTools es un sitio educativo gratuito. Al usarlo aceptas estas condiciones. No hay cuenta ni pago.",
      },
      {
        h: "Finalidad educativa",
        p: "Las calculadoras aplican fórmulas matemáticas estándar a los números que introduces. Son una ayuda de estudio, no un registro oficial. Tu centro o la administración educativa es la única autoridad sobre tus notas.",
      },
      {
        h: "Exactitud y supuestos",
        p: "Procuramos una aritmética correcta y mostramos la fórmula en cada página. Los resultados dependen de tus números y de las reglas de calificación que elijas: cada centro pondera, redondea y trata las asignaturas repetidas de forma distinta.",
      },
      {
        h: "Sin vinculación institucional",
        p: "StudentTools es independiente. No estamos afiliados ni respaldados por ningún centro, universidad u organismo educativo.",
      },
      {
        h: "Disponibilidad y responsabilidad",
        p: "El sitio se ofrece tal cual, sin garantías. No garantizamos disponibilidad ininterrumpida y no respondemos de decisiones tomadas a partir de un cálculo: confirma siempre los resultados importantes con tu centro.",
      },
    ],
  },
  cookies: {
    title: "Política de cookies",
    description:
      "Qué cookies y almacenamiento local usa StudentTools, qué hacen las cookies publicitarias y cómo controlarlas.",
    h1: "Política de cookies",
    lede: "StudentTools usa almacenamiento local para recordar tus herramientas y planes. Las cookies publicitarias solo se usan con tu consentimiento.",
    updated: "5 de diciembre de 2026",
    body: [
      {
        h: "Almacenamiento necesario",
        p: "Guardamos en el navegador tus herramientas favoritas, el último resultado de cada calculadora, tus tareas, tus cuentas atrás, tu escala de notas y tu elección de cookies. No se usa para seguimiento y nunca sale de tu dispositivo.",
      },
      {
        h: "El almacenamiento local no es una cookie",
        p: "El almacenamiento local guarda datos en tu navegador y no se envía con cada petición como una cookie. Solo este sitio puede leerlo, en este dispositivo.",
      },
      {
        h: "Cookies publicitarias",
        p: "Si la publicidad está activa y aceptas, Google AdSense puede instalar cookies o leer identificadores para seleccionar, limitar y medir anuncios. Esas cookies las instala Google y se rigen por sus políticas. Si rechazas, no se instalan y no se muestran anuncios.",
      },
      {
        h: "Tu consentimiento",
        p: "El aviso aparece en tu primera visita. Aceptar activa las cookies publicitarias; rechazar las mantiene desactivadas. Tu elección se guarda localmente y puedes cambiarla desde el enlace de configuración de cookies del pie de página.",
      },
      {
        h: "Gestionar cookies",
        p: "Puedes borrar o bloquear cookies y datos del sitio en tu navegador. Si bloqueas todo el almacenamiento, el planificador y las cuentas atrás no recordarán nada, pero las calculadoras seguirán funcionando.",
      },
    ],
  },
};

const de = {
  guides: [
    {
      slug: "how-weighted-grades-work",
      title: "Wie gewichtete Noten wirklich funktionieren",
      blurb: "Warum 95% bei Hausaufgaben weniger zählen können als 78% in einem Test — und wie du siehst, welche Kategorie deine Note drückt.",
      minutes: 5,
      description:
        "Gewichtete Noten verständlich erklärt: wie Kategoriegewichtungen mehrere Ergebnisse zu einer Kursnote machen, mit Rechenbeispiel und typischen Fehlern.",
      body: [
        {
          h: "Eine Note, mehrere Gewichte",
          p: "Die meisten Kurse mitteln nicht alle Ergebnisse gleich. Der Lehrplan teilt die Note in Kategorien — Hausaufgaben, Tests, Prüfungen — und gibt jeder ein Gewicht. Deine Note ist die Summe der Kategorie-Durchschnitte mal Gewicht. Eine Kategorie mit 40% entscheidet doppelt so stark wie eine mit 20%.",
        },
        {
          h: "Ein Rechenbeispiel",
          p: "Hausaufgaben 20% bei 95 bringen 19 Punkte. Tests 20% bei 88 bringen 17,6. Prüfungen 35% bei 78 bringen 27,3. Finale 25% bei 90 bringen 22,5. Zusammen 86,4%. Die Prüfungen — deine schwächste Kategorie — brachten mehr als die starken Hausaufgaben, weil sie schwerer wiegen.",
        },
        {
          h: "Wo Punkte verloren gehen",
          p: "Zwei Fehler sind häufig: Prozentwerte gleich mitteln, obwohl ein 100%-Test und eine 60%-Prüfung nicht gleich zählen, und eine Kategorie vergessen. Ergeben deine Gewichte 85%, entscheidet die fehlende 15% wahrscheinlich am Ende.",
        },
        {
          h: "Gewichte für deine Planung nutzen",
          p: "Vergleiche Gewicht und Durchschnitt jeder Kategorie. Eine Kategorie mit hohem Gewicht und niedrigem Schnitt bringt pro Stunde Arbeit die meisten Punkte. Eine Kategorie mit 5% bewegt deine Note kaum.",
        },
      ],
      faqs: [
        {
          q: "Was bedeuten «mögliche Punkte» in einem gewichteten Kurs?",
          a: "Innerhalb einer Kategorie ist der Schnitt meist erreichte ÷ mögliche Punkte. Dieser Schnitt wird mit dem Kategoriegewicht multipliziert.",
        },
        {
          q: "Was, wenn die Gewichte über 100% ergeben?",
          a: "Das kann bei Zusatzleistungen passieren. Steht es im Lehrplan, rechne es mit; sonst frag deine Lehrkraft.",
        },
      ],
    },
    {
      slug: "how-gpa-is-calculated",
      title: "Wie der GPA berechnet wird (und warum Schulen sich unterscheiden)",
      blurb: "Credits, Notenpunkte, gewichteter und ungewichteter GPA und die vier häufigsten Skalen.",
      minutes: 6,
      description:
        "Wie ein Notendurchschnitt aus Credits und Notenpunkten entsteht, warum Schulen unterschiedliche Skalen nutzen und wie sich gewichteter und ungewichteter GPA unterscheiden.",
      body: [
        {
          h: "Notenpunkte × Credits",
          p: "Jede Note entspricht Punkten: meist A = 4,0, B = 3,0, C = 2,0, D = 1,0 und F = 0, mit Zwischenwerten für Plus und Minus. Punkte mal Credits ergeben Qualitätspunkte. Der GPA ist die Summe der Qualitätspunkte geteilt durch alle Credits.",
        },
        {
          h: "Warum schwere Kurse stärker zählen",
          p: "Weil Credits der Multiplikator sind. Ein B in einem Vier-Credit-Kurs kostet mehr GPA als ein B in einem Zwei-Credit-Wahlfach. Das System soll widerspiegeln, wie viel Zeit ein Kurs beansprucht.",
        },
        {
          h: "Vier Skalen",
          p: "Die 4,0-Standardskala, auf der A+ oft 4,0 bleibt. Die 4,3-Skala mit 4,3 für A+. Die gewichtete 5,0-Skala vieler High Schools mit Zusatzpunkten für Leistungskurse. Und reine Prozentsysteme, in denen der GPA aus Bändern abgeleitet wird.",
        },
        {
          h: "Gewichtet und ungewichtet",
          p: "Ein ungewichteter GPA behandelt alle Kurse gleich und endet bei 4,0. Ein gewichteter gibt Zusatzpunkte für schwere Kurse und kann 5,0 erreichen. Hochschulen rechnen oft einen ungewichteten GPA neu.",
        },
      ],
      faqs: [
        {
          q: "Ist ein GPA von 3,5 gut?",
          a: "Es ist ein solider B+-Schnitt und liegt über der Schwelle vieler Stipendien. Ob er «gut» ist, hängt von Schule und Zielen ab.",
        },
        {
          q: "Wie stark verändert ein Semester den kumulierten GPA?",
          a: "Umso weniger, je mehr Credits du hast. Bei 60 Credits macht ein 15-Credit-Semester nur ein Fünftel des Gewichts aus.",
        },
      ],
    },
    {
      slug: "what-grade-do-i-need-on-my-final",
      title: "Welche Note brauche ich in der Abschlussprüfung?",
      blurb: "Die genaue Formel, mit drei realistischen Zielen — und was du tust, wenn die Zahl unmöglich ist.",
      minutes: 5,
      description:
        "Die Formel für die nötige Note in der Abschlussprüfung, drei Rechenbeispiele und wie du Ergebnisse über 100% oder unter null liest.",
      body: [
        {
          h: "Die Formel",
          p: "Nötige Note = (Wunsch-Gesamtnote − aktuelle Note × (1 − Prüfungsgewicht)) ÷ Prüfungsgewicht. Das Gewicht als Dezimalzahl: 30% = 0,30. Der erste Teil berechnet deine vorhandenen Punkte, die Division macht aus der Lücke eine Prüfungsnote.",
        },
        {
          h: "Drei Beispiele",
          p: "85% aktuell, Prüfung 30%, Ziel 87%: (87 − 59,5) ÷ 0,30 = 91,7%. Beim Ziel 90% wären es 101,7% — unmöglich. Bei einer 50%-Prüfung verlangt das 90%-Ziel (90 − 42,5) ÷ 0,50 = 95%, schwer aber machbar.",
        },
        {
          h: "Das Ergebnis lesen",
          p: "Über 100% heißt: allein mit der Prüfung ist das Ziel nicht erreichbar. Null oder darunter heißt: die Note ist sicher. Werte zwischen 90 und 100 verlangen eine sehr gute Arbeit — prüfe Zusatzleistungen.",
        },
        {
          h: "Bevor du in Panik gerätst",
          p: "Prüfe drei Dinge: ob deine Note punkt- oder gewichtsbasiert ist, ob der Lehrplan die schlechteste Note streicht und ob gerundet wird. Jedes kann die nötige Note um mehrere Punkte verändern.",
        },
      ],
      faqs: [
        {
          q: "Lohnt sich Lernen, wenn ich nur 40% brauche?",
          a: "Ja. Ein niedriger Wert setzt voraus, dass alle anderen Kategorien bleiben, und Prüfungsstoff kommt oft im nächsten Kurs wieder.",
        },
        {
          q: "Gilt die Formel, wenn die Prüfung 100% zählt?",
          a: "Ja. Bei einer 100%-Prüfung entspricht die nötige Note genau deinem Ziel.",
        },
      ],
    },
    {
      slug: "attendance-and-your-grade",
      title: "Wie sich Anwesenheit auf deine Note auswirkt",
      blurb: "Wie Anwesenheitsquoten berechnet werden, wie oft du fehlen darfst und warum Regeln je nach Schule variieren.",
      minutes: 4,
      description:
        "Wie Anwesenheitsquoten berechnet werden, wie du deine erlaubten Fehlstunden bestimmst und warum Schulen unterschiedliche Regeln haben.",
      body: [
        {
          h: "Das Grundverhältnis",
          p: "Anwesenheit ist besuchte geteilt durch stattgefundene Stunden, mal 100. 34 von 40 sind 85%. Jede besuchte Stunde erhöht Zähler und Nenner, jede Fehlstunde nur den Nenner.",
        },
        {
          h: "Den Spielraum berechnen",
          p: "Bei 90% Pflicht darfst du bis zu 10% der Stunden fehlen. Bei 40 Stunden sind das vier, abgerundet. Hast du schon sechs, liegst du zwei über der Grenze.",
        },
        {
          h: "Regeln unterscheiden sich",
          p: "Manche Schulen zählen nur unentschuldigte Fehlzeiten, andere Verspätungen anteilig, manche verlangen Anwesenheit für die Prüfungsteilnahme. Keine Regel ist allgemein gültig.",
        },
      ],
      faqs: [
        {
          q: "Ruiniert eine Fehlstunde meine Anwesenheit?",
          a: "Am Anfang anteilig ja: eine von zehn Stunden sind 10%. Später sind eine von hundert Stunden 1%.",
        },
        {
          q: "Kann ich eine Fehlstunde nachholen?",
          a: "Manche Schulen erlauben Ersatzsitzungen oder entschuldigte Abwesenheiten mit Nachweis. Frag vor der Frist.",
        },
      ],
    },
  ],
  about: {
    title: "Über StudentTools",
    description:
      "StudentTools baut kostenlose, genaue Noten-, GPA- und Lernrechner für Mittelstufe, Oberstufe und Studium — ohne Konto und ohne Sammlung persönlicher Daten.",
    h1: "Damit eine Notenfrage zehn Sekunden dauert, nicht zehn Minuten",
    lede: "StudentTools ist eine kleine, unabhängige Sammlung von Schulrechnern. Jedes Werkzeug beantwortet eine Frage präzise, zeigt seine Formel und verlangt nichts.",
    body: [
      {
        h: "Was wir machen",
        p: "Wir bauen Rechner für die Fragen, die Lernende wirklich stellen: Was brauche ich in der Abschlussprüfung, wie stehe ich gerade, was macht dieses Semester mit meinem GPA, wie oft darf ich fehlen und wie plane ich die Woche vor einer Prüfung?",
      },
      {
        h: "Für wen es ist",
        p: "Mittelstufe, Oberstufe und Studium — und Eltern, Nachhilfelehrkräfte und Lehrpersonen, die sie unterstützen. Klare Sprache, funktioniert auf jedem Handy, ohne ein einziges Notensystem vorauszusetzen.",
      },
      {
        h: "Wie wir rechnen",
        p: "Jedes Ergebnis stammt aus einer Standardformel, die auf der Seite steht: gewichtete Noten mit Σ(Gewicht × Note) ÷ 100, GPA mit Σ(Punkte × Credits) ÷ Credits, die Endnote mit der Prüfungsformel. Ist ein Ziel unmöglich, sagen wir es.",
      },
      {
        h: "Kein Konto, keine Datensammlung",
        p: "Es gibt nichts anzumelden. Eingegebene Noten werden nie an uns gesendet, sondern auf deinem Gerät verarbeitet. Favoriten, letzte Ergebnisse, Lernpläne und Countdowns liegen in deinem Browser.",
      },
      {
        h: "Wie sich die Seite finanziert",
        p: "StudentTools wird durch Werbung finanziert. Anzeigen erscheinen nur an festen Positionen zwischen Inhaltsabschnitten — nie neben Eingabefeldern, Berechnen-Buttons oder Ergebnissen — und nur nach Zustimmung zu Werbe-Cookies.",
      },
    ],
  },
  contact: {
    title: "Kontakt — StudentTools",
    description:
      "Kontakt zu StudentTools bei Fragen, Korrekturen, Feedback zu Übersetzungen oder Kooperationsanfragen. Wir lesen jede Nachricht.",
    h1: "Kontakt",
    lede: "Fragen, Korrekturen, Feedback zu Übersetzungen oder ein Rechner, den du vermisst — schreib uns. Wir lesen alles.",
    body: [
      {
        h: "Was du mitschicken solltest",
        p: "Bei einer Rechenfrage: welcher Rechner, welche Zahlen du eingegeben hast und welches Ergebnis du erwartet hast. Bitte keine Screenshots deines Schulportals mit Name, Matrikelnummer oder Noten — die brauchen wir nicht.",
      },
      {
        h: "Womit wir helfen können",
        p: "Wie eine Formel funktioniert, warum ein Ergebnis vom Portal abweicht, ein Barrierefreiheitsproblem, eine unglückliche Übersetzung oder eine Idee für einen neuen Rechner. Auf Schulsysteme können wir nicht zugreifen.",
      },
    ],
  },
  faqs: {
    title: "Häufige Fragen",
    description:
      "Antworten zu den Rechnern von StudentTools, GPA-Skalen, Genauigkeit, Datenschutz, Werbung und Sprachen.",
    h1: "Häufige Fragen",
    lede: "Die häufigsten Fragen, gruppiert, damit du deine schnell findest.",
    groups: [
      {
        title: "Die Rechner nutzen",
        items: [
          { q: "Sind die Rechner kostenlos?", a: "Ja. Alle sechzehn Werkzeuge sind kostenlos und ohne Nutzungslimit. Kein Konto, keine E-Mail, keine Anmeldung." },
          { q: "Muss ich etwas installieren?", a: "Nein. Alles läuft im Browser, auch am Handy. Einige Werkzeuge speichern deine Daten lokal." },
          { q: "Wie genau sind die Ergebnisse?", a: "Jeder Rechner wendet eine veröffentlichte Formel auf deine Eingaben an, ohne Rundung bis zur Anzeige." },
          { q: "Kann ich Ergebnisse drucken?", a: "Ja. Unter jedem Ergebnis gibt es Kopieren und Drucken; die Druckversion lässt Navigation und Werbung weg." },
        ],
      },
      {
        title: "Noten und GPA",
        items: [
          { q: "Warum weicht mein GPA ab?", a: "Regeln sind lokal: Skalen von 4,0 bis 5,0, Zusatzpunkte für Leistungskurse, unterschiedliche Rundung. Passe die Punkte im Rechner an deine Schule an." },
          { q: "Gewichtet oder ungewichtet?", a: "Ungewichtet behandelt alle Kurse gleich und endet bei 4,0. Gewichtet gibt Zusatzpunkte und kann 4,0 überschreiten." },
          { q: "Meine nötige Note liegt über 100%?", a: "Dieses Ziel ist mit der Prüfung allein nicht erreichbar. Strebe das Maximum an, frag nach Zusatzleistungen oder verbessere eine andere Kategorie." },
        ],
      },
      {
        title: "Datenschutz",
        items: [
          { q: "Werden meine Noten gespeichert?", a: "Nein. Die Berechnung läuft auf deinem Gerät. Nur Favoriten, letzte Ergebnisse, Aufgaben und Countdowns liegen im Browser." },
          { q: "Brauche ich ein Konto?", a: "Nein, und man kann keines anlegen. StudentTools hat keine Anmeldung und keine Schülerdatenbank." },
          { q: "Gibt es Werbung?", a: "Die Seite finanziert sich durch Werbung an festen Positionen zwischen Abschnitten — und nur nach Zustimmung zu Werbe-Cookies." },
        ],
      },
    ],
  },
  privacy: {
    title: "Datenschutzerklärung",
    description:
      "Wie StudentTools mit Daten umgeht: Berechnungen im Browser, keine Konten, keine Schülerdaten, lokale Speicherung unter deiner Kontrolle.",
    h1: "Datenschutzerklärung",
    lede: "Kurz gesagt: Deine Noten bleiben auf deinem Gerät. Es gibt keine Konten, wir sammeln keine Schülerdaten und verkaufen keine Daten.",
    updated: "5. Dezember 2026",
    body: [
      {
        h: "Was diese Erklärung abdeckt",
        p: "Sie erklärt, was mit Informationen passiert, wenn du StudentTools nutzt: die Rechner, die Lernwerkzeuge und die Ratgeber dieser Website.",
      },
      {
        h: "Die Zahlen, die du eingibst",
        p: "Alle Berechnungen laufen in deinem Browser mit JavaScript. Noten, Punkte, Credits, Prüfungstermine und Lernpläne werden nie an unsere Server übertragen oder in einer Datenbank gespeichert.",
      },
      {
        h: "Was auf deinem Gerät gespeichert wird",
        p: "Im lokalen Speicher deines Browsers liegen deine Favoriten, das letzte Ergebnis je Rechner, deine Lernaufgaben, deine Countdowns und eine selbst bearbeitete Notenskala. Du kannst das jederzeit in den Browsereinstellungen löschen.",
      },
      {
        h: "Technische Protokolle",
        p: "Wie bei jeder Website verarbeitet unser Hoster technische Standardinformationen beim Abruf: IP-Adresse, Browsertyp, angeforderte Seite und Uhrzeit. Sie dienen Auslieferung, Sicherheit und Fehlersuche.",
      },
      {
        h: "Werbung und Cookies",
        p: "Ist Werbung aktiv und du stimmst Werbe-Cookies zu, kann Google AdSense Cookies oder Gerätekennungen nutzen, um Anzeigen auszuwählen und zu messen. Bei Ablehnung werden keine Werbe-Cookies gesetzt.",
      },
      {
        h: "Datenschutz für Kinder",
        p: "StudentTools ist ein Werkzeug für alle und erhebt von niemandem personenbezogene Daten, auch nicht von Kindern. Es gibt keine Konten und keine Altersabfrage.",
      },
    ],
  },
  terms: {
    title: "Nutzungsbedingungen",
    description:
      "Bedingungen für die Nutzung von StudentTools: ein Lernrechner, wie besehen, ohne Verbindung zu Schulen oder Prüfungsbehörden.",
    h1: "Nutzungsbedingungen",
    lede: "Klare Bedingungen für ein kostenloses Lernwerkzeug. Nutze es zum Lernen und Planen; für Offizielles gelten die Regeln deiner Schule.",
    updated: "5. Dezember 2026",
    body: [
      {
        h: "Nutzung der Seite",
        p: "StudentTools ist eine kostenlose Bildungswebsite. Mit der Nutzung akzeptierst du diese Bedingungen. Es gibt kein Konto und keine Gebühr.",
      },
      {
        h: "Nur für Bildungszwecke",
        p: "Die Rechner wenden Standardformeln auf deine Eingaben an. Sie sind eine Lernhilfe, kein offizieller Nachweis. Über Noten entscheidet allein deine Schule.",
      },
      {
        h: "Genauigkeit und Annahmen",
        p: "Wir achten auf korrekte Arithmetik und zeigen die Formel. Ergebnisse hängen von deinen Zahlen und den gewählten Regeln ab: Schulen gewichten, runden und behandeln Wiederholungen unterschiedlich.",
      },
      {
        h: "Keine Verbindung zu Schulen",
        p: "StudentTools ist unabhängig und weder mit einer Schule noch mit einer Prüfungsbehörde verbunden oder von ihr beauftragt.",
      },
      {
        h: "Verfügbarkeit und Haftung",
        p: "Die Seite wird ohne Gewähr bereitgestellt. Wir garantieren keine ununterbrochene Verfügbarkeit und haften nicht für Entscheidungen auf Basis einer Berechnung.",
      },
    ],
  },
  cookies: {
    title: "Cookie-Richtlinie",
    description:
      "Welche Cookies und welchen lokalen Speicher StudentTools nutzt, was Werbe-Cookies tun und wie du sie kontrollierst.",
    h1: "Cookie-Richtlinie",
    lede: "StudentTools nutzt lokalen Speicher, um deine Werkzeuge und Pläne zu merken. Werbe-Cookies nur mit deiner Zustimmung.",
    updated: "5. Dezember 2026",
    body: [
      {
        h: "Notwendige Speicherung",
        p: "Im Browser gespeichert werden deine Favoriten, das letzte Ergebnis je Rechner, Lernaufgaben, Countdowns, deine Notenskala und deine Cookie-Entscheidung. Das dient nicht dem Tracking.",
      },
      {
        h: "Lokaler Speicher ist kein Cookie",
        p: "Lokaler Speicher bleibt im Browser und wird nicht mit jeder Anfrage gesendet. Nur diese Seite kann ihn auf diesem Gerät lesen.",
      },
      {
        h: "Werbe-Cookies",
        p: "Ist Werbung aktiv und du stimmst zu, kann Google AdSense Cookies setzen oder Gerätekennungen lesen, um Anzeigen auszuwählen und zu messen. Diese Cookies setzt Google nach eigenen Richtlinien.",
      },
      {
        h: "Deine Zustimmung",
        p: "Der Hinweis erscheint beim ersten Besuch. Zustimmen aktiviert Werbe-Cookies, Ablehnen lässt sie aus. Deine Wahl wird lokal gespeichert und ist über den Link in der Fußzeile änderbar.",
      },
      {
        h: "Cookies verwalten",
        p: "Du kannst Cookies und Website-Daten in den Browsereinstellungen löschen oder blockieren. Ohne Speicher merken sich Planer und Countdowns nichts, die Rechner funktionieren weiterhin.",
      },
    ],
  },
};

const fr = {
  guides: [
    {
      slug: "how-weighted-grades-work",
      title: "Comment fonctionnent vraiment les notes pondérées",
      blurb: "Pourquoi un 95% en devoirs peut compter moins qu'un 78% en contrôle — et comment repérer la catégorie qui tire votre note vers le bas.",
      minutes: 5,
      description:
        "Les notes pondérées expliquées clairement : comment les poids de chaque catégorie forment une note de cours, avec un exemple détaillé et les erreurs fréquentes.",
      body: [
        {
          h: "Une note, plusieurs poids",
          p: "La plupart des cours ne moyennent pas tous les résultats également. Le programme divise la note en catégories — devoirs, contrôles, examens — et donne un poids à chacune. Votre note est la somme des moyennes de catégorie multipliées par leur poids. Une catégorie à 40% décide deux fois plus qu'une à 20%.",
        },
        {
          h: "Un exemple détaillé",
          p: "Devoirs 20% à 95 apportent 19 points. Contrôles 20% à 88 apportent 17,6. Examens 35% à 78 apportent 27,3. Final 25% à 90 apportent 22,5. Total : 86,4%. Les examens, votre catégorie la plus faible, ont apporté plus que les devoirs excellents, car ils pèsent davantage.",
        },
        {
          h: "Où l'on perd des points",
          p: "Deux erreurs fréquentes : moyenner les pourcentages comme si tout comptait pareil, et oublier une catégorie. Si vos poids totalisent 85%, les 15% manquants décideront probablement votre note finale.",
        },
        {
          h: "Utiliser les poids pour décider où travailler",
          p: "Comparez le poids de chaque catégorie à votre moyenne. Une catégorie à fort poids et faible moyenne rapporte le plus par heure de travail. Une catégorie à 5% ne changera presque rien.",
        },
      ],
      faqs: [
        {
          q: "Que signifient « points possibles » dans un cours pondéré ?",
          a: "Dans une catégorie, la moyenne est points obtenus ÷ points possibles. C'est cette moyenne qui est multipliée par le poids.",
        },
        {
          q: "Et si les poids dépassent 100% ?",
          a: "Cela arrive avec des points bonus. Si le programme le prévoit, incluez-le ; sinon demandez à l'enseignant.",
        },
      ],
    },
    {
      slug: "how-gpa-is-calculated",
      title: "Comment le GPA est calculé (et pourquoi les écoles diffèrent)",
      blurb: "Crédits, points de note, GPA pondéré ou non, et les quatre barèmes les plus courants.",
      minutes: 6,
      description:
        "Comment une moyenne pondérée est calculée à partir des crédits et des points de note, pourquoi les établissements utilisent des barèmes différents et ce qui distingue GPA pondéré et non pondéré.",
      body: [
        {
          h: "Points de note × crédits",
          p: "Chaque lettre correspond à des points : souvent A = 4,0, B = 3,0, C = 2,0, D = 1,0 et F = 0, avec des valeurs intermédiaires pour les + et −. Les points multipliés par les crédits donnent les points de qualité. Le GPA est leur somme divisée par le total des crédits.",
        },
        {
          h: "Pourquoi un cours lourd pèse plus",
          p: "Parce que les crédits sont le multiplicateur. Un B dans un cours de quatre crédits coûte plus de GPA qu'un B dans une option de deux crédits. Le système reflète le temps que prend chaque cours.",
        },
        {
          h: "Quatre barèmes courants",
          p: "Le 4,0 standard, où A+ reste souvent 4,0. Le 4,3, où A+ vaut 4,3. Le 5,0 pondéré de nombreux lycées, avec des points bonus pour les cours avancés. Et les systèmes en pourcentage seul, où le GPA se déduit par tranches.",
        },
        {
          h: "Pondéré ou non pondéré",
          p: "Un GPA non pondéré traite tous les cours de la même façon et plafonne à 4,0. Un GPA pondéré ajoute des points pour la difficulté et peut atteindre 5,0. Les universités recalculent souvent un GPA non pondéré.",
        },
      ],
      faqs: [
        {
          q: "Un GPA de 3,5 est-il bon ?",
          a: "C'est une moyenne de B+ solide, au-dessus du seuil de nombreuses bourses. Sa valeur dépend aussi de votre établissement et de vos objectifs.",
        },
        {
          q: "Combien un semestre peut-il changer mon GPA cumulé ?",
          a: "De moins en moins à mesure que les crédits s'accumulent. Avec 60 crédits, une période de 15 ne représente qu'un cinquième du poids.",
        },
      ],
    },
    {
      slug: "what-grade-do-i-need-on-my-final",
      title: "Quelle note me faut-il à l'examen final ?",
      blurb: "La formule exacte, appliquée à trois objectifs réels — et que faire quand le chiffre est impossible.",
      minutes: 5,
      description:
        "La formule pour connaître la note nécessaire à l'examen final, trois exemples détaillés et comment lire un résultat supérieur à 100% ou inférieur à zéro.",
      body: [
        {
          h: "La formule",
          p: "Note nécessaire = (Moyenne visée − Note actuelle × (1 − poids de l'examen)) ÷ poids de l'examen. Le poids s'utilise en décimal : 30% = 0,30. La première partie calcule les points déjà acquis ; la division transforme l'écart restant en note d'examen.",
        },
        {
          h: "Trois exemples",
          p: "85% actuel, examen à 30%, objectif 87% : (87 − 59,5) ÷ 0,30 = 91,7%. Le même élève visant 90% aurait besoin de 101,7% : impossible. Avec un examen à 50%, l'objectif de 90% demande (90 − 42,5) ÷ 0,50 = 95%, difficile mais atteignable.",
        },
        {
          h: "Lire le résultat",
          p: "Au-delà de 100%, l'objectif n'est pas atteignable par l'examen seul. Zéro ou moins signifie que la note est déjà acquise. Entre 90 et 100, il faut une copie excellente : vérifiez les points bonus.",
        },
        {
          h: "Avant de paniquer",
          p: "Vérifiez trois choses : si votre note est en points ou pondérée, si le programme supprime la plus basse note, et si l'établissement arrondit vers le haut. Chacune peut changer la note nécessaire de plusieurs points.",
        },
      ],
      faqs: [
        {
          q: "Faut-il réviser s'il ne me faut que 40% ?",
          a: "Oui : un seuil bas suppose que toutes les autres catégories restent stables, et le programme revient souvent l'année suivante.",
        },
        {
          q: "La formule marche-t-elle si l'examen compte pour 100% ?",
          a: "Oui. Avec un examen à 100%, la note nécessaire est exactement votre objectif.",
        },
      ],
    },
    {
      slug: "attendance-and-your-grade",
      title: "Comment l'assiduité influence votre note",
      blurb: "Comment le taux de présence est calculé, combien de cours vous pouvez manquer et pourquoi les règles varient.",
      minutes: 4,
      description:
        "Comment les taux de présence sont calculés, comment déterminer le nombre de cours que vous pouvez encore manquer et pourquoi les règles diffèrent.",
      body: [
        {
          h: "Le rapport de base",
          p: "Le taux de présence est le nombre de cours suivis divisé par le nombre de cours assurés, multiplié par 100. Trente-quatre sur quarante font 85%. Chaque cours suivi augmente le numérateur et le dénominateur ; chaque absence seulement le dénominateur.",
        },
        {
          h: "Calculer votre marge",
          p: "Si l'établissement exige 90%, vous pouvez manquer jusqu'à 10% des cours assurés. Sur 40 cours, cela fait quatre absences, arrondies à l'inférieur. Si vous en avez déjà six, vous dépassez la limite de deux.",
        },
        {
          h: "Les règles varient",
          p: "Certains établissements ne comptent que les absences non justifiées, d'autres les retards comme une fraction d'absence, d'autres exigent une présence minimale pour passer l'examen.",
        },
      ],
      faqs: [
        {
          q: "Une absence ruine-t-elle mon assiduité ?",
          a: "Au début, proportionnellement oui : une absence sur dix cours représente 10%. Plus tard, une sur cent représente 1%.",
        },
        {
          q: "Puis-je rattraper une absence ?",
          a: "Certains établissements autorisent une séance de rattrapage ou une absence justifiée avec document. Renseignez-vous avant la date limite.",
        },
      ],
    },
  ],
  about: {
    title: "À propos de StudentTools",
    description:
      "StudentTools crée des calculateurs gratuits et exacts de notes, de GPA et de travail pour le collège, le lycée et l'université, sans compte ni collecte de données personnelles.",
    h1: "Pour qu'une question de notes prenne dix secondes, pas dix minutes",
    lede: "StudentTools est un ensemble indépendant de calculateurs scolaires. Chaque outil répond précisément à une question, affiche sa formule et ne demande rien en retour.",
    body: [
      {
        h: "Ce que nous faisons",
        p: "Nous créons des calculateurs pour les questions que les élèves posent vraiment : quelle note me faut-il à l'examen, où j'en suis maintenant, qu'est-ce que ce semestre fera à mon GPA, combien de cours puis-je manquer et comment organiser la semaine avant un examen.",
      },
      {
        h: "Pour qui",
        p: "Collège, lycée et université — ainsi que les parents, les professeurs particuliers et les enseignants qui les accompagnent. Un langage clair, sur tout téléphone, sans supposer un seul système de notation.",
      },
      {
        h: "Comment nous calculons",
        p: "Chaque résultat provient d'une formule standard publiée sur la page : notes pondérées avec Σ(poids × note) ÷ 100, GPA avec Σ(points × crédits) ÷ crédits, note finale avec la formule de l'examen pondéré. Si un objectif est impossible, nous le disons.",
      },
      {
        h: "Sans compte, sans collecte",
        p: "Il n'y a rien à créer. Les notes saisies ne nous sont jamais envoyées : elles sont traitées sur votre appareil. Favoris, derniers résultats, plannings et comptes à rebours restent dans votre navigateur.",
      },
      {
        h: "Comment le site est financé",
        p: "StudentTools est financé par la publicité. Les annonces n'apparaissent qu'à des emplacements fixes entre les sections de contenu — jamais près d'un champ, d'un bouton Calculer ou d'un résultat — et uniquement après acceptation des cookies publicitaires.",
      },
    ],
  },
  contact: {
    title: "Contact — StudentTools",
    description:
      "Contactez StudentTools pour une question, une correction, un retour sur les traductions ou une proposition de partenariat. Nous lisons chaque message.",
    h1: "Contact",
    lede: "Une question, une correction, un retour sur une traduction ou un outil qui manque : écrivez-nous. Nous lisons tout.",
    body: [
      {
        h: "Ce qu'il faut préciser",
        p: "Pour une question de calcul, indiquez l'outil, les nombres saisis et le résultat attendu. N'envoyez pas de captures de l'espace numérique de votre établissement avec votre nom, votre numéro ou vos notes visibles.",
      },
      {
        h: "Ce pour quoi nous pouvons aider",
        p: "Le fonctionnement d'une formule, un écart avec votre espace numérique, un problème d'accessibilité, une traduction maladroite ou une idée de nouveau calculateur. Nous n'avons pas accès aux systèmes de votre établissement.",
      },
    ],
  },
  faqs: {
    title: "Questions fréquentes",
    description:
      "Réponses sur les calculateurs StudentTools, les barèmes de GPA, l'exactitude, la confidentialité, la publicité et les langues.",
    h1: "Questions fréquentes",
    lede: "Les questions les plus courantes, regroupées pour trouver la vôtre rapidement.",
    groups: [
      {
        title: "Utiliser les calculateurs",
        items: [
          { q: "Les calculateurs sont-ils gratuits ?", a: "Oui. Les seize outils sont gratuits et sans limite d'usage. Sans compte, sans e-mail, sans inscription." },
          { q: "Faut-il installer quelque chose ?", a: "Non. Tout fonctionne dans le navigateur, y compris sur téléphone. Certains outils enregistrent vos données localement." },
          { q: "Quelle est la précision ?", a: "Chaque outil applique une formule publiée à vos nombres, sans arrondi avant l'affichage final." },
          { q: "Puis-je imprimer un résultat ?", a: "Oui. Chaque calculateur propose copier et imprimer, et la version imprimée omet navigation et publicité." },
        ],
      },
      {
        title: "Notes et GPA",
        items: [
          { q: "Pourquoi mon GPA diffère-t-il ?", a: "Les règles sont locales : barèmes de 4,0 à 5,0, points bonus pour les cours avancés, arrondis différents. Modifiez les points dans l'outil." },
          { q: "Pondéré ou non pondéré ?", a: "Le non pondéré traite tous les cours de la même façon et plafonne à 4,0. Le pondéré ajoute des points et peut dépasser 4,0." },
          { q: "Ma note nécessaire dépasse 100%, et maintenant ?", a: "Cet objectif n'est pas atteignable par l'examen seul. Visez le maximum possible, demandez des points bonus ou améliorez une autre catégorie." },
        ],
      },
      {
        title: "Confidentialité",
        items: [
          { q: "Enregistrez-vous mes notes ?", a: "Non. Les calculs se font sur votre appareil. Seuls favoris, derniers résultats, tâches et comptes à rebours restent dans le navigateur." },
          { q: "Faut-il un compte ?", a: "Non, et il n'est pas possible d'en créer un. StudentTools n'a ni connexion ni dossier scolaire." },
          { q: "Y a-t-il de la publicité ?", a: "Le site est financé par la publicité, affichée à des emplacements fixes entre les sections et uniquement si vous acceptez les cookies publicitaires." },
        ],
      },
    ],
  },
  privacy: {
    title: "Politique de confidentialité",
    description:
      "Comment StudentTools traite les données : calculs dans le navigateur, aucun compte, aucun dossier scolaire, stockage local que vous contrôlez.",
    h1: "Politique de confidentialité",
    lede: "En bref : vos notes restent sur votre appareil. Nous n'avons pas de comptes, nous ne collectons aucun dossier scolaire et nous ne vendons pas de données.",
    updated: "5 décembre 2026",
    body: [
      {
        h: "Ce que couvre cette politique",
        p: "Elle explique ce qu'il advient des informations lorsque vous utilisez StudentTools : les calculateurs, les outils de travail et les guides de ce site.",
      },
      {
        h: "Les nombres que vous saisissez",
        p: "Tous les calculs s'exécutent dans votre navigateur en JavaScript. Notes, points, crédits, dates d'examen et plannings ne sont jamais transmis à nos serveurs ni stockés dans une base de données.",
      },
      {
        h: "Ce qui est enregistré sur votre appareil",
        p: "Le stockage local du navigateur conserve vos outils favoris, le dernier résultat de chaque calculateur, vos tâches, vos comptes à rebours et le barème que vous modifiez. Vous pouvez tout effacer dans les réglages du navigateur.",
      },
      {
        h: "Journaux techniques",
        p: "Comme tout site, notre hébergeur traite des informations techniques standard lors d'une requête : adresse IP, type de navigateur, page demandée et heure. Elles servent à livrer le site, le sécuriser et diagnostiquer les pannes.",
      },
      {
        h: "Publicité et cookies",
        p: "Si la publicité est active et que vous acceptez les cookies publicitaires, Google AdSense peut déposer des cookies ou lire des identifiants pour sélectionner et mesurer les annonces. En cas de refus, aucun cookie publicitaire n'est déposé.",
      },
      {
        h: "Confidentialité des enfants",
        p: "StudentTools est un outil grand public qui ne collecte aucune information personnelle, y compris auprès des enfants. Aucun compte, aucune question sur l'âge ou l'identité.",
      },
    ],
  },
  terms: {
    title: "Conditions d'utilisation",
    description:
      "Conditions d'utilisation de StudentTools : un calculateur éducatif, fourni tel quel, sans lien avec un établissement ou un organisme d'examen.",
    h1: "Conditions d'utilisation",
    lede: "Des conditions claires pour un outil gratuit. Utilisez-le pour apprendre et planifier ; pour l'officiel, référez-vous aux règles de votre établissement.",
    updated: "5 décembre 2026",
    body: [
      {
        h: "Utilisation du site",
        p: "StudentTools est un site éducatif gratuit. En l'utilisant, vous acceptez ces conditions. Il n'y a ni compte ni paiement.",
      },
      {
        h: "Finalité éducative",
        p: "Les calculateurs appliquent des formules mathématiques standard à vos nombres. C'est une aide au travail, pas un relevé officiel. Votre établissement est la seule autorité sur vos notes.",
      },
      {
        h: "Exactitude et hypothèses",
        p: "Nous visons une arithmétique correcte et affichons la formule utilisée. Les résultats dépendent de vos nombres et des règles choisies : les établissements pondèrent, arrondissent et traitent les cours repris différemment.",
      },
      {
        h: "Aucun lien institutionnel",
        p: "StudentTools est indépendant. Nous ne sommes ni affiliés ni mandatés par un établissement, une université ou un organisme d'examen.",
      },
      {
        h: "Disponibilité et responsabilité",
        p: "Le site est fourni tel quel, sans garantie. Nous ne garantissons pas une disponibilité ininterrompue et ne sommes pas responsables des décisions prises sur la base d'un calcul.",
      },
    ],
  },
  cookies: {
    title: "Politique de cookies",
    description:
      "Quels cookies et quel stockage local StudentTools utilise, ce que font les cookies publicitaires et comment les contrôler.",
    h1: "Politique de cookies",
    lede: "StudentTools utilise le stockage local pour mémoriser vos outils et vos plannings. Les cookies publicitaires ne sont utilisés qu'avec votre accord.",
    updated: "5 décembre 2026",
    body: [
      {
        h: "Stockage nécessaire",
        p: "Sont enregistrés dans le navigateur : vos outils favoris, le dernier résultat de chaque calculateur, vos tâches, vos comptes à rebours, votre barème et votre choix de cookies. Aucun suivi, rien ne quitte votre appareil.",
      },
      {
        h: "Le stockage local n'est pas un cookie",
        p: "Il reste dans le navigateur et n'est pas envoyé à chaque requête comme un cookie. Seul ce site peut le lire, sur cet appareil.",
      },
      {
        h: "Cookies publicitaires",
        p: "Si la publicité est active et que vous acceptez, Google AdSense peut déposer des cookies ou lire des identifiants pour choisir, limiter et mesurer les annonces. Ces cookies sont déposés par Google selon ses propres règles.",
      },
      {
        h: "Votre consentement",
        p: "La bannière apparaît à la première visite. Accepter active les cookies publicitaires, refuser les laisse désactivés. Votre choix est stocké localement et modifiable via le lien en pied de page.",
      },
      {
        h: "Gérer les cookies",
        p: "Vous pouvez supprimer ou bloquer cookies et données de site dans votre navigateur. Sans stockage, le planificateur et les comptes à rebours ne retiennent rien, mais les calculateurs fonctionnent toujours.",
      },
    ],
  },
};

export default { es, de, fr };