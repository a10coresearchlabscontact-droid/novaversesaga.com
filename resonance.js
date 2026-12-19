/* NovaVerse™ — Cognitive Resonance Protocol v1.0
 * Fictional affinity game. No psychometric, honesty or intelligence claims.
 * Scores are game-design weights; visual choices carry 1 point vs 5 for scenarios.
 * Two random, nonrepeating questions from each of five categories. */
(function(global){
 'use strict';
 const bank=[
 {
  "id": "d01",
  "category": "decision",
  "en": "A team contest begins in ten seconds. What do you do first?",
  "es": "Una competencia por equipos comienza en diez segundos. ¿Qué haces primero?",
  "visual": false,
  "answers": [
   {
    "en": "Assign roles and set the pace.",
    "es": "Distribuyo los roles y marco el ritmo.",
    "score": [
     4,
     1,
     0
    ]
   },
   {
    "en": "Look for the scoring system.",
    "es": "Busco cómo funciona la puntuación.",
    "score": [
     1,
     4,
     0
    ]
   },
   {
    "en": "Make sure everyone has a role.",
    "es": "Me aseguro de que todos tengan un papel.",
    "score": [
     1,
     0,
     4
    ]
   }
  ]
 },
 {
  "id": "d02",
  "category": "decision",
  "en": "Your plan fails halfway through a mission.",
  "es": "Tu plan falla a mitad de una misión.",
  "visual": false,
  "answers": [
   {
    "en": "Change course immediately.",
    "es": "Cambio de rumbo de inmediato.",
    "score": [
     4,
     0,
     1
    ]
   },
   {
    "en": "Find the cause before trying again.",
    "es": "Busco la causa antes de volver a intentarlo.",
    "score": [
     0,
     4,
     1
    ]
   },
   {
    "en": "Try an unexpected approach.",
    "es": "Pruebo una alternativa inesperada.",
    "score": [
     0,
     1,
     4
    ]
   }
  ]
 },
 {
  "id": "d03",
  "category": "decision",
  "en": "Three doors open, but you can enter only one.",
  "es": "Se abren tres puertas, pero solo puedes entrar por una.",
  "visual": false,
  "answers": [
   {
    "en": "The one with a challenge ahead.",
    "es": "La que anuncia un desafío.",
    "score": [
     4,
     1,
     0
    ]
   },
   {
    "en": "The one with unfamiliar symbols.",
    "es": "La que tiene símbolos desconocidos.",
    "score": [
     0,
     4,
     1
    ]
   },
   {
    "en": "The one nobody else chooses.",
    "es": "La que nadie más elige.",
    "score": [
     1,
     0,
     4
    ]
   }
  ]
 },
 {
  "id": "d04",
  "category": "decision",
  "en": "Your team must choose a route across an unfamiliar island.",
  "es": "Tu equipo debe escoger una ruta por una isla desconocida.",
  "visual": false,
  "answers": [
   {
    "en": "The fastest route, with calculated risks.",
    "es": "La ruta más rápida, con riesgos calculados.",
    "score": [
     4,
     0,
     1
    ]
   },
   {
    "en": "The route with the best available data.",
    "es": "La ruta con los mejores datos disponibles.",
    "score": [
     1,
     4,
     0
    ]
   },
   {
    "en": "The route with the strangest discoveries.",
    "es": "La ruta con los descubrimientos más extraños.",
    "score": [
     0,
     1,
     4
    ]
   }
  ]
 },
 {
  "id": "d05",
  "category": "decision",
  "en": "An unexpected rule changes just before a game.",
  "es": "Una regla cambia justo antes de un juego.",
  "visual": false,
  "answers": [
   {
    "en": "Adapt my strategy and keep playing.",
    "es": "Adapto mi estrategia y sigo jugando.",
    "score": [
     4,
     1,
     0
    ]
   },
   {
    "en": "Figure out how the change affects the system.",
    "es": "Averiguo cómo afecta el cambio al sistema.",
    "score": [
     0,
     4,
     1
    ]
   },
   {
    "en": "Look for a new way to enjoy the challenge.",
    "es": "Busco una manera nueva de disfrutar el reto.",
    "score": [
     1,
     0,
     4
    ]
   }
  ]
 },
 {
  "id": "d06",
  "category": "decision",
  "en": "You have one minute to prepare for an unfamiliar challenge.",
  "es": "Tienes un minuto para prepararte para un reto desconocido.",
  "visual": false,
  "answers": [
   {
    "en": "Get moving and adjust along the way.",
    "es": "Empiezo y me ajusto sobre la marcha.",
    "score": [
     4,
     0,
     1
    ]
   },
   {
    "en": "Study the instructions and available tools.",
    "es": "Estudio las instrucciones y herramientas.",
    "score": [
     1,
     4,
     0
    ]
   },
   {
    "en": "Imagine several possible outcomes.",
    "es": "Imagino varios desenlaces posibles.",
    "score": [
     0,
     1,
     4
    ]
   }
  ]
 },
 {
  "id": "p01",
  "category": "competition",
  "en": "Choose your ideal Saturday at Astérios.",
  "es": "Elige tu sábado ideal en Astérios.",
  "visual": false,
  "answers": [
   {
    "en": "A tournament with a close final.",
    "es": "Un torneo con una final reñida.",
    "score": [
     4,
     1,
     0
    ]
   },
   {
    "en": "A new game, puzzle or coding project.",
    "es": "Un juego nuevo, puzzle o proyecto de código.",
    "score": [
     0,
     4,
     1
    ]
   },
   {
    "en": "An open creative workshop with friends.",
    "es": "Un taller creativo abierto con amigos.",
    "score": [
     1,
     0,
     4
    ]
   }
  ]
 },
 {
  "id": "p02",
  "category": "competition",
  "en": "Your friend beats your personal record.",
  "es": "Tu amigo supera tu récord personal.",
  "visual": false,
  "answers": [
   {
    "en": "Challenge them to a rematch.",
    "es": "Le propongo una revancha.",
    "score": [
     4,
     0,
     1
    ]
   },
   {
    "en": "Analyze what made their attempt better.",
    "es": "Analizo qué hizo mejor su intento.",
    "score": [
     1,
     4,
     0
    ]
   },
   {
    "en": "Celebrate, then suggest a new challenge together.",
    "es": "Celebro y propongo un reto nuevo juntos.",
    "score": [
     0,
     1,
     4
    ]
   }
  ]
 },
 {
  "id": "p03",
  "category": "competition",
  "en": "What makes a team victory memorable?",
  "es": "¿Qué hace memorable una victoria en equipo?",
  "visual": false,
  "answers": [
   {
    "en": "Overcoming a formidable rival.",
    "es": "Superar a un rival formidable.",
    "score": [
     4,
     1,
     0
    ]
   },
   {
    "en": "Discovering a clever solution.",
    "es": "Descubrir una solución ingeniosa.",
    "score": [
     0,
     4,
     1
    ]
   },
   {
    "en": "Sharing a moment nobody expected.",
    "es": "Compartir un momento que nadie esperaba.",
    "score": [
     1,
     0,
     4
    ]
   }
  ]
 },
 {
  "id": "p04",
  "category": "competition",
  "en": "Your club has an unusual opportunity to gain an advantage.",
  "es": "Tu club tiene una oportunidad inusual de ganar ventaja.",
  "visual": false,
  "answers": [
   {
    "en": "Assess the rules and act strategically.",
    "es": "Evalúo las reglas y actúo con estrategia.",
    "score": [
     4,
     1,
     0
    ]
   },
   {
    "en": "Find out exactly how the opportunity works.",
    "es": "Averiguo exactamente cómo funciona.",
    "score": [
     1,
     4,
     0
    ]
   },
   {
    "en": "Ask whether it would be fair to the others.",
    "es": "Me pregunto si sería justo para los demás.",
    "score": [
     1,
     0,
     4
    ]
   }
  ]
 },
 {
  "id": "p05",
  "category": "competition",
  "en": "Pick one badge to earn by the end of the year.",
  "es": "Elige una insignia que te gustaría ganar antes de fin de año.",
  "visual": false,
  "answers": [
   {
    "en": "Highest team ranking.",
    "es": "Mejor clasificación del equipo.",
    "score": [
     4,
     1,
     0
    ]
   },
   {
    "en": "Most inventive solution.",
    "es": "Solución más ingeniosa.",
    "score": [
     0,
     4,
     1
    ]
   },
   {
    "en": "Most meaningful contribution.",
    "es": "Aportación más significativa.",
    "score": [
     1,
     0,
     4
    ]
   }
  ]
 },
 {
  "id": "p06",
  "category": "competition",
  "en": "Your group is the underdog in a friendly contest.",
  "es": "Tu grupo es el menos favorecido en una competencia amistosa.",
  "visual": false,
  "answers": [
   {
    "en": "Find the winning tactic.",
    "es": "Encuentro la táctica ganadora.",
    "score": [
     4,
     0,
     1
    ]
   },
   {
    "en": "Find a pattern the favorites have missed.",
    "es": "Encuentro un patrón que los favoritos no vieron.",
    "score": [
     0,
     4,
     1
    ]
   },
   {
    "en": "Build a team around everyone's strengths.",
    "es": "Formo un equipo alrededor de las fortalezas de todos.",
    "score": [
     1,
     0,
     4
    ]
   }
  ]
 },
 {
  "id": "k01",
  "category": "curiosity",
  "en": "A strange object arrives at the laboratory.",
  "es": "Llega un objeto extraño al laboratorio.",
  "visual": false,
  "answers": [
   {
    "en": "Find out what it can do for the next mission.",
    "es": "Averiguo qué utilidad tiene en la próxima misión.",
    "score": [
     4,
     1,
     0
    ]
   },
   {
    "en": "Take measurements and investigate how it works.",
    "es": "Tomo medidas e investigo su funcionamiento.",
    "score": [
     0,
     4,
     1
    ]
   },
   {
    "en": "Imagine what stories it might hold.",
    "es": "Imagino las historias que podría contener.",
    "score": [
     1,
     0,
     4
    ]
   }
  ]
 },
 {
  "id": "k02",
  "category": "curiosity",
  "en": "Which room would you explore first after classes?",
  "es": "¿Qué sala explorarías primero después de clases?",
  "visual": false,
  "answers": [
   {
    "en": "The arena and strategy simulation.",
    "es": "La arena y el simulador de estrategia.",
    "score": [
     4,
     0,
     1
    ]
   },
   {
    "en": "The computer and invention lab.",
    "es": "El laboratorio de informática e invención.",
    "score": [
     1,
     4,
     0
    ]
   },
   {
    "en": "The studio of music, art and stories.",
    "es": "El estudio de música, arte e historias.",
    "score": [
     0,
     1,
     4
    ]
   }
  ]
 },
 {
  "id": "k03",
  "category": "curiosity",
  "en": "A newly discovered creature makes an unusual sound.",
  "es": "Una criatura recién descubierta emite un sonido extraño.",
  "visual": false,
  "answers": [
   {
    "en": "Watch how it moves and assess the situation.",
    "es": "Observo cómo se mueve y evalúo la situación.",
    "score": [
     4,
     1,
     0
    ]
   },
   {
    "en": "Record the sound and look for patterns.",
    "es": "Grabo el sonido y busco patrones.",
    "score": [
     0,
     4,
     1
    ]
   },
   {
    "en": "Try responding with a gentle sound.",
    "es": "Intento responder con un sonido suave.",
    "score": [
     1,
     0,
     4
    ]
   }
  ]
 },
 {
  "id": "k04",
  "category": "curiosity",
  "en": "Pick one thing to build with a weekend and a toolbox.",
  "es": "Elige algo para construir con un fin de semana y herramientas.",
  "visual": false,
  "answers": [
   {
    "en": "A device for an obstacle course.",
    "es": "Un dispositivo para una pista de obstáculos.",
    "score": [
     4,
     0,
     1
    ]
   },
   {
    "en": "A programmable gadget.",
    "es": "Un dispositivo programable.",
    "score": [
     1,
     4,
     0
    ]
   },
   {
    "en": "An interactive piece of art.",
    "es": "Una obra de arte interactiva.",
    "score": [
     0,
     1,
     4
    ]
   }
  ]
 },
 {
  "id": "k05",
  "category": "curiosity",
  "en": "You open a book with no title. What would you hope to find?",
  "es": "Abres un libro sin título. ¿Qué esperas encontrar?",
  "visual": false,
  "answers": [
   {
    "en": "A brilliant plan for an impossible challenge.",
    "es": "Un plan brillante para un desafío imposible.",
    "score": [
     4,
     1,
     0
    ]
   },
   {
    "en": "A collection of unsolved mysteries.",
    "es": "Una colección de misterios sin resolver.",
    "score": [
     0,
     4,
     1
    ]
   },
   {
    "en": "A story about someone finding their place.",
    "es": "Una historia sobre alguien que encuentra su lugar.",
    "score": [
     1,
     0,
     4
    ]
   }
  ]
 },
 {
  "id": "k06",
  "category": "curiosity",
  "en": "What makes a new video game irresistible to you?",
  "es": "¿Qué hace irresistible un videojuego nuevo?",
  "visual": false,
  "answers": [
   {
    "en": "A competitive challenge I can master.",
    "es": "Un reto competitivo que pueda dominar.",
    "score": [
     4,
     1,
     0
    ]
   },
   {
    "en": "Deep mechanics I can figure out.",
    "es": "Mecánicas complejas que pueda comprender.",
    "score": [
     0,
     4,
     1
    ]
   },
   {
    "en": "A world and characters I can connect with.",
    "es": "Un mundo y personajes con los que pueda conectar.",
    "score": [
     1,
     0,
     4
    ]
   }
  ]
 },
 {
  "id": "v01",
  "category": "values",
  "en": "Someone new is alone at a campus event.",
  "es": "Alguien nuevo está solo en un evento del campus.",
  "visual": false,
  "answers": [
   {
    "en": "Invite them to join my team's activity.",
    "es": "Le invito a participar en la actividad de mi equipo.",
    "score": [
     4,
     1,
     0
    ]
   },
   {
    "en": "Ask about the things they enjoy.",
    "es": "Le pregunto qué cosas disfruta.",
    "score": [
     0,
     4,
     1
    ]
   },
   {
    "en": "Sit with them and let them feel included.",
    "es": "Me siento con esa persona para que se sienta incluida.",
    "score": [
     1,
     0,
     4
    ]
   }
  ]
 },
 {
  "id": "v02",
  "category": "values",
  "en": "A teammate makes a mistake just before an exhibition.",
  "es": "Un compañero comete un error antes de una exhibición.",
  "visual": false,
  "answers": [
   {
    "en": "Take charge and keep the event moving.",
    "es": "Tomo la iniciativa para que el evento continúe.",
    "score": [
     4,
     0,
     1
    ]
   },
   {
    "en": "Help fix the specific mistake.",
    "es": "Ayudo a corregir el error concreto.",
    "score": [
     1,
     4,
     0
    ]
   },
   {
    "en": "Help them recover their confidence.",
    "es": "Le ayudo a recuperar la confianza.",
    "score": [
     0,
     1,
     4
    ]
   }
  ]
 },
 {
  "id": "v03",
  "category": "values",
  "en": "An unpopular idea is proposed in your group.",
  "es": "Surge una idea impopular dentro de tu grupo.",
  "visual": false,
  "answers": [
   {
    "en": "Consider whether it improves our position.",
    "es": "Considero si mejora nuestra posición.",
    "score": [
     4,
     1,
     0
    ]
   },
   {
    "en": "Test whether there is evidence for it.",
    "es": "Compruebo si hay evidencia a su favor.",
    "score": [
     0,
     4,
     1
    ]
   },
   {
    "en": "Give the person space to explain it.",
    "es": "Le doy espacio a la persona para explicarse.",
    "score": [
     1,
     0,
     4
    ]
   }
  ]
 },
 {
  "id": "v04",
  "category": "values",
  "en": "A friend offers you credit for work you did not do.",
  "es": "Un amigo te ofrece el mérito de un trabajo que no hiciste.",
  "visual": false,
  "answers": [
   {
    "en": "Decline and offer to lead the next project.",
    "es": "Lo rechazo y me ofrezco a liderar el próximo proyecto.",
    "score": [
     4,
     0,
     1
    ]
   },
   {
    "en": "Decline and clarify who did what.",
    "es": "Lo rechazo y aclaro quién hizo qué.",
    "score": [
     1,
     4,
     0
    ]
   },
   {
    "en": "Decline and make sure the contributor is recognized.",
    "es": "Lo rechazo y procuro que se reconozca a quien lo hizo.",
    "score": [
     0,
     1,
     4
    ]
   }
  ]
 },
 {
  "id": "v05",
  "category": "values",
  "en": "You meet a creature that everyone misunderstands.",
  "es": "Conoces a una criatura que todos malinterpretan.",
  "visual": false,
  "answers": [
   {
    "en": "Organize a calm, controlled encounter.",
    "es": "Organizo un encuentro tranquilo y controlado.",
    "score": [
     4,
     1,
     0
    ]
   },
   {
    "en": "Investigate its behavior before judging it.",
    "es": "Investigo su comportamiento antes de juzgarla.",
    "score": [
     0,
     4,
     1
    ]
   },
   {
    "en": "Find a way for it to feel accepted.",
    "es": "Busco una manera de que se sienta aceptada.",
    "score": [
     1,
     0,
     4
    ]
   }
  ]
 },
 {
  "id": "v06",
  "category": "values",
  "en": "Your closest friend chooses a different group.",
  "es": "Tu amigo más cercano elige otro grupo.",
  "visual": false,
  "answers": [
   {
    "en": "Suggest a friendly rivalry.",
    "es": "Le propongo una rivalidad amistosa.",
    "score": [
     4,
     1,
     0
    ]
   },
   {
    "en": "Compare our experiences and discoveries.",
    "es": "Comparamos experiencias y descubrimientos.",
    "score": [
     0,
     4,
     1
    ]
   },
   {
    "en": "Make sure our friendship stays unchanged.",
    "es": "Me aseguro de que nuestra amistad siga intacta.",
    "score": [
     1,
     0,
     4
    ]
   }
  ]
 },
 {
  "id": "s01",
  "category": "visual",
  "en": "Which light draws your attention first?",
  "es": "¿Qué luz atrae primero tu atención?",
  "visual": true,
  "answers": [
   {
    "en": "Red",
    "es": "Rojo",
    "score": [
     1,
     0,
     0
    ],
    "art": "sphere-red"
   },
   {
    "en": "Green",
    "es": "Verde",
    "score": [
     0,
     1,
     0
    ],
    "art": "sphere-green"
   },
   {
    "en": "Blue",
    "es": "Azul",
    "score": [
     0,
     0,
     1
    ],
    "art": "sphere-blue"
   }
  ]
 },
 {
  "id": "s02",
  "category": "visual",
  "en": "Choose a signal without decoding it.",
  "es": "Elige una señal sin descifrarla.",
  "visual": true,
  "answers": [
   {
    "en": "Arrow",
    "es": "Flecha",
    "score": [
     1,
     0,
     0
    ],
    "art": "sig-arrow"
   },
   {
    "en": "Grid",
    "es": "Cuadrícula",
    "score": [
     0,
     1,
     0
    ],
    "art": "sig-grid"
   },
   {
    "en": "Star",
    "es": "Estrella",
    "score": [
     0,
     0,
     1
    ],
    "art": "sig-star"
   }
  ]
 },
 {
  "id": "s03",
  "category": "visual",
  "en": "Which pattern would you wear on your Linker?",
  "es": "¿Qué patrón llevarías en tu Linker?",
  "visual": true,
  "answers": [
   {
    "en": "Chevron",
    "es": "Chevron",
    "score": [
     1,
     0,
     0
    ],
    "art": "sig-chevron"
   },
   {
    "en": "Orbit",
    "es": "Órbita",
    "score": [
     0,
     1,
     0
    ],
    "art": "sig-orbit"
   },
   {
    "en": "Wave",
    "es": "Onda",
    "score": [
     0,
     0,
     1
    ],
    "art": "sig-wave"
   }
  ]
 },
 {
  "id": "s04",
  "category": "visual",
  "en": "Which silhouette catches your eye?",
  "es": "¿Qué silueta llama tu atención?",
  "visual": true,
  "answers": [
   {
    "en": "Diamond",
    "es": "Rombo",
    "score": [
     1,
     0,
     0
    ],
    "art": "shape-diamond"
   },
   {
    "en": "Hexagon",
    "es": "Hexágono",
    "score": [
     0,
     1,
     0
    ],
    "art": "shape-hex"
   },
   {
    "en": "Circle",
    "es": "Círculo",
    "score": [
     0,
     0,
     1
    ],
    "art": "shape-circle"
   }
  ]
 },
 {
  "id": "s05",
  "category": "visual",
  "en": "Pick a glow for an unknown portal.",
  "es": "Elige un resplandor para un portal desconocido.",
  "visual": true,
  "answers": [
   {
    "en": "Amber",
    "es": "Ámbar",
    "score": [
     1,
     0,
     0
    ],
    "art": "sphere-amber"
   },
   {
    "en": "Teal",
    "es": "Turquesa",
    "score": [
     0,
     1,
     0
    ],
    "art": "sphere-teal"
   },
   {
    "en": "Violet",
    "es": "Violeta",
    "score": [
     0,
     0,
     1
    ],
    "art": "sphere-violet"
   }
  ]
 },
 {
  "id": "s06",
  "category": "visual",
  "en": "Select an energy trace.",
  "es": "Selecciona un rastro de energía.",
  "visual": true,
  "answers": [
   {
    "en": "Bolt",
    "es": "Rayo",
    "score": [
     1,
     0,
     0
    ],
    "art": "sig-bolt"
   },
   {
    "en": "Spiral",
    "es": "Espiral",
    "score": [
     0,
     1,
     0
    ],
    "art": "sig-spiral"
   },
   {
    "en": "Constellation",
    "es": "Constelación",
    "score": [
     0,
     0,
     1
    ],
    "art": "sig-constellation"
   }
  ]
 }
];
 const categories=['decision','competition','curiosity','values','visual'];
 const LIMIT_MS=15000;
 function shuffled(source,rng=Math.random){
  const list=source.slice();
  for(let i=list.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[list[i],list[j]]=[list[j],list[i]];}
  return list;
 }
 function createSession(timed=true,rng=Math.random){
  const questions=shuffled(categories.flatMap(category=>shuffled(bank.filter(q=>q.category===category),rng).slice(0,2)),rng).map(q=>({...q,answers:shuffled(q.answers,rng)}));
  return {timed:Boolean(timed),questions,index:0,answers:[]};
 }
 function record(session,index,choice){
  if(!session||session.index!==index||index<0||index>=session.questions.length)return false;
  const question=session.questions[index];
  if(choice!==null&&(!Number.isInteger(choice)||choice<0||choice>=question.answers.length))return false;
  session.answers.push({questionId:question.id,choice});
  session.index++;
  return true;
 }
 function score(session){
  const scores=[0,0,0],behaviorScores=[0,0,0];let answered=0,behaviorAnswered=0;
  session.answers.forEach((item,i)=>{
   const q=session.questions[i];
   if(!q||q.id!==item.questionId||item.choice===null)return;
   const a=q.answers[item.choice];if(!a)return;
   answered++;if(!q.visual)behaviorAnswered++;
   a.score.forEach((v,k)=>{scores[k]+=v;if(!q.visual)behaviorScores[k]+=v;});
  });
  const sufficient=session.index===session.questions.length&&behaviorAnswered>=6;
  const max=Math.max(...scores);
  let winners=sufficient?scores.map((v,i)=>v===max?i:-1).filter(i=>i>=0):[];
  if(winners.length>1){const strongest=Math.max(...winners.map(i=>behaviorScores[i]));winners=winners.filter(i=>behaviorScores[i]===strongest);}
  return {sufficient,answered,behaviorAnswered,scores,behaviorScores,winners};
 }
 global.NVResonance=Object.freeze({bank,createSession,record,score,LIMIT_MS});
})(globalThis);
