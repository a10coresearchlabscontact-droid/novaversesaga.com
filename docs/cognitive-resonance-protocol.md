# D.U.V.S.™ — Cognitive Resonance Protocol v1.0

## Propósito narrativo
La selección de grupos de Astérios es un juego de afinidad ficticia; no una evaluación psicológica, un detector de mentiras ni una medida de inteligencia. El límite de tiempo invita a tomar decisiones espontáneas, pero no garantiza respuestas sinceras. El tiempo de respuesta no suma ni resta puntos.

## Arquetipos de las facciones
| Grupo | Núcleo narrativo | Motivaciones y preferencias | Fortalezas | Sombra dramática (personajes ficticios, no diagnóstico) |
|---|---|---|---|---|
| A — Aspids | Liderazgo estratégico, competición y ambición | Retos, deporte, logros, tácticas, influencia, iniciativa | Decisión, adaptación, recursos, perseverancia | Rivalidad excesiva, arrogancia, oportunismo o tentación de tomar atajos |
| B — BitKnows | Curiosidad intelectual y dominio técnico | Puzzles, ciencia, videojuegos, tecnología, experimentación y sistemas | Pensamiento analítico, invención, aprendizaje, atención al detalle | Perfeccionismo, sobreanálisis, aislamiento o dificultad para soltar un problema |
| C — C-Quantix | Coraje compasivo, originalidad y pertenencia | Artes, imaginación, aventuras, vínculos, defender a otros, explorar lo desconocido | Empatía, creatividad, valentía, inclusión, resiliencia | Idealismo excesivo, impulsividad altruista o sentirse fuera de lugar |

Los tres grupos tienen fortalezas y sombras; ninguno es moralmente superior. La asignación no pretende etiquetar a la persona real.

## Banco y selección
- Archivo de datos y motor: `resonance.js` (30 reactivos EN/ES, 3 alternativas por reactivo).
- Cinco categorías: decisión, competencia, curiosidad, valores/convivencia y estímulos visuales. Se toman dos preguntas de cada categoría sin repetir y se barajan preguntas y alternativas.
- Diez decisiones en total. 15 segundos como máximo en modalidad cronometrada. Duración máxima de respuesta: 150 segundos (2 min 30 s); responder en promedio en 9 segundos produce 90 segundos de juego.
- La modalidad sin cronómetro existe por accesibilidad; ambas funcionan con la misma puntuación.
- No se puede retroceder ni cambiar una respuesta ya registrada durante una partida. Se puede omitir una pregunta y se pasa a la siguiente al vencerse el plazo.
- Se necesitan al menos seis respuestas a situaciones sustantivas de las ocho disponibles: si no se alcanza ese mínimo, se invita a repetir sin adjudicar una facción de forma arbitraria.
- Si hay empate, primero se comparan las puntuaciones no visuales; únicamente un empate persistente permite elegir entre los grupos empatados.

## Puntuación lúdica
Cada opción de una situación asigna una contribución dominante de 4 puntos y una secundaria de 1 punto a otra facción. Cada estímulo visual aporta solamente 1 punto. Los colores y formas son un elemento estético, no evidencia científica de personalidad. La asociación de colores con los escudos es intencional y poco ponderada. Los pesos son diseño narrativo, no normas psicométricas validadas.
La ejecución es local y no requiere una base de datos remota. No se almacenan las respuestas del test. El guardado opcional existente del Linker conserva su grupo y configuración. Al ser código del navegador, la lógica puede inspeccionarse o manipularse; no promete una experiencia imposible de falsear.

## Validación de laboratorio
- 500 sesiones simuladas: 10 reactivos únicos, dos por categoría, orden de alternativas variable.
- Prueba de los tres resultados dominantes, rechazo de doble respuesta, caducidad sin puntos, mínimo de respuestas y opción sin límite.
- Prueba de lógica del temporizador con reloj simulado, cambio de idioma sin reiniciar, eventos obsoletos y retorno desde segundo plano.
- Verificación pendiente en navegadores y dispositivos físicos, especialmente Safari/iPhone.
