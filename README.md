# Meet & Coffee - Comunidad de Charlas de Tecnología

[![Bootstrap 5](https://img.shields.io/badge/Bootstrap-v5.3.3-purple?logo=bootstrap&logoColor=white)](https://getbootstrap.com/)
[![HTML5/CSS3/JS](https://img.shields.io/badge/Tech-HTML5%20%7C%20CSS3%20%7C%20JS%20ES6-orange?logo=javascript&logoColor=white)](#tecnologías-utilizadas)

## Descripción

Este proyecto es una plataforma web para **Meet & Coffee**, una comunidad dedicada a la organización y divulgación de charlas, eventos y simposios de tecnología en espacios de co-work, permitiendo a los usuarios conocer las ubicaciones de reuniones, informarse sobre expositores y leer detalles de eventos pasados. El objetivo de la modernización fue reestructurar por completo la maquetación web migrando a **Bootstrap 5.3.3**, reemplazando las antiguas reglas de diseño fijas e incompatibles con pantallas pequeñas por cuadrículas de rejilla responsivas, y corrigiendo enlaces y rutas de imágenes rotas. Además, se introdujo una nueva lógica en **JavaScript Vanilla ES6+** para gestionar inscripciones a las charlas a través de componentes interactivos modales y tooltips de redes sociales.

## Características (Features)

- **Diseño Adaptable (Responsive)**: Reestructuración de la cuadrícula rígida de 1917px en un diseño modular fluido compatible con teléfonos, tablets y computadoras.
- **Hero Responsivo**: Cabecera visual adaptada con gradiente y alineación de texto que se ajusta a pantallas reducidas de forma nativa.
- **Formulario de Registro en Modal**: Inclusión de un botón "Inscribirse ahora" en la charla que abre un modal de registro y valida los datos antes de cambiar dinámicamente el contenido del modal por un mensaje de éxito.
- **Ruta de Recursos Corregida**: Eliminación de barras iniciales absolutas en las imágenes de simposio (`/assets/img/...`) para permitir la ejecución local del proyecto.
- **Navegación entre Páginas**: Vinculación correcta de los enlaces de la navbar en la página del evento para redirigir a los anclajes de la página de inicio.
- **Conversión de Tooltips Automática**: Lógica en JS que lee los atributos `title` tradicionales del footer y los convierte en hermosos Tooltips flotantes de Bootstrap 5.

## Tecnologías utilizadas

- <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/html5/html5-original.svg" alt="HTML5" width="20"/> **HTML5**: Estructuración semántica y accesibilidad web.
- <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/css3/css3-original.svg" alt="CSS3" width="20"/> **CSS3**: Estilos adaptados con variables y fuentes de Google Fonts (Open Sans).
- <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/javascript/javascript-original.svg" alt="JS" width="20"/> **JavaScript ES6**: Manipulación de eventos, inyección dinámica en el modal de registro y auto-cierre de la barra colapsable.
- <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/bootstrap/bootstrap-original.svg" alt="Bootstrap" width="20"/> **Bootstrap 5.3.3**: Framework CSS para el diseño responsive y componentes interactivos.
- **Font Awesome 6**: Biblioteca de iconos de redes sociales y elementos de la interfaz.

## Vista Previa / Capturas

![Preview](./screenshot.png)

## Instalación / Cómo ejecutar

1. Clona el repositorio a tu máquina local:
   ```bash
   git clone https://github.com/tu-usuario/desafio-meet-coffee.git
   ```
2. Accede al directorio del proyecto:
   ```bash
   cd desafio-meet-coffee
   ```
3. Abre el archivo `index.html` en tu navegador web de preferencia para visualizar y probar el portal de charlas de tecnología.
