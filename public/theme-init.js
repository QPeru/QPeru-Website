// Ajusta el color de la barra del navegador (meta theme-color) al tema guardado
// antes del primer pintado. El atributo data-theme ya lo pone el script en línea
// de index.html (permitido en la CSP por su hash); este archivo es externo para no
// tener que cambiar ese hash. Sin preferencia clara se queda el color oscuro.
(function () {
  try {
    if (document.documentElement.getAttribute('data-theme') === 'light') {
      var meta = document.querySelector('meta[name="theme-color"]')
      if (meta) meta.setAttribute('content', '#F5F1E8')
    }
  } catch (e) { /* sin acceso al DOM: se queda el color oscuro */ }
})()
