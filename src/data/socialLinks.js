// Links reales extraídos del linktree público de QPerú (linktr.ee/qperu).
export const WSP_COMUNIDAD = 'https://chat.whatsapp.com/IBLFbCfOPKw1Ye4AgLyT7O?s=qt&p=a&mlu=4&ilr=4&iam=0'
export const DISCORD_COMUNIDAD = 'https://discord.gg/rwYmaHmYHq'

// Formulario de inscripción (Google Forms u otro).
// TODO: pegar aquí la URL cuando esté listo; mientras esté vacío, el botón
// "Únete a la comunidad" no tiene destino.
export const FORM_URL = ''

export const iconosContacto = {
  linkedin: 'M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.9-3s-2.1 1.4-2.1 2.9v5.7H9.3V9h3.4v1.6h.1a3.7 3.7 0 0 1 3.3-1.8c3.6 0 4.3 2.4 4.3 5.4v6.3ZM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2ZM7.1 20.5H3.5V9h3.6v11.5ZM22.2 0H1.8A1.8 1.8 0 0 0 0 1.8v20.4A1.8 1.8 0 0 0 1.8 24h20.4a1.8 1.8 0 0 0 1.8-1.8V1.8A1.8 1.8 0 0 0 22.2 0Z',
  email: 'M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm1.4 2 6.6 5.4L18.6 7H5.4ZM19 8.4l-6.7 5.5a1 1 0 0 1-1.2 0L5 8.4V17h14V8.4Z',
}

export const socialLinks = [
  {
    id: 'instagram',
    label: 'Instagram',
    href: 'https://instagram.com/qperu.pe',
    path: 'M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm5 5.5a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9Zm0 2a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM17.5 6a1 1 0 1 0 0 2 1 1 0 0 0 0-2Z'
  },
  {
    id: 'x',
    label: 'X (Twitter)',
    href: 'https://x.com/qperu_pe',
    path: 'M3 3h4.6l4.1 5.6L16.6 3H21l-6.9 8.4L21.4 21h-4.6l-4.5-6.1L6.6 21H3l7.3-8.9L3 3Z'
  },
  {
    id: 'facebook',
    label: 'Facebook',
    href: 'https://www.facebook.com/people/QPeru/61593119074157/',
    path: 'M13.5 21v-7.2h2.4l.4-2.8h-2.8V9.2c0-.8.2-1.4 1.4-1.4h1.5V5.3c-.3 0-1.1-.1-2.1-.1-2.1 0-3.6 1.3-3.6 3.7v2.1H8.3v2.8h2.4V21h2.8Z'
  },
  {
    id: 'youtube',
    label: 'YouTube',
    href: 'https://www.youtube.com/channel/UCok8RKMsi5bJfHcu40p0Nxw',
    path: 'M21.6 7.7a2.6 2.6 0 0 0-1.8-1.9C18.1 5.3 12 5.3 12 5.3s-6.1 0-7.8.5A2.6 2.6 0 0 0 2.4 7.7 27 27 0 0 0 2 12a27 27 0 0 0 .4 4.3 2.6 2.6 0 0 0 1.8 1.9c1.7.5 7.8.5 7.8.5s6.1 0 7.8-.5a2.6 2.6 0 0 0 1.8-1.9c.3-1.4.4-2.9.4-4.3a27 27 0 0 0-.4-4.3ZM10 15V9l5.2 3-5.2 3Z'
  },
  {
    id: 'github',
    label: 'GitHub',
    href: 'https://github.com/QPeru',
    path: 'M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.8c-2.8.6-3.4-1.3-3.4-1.3-.5-1.1-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.7.4-1.1.6-1.4-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.5-1.3.1-2.7 0 0 .8-.3 2.7 1a9.3 9.3 0 0 1 4.9 0c1.9-1.3 2.7-1 2.7-1 .6 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.4 4.7-4.6 5 .4.3.7 1 .7 2v3c0 .3.2.6.7.5A10 10 0 0 0 12 2Z'
  },
  {
    id: 'email',
    label: 'Email',
    href: 'mailto:info@qperu.net',
    path: iconosContacto.email
  }
]

export const comunidadLinks = [
  {
    id: 'whatsapp',
    label: 'WhatsApp - comunidad QPerú',
    href: WSP_COMUNIDAD,
    path: 'M12 2a10 10 0 0 0-8.5 15.2L2 22l4.9-1.5A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-2.9.9.9-2.8-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1-.2.2-.7.8-.8 1-.1.2-.3.2-.6.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.6-1.2.1-.2 0-.4 0-.5L8.6 8.3c-.2-.4-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3 4.8 4.3.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.2-.3-.2-.5-.3Z'
  },
  {
    id: 'discord',
    label: 'Discord - comunidad QPerú',
    href: DISCORD_COMUNIDAD,
    path: 'M19.3 5.3A16.9 16.9 0 0 0 15.1 4l-.2.4c1.6.4 2.6 1 3.6 1.7a13.4 13.4 0 0 0-12.9 0c1-.7 2.2-1.3 3.6-1.7L9 4a16.9 16.9 0 0 0-4.2 1.3C2.4 8.9 1.7 12.4 2 15.8a17 17 0 0 0 5.2 2.6l.7-1.1a11 11 0 0 1-1.7-.8l.4-.3a12.2 12.2 0 0 0 10.8 0l.4.3c-.5.3-1.1.6-1.7.8l.7 1.1a17 17 0 0 0 5.2-2.6c.4-3.9-.6-7.4-2.7-10.5ZM9.5 13.8c-.8 0-1.5-.8-1.5-1.7s.7-1.7 1.5-1.7 1.5.8 1.5 1.7-.7 1.7-1.5 1.7Zm5 0c-.8 0-1.5-.8-1.5-1.7s.7-1.7 1.5-1.7 1.5.8 1.5 1.7-.7 1.7-1.5 1.7Z'
  }
]

export const redesFooter = [
  { id: 'whatsapp', label: 'WhatsApp', href: WSP_COMUNIDAD,
    path: 'M12 0C5.4 0 0 5.4 0 12c0 2.1.6 4.2 1.7 6L0 24l6.3-1.6c1.7.9 3.7 1.4 5.7 1.4h.1c6.6 0 12-5.4 11.9-11.9C24 5.4 18.6 0 12 0Zm0 21.9h-.1c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7.9 1-3.6-.2-.4a9.9 9.9 0 0 1-1.5-5.2c0-5.4 4.4-9.9 9.9-9.9 2.6 0 5.1 1 7 2.9a9.9 9.9 0 0 1 2.9 7c0 5.5-4.5 9.9-9.9 9.9Zm5.4-7.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.7 1-.9 1.2-.2.2-.3.2-.6.1-.3-.2-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.5-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5-.1-.2-.7-1.6-.9-2.2-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.2.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.2-.3-.2-.6-.4Z'
  },
  ...socialLinks.filter(({ id }) => id === 'instagram'),
  { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/company/qperu/posts/?feedView=all',
    path: iconosContacto.linkedin
  },
  ...socialLinks.filter(({ id }) => id !== 'instagram'),
]
