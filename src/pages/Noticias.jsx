import NoticiasSeccion from '../components/NoticiasSeccion'

// Página de Noticias (subíndice del menú "Blog").
// Toda la maquetación vive en NoticiasSeccion.jsx y todo el contenido
// editable en src/data/noticias.js; aquí solo se monta la sección.
export default function Noticias() {
  return <NoticiasSeccion />
}
