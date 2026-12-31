# ESCARX Games

Sitio estático en HTML5, CSS y JavaScript sin compilación ni dependencias de ejecución.

## Vista previa

Desde la raíz del repositorio con Python 3, ejecuta `python -m http.server 8000 --bind 127.0.0.1`. Abre [la portada local](http://127.0.0.1:8000/) y detén el servidor con Ctrl+C.

Prueba Inicio, Juegos, Contacto y los enlaces legales en móvil y escritorio. Cambia a EN, recarga y vuelve a ES. El español es el idioma inicial. La preferencia se guarda en localStorage si el navegador lo permite.

## Edición

- Duplica el artículo de index.html dentro de #juegos para añadir un título. Usa texto en español y el atributo data-en para la traducción de cada elemento de texto.
- site.js comparte encabezado, pie e idiomas. style.css contiene el diseño adaptable.
- Los recursos de marca utilizados son escarx.svg y mark.svg. Solo las ilustraciones hero.jpg y dodge.jpg son provisionales. Confirma las ilustraciones, la descripción y el enlace oficial a Google Play antes del lanzamiento.
- [Política de privacidad](privacy.html) y [Términos de servicio](terms.html) de Dodge Survival. Conserva ambas rutas. Cada página contiene los dos idiomas en bloques data-document. Comprueba ES y EN antes de publicar.

## GitHub Pages

El repositorio [escarx/escarx.github.io](https://github.com/escarx/escarx.github.io) sirve el sitio desde la raíz del dominio. No añadas el nombre del repositorio a las rutas.

- [Inicio](https://escarx.github.io/)
- [Política de privacidad](https://escarx.github.io/privacy.html)
- [Términos de servicio](https://escarx.github.io/terms.html)

Para publicar desde la rama principal, selecciona Settings → Pages → Deploy from a branch → main → / (root) y guarda la configuración. Después de cada despliegue, comprueba las tres URL en ambos idiomas. Conserva las rutas relativas de los recursos y los enlaces internos para que funcionen también en la vista previa local.
