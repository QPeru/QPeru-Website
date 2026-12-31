import sharp from 'sharp'
import { stat } from 'node:fs/promises'

// Se conservan las fuentes editoriales. Las variantes llevan sufijo propio,
// lo que permite reducir el peso sin degradar el original en cada compilación.
const tarjetas = [
  ['src/assets/charla-1/01.jpg', [480, 800]],
  ['src/assets/qiskit_fall_fest/hackathon_fases/grupal.jpg', [480]],
  ['src/assets/qiskit_fall_fest/hackathon_fases/panarama.jpg', [480]],
  ['src/assets/qiskit_fall_fest/hackathon_final/grupal.jpg', [480]],
  ['src/assets/qiskit_fall_fest/utec/grupal_utec.png', [480]],
  ['src/assets/qiskit_fall_fest/qcf/Captura de pantalla 2026-12-29 133045.png', [480, 695], 'afiche-ctf'],
  ['src/assets/qiskit_fall_fest/rural/arequipa_UCSP.png', [480, 685]],
  ['src/assets/qiskit_fall_fest/rural/puno_UNAP.png', [480, 697]],
  ['src/assets/qiskit_fall_fest/rural/arequipa_UCSM.png', [480, 681]],
  ['src/assets/qiskit_fall_fest/stage1/ignaguracion_ponentes.png', [480]],
]
const soloEventos = process.argv.includes('--eventos')
const files = process.argv.includes('--marca') ? [] : soloEventos ? tarjetas : [
  ...tarjetas,
  ['public/favicon.png', [96]],
  ['public/imagenes/noticias/qhack-2026/qhack_logo.png', [640, 1200]],
  ['public/imagenes/mascotas/condor_capucha.png', [480, 780]],
  ['public/imagenes/mascotas/mascota.png', [360, 720]],
  ['public/imagenes/mascotas/pinguino.png', [360, 720]],
  ['public/imagenes/mascotas/oso.png', [360]],
  ['src/assets/team/marco-mayta.png', [200]],
  ['src/assets/qiskit_fall_fest/qcf/ganadores.png', [800, 1597]],
  ['src/assets/qiskit_fall_fest/utec/grupal_utec.png', [800, 1518]],
  ['src/assets/qiskit_fall_fest/utec/expo_utec.png', [684]],
  ['src/assets/qiskit_fall_fest/stage1/ignaguracion_ponentes.png', [698]],
  ...['campus-pucp', 'valle-sagrado-pisac'].map(name => ['src/assets/noticias/' + name + '.jpg', [1280]]),
  ...['costa','sierra','selva'].flatMap(name => [
    ['public/imagenes/unete/unete-' + name + '.webp', [440]],
    ['public/imagenes/eventos/proximos/agenda-' + name + '.webp', [900]],
  ]),
]
sharp.concurrency(2)
if (!soloEventos) {
  const background = '#fff'
  const logo = sharp('src/assets/LOGO_VERSION_F.png')
    .trim({ background, threshold: 32 })
    .flatten({ background })
  // El favicon y el logo de Organization comparten la versión cuadrada de la marca.
  await logo.clone()
    .resize(448, 448, { fit: 'contain', withoutEnlargement: true, background })
    .extend({ top: 32, bottom: 32, left: 32, right: 32, background })
    .toFile('public/imagenes/marca/LOGO_VERSION_F.png')
  await logo
    .resize(1200, 630, { fit: 'contain', withoutEnlargement: true, background })
    .toFile('public/imagenes/marca/LOGO_VERSION_F-og.png')
}
for (const [input, widths, nombre] of files) {
  const original = (await stat(input)).size
  const base = nombre ? input.replace(/[^/]+$/, nombre) : input.replace(/\.[^.]+$/, '')
  for (const width of widths) {
    const output = base + '-' + width + '.webp'
    const result = await sharp(input).rotate().resize({width, withoutEnlargement:true})
      .webp({quality: width > 1000 ? 87 : 84, alphaQuality:95, effort:5, smartSubsample:true}).toFile(output)
    console.log(output, result.width, result.height, original, result.size)
  }
}
