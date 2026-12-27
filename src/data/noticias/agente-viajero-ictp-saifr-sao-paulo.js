export default {
  es: [
    'El trabajo parte del problema del agente viajero: encontrar el camino más corto que visite todas las ciudades y vuelva al inicio. Antes de que un algoritmo cuántico (QAOA) lo resuelva, hay que “traducirlo” a qubits, y Maria comparó dos traducciones:',
    { lista: [
      ['One-hot', 'pregunta “¿va la ciudad A en la posición 1?”, y así con cada ciudad y posición.'],
      ['Matriz posicional (GPS)', 'Pregunta para cada par de ciudades si son consecutivas, o si una precede a la otra.'],
    ] },
    '¿Qué vio? Para entre 3 y 6 ciudades, GPS necesitó aproximadamente 3.3 veces más qubits pero sólo alrededor de 1.1 veces más profundidad y puertas CNOT que one-hot (con 4 o más ciudades), porque sus qubits interactúan con menos vecinos.',
    'En las simulaciones con 3 ciudades, one-hot encontró una ruta válida en 18 de 20 intentos y GPS en ninguno de los 17. Esto no es prueba aún de que GPS sea peor con QAOA: el optimizador tuvo pocas iteraciones y habría que probar con más.',
    'El siguiente trabajo consiste en evaluar GPS en quantum annealers, donde su estructura menos conectada podría jugar un papel ventajoso.',
    'Esta fue la primera presentación de Maria Pareja en una escuela de computación cuántica: un primer paso que la anima a seguir investigando y a compartir lo aprendido con la comunidad de QPerú.',
  ],
  en: [
    'The work starts with the traveling salesperson problem. What is the shortest route that visits every city and returns to the starting point? Before a quantum algorithm such as QAOA can tackle it, we need to translate the problem into qubits. Maria compared two ways of doing that.',
    { lista: [
      ['One-hot', '“Is city A in position 1?” The same question is asked for each city and each position.'],
      ['Positional matrix (GPS)', 'For each pair of cities, are they consecutive, or does one come before the other?'],
    ] },
    'What did she find? For 3 to 6 cities, GPS needed roughly 3.3 times as many qubits as one-hot. For 4 or more cities, its circuit depth and CNOT gate count were only about 1.1 times those of one-hot because its qubits interact with fewer neighbors.',
    'In simulations with 3 cities, one-hot found a valid route in 18 out of 20 attempts. GPS found none in 17 attempts. These results are too limited to conclude that GPS performs worse with QAOA. The optimizer ran for only a few iterations, and further tests with more iterations are needed.',
    'The next step is to evaluate GPS on quantum annealers, where its lower connectivity requirements could be an advantage.',
    'This was Maria Pareja’s first presentation at a quantum computing school. It encouraged her to keep doing research and to share what she learned with the QPerú community.',
  ],
  qu: [
    'Kay k’uskiyqa llaqtakunata puriq qhatuqpa sasachakuyninmantam qallarin. ¿Mayqan ñanta purispataq llapan llaqtakunaman chayaspa qallarisqanchikman aswan pisi ñanninta kutisunman? QAOA nisqa kuantika algoritmowan paskanapaqqa ñawpaqtaraqmi qubitkunaman tikrana. Mariaqa iskay hina tikraytam tupanachirqan.',
    { lista: [
      ['One-hot', '«¿A llaqtaqa ñawpaq ñiqipichu kanqa?» nispa sapa llaqtamanta, sapa ñiqimanta tapukun.'],
      ['Matriz posicional (GPS)', 'Iskay iskay llaqtamanta tapukun, qatinakunkuchu icha huknin ñawpaqta kanqa chayta yachanapaq.'],
    ] },
    '¿Imatataq tarirqan? 3 llaqtamanta 6 llaqtakamaqa GPS nisqan one-hot nisqap qubitninkunamanta 3,3 kuti hinata munarqan. 4 llaqtamanta wichaymanqa circuito nisqap ukhunpas, CNOT punkukunap yupayninpas 1,1 kuti hinallam karqan. Sapa qubit nisqaqa aswan pisi masinwanmi tinkun.',
    '3 llaqtawan yanaykuspaqa one-hot nisqawanmi 20 kutimanta 18 kutipi allin ñanta tarirqan. GPS nisqawanqa 17 kutipi yanaykuspapas manam huk kutillapas tarirqanchu. Kayllawanqa manaraqmi QAOA nisqawan GPS aswan pisi allin kasqanta yachayta atinchikchu. Allinchaq llamk’anaqa pisi kutillam kutiparqan. Aswan achkha kutim yanaykuna kanman.',
    'Qhipamanqa quantum annealer nisqakunapim GPS nisqata yanaykunqa. Chaypiqa pisi tinkuyllata munasqanmi yanapanman.',
    'Maria Parejaqa ñawpaq kutitam kuantika kumputasyun yachay wasipi k’uskiyninta riqsichirqan. Kaywanmi astawan k’uskinanpaq, yachasqanta QPerú aylluman willananpaqpas kallpachakun.',
  ],
}
