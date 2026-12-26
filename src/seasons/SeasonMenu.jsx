import { useEffect, useRef } from 'react'
import { modes, readPreference, selectSeason } from './calendar'

const copy = {
  es: ['Tema estacional', 'Automático', 'Navidad', 'Desactivado', 'Cerrar'],
  en: ['Seasonal theme', 'Automatic', 'Christmas', 'Disabled', 'Close'],
  qu: ['Raymip rikch’aynin', 'Kikinmanta', 'Niñuchap paqariynin', 'Mana rayminiyuq', 'Wichq’ay'],
}

export default function SeasonMenu({ lang, close }) {
  const dialog = useRef(null)
  const labels = copy[lang] || copy.es
  const selected = readPreference() || 'AUTO'
  useEffect(() => {
    const node = dialog.current
    node.showModal()
    return () => { if (node.open) node.close() }
  }, [])
  return (
    <dialog className="season-settings" ref={dialog} onClose={event => {
      if (!event.currentTarget.open) close()
    }} aria-labelledby="season-title">
      <form method="dialog">
        <h2 id="season-title">{labels[0]}</h2>
        {modes.map((mode, index) => (
          <button key={mode} type="submit" aria-pressed={selected === mode} onClick={() => selectSeason(mode)}>
            {labels[index + 1]}
          </button>
        ))}
        <button type="submit">{labels[4]}</button>
      </form>
    </dialog>
  )
}
