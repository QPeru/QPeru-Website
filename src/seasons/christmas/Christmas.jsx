import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useLocation } from 'react-router-dom'
import Snow from './Snow'
import { Festoon, Garland, Stocking, Tree, Reindeer } from './Ornaments'
import './christmas.css'

function Trim({ placement, children }) {
  const ref = useRef(null)
  useEffect(() => {
    const element = ref.current
    let visible = false
    const sync = () => element.toggleAttribute('data-playing', visible && !document.hidden)
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      sync()
    })
    observer.observe(element)
    document.addEventListener('visibilitychange', sync)
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', sync)
    }
  }, [])
  return <div ref={ref} className={'solstice solstice-' + placement} aria-hidden="true" data-animation-disabled="true">{children}</div>
}

export default function Christmas() {
  const { pathname } = useLocation()
  const [landscape, setLandscape] = useState(null)
  const [footer, setFooter] = useState(null)
  const [notice, setNotice] = useState(null)
  const overlay = useRef(null)
  useEffect(() => {
    const root = document.documentElement
    root.dataset.season = 'christmas'
    window.dispatchEvent(new Event('qperu:weather'))
    return () => {
      delete root.dataset.season
      window.dispatchEvent(new Event('qperu:weather'))
    }
  }, [])
  useEffect(() => {
    setLandscape(document.querySelector('.qi-futuro'))
    setNotice(document.querySelector('.achievement-arte'))
    setFooter(document.querySelector('.qi-footer'))
  }, [pathname])
  useEffect(() => {
    const root = overlay.current
    const navbar = document.querySelector('header.nav')
    if (!navbar) return
    const size = new ResizeObserver(() => {
      root.style.setProperty('--header', navbar.offsetHeight + 'px')
    })
    size.observe(navbar)
    return () => size.disconnect()
  }, [])
  return <>
    {createPortal(
      <div className="solstice-overlay" data-season="christmas" aria-hidden="true" ref={overlay}>
        <Snow />
        <Trim placement="lights"><Garland /><Festoon side="left" /><Festoon side="right" /><Stocking side="left" /><Stocking side="right" /></Trim>
      </div>, document.body)}
    {landscape && createPortal(<Trim placement="landscape"><Tree /><Reindeer /></Trim>, landscape)}
    {notice && createPortal(<Trim placement="notice"><Garland /><Festoon side="left" /><Festoon side="right" /></Trim>, notice)}
    {footer && createPortal(<Trim placement="footer"><Tree /><Reindeer /></Trim>, footer)}
  </>
}
