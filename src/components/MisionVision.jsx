import './MisionVision.css'

const labels = {
  es: ['Misión', 'Visión'],
  en: ['Mission', 'Vision'],
  qu: ['Rurayninchik', 'Aypananchik'],
}

function NarrativePanel({ id, label, content }) {
  const headline = `${id}-titulo`
  const hasPeriod = content.title2.endsWith('.')
  return (
    <section id={id} className={`qmv-panel qmv-${id}`} aria-labelledby={headline}>
      <div className="qmv-heading">
        <span className="qmv-kicker">{label}</span>
        <h2 id={headline}>
          {content.title1}<br />
          {hasPeriod ? <>{content.title2.slice(0, -1)}<span>.</span></> : content.title2}
        </h2>
      </div>
      <div className="qmv-copy">
        <p className="qmv-lede">{content.lede}</p>
        <p>{content.texto}</p>
      </div>
    </section>
  )
}

export default function MisionVision({ mision, vision, lang }) {
  const [missionLabel, visionLabel] = labels[lang] || labels.es
  return (
    <div className="qmv">
      <NarrativePanel id="mision" label={missionLabel} content={mision} />
      <NarrativePanel id="vision" label={visionLabel} content={vision} />
    </div>
  )
}
