const tools = {
  "final-grade-calculator": {
    name: "Calculadora de nota final",
    short: "Calcula la nota que necesitas en el examen final para llegar a tu objetivo.",
    title: "Calculadora de nota final — ¿Qué nota necesito en el examen final?",
    description:
      "Introduce tu nota actual y el peso del examen final para ver exactamente qué nota necesitas para llegar a tu objetivo, con una explicación clara cuando el objetivo es imposible.",
    h1: "Calculadora de nota final",
    lede: "Averigua qué nota necesitas en el examen final para terminar la asignatura con la calificación que quieres.",
    steps: [
      "Escribe tu nota actual en porcentaje, antes de contar el examen final.",
      "Indica el peso del examen final: cuánto cuenta en la nota global.",
      "Escribe la nota global que quieres conseguir.",
      "Pulsa Calcular: verás la nota necesaria y un aviso si el objetivo es matemáticamente imposible.",
    ],
    formula:
      "Nota necesaria = (Nota global deseada − Nota actual × (1 − peso del examen)) ÷ peso del examen\n\nTodos los valores son porcentajes y el peso se usa como decimal: 30% es 0,30.",
    example:
      "Nota actual 85%, examen con peso 30% y objetivo 90%: (90 − 85 × 0,70) ÷ 0,30 = 101,7%. Como supera 100%, ese 90% no es alcanzable con este examen. Con un objetivo de 87% necesitarías (87 − 59,5) ÷ 0,30 = 91,7%, que sí es posible.",
    sections: [
      {
        h: "Por qué el resultado puede pasar de 100%",
        p: "El examen final solo mueve una parte de la nota. Si vale el 30%, el otro 70% ya está fijado. Cuando tu nota actual está muy por debajo del objetivo, un solo examen no puede cerrar la diferencia: ninguna puntuación aporta puntos suficientes. En ese caso la respuesta honesta es que el objetivo no es alcanzable.",
      },
      {
        h: "Cómo leer el resultado",
        p: "Una nota necesaria de 72% significa que cualquier resultado igual o superior a 72 termina en tu objetivo. Un 0% significa que ya tienes la nota asegurada. Un valor cercano a 100% exige un examen casi perfecto: comprueba si tu centro ofrece trabajo extra o elimina la peor nota.",
      },
      {
        h: "Revisa las reglas de tu centro",
        p: "Cada centro redondea de forma distinta y algunos descartan el examen más bajo. Prueba la calculadora con y sin esas reglas antes de decidir cuánto esfuerzo dedicar. La fórmula es la estándar; la política del profesor decide el redondeo final.",
      },
    ],
    faqs: [
      {
        q: "¿Y si el examen final vale el 50%?",
        a: "Entonces la mitad de la nota está en juego y el examen tiene mucha influencia. Con 85% actual y objetivo 90% necesitarías (90 − 42,5) ÷ 0,50 = 95%. Cuanto más pesa el examen, más se acerca la nota necesaria a tu objetivo.",
      },
      {
        q: "¿Sirve para un trabajo o proyecto final?",
        a: "Sí. La fórmula solo usa el peso de lo que queda por calificar, no su formato. Escribe el peso del proyecto o del trabajo en el campo del examen final.",
      },
      {
        q: "¿Por qué no coincide con la plataforma de mi centro?",
        a: "Las plataformas suelen redondear cada tarea, aplicar reglas por categorías y a veces curvar notas. Esta calculadora usa los porcentajes que escribes. Si la diferencia supera un punto, revisa si alguna categoría está ponderada o si se ha eliminado una nota.",
      },
    ],
  },

  "weighted-grade-calculator": {
    name: "Calculadora de notas ponderadas",
    short: "Combina tareas, cuestionarios y exámenes según el peso de cada categoría.",
    title: "Calculadora de notas ponderadas — Nota de clase por categorías",
    description:
      "Añade tus categorías de calificación, define su peso y escribe tu media para ver la nota global ponderada y cuánto aporta cada categoría.",
    h1: "Calculadora de notas ponderadas",
    lede: "Convierte tareas, cuestionarios y exámenes en una sola nota y descubre qué categoría te sube o te baja.",
    steps: [
      "Escribe el nombre de cada categoría del programa (tareas, cuestionarios, exámenes).",
      "Indica el peso de cada categoría en porcentaje.",
      "Escribe tu media actual en esa categoría.",
      "Pulsa Calcular para ver la nota ponderada y la aportación de cada categoría.",
    ],
    formula:
      "Nota ponderada = Σ (peso de la categoría × nota de la categoría) ÷ 100\n\nCada categoría aporta peso × nota ÷ 100 puntos. Si los pesos no suman 100%, el resultado se normaliza con el peso total introducido.",
    example:
      "Tareas 20% con 92, cuestionarios 20% con 88, exámenes 35% con 84 y final 25% con 90 dan 18,4 + 17,6 + 29,4 + 22,5 = 87,9%. Las tareas parecen tu punto fuerte, pero los exámenes valen 35%: un punto en un examen pesa casi el doble que un punto de tareas.",
    sections: [
      {
        h: "Cómo funcionan las notas ponderadas",
        p: "Una nota ponderada da a cada categoría una parte de la nota final. No se promedian todas las notas por igual: el peso decide cuánto cuenta cada una. Un 95% en una categoría del 10% aporta 9,5 puntos; un 80% en una del 40% aporta 32. Por eso un examen puede importar más que un trimestre entero de tareas.",
      },
      {
        h: "Si los pesos no suman 100%",
        p: "Algunos programas dejan una categoría sin peso o el profesor añade participación más tarde. La calculadora avisa cuando falta peso y muestra un resultado normalizado, para que tengas una estimación útil en lugar de una cifra engañosa.",
      },
      {
        h: "Dónde encontrar los pesos",
        p: "Están en el programa de la asignatura o en el desglose de calificación de la plataforma del centro. Si dos documentos no coinciden, pregunta a tu profesor cuál se aplica: la diferencia puede ser de varios puntos.",
      },
    ],
    faqs: [
      {
        q: "¿Puedo usar puntos en lugar de porcentajes?",
        a: "Convierte primero a porcentaje: puntos obtenidos ÷ puntos posibles × 100. Por ejemplo, 180 de 200 es 90%. Escribe 90 como nota de la categoría.",
      },
      {
        q: "¿Debo incluir una categoría que aún no tiene notas?",
        a: "Déjala fuera para ver tu nota actual o usa una estimación para proyectar el resultado. El peso total te dice cuánto está aún por decidir.",
      },
      {
        q: "¿En qué se diferencia de una media simple?",
        a: "Una media simple trata todas las notas igual. Una media ponderada multiplica cada nota por su parte de la calificación, que es como se evalúa la mayoría de las asignaturas.",
      },
    ],
  },

  "gpa-calculator": {
    name: "Calculadora de GPA",
    short: "Convierte tus notas y créditos en un promedio de calificaciones.",
    title: "Calculadora de GPA — Promedio ponderado por créditos",
    description:
      "Introduce la nota y los créditos de cada asignatura para calcular un GPA ponderado por créditos en escala 4.0, 4.3 o 5.0, con puntos editables.",
    h1: "Calculadora de GPA",
    lede: "Añade tus asignaturas, elige la escala de tu centro y obtén un GPA ponderado por créditos.",
    steps: [
      "Elige la escala de notas que usa tu centro o edita los puntos.",
      "Añade cada asignatura y selecciona la nota obtenida.",
      "Escribe los créditos de cada asignatura.",
      "Pulsa Calcular para ver tu GPA, los créditos totales y los puntos de calidad.",
    ],
    formula:
      "GPA = Σ (puntos de nota × créditos) ÷ Σ créditos\n\nUna A (4,0) de tres créditos aporta 12 puntos de calidad; una B (3,0) de tres créditos aporta 9. El total se divide entre los créditos totales.",
    example:
      "Cuatro asignaturas: A en 3 créditos (12), B+ en 4 créditos (13,2), A− en 3 créditos (11,1) y B en 2 créditos (6). Total 42,3 puntos sobre 12 créditos: GPA 3,53.",
    sections: [
      {
        h: "Cómo se calcula el GPA",
        p: "El GPA es una media ponderada de puntos de nota, ponderada por créditos. Una asignatura con muchas horas semanales suele valer más créditos que una optativa ligera, así que mueve más tu GPA. Por eso una B en una asignatura pesada duele más que una B en una ligera.",
      },
      {
        h: "Por qué los centros no coinciden",
        p: "Algunos usan escala 4.0 donde la A+ sigue siendo 4.0, otros dan 4.3 a la A+ y muchos institutos usan escala 5.0 con puntos extra para cursos avanzados. Algunos centros ignoran los signos + y −. Usa la tabla editable para que el resultado refleje la normativa de tu centro.",
      },
      {
        h: "GPA ponderado y sin ponderar",
        p: "El GPA sin ponderar trata todas las asignaturas igual. El ponderado suma puntos extra por dificultad, así que puede superar 4.0. Muchas universidades recalculan el GPA con su propio sistema: los dos números pueden ser correctos a la vez.",
      },
    ],
    faqs: [
      {
        q: "¿Las asignaturas suspendidas cuentan?",
        a: "Normalmente sí, con cero puntos y contando los créditos, por eso un suspenso daña tanto el GPA. Algunos centros excluyen asignaturas repetidas. Introduce la nota que figure en tu expediente.",
      },
      {
        q: "¿Cómo afectan las asignaturas de aprobado/suspenso?",
        a: "La mayoría de los centros las deja fuera del cálculo del GPA. Revisa las normas de tu expediente antes de añadirlas.",
      },
      {
        q: "¿Puede mi GPA superar 4.0?",
        a: "Solo con una escala ponderada o si la A+ vale 4.3. En una escala estándar 4.0 sin ponderar el máximo es 4.0.",
      },
    ],
  },

  "semester-gpa-calculator": {
    name: "Calculadora de GPA del semestre",
    short: "Calcula el GPA de un solo semestre asignatura por asignatura.",
    title: "Calculadora de GPA del semestre — Nota media del trimestre o semestre",
    description:
      "Calcula el GPA de un semestre o trimestre. Añade cada asignatura con su nota y sus créditos y consulta el desglose asignatura por asignatura.",
    h1: "Calculadora de GPA del semestre",
    lede: "Calcula el GPA de un solo periodo, asignatura por asignatura, con la misma fórmula ponderada por créditos.",
    steps: [
      "Elige la escala de notas de tu centro.",
      "Añade todas las asignaturas del semestre.",
      "Escribe la nota y los créditos de cada asignatura.",
      "Pulsa Calcular para ver el GPA del periodo y los puntos de calidad.",
    ],
    formula: "GPA del semestre = Σ (puntos de nota × créditos) ÷ Σ créditos de ese periodo",
    example:
      "Cinco asignaturas de 3, 4, 3, 3 y 2 créditos con notas A, B, A−, C+ y B aportan 12, 12, 11,1, 6,9 y 6 puntos: 48 sobre 15 créditos, GPA del semestre 3,20.",
    sections: [
      {
        h: "GPA del semestre frente al acumulado",
        p: "El GPA del semestre cubre un solo periodo; el acumulado mezcla todos los periodos cursados. Un semestre fuerte puede subir el acumulado, pero el efecto se reduce a medida que crecen tus créditos totales: 15 créditos apenas mueven un expediente de 90.",
      },
      {
        h: "¿Vas a dejar una asignatura?",
        p: "Una asignatura abandonada normalmente no deja nota, pero puede aparecer como retirada. Ninguna de las dos suele cambiar el GPA, aunque una retirada puede afectar a becas o a la condición de estudiante a tiempo completo. Consulta antes de la fecha límite.",
      },
    ],
    faqs: [
      {
        q: "¿Incluyo asignaturas en curso?",
        a: "Puedes hacerlo con las notas que esperas para proyectar el periodo. El resultado es una previsión, no un GPA oficial.",
      },
      {
        q: "¿Y si las asignaturas tienen créditos distintos?",
        a: "Eso es exactamente lo que hace esta calculadora: cada asignatura se pondera por sus créditos, así que una de 4 créditos cuenta más que una de 2.",
      },
    ],
  },

  "grade-percentage-calculator": {
    name: "Calculadora de porcentaje de nota",
    short: "Convierte los puntos obtenidos en porcentaje y nota con letra.",
    title: "Calculadora de porcentaje de nota — Puntos a porcentaje y letra",
    description:
      "Introduce los puntos obtenidos y los posibles para obtener el porcentaje exacto y la nota con letra según la escala de tu centro, editable.",
    h1: "Calculadora de porcentaje de nota",
    lede: "Convierte cualquier puntuación en porcentaje y descubre a qué nota con letra corresponde.",
    steps: [
      "Escribe los puntos que has obtenido.",
      "Escribe el total de puntos posibles.",
      "Pulsa Calcular para ver el porcentaje.",
      "Abre la escala de notas para ajustar los límites de tu centro.",
    ],
    formula: "Porcentaje = (puntos obtenidos ÷ puntos posibles) × 100",
    example: "42 de 50 es 42 ÷ 50 × 100 = 84%. En una escala estándar donde 83–86 es B, esa nota es B.",
    sections: [
      {
        h: "Por qué el porcentaje y la letra no siempre coinciden",
        p: "El porcentaje es objetivo: 84% es 84%. La nota con letra depende de la escala de tu centro. Un centro llama B al 84%, otro lo llama B+ y otro redondea a 85 y lo llama B+. El porcentaje es el dato; la letra es la política.",
      },
      {
        h: "El redondeo importa más de lo que parece",
        p: "Un 89,5% puede convertirse en A− o en B+ según si tu centro redondea hacia arriba. Conserva los decimales hasta el final y aplica la regla de redondeo una sola vez.",
      },
    ],
    faqs: [
      {
        q: "¿Puedo calcular un examen con puntos extra?",
        a: "Sí. Suma el punto extra a los puntos obtenidos. Si el centro lo añade al total posible, aumenta el total.",
      },
      {
        q: "¿Cómo obtengo la nota de una sola tarea?",
        a: "Usa los puntos obtenidos y posibles de esa tarea. Para toda la asignatura, usa la calculadora de nota actual o la de notas ponderadas.",
      },
    ],
  },

  "exam-score-calculator": {
    name: "Calculadora de nota de examen",
    short: "Calcula la nota de un examen con aciertos, errores y penalizaciones.",
    title: "Calculadora de nota de examen — Puntuación por respuestas correctas",
    description:
      "Introduce el número de preguntas, los aciertos y la penalización por error para obtener el porcentaje del examen y su nota con letra.",
    h1: "Calculadora de nota de examen",
    lede: "Calcula la nota de un examen a partir de los aciertos, incluso si resta puntos por error.",
    steps: [
      "Escribe el número total de preguntas.",
      "Indica cuántas acertaste y cuántas fallaste.",
      "Si el examen penaliza errores, escribe la penalización por fallo (0,25 es la regla habitual).",
      "Pulsa Calcular para ver la nota del examen.",
    ],
    formula: "Nota = (aciertos − penalización × errores) ÷ total de preguntas × 100\n\nSin penalización es simplemente aciertos ÷ total × 100.",
    example:
      "40 preguntas, 34 aciertos, 6 errores y penalización de 0,25: (34 − 1,5) ÷ 40 × 100 = 81,25%. Sin penalización, el mismo examen daría 85%.",
    sections: [
      {
        h: "Por qué algunos exámenes restan puntos",
        p: "Los test de opción múltiple con cuatro o cinco opciones suelen restar una fracción por error para que adivinar no compense. La regla del cuarto de punto es la más común: cuatro errores anulan un acierto. Los aciertos no cambian; la penalización sí modifica la nota final.",
      },
      {
        h: "Una pregunta en blanco no es un error",
        p: "No cuentes las respuestas en blanco ni como acierto ni como error. Valen cero en ambos casos, pero no activan ninguna penalización.",
      },
    ],
    faqs: [
      {
        q: "¿Cómo calculo un examen puntuado sobre puntos?",
        a: "Usa la calculadora de porcentaje con puntos obtenidos y posibles. La matemática es idéntica cuando todas las preguntas valen lo mismo.",
      },
      {
        q: "¿Qué nota necesito para aprobar?",
        a: "Depende del centro y de la asignatura: 60%, 65% o 70%. Consulta el programa en lugar de suponerlo.",
      },
    ],
  },

  "current-grade-calculator": {
    name: "Calculadora de nota actual",
    short: "Consulta exactamente cómo vas con el trabajo ya calificado.",
    title: "Calculadora de nota actual — ¿Cuál es mi nota ahora?",
    description:
      "Añade cada tarea calificada con puntos obtenidos y posibles para ver tu porcentaje actual en la asignatura y su nota con letra.",
    h1: "Calculadora de nota actual",
    lede: "Añade el trabajo ya calificado y descubre tu nota en la asignatura hoy mismo.",
    steps: [
      "Enumera cada elemento calificado: cuestionario, trabajo, examen.",
      "Escribe los puntos obtenidos y los posibles de cada uno.",
      "Añade tantas filas como necesites.",
      "Pulsa Calcular para ver tu porcentaje y tu nota con letra.",
    ],
    formula: "Nota actual = (total de puntos obtenidos ÷ total de puntos posibles) × 100",
    example:
      "Cuestionario 18/20, trabajo 42/50 y examen 76/100 suman 136 de 170, es decir 80%. Si promediaras los porcentajes (90, 84 y 76) obtendrías 83,3%: el método por puntos es el que usan la mayoría de las asignaturas.",
    sections: [
      {
        h: "¿Por puntos o ponderada?",
        p: "Esta calculadora usa puntos, ideal cuando cada tarea vale un número de puntos. Si el programa pondera categorías (tareas 20%, exámenes 40%), usa la calculadora de notas ponderadas: los dos métodos dan resultados distintos.",
      },
      {
        h: "Qué no está incluido",
        p: "Solo cuenta el trabajo que has introducido. Las tareas pendientes y el examen final no aparecen, así que tu nota todavía puede cambiar mucho.",
      },
    ],
    faqs: [
      {
        q: "¿Por qué mi nota es más alta que en la plataforma?",
        a: "Puede que la plataforma incluya un cero por una tarea no entregada o pondere por categorías. Añade ese elemento con 0 puntos para ver la misma cifra.",
      },
      {
        q: "¿Sirve para predecir mi nota final?",
        a: "Úsala para tu nota actual y luego llévala a la calculadora de nota final junto con el peso del examen.",
      },
    ],
  },

  "attendance-calculator": {
    name: "Calculadora de porcentaje de asistencia",
    short: "Controla tu asistencia y cuántas clases puedes faltar todavía.",
    title: "Calculadora de asistencia — Porcentaje y clases que puedes faltar",
    description:
      "Calcula tu porcentaje de asistencia con las clases asistidas e impartidas y descubre cuántas clases puedes faltar antes de bajar del mínimo.",
    h1: "Calculadora de porcentaje de asistencia",
    lede: "Consulta tu tasa de asistencia y el margen que te queda antes de bajar del mínimo.",
    steps: [
      "Escribe cuántas clases has asistido.",
      "Escribe cuántas clases se han impartido.",
      "Indica el porcentaje mínimo de asistencia de tu centro.",
      "Pulsa Calcular para ver tu tasa y cuántas clases puedes faltar.",
    ],
    formula:
      "Asistencia = (clases asistidas ÷ clases impartidas) × 100\n\nFaltas permitidas con objetivo T% = ⌊clases impartidas × (1 − T ÷ 100)⌋",
    example:
      "34 clases de 40 dan 85%. Con un mínimo del 90%, el máximo de faltas es ⌊40 × 0,10⌋ = 4 y ya llevas 6: estás dos clases por debajo del objetivo.",
    sections: [
      {
        h: "Cómo se calcula el porcentaje de asistencia",
        p: "Suele ser la relación entre sesiones asistidas y sesiones impartidas. Algunos centros cuentan los retrasos como fracción de falta y otros solo las faltas sin justificar. Esta calculadora usa los números que escribes, así que ajústalos a tu normativa.",
      },
      {
        h: "Por qué el número cambia tanto",
        p: "Cada clase a la que asistes suma al numerador y al denominador, acercando la tasa al 100%. Faltar suma solo al denominador, así que una falta al final del curso pesa menos que una al principio, aunque cerca de un umbral puede costarte la asignatura.",
      },
    ],
    faqs: [
      {
        q: "¿La asistencia afecta a la nota?",
        a: "Depende del centro y de la asignatura. Algunas incluyen participación en la nota, otras exigen un mínimo para presentarse al examen y otras solo lo registran. Revisa el programa.",
      },
      {
        q: "¿Cuántas clases puedo faltar en total?",
        a: "Con un mínimo del 90% puedes faltar hasta el 10% de las clases impartidas. La calculadora muestra el número exacto redondeado hacia abajo.",
      },
    ],
  },

  "required-assignment-score-calculator": {
    name: "Nota necesaria en un trabajo",
    short: "La nota que necesitas en lo que queda para llegar a tu objetivo.",
    title: "Nota necesaria en un trabajo — ¿Qué necesito en lo que queda?",
    description:
      "Introduce tu nota actual, el peso de lo que queda por calificar y tu objetivo para ver qué nota necesitas en los próximos trabajos.",
    h1: "Nota necesaria en un trabajo",
    lede: "Calcula qué nota necesitas en lo que aún está por llegar: un proyecto, un trabajo, un examen o el resto del curso.",
    steps: [
      "Escribe tu nota actual en la asignatura.",
      "Indica el peso de lo que queda por calificar.",
      "Escribe la nota con la que quieres terminar.",
      "Pulsa Calcular para ver la nota necesaria.",
    ],
    formula: "Nota necesaria = (Nota objetivo − Nota actual × (1 − peso restante)) ÷ peso restante",
    example:
      "Tienes 82%, el proyecto restante vale 25% y quieres 88%: (88 − 82 × 0,75) ÷ 0,25 = 106%. Ese proyecto solo no puede llevarte al objetivo: baja la meta o mejora otra categoría.",
    sections: [
      {
        h: "La misma fórmula, otra pregunta",
        p: "Es la fórmula de la nota final aplicada a cualquier trabajo pendiente. Solo cambia la etiqueta: en lugar del peso del examen final escribes el peso de lo que queda por calificar.",
      },
      {
        h: "Cuando la respuesta es imposible",
        p: "Si la nota necesaria supera 100%, ese trabajo por sí solo no te lleva al objetivo. Pregunta si otras categorías aún pueden mejorar, si hay trabajo extra o si conviene ajustar la meta antes de planificar el esfuerzo.",
      },
    ],
    faqs: [
      {
        q: "¿Y si quedan varios trabajos?",
        a: "Suma sus pesos y escribe el total. El resultado es la nota media que necesitas entre todos ellos.",
      },
      {
        q: "¿Incluye lo ya calificado?",
        a: "Sí: tu nota actual ya lo refleja. En el campo del peso solo va lo que queda por calificar.",
      },
    ],
  },

  "percentage-calculator": {
    name: "Calculadora de porcentajes",
    short: "Porcentaje de un número, proporción entre dos valores y variación porcentual.",
    title: "Calculadora de porcentajes — Porcentaje, proporción y variación",
    description:
      "Calculadora de porcentajes con tres modos: porcentaje de un número, un valor como porcentaje de otro y aumento o disminución porcentual.",
    h1: "Calculadora de porcentajes",
    lede: "Tres preguntas cotidianas sobre porcentajes, resueltas con la fórmula exacta.",
    steps: [
      "Elige la pregunta: porcentaje de un número, proporción entre dos valores o variación.",
      "Escribe los dos números.",
      "Pulsa Calcular: el resultado aparece con el cálculo a la vista.",
    ],
    formula:
      "Porcentaje de un número: (porcentaje ÷ 100) × valor\nProporción: (parte ÷ total) × 100\nVariación: ((nuevo − antiguo) ÷ |antiguo|) × 100",
    example: "25% de 80 es 0,25 × 80 = 20. 20 de 80 es 25%. Pasar de 80 a 96 es ((96 − 80) ÷ 80) × 100 = 20%.",
    sections: [
      {
        h: "Puntos porcentuales y porcentaje",
        p: "Pasar del 80% al 90% es una subida de 10 puntos porcentuales, pero un aumento del 12,5%. Los boletines, las noticias y los umbrales de nota mezclan ambas cosas, así que comprueba cuál se refiere.",
      },
      {
        h: "Dónde lo usan más los estudiantes",
        p: "Para saber cuánto aporta una categoría a la nota, cuánto ha mejorado una puntuación entre dos exámenes o cuánto descuento tiene un libro. El modo proporción es la misma matemática que el porcentaje de nota.",
      },
    ],
    faqs: [
      {
        q: "¿Cómo calculo una disminución porcentual?",
        a: "Usa el modo variación con el número mayor primero. Bajar de 96 a 80 da −16,7%, es decir, una disminución del 16,7%.",
      },
      {
        q: "¿Y si el valor inicial es cero?",
        a: "La variación porcentual desde cero no está definida, porque no se puede dividir entre cero. La calculadora no muestra resultado en ese caso.",
      },
    ],
  },

  "cumulative-gpa-calculator": {
    name: "Calculadora de GPA acumulado",
    short: "Combina tu GPA actual con un nuevo periodo para ver el acumulado.",
    title: "Calculadora de GPA acumulado — Suma un nuevo periodo a tu promedio",
    description:
      "Combina tu GPA y tus créditos actuales con los del nuevo periodo para ver tu GPA acumulado antes de que salgan las notas oficiales.",
    h1: "Calculadora de GPA acumulado",
    lede: "Descubre cómo queda tu GPA global después de este periodo, antes de que se actualice el expediente.",
    steps: [
      "Escribe tu GPA acumulado actual.",
      "Indica los créditos totales de ese GPA.",
      "Escribe el GPA que esperas este periodo y sus créditos.",
      "Pulsa Calcular para ver tu nuevo GPA acumulado.",
    ],
    formula: "Nuevo GPA acumulado = (GPA₁ × créditos₁ + GPA₂ × créditos₂) ÷ (créditos₁ + créditos₂)",
    example:
      "Un GPA de 3,40 con 60 créditos más un periodo de 3,80 con 15 créditos da (204 + 57) ÷ 75 = 3,48. El buen periodo sube la media solo 0,08 porque 60 créditos antiguos pesan más que 15 nuevos.",
    sections: [
      {
        h: "Por qué mandan los créditos antiguos",
        p: "El GPA acumulado promedia todos los créditos cursados. Cuantos más créditos tengas, más difícil es moverlo. Por eso un mal semestre al principio acompaña más tiempo que uno bueno al final.",
      },
      {
        h: "Usa los puntos de calidad si los tienes",
        p: "Si tu expediente muestra puntos de calidad y créditos intentados, el cálculo es exacto. Si solo conoces el GPA, esta fórmula da el mismo resultado, porque el GPA ya incluye esos puntos.",
      },
    ],
    faqs: [
      {
        q: "¿Sustituye al GPA oficial de mi centro?",
        a: "No. Es una previsión con los números que introduces. Tu centro aplica sus propias reglas sobre asignaturas repetidas, créditos transferidos y redondeo.",
      },
      {
        q: "¿Cuántos créditos uso del periodo actual?",
        a: "Los créditos en los que estás matriculado, no el número de asignaturas. Un periodo a tiempo completo suele ser de 12 a 18 créditos.",
      },
    ],
  },

  "grade-point-converter": {
    name: "Conversor de puntos de nota",
    short: "Convierte entre notas con letra, porcentajes y puntos.",
    title: "Conversor de puntos de nota — Letras, porcentajes y puntos",
    description:
      "Convierte una nota con letra a puntos, un porcentaje a nota con letra o unos puntos a su letra, con una escala editable adaptada a tu centro.",
    h1: "Conversor de puntos de nota",
    lede: "Pasa de letras a porcentajes y a puntos sin adivinar la escala de tu centro.",
    steps: [
      "Elige la dirección de la conversión.",
      "Escribe la nota con letra, el porcentaje o los puntos.",
      "Abre la escala para ajustar límites y puntos a tu centro.",
      "La conversión se actualiza al cambiar la escala.",
    ],
    formula:
      "Los puntos de nota vienen de la escala de tu centro, no de una fórmula universal. Los porcentajes se convierten en letras según el porcentaje mínimo de cada letra.",
    example:
      "En una escala estándar estadounidense una B+ vale 3,3 puntos y cubre 87–89%. En una escala ponderada de 5,0 la misma B+ vale 4,3: la letra es la misma, los puntos no.",
    sections: [
      {
        h: "No existe una conversión universal",
        p: "Un porcentaje es un porcentaje en todas partes, pero lo que cuenta como A varía entre 90% y 93% según el centro, y los puntos van de una escala 4,0 a una 5,0. Usa la tabla editable para reflejar la normativa de tu centro.",
      },
      {
        h: "Por qué la A+ suele valer 4,0",
        p: "Muchas universidades limitan los puntos a 4,0 y tratan la A+ como una A. Otras dan 4,3. Ninguna es incorrecta: son políticas distintas, y por eso un GPA convertido puede diferir del oficial.",
      },
    ],
    faqs: [
      {
        q: "¿Cómo convierto un porcentaje a GPA 4.0?",
        a: "Busca la letra que tu centro asigna a ese porcentaje y lee sus puntos. No existe una fórmula directa porque la correspondencia es una política del centro.",
      },
      {
        q: "¿Puedo guardar mi propia escala?",
        a: "Sí. La escala que editas se guarda en tu navegador y la usan las herramientas de GPA, porcentaje y conversión de este dispositivo.",
      },
    ],
  },

  "study-time-calculator": {
    name: "Calculadora de tiempo de estudio",
    short: "Planifica cuánto necesitas estudiar antes de un examen.",
    title: "Calculadora de tiempo de estudio — ¿Cuántas horas necesito?",
    description:
      "Calcula el tiempo total de estudio que necesitas y cuántos minutos al día y cuántas sesiones hacen falta antes del examen.",
    h1: "Calculadora de tiempo de estudio",
    lede: "Convierte tu lista de temas en un plan diario realista antes del examen.",
    steps: [
      "Escribe cuántos temas o capítulos tienes que cubrir.",
      "Estima los minutos que necesita cada tema.",
      "Indica cuántos días quedan hasta el examen.",
      "Añade la duración de tu sesión y cuántas puedes hacer por semana.",
    ],
    formula:
      "Tiempo total = temas × minutos por tema\nEstudio diario = tiempo total ÷ días hasta el examen\nSesiones necesarias = ⌈tiempo total ÷ duración de la sesión⌉",
    example:
      "12 temas de 25 minutos son 300 minutos, es decir 5 horas. Con 7 días quedan unos 43 minutos diarios: dos sesiones de 25 minutos con una pausa corta entre ellas.",
    sections: [
      {
        h: "Estudiar activo rinde más que releer",
        p: "Un plan realista deja espacio para recuperar información de memoria: cerrar el libro, escribir lo que recuerdas y comprobarlo. Veinticinco minutos de autoevaluación suelen rendir más que una hora subrayando.",
      },
      {
        h: "Deja margen",
        p: "Planifica terminar un día antes. Los planes se retrasan y la última tarde antes de un examen se aprovecha mejor con un repaso ligero que con materia nueva. Si el número diario es imposible, recorta contenido, no sueño.",
      },
    ],
    faqs: [
      {
        q: "¿Cuánto debe durar una sesión de estudio?",
        a: "La mayoría de los estudiantes se concentran mejor en bloques de 25 a 50 minutos con pausas de 5 a 10. Las sesiones largas funcionan si descansas de verdad y cambias de actividad.",
      },
      {
        q: "¿Y si tengo menos tiempo del que pide el plan?",
        a: "Prioriza los temas más probables en el examen y los que peor entiendes. La calculadora muestra el total honesto para que decidas qué recortar.",
      },
    ],
  },

  "study-timer": {
    name: "Temporizador de estudio",
    short: "Un temporizador Pomodoro con duraciones de estudio y descanso ajustables.",
    title: "Temporizador de estudio — Pomodoro gratis para estudiar",
    description:
      "Temporizador Pomodoro gratuito con duración de estudio y descanso ajustable, recuento de rondas y sonido opcional. Sin cuenta y sin instalar nada.",
    h1: "Temporizador de estudio",
    lede: "Un temporizador de concentración que funciona en tu navegador: elige las duraciones, empieza y deja que lleve la cuenta.",
    steps: [
      "Elige la duración del estudio: 25 minutos es el Pomodoro clásico.",
      "Elige un descanso corto, normalmente 5 minutos.",
      "Pulsa Iniciar y estudia hasta que suene.",
      "Cuando termine, descansa y empieza la siguiente ronda.",
    ],
    formula: null,
    example: null,
    sections: [
      {
        h: "Cómo funciona la técnica Pomodoro",
        p: "Trabajas en bloques cortos y fijos, con descansos entre ellos. El final fijo hace más fácil empezar y la pausa evita que la atención se desgaste. Cada cuatro rondas, tómate un descanso largo de 15 a 30 minutos.",
      },
      {
        h: "Ajusta el temporizador a ti",
        p: "Si 25 minutos se te hacen cortos, prueba 50 con 10 de descanso. Si pierdes la concentración, baja a 15. La duración correcta es la que puedes repetir cinco veces sin temer la siguiente ronda.",
      },
    ],
    faqs: [
      {
        q: "¿Sigue contando si cierro la pestaña?",
        a: "No. El temporizador funciona en la página, así que mantén la pestaña abierta. En el móvil, deja la pantalla encendida o usa el temporizador del dispositivo.",
      },
      {
        q: "¿Puedo desactivar el sonido?",
        a: "Sí, con el botón de sonido en la esquina superior del temporizador. El cambio se aplica al momento.",
      },
    ],
  },

  "study-planner": {
    name: "Planificador de estudio",
    short: "Organiza tareas por asignatura y fecha, guardadas en tu dispositivo.",
    title: "Planificador de estudio — Organiza tus tareas por asignatura y fecha",
    description:
      "Un planificador sencillo: añade tareas, asígnales asignatura y fecha, márcalas como hechas y consérvalas en tu navegador sin cuenta.",
    h1: "Planificador de estudio",
    lede: "Una lista corta de lo próximo, ordenada por asignatura y fecha.",
    steps: [
      "Escribe la tarea con precisión, por ejemplo «terminar los ejercicios del capítulo 4».",
      "Añade la asignatura para poder filtrar después.",
      "Pon una fecha si hay entrega.",
      "Marca las tareas al terminarlas: se guardan en este dispositivo.",
    ],
    formula: null,
    example: null,
    sections: [
      {
        h: "Las tareas pequeñas se terminan",
        p: "«Estudiar biología» cuesta empezar. «Leer las páginas 40–52 y escribir cinco preguntas» es fácil de empezar y de terminar. Divide cada asignatura en tareas que puedas completar de una vez.",
      },
      {
        h: "Se guarda en local, no en línea",
        p: "Tu planificador se guarda solo en este navegador. No se sube nada y no hay cuenta, pero tampoco te seguirá a otro dispositivo ni sobrevivirá si borras los datos del navegador.",
      },
    ],
    faqs: [
      {
        q: "¿Dónde se guardan mis tareas?",
        a: "En el almacenamiento local de tu navegador en este dispositivo. Nunca se envían a un servidor.",
      },
      {
        q: "¿Puedo usar el planificador en el móvil?",
        a: "Sí, funciona en cualquier tamaño de pantalla. Las tareas se guardan por separado en cada dispositivo y navegador.",
      },
    ],
  },

  "exam-countdown": {
    name: "Cuenta atrás de exámenes",
    short: "Cuenta los días que quedan para cada examen de tu lista.",
    title: "Cuenta atrás de exámenes — Días hasta tu próximo examen",
    description:
      "Añade las fechas de tus exámenes y consulta cuántos días quedan para cada uno. Las cuentas atrás se guardan en tu navegador, sin cuenta.",
    h1: "Cuenta atrás de exámenes",
    lede: "Todos tus exámenes en una lista, con los días que quedan a la vista.",
    steps: [
      "Escribe el nombre del examen y elige la fecha.",
      "Añade todos los exámenes que necesites.",
      "Lee los días restantes junto a cada uno.",
      "Elimina el examen cuando haya pasado.",
    ],
    formula: null,
    example: null,
    sections: [
      {
        h: "Para qué sirve una cuenta atrás",
        p: "Una fecha en el programa se ignora con facilidad; un número de días restantes no. Ver «quedan 6 días» convierte una intención vaga en un plan que puedes empezar hoy.",
      },
      {
        h: "Planifica hacia atrás desde la fecha",
        p: "Divide los días que quedan en bloques de repaso, un tema por bloque, y reserva el último para exámenes de práctica. La calculadora de tiempo de estudio lo convierte en minutos diarios.",
      },
    ],
    faqs: [
      {
        q: "¿Cómo se cuentan los días?",
        a: "La cuenta compara la fecha de hoy con la del examen: un examen mañana muestra 1 día y uno de hoy muestra «Hoy».",
      },
      {
        q: "¿Se guardan mis exámenes?",
        a: "Sí, en tu navegador en este dispositivo. No se suben a ningún sitio.",
      },
    ],
  },
};

export default tools;