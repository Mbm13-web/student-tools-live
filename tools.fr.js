const tools = {
  "final-grade-calculator": {
    name: "Calculateur de note finale",
    short: "Trouvez la note qu'il vous faut à l'examen final pour atteindre votre objectif.",
    title: "Calculateur de note finale — Quelle note me faut-il à l'examen ?",
    description:
      "Saisissez votre note actuelle et le poids de l'examen final pour voir exactement la note nécessaire, avec une explication claire lorsque l'objectif est hors de portée.",
    h1: "Calculateur de note finale",
    lede: "Découvrez la note qu'il vous faut à l'examen final pour terminer le cours avec la moyenne visée.",
    steps: [
      "Saisissez votre note actuelle en pourcentage, avant l'examen.",
      "Indiquez le poids de l'examen final dans la note globale.",
      "Saisissez la moyenne globale que vous visez.",
      "Cliquez sur Calculer : la note nécessaire s'affiche, avec un avertissement si l'objectif est impossible.",
    ],
    formula:
      "Note nécessaire = (Moyenne visée − Note actuelle × (1 − poids de l'examen)) ÷ poids de l'examen\n\nToutes les valeurs sont en pourcentage et le poids s'utilise en décimal : 30% = 0,30.",
    example:
      "Note actuelle 85%, examen à 30%, objectif 90% : (90 − 85 × 0,70) ÷ 0,30 = 101,7%. Au-delà de 100%, ce 90% n'est pas atteignable avec cet examen. Avec un objectif de 87%, il faudrait (87 − 59,5) ÷ 0,30 = 91,7%, ce qui reste possible.",
    sections: [
      {
        h: "Pourquoi le résultat peut dépasser 100%",
        p: "L'examen final ne déplace qu'une partie de la note. S'il compte pour 30%, les 70% restants sont déjà fixés. Quand la note actuelle est très en dessous de l'objectif, un seul examen ne peut pas combler l'écart : aucune note n'apporte assez de points. Dans ce cas, nous le disons au lieu d'inventer un chiffre.",
      },
      {
        h: "Bien lire le résultat",
        p: "Une note nécessaire de 72% signifie que tout résultat supérieur ou égal termine à votre objectif. 0% signifie que la note est déjà acquise. Une valeur proche de 100% exige une copie presque parfaite : vérifiez si l'établissement propose des points bonus ou supprime la plus basse note.",
      },
      {
        h: "Vérifiez les règles d'arrondi",
        p: "Les établissements arrondissent différemment et certains retirent la plus mauvaise note. Testez le calculateur avec et sans ces règles avant de décider de l'effort à fournir.",
      },
    ],
    faqs: [
      {
        q: "Et si l'examen final compte pour 50% ?",
        a: "La moitié de la note reste en jeu et l'examen pèse lourd. Avec 85% actuel et un objectif de 90%, il faudrait (90 − 42,5) ÷ 0,50 = 95%. Plus l'examen pèse, plus la note nécessaire se rapproche de l'objectif.",
      },
      {
        q: "Cela fonctionne-t-il pour un dossier ou un projet ?",
        a: "Oui. La formule ne dépend que du poids de ce qui reste à évaluer, pas de sa forme. Saisissez le poids du projet dans le champ de l'examen final.",
      },
      {
        q: "Pourquoi le résultat diffère-t-il de l'espace numérique de mon école ?",
        a: "Ces outils arrondissent chaque devoir, appliquent des règles par catégorie et parfois une courbe. Ce calculateur utilise vos pourcentages bruts. Vérifiez si une catégorie est pondérée ou si une note a été retirée.",
      },
    ],
  },

  "weighted-grade-calculator": {
    name: "Calculateur de notes pondérées",
    short: "Combinez devoirs, contrôles et examens selon le poids de chaque catégorie.",
    title: "Calculateur de notes pondérées — Moyenne par catégories",
    description:
      "Ajoutez vos catégories, définissez leur poids et saisissez votre moyenne pour obtenir la note pondérée et la contribution exacte de chaque catégorie.",
    h1: "Calculateur de notes pondérées",
    lede: "Réunissez devoirs, contrôles et examens en une seule note — et voyez quelle catégorie la tire vers le haut ou vers le bas.",
    steps: [
      "Nommez les catégories du programme (devoirs, contrôles, examens).",
      "Indiquez le poids de chaque catégorie en pourcentage.",
      "Saisissez votre moyenne actuelle dans cette catégorie.",
      "Cliquez sur Calculer pour la note pondérée et le détail des contributions.",
    ],
    formula:
      "Note pondérée = Σ (poids × note de la catégorie) ÷ 100\n\nChaque catégorie apporte poids × note ÷ 100 points. Si les poids ne font pas 100%, le résultat est normalisé selon le poids total saisi.",
    example:
      "Devoirs 20% à 92, contrôles 20% à 88, examens 35% à 84 et final 25% à 90 donnent 18,4 + 17,6 + 29,4 + 22,5 = 87,9%. Les devoirs semblent votre point fort, mais les examens pèsent 35% : un point gagné là compte presque deux fois plus.",
    sections: [
      {
        h: "Comment fonctionnent les notes pondérées",
        p: "Chaque catégorie reçoit une part de la note finale. Au lieu de moyenner tous les résultats également, le poids décide de leur importance. 95% dans une catégorie à 10% apportent 9,5 points ; 80% dans une catégorie à 40% apportent 32 points. C'est pourquoi un contrôle peut compter plus qu'un trimestre de devoirs.",
      },
      {
        h: "Si les poids ne totalisent pas 100%",
        p: "Certains programmes laissent une catégorie non pondérée, ou l'enseignant ajoute la participation plus tard. Le calculateur vous avertit et affiche un résultat normalisé, pour vous donner une estimation utile plutôt qu'un chiffre trompeur.",
      },
    ],
    faqs: [
      {
        q: "Puis-je utiliser des points au lieu de pourcentages ?",
        a: "Convertissez d'abord en pourcentage : points obtenus ÷ points possibles × 100. 180 sur 200 font 90%. Saisissez 90 comme note de la catégorie.",
      },
      {
        q: "Faut-il inclure une catégorie pas encore notée ?",
        a: "Laissez-la de côté pour voir votre note actuelle, ou saisissez une estimation pour projeter le résultat. Le poids total indique ce qui reste à décider.",
      },
    ],
  },

  "gpa-calculator": {
    name: "Calculateur de GPA",
    short: "Transformez vos notes et crédits en moyenne pondérée (GPA).",
    title: "Calculateur de GPA — Moyenne pondérée par les crédits",
    description:
      "Saisissez la note et les crédits de chaque cours pour calculer un GPA pondéré par crédits sur un barème 4,0, 4,3 ou 5,0, avec des points modifiables.",
    h1: "Calculateur de GPA",
    lede: "Ajoutez vos cours, choisissez le barème de votre établissement et obtenez un GPA pondéré par les crédits.",
    steps: [
      "Choisissez le barème de votre établissement ou modifiez les points.",
      "Ajoutez chaque cours et sélectionnez la note obtenue.",
      "Saisissez les crédits de chaque cours.",
      "Cliquez sur Calculer pour le GPA, les crédits et les points de qualité.",
    ],
    formula:
      "GPA = Σ (points de note × crédits) ÷ Σ crédits\n\nUn A (4,0) de trois crédits apporte 12 points de qualité ; un B (3,0) de trois crédits en apporte 9. Le total divisé par les crédits donne le GPA.",
    example:
      "Quatre cours : A sur 3 crédits (12), B+ sur 4 crédits (13,2), A− sur 3 crédits (11,1) et B sur 2 crédits (6). Total 42,3 points sur 12 crédits, soit un GPA de 3,53.",
    sections: [
      {
        h: "Comment le GPA est calculé",
        p: "Le GPA est une moyenne pondérée de points de note, pondérée par les crédits. Un cours à fort horaire vaut généralement plus de crédits qu'une option légère, et déplace donc davantage votre GPA.",
      },
      {
        h: "Pourquoi les barèmes diffèrent",
        p: "Certains utilisent un barème 4,0 où A+ reste 4,0, d'autres accordent 4,3, et beaucoup de lycées utilisent 5,0 pour les cours avancés. Certains ignorent les + et −. Utilisez le tableau modifiable pour coller au règlement de votre établissement.",
      },
    ],
    faqs: [
      {
        q: "Les cours échoués comptent-ils ?",
        a: "En général oui, avec zéro point mais les crédits comptés, ce qui explique l'impact d'un échec. Certains établissements excluent les cours repris. Saisissez la note figurant sur votre relevé.",
      },
      {
        q: "Mon GPA peut-il dépasser 4,0 ?",
        a: "Seulement sur un barème pondéré ou si A+ vaut 4,3. Sur un barème 4,0 non pondéré, le maximum est 4,0.",
      },
    ],
  },

  "semester-gpa-calculator": {
    name: "Calculateur de GPA semestriel",
    short: "Calculez le GPA d'un seul semestre, matière par matière.",
    title: "Calculateur de GPA semestriel — Moyenne du semestre",
    description:
      "Calculez le GPA d'un semestre ou d'un trimestre. Ajoutez chaque matière avec sa note et ses crédits et consultez le détail matière par matière.",
    h1: "Calculateur de GPA semestriel",
    lede: "Calculez le GPA d'une période, matière par matière, avec la même formule pondérée par les crédits.",
    steps: [
      "Choisissez le barème de votre établissement.",
      "Ajoutez toutes les matières du semestre.",
      "Saisissez la note et les crédits de chaque matière.",
      "Cliquez sur Calculer pour le GPA de la période.",
    ],
    formula: "GPA du semestre = Σ (points de note × crédits) ÷ Σ crédits de cette période",
    example:
      "Cinq matières de 3, 4, 3, 3 et 2 crédits avec les notes A, B, A−, C+ et B apportent 12, 12, 11,1, 6,9 et 6 points : 48 sur 15 crédits, soit un GPA semestriel de 3,20.",
    sections: [
      {
        h: "GPA semestriel et GPA cumulé",
        p: "Le GPA semestriel couvre une période, le cumulé réunit toutes les périodes suivies. Un bon semestre peut relever le cumulé, mais l'effet diminue à mesure que vos crédits augmentent : 15 crédits ne déplacent presque pas un relevé de 90.",
      },
      {
        h: "Abandonner un cours ? Vérifiez la date limite",
        p: "Un cours abandonné ne laisse généralement pas de note, mais peut apparaître comme un retrait. Ni l'un ni l'autre ne change le GPA, mais un retrait peut affecter une bourse ou le statut d'étudiant à temps plein.",
      },
    ],
    faqs: [
      {
        q: "Faut-il inclure les cours en cours ?",
        a: "Oui, avec les notes attendues, pour projeter la période. Le résultat est une prévision, pas un GPA officiel.",
      },
      {
        q: "Et si les matières ont des crédits différents ?",
        a: "C'est exactement ce que fait ce calculateur : chaque matière est pondérée par ses crédits, un cours de 4 crédits compte donc plus qu'un de 2.",
      },
    ],
  },

  "grade-percentage-calculator": {
    name: "Calculateur de pourcentage de note",
    short: "Convertissez les points obtenus en pourcentage et en note lettres.",
    title: "Calculateur de pourcentage de note — Points, pourcentage et lettre",
    description:
      "Saisissez les points obtenus et possibles pour obtenir le pourcentage exact, avec la note lettres selon le barème modifiable de votre établissement.",
    h1: "Calculateur de pourcentage de note",
    lede: "Transformez n'importe quel score en pourcentage et voyez à quelle note lettres il correspond.",
    steps: [
      "Saisissez les points obtenus.",
      "Saisissez le total des points possibles.",
      "Cliquez sur Calculer pour le pourcentage.",
      "Ouvrez le barème pour ajuster les seuils de votre établissement.",
    ],
    formula: "Pourcentage = (points obtenus ÷ points possibles) × 100",
    example: "42 sur 50 font 42 ÷ 50 × 100 = 84%. Sur un barème où 83–86 correspond à B, c'est un B.",
    sections: [
      {
        h: "Pourquoi pourcentage et note lettres divergent",
        p: "Le pourcentage est objectif : 84% reste 84%. La note lettres dépend du barème publié par l'établissement. Un établissement appelle 84% un B, un autre un B+, un troisième arrondit à 85 et l'appelle B+. Le pourcentage est le fait, la lettre est la règle.",
      },
      {
        h: "L'arrondi compte plus qu'on ne croit",
        p: "Un 89,5% peut devenir A− ou B+ selon que l'établissement arrondit vers le haut. Gardez les décimales jusqu'à la fin et appliquez la règle d'arrondi une seule fois.",
      },
    ],
    faqs: [
      {
        q: "Puis-je compter des points bonus ?",
        a: "Oui. Ajoutez-les aux points obtenus. S'ils s'ajoutent au total possible, augmentez plutôt ce total.",
      },
      {
        q: "Comment obtenir la note d'un seul devoir ?",
        a: "Utilisez les points obtenus et possibles de ce devoir. Pour tout le cours, utilisez le calculateur de note actuelle ou de notes pondérées.",
      },
    ],
  },

  "exam-score-calculator": {
    name: "Calculateur de score d'examen",
    short: "Calculez un score à partir des bonnes et mauvaises réponses, avec pénalités.",
    title: "Calculateur de score d'examen — Points par réponses correctes",
    description:
      "Saisissez le nombre de questions, les bonnes réponses et une éventuelle pénalité pour obtenir le pourcentage et la note lettres.",
    h1: "Calculateur de score d'examen",
    lede: "Calculez la note d'un contrôle à partir des bonnes réponses, même si les erreurs retirent des points.",
    steps: [
      "Saisissez le nombre total de questions.",
      "Indiquez combien de réponses étaient correctes et incorrectes.",
      "Si l'épreuve pénalise les erreurs, saisissez la pénalité (0,25 est la règle courante).",
      "Cliquez sur Calculer pour le score.",
    ],
    formula: "Score = (correctes − pénalité × incorrectes) ÷ total × 100\n\nSans pénalité, il suffit de correctes ÷ total × 100.",
    example:
      "40 questions, 34 correctes, 6 incorrectes et une pénalité de 0,25 : (34 − 1,5) ÷ 40 × 100 = 81,25%. Sans pénalité, la même copie donnerait 85%.",
    sections: [
      {
        h: "Pourquoi certains tests retirent des points",
        p: "Les QCM à quatre ou cinq options retirent souvent une fraction de point par erreur pour que deviner ne rapporte pas. La règle du quart de point est la plus répandue : quatre erreurs annulent une bonne réponse.",
      },
      {
        h: "Une réponse vide n'est pas une erreur",
        p: "Ne comptez pas les réponses vides comme correctes ou incorrectes. Elles valent zéro dans les deux cas, mais ne déclenchent aucune pénalité.",
      },
    ],
    faqs: [
      {
        q: "Comment noter une épreuve sur des points ?",
        a: "Utilisez le calculateur de pourcentage avec les points obtenus et possibles. Le calcul est identique si chaque question vaut le même nombre de points.",
      },
      {
        q: "Quelle note faut-il pour réussir ?",
        a: "Cela varie : 60%, 65% ou 70% selon l'établissement et la matière. Consultez le programme plutôt que de supposer.",
      },
    ],
  },

  "current-grade-calculator": {
    name: "Calculateur de note actuelle",
    short: "Voyez exactement où vous en êtes avec le travail déjà noté.",
    title: "Calculateur de note actuelle — Quelle est ma note maintenant ?",
    description:
      "Ajoutez chaque travail noté avec les points obtenus et possibles pour voir votre pourcentage actuel et la note lettres correspondante.",
    h1: "Calculateur de note actuelle",
    lede: "Ajoutez le travail déjà noté et découvrez votre note dans le cours aujourd'hui.",
    steps: [
      "Listez chaque élément noté : contrôle, devoir, examen.",
      "Saisissez les points obtenus et possibles de chacun.",
      "Ajoutez autant de lignes que nécessaire.",
      "Cliquez sur Calculer pour le pourcentage et la note lettres.",
    ],
    formula: "Note actuelle = (total des points obtenus ÷ total des points possibles) × 100",
    example:
      "Contrôle 18/20, devoir 42/50 et examen 76/100 donnent 136 points sur 170, soit 80%. La moyenne des pourcentages (90, 84, 76) donnerait 83,3% : la méthode par points est celle de la plupart des cours.",
    sections: [
      {
        h: "Points ou pondération ?",
        p: "Ce calculateur utilise les points, idéal quand chaque travail vaut un nombre de points. Si le programme pondère des catégories (devoirs 20%, examens 40%), utilisez le calculateur de notes pondérées : les résultats diffèrent.",
      },
      {
        h: "Ce qui n'est pas compté",
        p: "Seul le travail saisi compte. Les devoirs à rendre et l'examen final n'apparaissent pas : votre note peut donc encore beaucoup bouger.",
      },
    ],
    faqs: [
      {
        q: "Pourquoi ma note est-elle plus élevée que sur l'espace numérique ?",
        a: "Ces outils incluent parfois un zéro pour un devoir non rendu ou pondèrent par catégories. Ajoutez cet élément avec 0 point pour retrouver le même chiffre.",
      },
      {
        q: "Puis-je prévoir ma note finale ?",
        a: "Utilisez-la pour votre note actuelle, puis reportez-la dans le calculateur de note finale avec le poids de l'examen.",
      },
    ],
  },

  "attendance-calculator": {
    name: "Calculateur d'assiduité",
    short: "Suivez votre taux de présence et le nombre de cours que vous pouvez manquer.",
    title: "Calculateur d'assiduité — Taux de présence et absences permises",
    description:
      "Calculez votre taux de présence à partir des cours suivis et assurés, et voyez combien de cours vous pouvez encore manquer avant de passer sous le minimum.",
    h1: "Calculateur d'assiduité",
    lede: "Consultez votre taux de présence et la marge qui vous reste avant le minimum.",
    steps: [
      "Saisissez le nombre de cours suivis.",
      "Saisissez le nombre de cours assurés.",
      "Indiquez le taux de présence minimal de votre établissement.",
      "Cliquez sur Calculer pour le taux et les absences encore permises.",
    ],
    formula:
      "Taux de présence = (cours suivis ÷ cours assurés) × 100\n\nAbsences permises pour un objectif T% = ⌊cours assurés × (1 − T ÷ 100)⌋",
    example:
      "34 cours sur 40 donnent 85%. Avec un minimum de 90%, le maximum d'absences est ⌊40 × 0,10⌋ = 4 et vous en avez déjà 6 : vous êtes deux cours sous l'objectif.",
    sections: [
      {
        h: "Comment le taux est calculé",
        p: "Il s'agit généralement du rapport entre séances suivies et séances assurées. Certains établissements comptent les retards comme une fraction d'absence, d'autres seulement les absences non justifiées. Ce calculateur utilise vos chiffres.",
      },
      {
        h: "Pourquoi le taux bouge autant",
        p: "Chaque cours suivi augmente le numérateur et le dénominateur, rapprochant le taux de 100%. Une absence n'augmente que le dénominateur : elle pèse moins en fin de période, mais près d'un seuil elle peut encore coûter la validation.",
      },
    ],
    faqs: [
      {
        q: "L'assiduité influence-t-elle la note ?",
        a: "Cela dépend de l'établissement et du cours. Certains intègrent la participation à la note, d'autres exigent un minimum pour passer l'examen.",
      },
      {
        q: "Combien de cours puis-je manquer au total ?",
        a: "Avec un minimum de 90%, jusqu'à 10% des cours assurés. Le calculateur affiche le nombre exact, arrondi à l'inférieur.",
      },
    ],
  },

  "required-assignment-score-calculator": {
    name: "Note nécessaire à un travail",
    short: "La note qu'il vous faut sur ce qui reste pour atteindre votre objectif.",
    title: "Note nécessaire à un travail — Que me faut-il sur le reste ?",
    description:
      "Saisissez votre note actuelle, le poids de ce qui reste à noter et votre objectif pour voir la note nécessaire sur les prochains travaux.",
    h1: "Note nécessaire à un travail",
    lede: "Calculez la note qu'il vous faut sur ce qui arrive : un projet, un dossier, un contrôle ou la fin du cours.",
    steps: [
      "Saisissez votre note actuelle dans le cours.",
      "Indiquez le poids de ce qui reste à noter.",
      "Saisissez la note que vous voulez obtenir.",
      "Cliquez sur Calculer pour la note nécessaire.",
    ],
    formula: "Note nécessaire = (Note visée − Note actuelle × (1 − poids restant)) ÷ poids restant",
    example:
      "Vous avez 82%, le projet restant pèse 25% et vous visez 88% : (88 − 82 × 0,75) ÷ 0,25 = 106%. Ce projet seul ne suffit pas : baissez l'objectif ou améliorez une autre catégorie.",
    sections: [
      {
        h: "La même formule, une autre question",
        p: "C'est la formule de la note finale appliquée à n'importe quel travail à venir. Seul le libellé change : au lieu du poids de l'examen, vous saisissez le poids de ce qui reste à évaluer.",
      },
      {
        h: "Quand la réponse est impossible",
        p: "Au-delà de 100%, ce travail seul ne peut pas vous amener à l'objectif. Demandez si d'autres catégories peuvent encore progresser ou s'il existe des points bonus.",
      },
    ],
    faqs: [
      {
        q: "Et s'il reste plusieurs travaux ?",
        a: "Additionnez leurs poids et saisissez le total. Le résultat est la moyenne nécessaire sur l'ensemble.",
      },
      {
        q: "Cela inclut-il le travail déjà noté ?",
        a: "Oui, votre note actuelle en tient compte. Seul ce qui reste à noter entre dans le champ du poids.",
      },
    ],
  },

  "percentage-calculator": {
    name: "Calculateur de pourcentages",
    short: "Pourcentage d'un nombre, part d'un autre valeur et variation en pourcentage.",
    title: "Calculateur de pourcentages — Pourcentage, part et variation",
    description:
      "Calculateur à trois modes : pourcentage d'un nombre, une valeur en pourcentage d'une autre, et augmentation ou diminution en pourcentage.",
    h1: "Calculateur de pourcentages",
    lede: "Trois questions de pourcentage du quotidien, résolues avec la formule exacte.",
    steps: [
      "Choisissez la question : pourcentage d'un nombre, part, ou variation.",
      "Saisissez les deux nombres.",
      "Cliquez sur Calculer : le résultat s'affiche avec le calcul.",
    ],
    formula:
      "Pourcentage d'un nombre : (pourcentage ÷ 100) × valeur\nPart : (partie ÷ total) × 100\nVariation : ((nouveau − ancien) ÷ |ancien|) × 100",
    example: "25% de 80 font 0,25 × 80 = 20. 20 sur 80 font 25%. Passer de 80 à 96 donne ((96 − 80) ÷ 80) × 100 = 20%.",
    sections: [
      {
        h: "Points de pourcentage et pourcentage",
        p: "Passer de 80% à 90% représente 10 points de pourcentage, mais une hausse de 12,5%. Les bulletins, les médias et les seuils de note mélangent souvent les deux : vérifiez laquelle est visée.",
      },
      {
        h: "L'usage le plus fréquent",
        p: "Savoir combien une catégorie contribue à la note, de combien un résultat s'est amélioré entre deux contrôles ou quel est le montant d'une remise sur un livre.",
      },
    ],
    faqs: [
      {
        q: "Comment calculer une diminution ?",
        a: "Utilisez le mode variation avec le plus grand nombre en premier. De 96 à 80 donne −16,7%, soit une baisse de 16,7%.",
      },
      {
        q: "Et si la valeur de départ est zéro ?",
        a: "La variation en pourcentage depuis zéro n'est pas définie, car on ne divise pas par zéro. Le calculateur n'affiche alors aucun résultat.",
      },
    ],
  },

  "cumulative-gpa-calculator": {
    name: "Calculateur de GPA cumulé",
    short: "Combinez votre GPA existant avec une nouvelle période.",
    title: "Calculateur de GPA cumulé — Ajouter une période à votre moyenne",
    description:
      "Combinez votre GPA et vos crédits actuels avec ceux d'une nouvelle période pour voir votre GPA cumulé avant les résultats officiels.",
    h1: "Calculateur de GPA cumulé",
    lede: "Voyez ce que devient votre GPA global après cette période, avant la mise à jour du relevé.",
    steps: [
      "Saisissez votre GPA cumulé actuel.",
      "Indiquez les crédits totaux correspondants.",
      "Saisissez le GPA attendu pour cette période et ses crédits.",
      "Cliquez sur Calculer pour le nouveau GPA cumulé.",
    ],
    formula: "Nouveau GPA cumulé = (GPA₁ × crédits₁ + GPA₂ × crédits₂) ÷ (crédits₁ + crédits₂)",
    example:
      "Un GPA de 3,40 sur 60 crédits plus une période à 3,80 sur 15 crédits donnent (204 + 57) ÷ 75 = 3,48. La bonne période ne relève la moyenne que de 0,08, car 60 anciens crédits pèsent plus que 15 nouveaux.",
    sections: [
      {
        h: "Pourquoi les anciens crédits dominent",
        p: "Le GPA cumulé moyenne tous les crédits suivis. Plus vous en avez, plus il est difficile de le déplacer. C'est pourquoi un mauvais semestre au début suit plus longtemps qu'un bon semestre plus tard.",
      },
      {
        h: "Utilisez les points de qualité si vous les avez",
        p: "Si votre relevé indique les points de qualité et les crédits tentés, le calcul est exact. Si vous ne connaissez que le GPA, cette formule donne le même résultat.",
      },
    ],
    faqs: [
      {
        q: "Cela remplace-t-il le GPA officiel ?",
        a: "Non. C'est une projection avec vos chiffres. Votre établissement applique ses propres règles pour les cours repris, les crédits transférés et l'arrondi.",
      },
      {
        q: "Quels crédits utiliser pour la période en cours ?",
        a: "Les crédits dans lesquels vous êtes inscrit, pas le nombre de cours. Une période à temps plein représente souvent 12 à 18 crédits.",
      },
    ],
  },

  "grade-point-converter": {
    name: "Convertisseur de points de note",
    short: "Convertissez entre notes lettres, pourcentages et points.",
    title: "Convertisseur de points de note — Lettres, pourcentages et points",
    description:
      "Convertissez une note lettres en points, un pourcentage en note lettres ou des points en lettre, avec un barème modifiable adapté à votre établissement.",
    h1: "Convertisseur de points de note",
    lede: "Passez des lettres aux pourcentages et aux points sans deviner le barème de votre établissement.",
    steps: [
      "Choisissez le sens de la conversion.",
      "Saisissez la note lettres, le pourcentage ou les points.",
      "Ouvrez le barème pour ajuster seuils et points.",
      "La conversion se met à jour avec le barème.",
    ],
    formula:
      "Les points de note viennent du barème de votre établissement, pas d'une formule universelle. Les pourcentages deviennent des lettres selon le seuil minimal de chaque lettre.",
    example:
      "Sur un barème américain standard, un B+ vaut 3,3 points et couvre 87–89%. Sur un barème pondéré 5,0, le même B+ vaut 4,3 points : la lettre est identique, les points non.",
    sections: [
      {
        h: "Il n'existe pas de conversion universelle",
        p: "Un pourcentage reste un pourcentage, mais ce qui compte comme A varie de 90% à 93% selon l'établissement, et les points vont d'un barème 4,0 à 5,0. Utilisez le tableau modifiable pour refléter votre règlement.",
      },
      {
        h: "Pourquoi A+ vaut souvent 4,0",
        p: "Beaucoup d'universités plafonnent à 4,0 et traitent A+ comme un A. D'autres accordent 4,3. Aucune n'a tort : ce sont des politiques différentes.",
      },
    ],
    faqs: [
      {
        q: "Comment convertir un pourcentage en GPA 4,0 ?",
        a: "Trouvez la lettre que votre établissement associe à ce pourcentage, puis lisez ses points. Il n'existe pas de formule directe, car la correspondance est une règle locale.",
      },
      {
        q: "Puis-je enregistrer mon barème ?",
        a: "Oui. Le barème modifié est stocké dans votre navigateur et utilisé par les outils de GPA, de pourcentage et de conversion de cet appareil.",
      },
    ],
  },

  "study-time-calculator": {
    name: "Calculateur de temps de travail",
    short: "Planifiez le temps de travail nécessaire avant un examen.",
    title: "Calculateur de temps de travail — Combien d'heures réviser ?",
    description:
      "Estimez le temps de travail total, puis le nombre de minutes par jour et de séances nécessaires avant l'examen.",
    h1: "Calculateur de temps de travail",
    lede: "Transformez votre liste de révisions en un plan quotidien réaliste avant l'examen.",
    steps: [
      "Indiquez combien de thèmes ou chapitres couvrir.",
      "Estimez les minutes nécessaires par thème.",
      "Saisissez le nombre de jours avant l'examen.",
      "Ajoutez la durée d'une séance et le nombre de séances par semaine.",
    ],
    formula:
      "Temps total = thèmes × minutes par thème\nPar jour = temps total ÷ jours avant l'examen\nSéances = ⌈temps total ÷ durée de séance⌉",
    example:
      "12 thèmes de 25 minutes font 300 minutes, soit 5 heures. Avec 7 jours, cela représente environ 43 minutes par jour : deux séances de 25 minutes avec une courte pause.",
    sections: [
      {
        h: "Le travail actif bat la relecture",
        p: "Un plan réaliste laisse de la place au rappel : fermer le livre, écrire ce dont on se souvient, puis vérifier. Vingt-cinq minutes d'auto-évaluation valent souvent mieux qu'une heure de surlignage.",
      },
      {
        h: "Gardez une marge",
        p: "Prévoyez de finir un jour plus tôt. Les plannings glissent, et la dernière soirée avant un examen sert mieux à une révision légère qu'à du nouveau contenu.",
      },
    ],
    faqs: [
      {
        q: "Combien de temps doit durer une séance ?",
        a: "La plupart des élèves se concentrent mieux par blocs de 25 à 50 minutes avec 5 à 10 minutes de pause.",
      },
      {
        q: "Et si j'ai moins de temps que prévu ?",
        a: "Priorisez les thèmes les plus probables et ceux que vous maîtrisez le moins. Le calculateur affiche le total honnête pour décider quoi réduire.",
      },
    ],
  },

  "study-timer": {
    name: "Minuteur de travail",
    short: "Un minuteur Pomodoro avec durées de travail et de pause réglables.",
    title: "Minuteur de travail — Pomodoro gratuit pour réviser",
    description:
      "Minuteur Pomodoro gratuit avec durées de concentration et de pause réglables, compteur de séries et son optionnel. Sans compte, rien à installer.",
    h1: "Minuteur de travail",
    lede: "Un minuteur de concentration dans votre navigateur : choisissez les durées, démarrez, et laissez-le compter.",
    steps: [
      "Réglez la durée de travail — 25 minutes pour le Pomodoro classique.",
      "Réglez une pause courte, souvent 5 minutes.",
      "Cliquez sur Démarrer et travaillez jusqu'à la fin du minuteur.",
      "À la sonnerie, prenez la pause puis démarrez la série suivante.",
    ],
    formula: null,
    example: null,
    sections: [
      {
        h: "Comment fonctionne la technique Pomodoro",
        p: "Vous travaillez par blocs courts et fixes, avec des pauses entre eux. La fin fixe facilite le démarrage et la pause préserve l'attention. Après quatre séries, prenez une pause plus longue de 15 à 30 minutes.",
      },
      {
        h: "Adaptez le minuteur à vous",
        p: "Si 25 minutes sont trop courtes, essayez 50 avec 10 de pause. Si vous perdez souvent le fil, descendez à 15. La bonne durée est celle que vous pouvez répéter cinq fois sans appréhension.",
      },
    ],
    faqs: [
      {
        q: "Le minuteur continue-t-il si je ferme l'onglet ?",
        a: "Non. Il fonctionne dans la page : gardez l'onglet ouvert. Sur téléphone, laissez l'écran allumé.",
      },
      {
        q: "Puis-je couper le son ?",
        a: "Oui, avec le bouton son en haut à droite du minuteur. Le choix s'applique immédiatement.",
      },
    ],
  },

  "study-planner": {
    name: "Planificateur de travail",
    short: "Organisez les tâches par matière et par date, sur votre appareil.",
    title: "Planificateur de travail — Organiser ses tâches par matière",
    description:
      "Un planificateur simple : ajoutez des tâches, associez une matière et une date, cochez-les et gardez tout dans votre navigateur sans compte.",
    h1: "Planificateur de travail",
    lede: "Une courte liste de ce qui vient ensuite, organisée par matière et par date.",
    steps: [
      "Formulez la tâche précisément, par exemple « finir les exercices du chapitre 4 ».",
      "Ajoutez la matière pour filtrer ensuite.",
      "Indiquez une date s'il y a une échéance.",
      "Cochez les tâches terminées : elles restent sur cet appareil.",
    ],
    formula: null,
    example: null,
    sections: [
      {
        h: "Les petites tâches se terminent",
        p: "« Réviser la biologie » est difficile à commencer. « Lire les pages 40 à 52 et écrire cinq questions » est facile à démarrer et à finir. Découpez chaque matière en tâches réalisables en une fois.",
      },
      {
        h: "Enregistré en local, pas en ligne",
        p: "Votre planificateur est stocké uniquement dans ce navigateur. Rien n'est envoyé et il n'y a pas de compte — mais il ne suivra pas sur un autre appareil et disparaîtra si vous effacez les données du navigateur.",
      },
    ],
    faqs: [
      {
        q: "Où sont stockées mes tâches ?",
        a: "Dans le stockage local de votre navigateur, sur cet appareil. Elles ne sont jamais envoyées à un serveur.",
      },
      {
        q: "Puis-je l'utiliser sur téléphone ?",
        a: "Oui, sur toutes les tailles d'écran. Les tâches sont enregistrées séparément par appareil et par navigateur.",
      },
    ],
  },

  "exam-countdown": {
    name: "Compte à rebours des examens",
    short: "Comptez les jours restants avant chaque examen de votre liste.",
    title: "Compte à rebours des examens — Jours avant le prochain examen",
    description:
      "Ajoutez vos dates d'examen et voyez combien de jours il reste pour chacun. Les comptes à rebours sont enregistrés dans votre navigateur, sans compte.",
    h1: "Compte à rebours des examens",
    lede: "Tous vos examens sur une liste, avec les jours restants sous les yeux.",
    steps: [
      "Saisissez le nom de l'examen et choisissez la date.",
      "Ajoutez autant d'examens que nécessaire.",
      "Lisez les jours restants à côté de chacun.",
      "Supprimez un examen une fois passé.",
    ],
    formula: null,
    example: null,
    sections: [
      {
        h: "Pourquoi un compte à rebours aide",
        p: "Une date sur un programme s'ignore facilement, un nombre de jours restants non. Voir « 6 jours restants » transforme une intention vague en plan pour aujourd'hui.",
      },
      {
        h: "Planifiez à rebours",
        p: "Découpez les jours restants en blocs, un thème par bloc, et gardez le dernier pour des sujets d'entraînement. Le calculateur de temps de travail les convertit en minutes par jour.",
      },
    ],
    faqs: [
      {
        q: "Comment les jours sont-ils comptés ?",
        a: "Le compte compare la date du jour à celle de l'examen : demain affiche 1 jour, aujourd'hui affiche « Aujourd'hui ».",
      },
      {
        q: "Mes examens sont-ils enregistrés ?",
        a: "Oui, dans votre navigateur sur cet appareil. Ils ne sont envoyés nulle part.",
      },
    ],
  },
};

export default tools;