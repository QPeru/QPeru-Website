import { PassThrough } from 'node:stream'
import { Buffer } from 'node:buffer'
import { renderToPipeableStream } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import App from './App'
import { LanguageProvider } from './context/LanguageContext'
export { NOTICIAS, rutaNoticia } from './data/noticias'
export { EVENTOS, rutaEvento } from './data/eventos'

export function renderPage(path) {
  return new Promise((resolve, reject) => {
    const destination = new PassThrough()
    const chunks = []
    destination.on('data', (chunk) => chunks.push(chunk))
    destination.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')))
    destination.on('error', reject)
    const { pipe } = renderToPipeableStream(
      <StaticRouter location={path}>
        <LanguageProvider><App /></LanguageProvider>
      </StaticRouter>,
      { onAllReady: () => pipe(destination), onError: reject },
    )
  })
}
