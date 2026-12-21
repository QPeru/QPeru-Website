// Paletas de las escenas animadas (canvas / WebGL).
//   oscuro = "Nazca de noche": brillos rojos y dorados sobre negro (el diseño original)
//   claro  = "Nazca de día": tinta, rojo y oro sobre arena
// Cada escena elige su paleta según su sección anfitriona: la sección declara
// --escena: claro en el tema claro (ver usePaletaEscena). Sin esa declaración
// —tema oscuro o islas oscuras— la escena queda oscura.
// Formatos: los colores de canvas van en #rrggbb de 7 caracteres porque el
// código les añade el alfa en hex (color + '5e') o hace color.slice(0, 7).

export const ESTELAR = {
  oscuro: { tonos: ['#c91f32', '#e8ae58', '#ffcf83'], opacidad: 1 },
  claro: { tonos: ['#c8102e', '#a87a14', '#1c1b19'], opacidad: 0.7 },
}

// Esfera de Bloch y Machu Picchu (misionIlustraciones.js). También la usan
// PaisajeCuantico (portada) y la escena de valores.
export const MISION = {
  oscuro: {
    negro: '#080505',
    rojo: '#c91f32',
    oro: '#e8ae58',
    ambar: '#ffcf83',
    blanco: '#f8f6f5',          // reflejos de la esfera
    nucleo: '#f8f6f5',          // centro de las chispas
    texto: '#f8f6f5',           // eje y kets |0⟩ |1⟩ |ψ⟩
    sombra: 1,                  // multiplica los shadowBlur (resplandor)
    anilloMedio: '#5b1510',
    esfera: ['#221b18', '#170a0798', '#451409cb', '#af3d15e0'],
    bordeEsfera: '#d9bba2',
    composicion: 'screen',      // halos sobre la montaña
    montana: ['#210b07', '#50200a', '#190a07', '#08050515'],
    crestaLuz: ['#ffcf83', '#d88229', '#a74710'],
    crestaSombra: ['#a14a16', '#54220d', '#27120b'],
    crestaFin: '#08050551',
    primerPlano: ['#7e300d', '#4c1709', '#1a0805', '#080505'],
    frenteLuz: ['#e8ae58', '#a94214', '#1b0a08'],
    frente: ['#a43610', '#4a1109', '#1b0a08'],
    lado: '#49130c',
    techoLuz: ['#d37924', '#76320d', '#25100b'],
    techo: ['#68210d', '#43110b', '#25100b'],
    fundido: '#080505',         // franja inferior que funde con el fondo
  },
  claro: {
    negro: '#1c1b19',
    rojo: '#c8102e',
    oro: '#a87a14',
    ambar: '#b9862a',
    blanco: '#ffffff',
    nucleo: '#1c1b19',
    texto: '#1c1b19',
    sombra: 0,
    anilloMedio: '#b04a2a',
    esfera: ['#fffdf8', '#f5efe2cc', '#e9d8bccc', '#c8102e55'],
    bordeEsfera: '#a87a14',
    composicion: 'multiply',
    montana: ['#e6d6b8', '#d8c29c', '#ece0c8', '#f5f1e815'],
    crestaLuz: ['#c79a4a', '#d8b57a', '#e9d6b0'],
    crestaSombra: ['#b49a72', '#cdb994', '#e4d6bc'],
    crestaFin: '#f5f1e851',
    primerPlano: ['#d4bc94', '#cbb187', '#e6d8bf', '#f5f1e8'],
    frenteLuz: ['#c9a35a', '#b48a46', '#8c6c44'],
    frente: ['#a3825a', '#866a4a', '#6a5440'],
    lado: '#7a6248',
    techoLuz: ['#ead2a0', '#d4b47a', '#b08e56'],
    techo: ['#c6ac84', '#ae946e', '#927a5c'],
    fundido: '#f5f1e8',
  },
}

// Plataforma, chispas y fondo de la escena de valores (valoresEscena.js).
// Los iconos de las tarjetas no cambian: las tarjetas son islas oscuras.
export const VALORES = {
  oscuro: {
    fondo: '#0e0e0f',
    rojo: '#C91F32',
    vino: '#510E18',
    oro: '#E8AE58',
    ambar: '#FFCF83',
    nucleo: '#F8F6F5',
    sombra: 1,
    esfera: MISION.oscuro,
  },
  claro: {
    fondo: '#f5f1e8',
    rojo: '#c8102e',
    vino: '#dcc29c',
    oro: '#a87a14',
    ambar: '#b9862a',
    nucleo: '#1c1b19',
    sombra: 0,
    esfera: MISION.claro,
  },
}

// Globo de noticias (noticiasGlobo.js, WebGL). El sombreador tiene dos ramas:
// la oscura suma luz sobre carbón (original) y la clara entinta sobre pergamino.
// La órbita suma luz en oscuro y se pinta con mezcla normal en claro.
export const GLOBO = {
  oscuro: { claro: 0, mezcla: 'aditiva' },
  claro: { claro: 1, mezcla: 'normal' },
}

// Campo de energía del reglamento (ReglamentoEnergia.jsx). Colores en 'r, g, b'
// porque el código los interpola en rgba(...) con su propia opacidad.
export const REGLAMENTO = {
  oscuro: {
    orbitas: ['255, 162, 52', '255, 191, 89', '255, 41, 26'],
    cupula: ['#e35422', '#ff9a32'],   // puntos de la cúpula: lado rojo / lado ámbar
    nucleo: '255, 231, 178',          // destello que recorre cada órbita
    halo: 1,                          // 0 = sin resplandor alrededor del destello
    ondaResplandor: '241, 26, 13',
    ondaLinea: '255, 52, 28',
    ondaFina: '213, 17, 10',
    ondaPuntos: [255, 23, 11, 2],     // r, g, b y aumento de g por fila
  },
  claro: {
    orbitas: ['200, 16, 46', '168, 122, 20', '157, 29, 45'],
    cupula: ['#c8102e', '#a87a14'],
    nucleo: '28, 27, 25',
    halo: 0,
    ondaResplandor: '200, 16, 46',
    ondaLinea: '200, 16, 46',
    ondaFina: '157, 29, 45',
    ondaPuntos: [200, 16, 46, 0],
  },
}
