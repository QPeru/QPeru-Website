// Aplica el tema guardado antes del primer pintado (evita el destello oscuro → claro).
// Es un script clásico y bloqueante en <head>: la CSP (script-src 'self') no permite
// scripts en línea. Sin preferencia guardada no hace nada: el oscuro es el predeterminado.
(function () {
  try {
    if (localStorage.getItem('qperu-theme') === 'light') {
      document.documentElement.setAttribute('data-theme', 'light')
      var meta = document.querySelector('meta[name="theme-color"]')
      if (meta) meta.setAttribute('content', '#F5F1E8')
    }
  } catch (e) { /* almacenamiento bloqueado: se queda el oscuro */ }
})()
