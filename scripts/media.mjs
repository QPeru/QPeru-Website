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
  ['src/assets/qiskit_fall_fest/qcf/ganadores.png', [480]],
  ['src/assets/qiskit_fall_fest/stage1/ignaguracion_ponentes.png', [480]],
]
const files = process.argv.includes('--eventos') ? tarjetas : [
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
for (const [input, widths] of files) {
  const original = (await stat(input)).size
  for (const width of widths) {
    const output = input.replace(/\.[^.]+$/, '-' + width + '.webp')
    const result = await sharp(input).rotate().resize({width, withoutEnlargement:true})
      .webp({quality: width > 1000 ? 87 : 84, alphaQuality:95, effort:5, smartSubsample:true}).toFile(output)
    console.log(output, result.width, result.height, original, result.size)
  }
}
