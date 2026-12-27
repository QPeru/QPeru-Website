import { PEOPLE } from './team.js'

// Trabajos de integrantes del equipo. La autoría y el orden son los de cada publicación.
const autoresComunes = [PEOPLE.marco.nombre, 'Leonid Alemán Gonzales']

export const trabajosQubo = [
  {
    id: 'qubo-stability',
    title: 'Stability-Aware QUBO Feature Selection for Tabular Classification Under Repeated Nested Cross-Validation',
    description: {
      es: 'El estudio compara cuatro formulaciones QUBO para elegir variables en dos conjuntos de datos clínicos. La validación cruzada anidada y repetida permite evaluar el rendimiento de los clasificadores y la estabilidad de las variables seleccionadas.',
      en: 'The study compares four QUBO formulations for selecting features in two clinical datasets. Repeated nested cross-validation measures both classifier performance and the stability of the selected features.',
      qu: 'Iskay huñu qhali kaymanta khipurakunapi mayqan kaqninkunata akllanapaqmi tawa rikch’aq QUBO ruraykunata tupanachinku. Khipurakunata rakispa kutipaspapas yanaykunku, imayna t’aqasqankuta, sapa kutipi kikin kaqkunata akllasqankutapas yachanankupaq.',
    },
    metadata: {
      authors: [...autoresComunes, 'Charles Ignacio Mendoza Mollocondo', 'Nayer Tumi Figueroa',
        'Juan Carlos Juarez Vargas', 'Godofredo Quispe Mamani'],
      year: 2026,
      venue: 'International Journal of Advanced Computer Science and Applications, 17(2)',
      shortVenue: 'IJACSA',
      doi: '10.14569/IJACSA.2026.01702106',
      url: 'https://thesai.org/Publications/ViewPaper?Code=IJACSA&Issue=2&SerialNo=106&Volume=17',
      pdf: 'https://thesai.org/Downloads/Volume17No2/Paper_106-Stability_Aware_QUBO_Feature_Selection_for_Tabular_Classification.pdf',
    },
    relations: [
      { source: 'algorithms/optimization', relationType: 'uses', evidence: 'QUBO con restricciones de cardinalidad y regularización de la estabilidad.' },
    ],
  },
  {
    id: 'qubo-ransomware',
    title: 'Quantum Inspired Feature Selection for Efficient Early Ransomware Detection',
    description: {
      es: 'Los autores usan QUBO y recocido simulado para seleccionar seis características de archivos ejecutables de Windows. En sus pruebas de detección temprana de ransomware, los clasificadores con esas seis características alcanzaron un rendimiento comparable al del conjunto completo.',
      en: 'The authors use QUBO and simulated annealing to select six features of Windows executables. In early ransomware detection experiments, classifiers using these features performed comparably to those trained on the full feature set.',
      qu: 'QUBO nisqawan, simulated annealing nisqawan ima Windowspi puriq programakunap suqta kaqninta akllarqanku. Ransomware nisqata ñawpaqtaraq riqsinapaq yanaykuptinkuqa chay suqta kaqllawanpas llapan kaqkunawan hina llamk’arqan.',
    },
    metadata: {
      authors: [...autoresComunes, 'Renzo Apaza Cutipa'],
      year: 2025,
      venue: 'IEEE 5th International Conference on Advanced Learning Technologies on Education & Research (ICALTER), 1–5',
      shortVenue: 'ICALTER',
      doi: '10.1109/ICALTER69698.2025.11355118',
      url: 'https://ieeexplore.ieee.org/document/11355118/',
    },
    relations: [
      { source: 'algorithms/optimization', relationType: 'uses', evidence: 'Selección de variables mediante QUBO y recocido simulado.' },
      { source: 'machine-learning/efficiency', relationType: 'applies', evidence: 'Comparación del modelo con seis variables frente al conjunto completo para reducir el coste de la detección.' },
    ],
  },
]

// Solo los trabajos visibles se incluyen en Artículos, Proyectos y el explorador.
export const mostrarTrabajosQubo = false
export const publicaciones = mostrarTrabajosQubo ? trabajosQubo : []

export const sinPublicaciones = {
  es: 'Por ahora no hay artículos disponibles.',
  en: 'There are no articles available yet.',
  qu: 'Kunanqa manaraq qillqasqakuna kanchu.',
}

export function citaPublicacion({ title, metadata: { authors, year, venue, doi } }) {
  return `${authors.join(', ')} (${year}). ${title}. ${venue}. https://doi.org/${doi}`
}
