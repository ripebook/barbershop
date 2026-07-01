# BarberKing Pro - Landing Page

Landing page premium diseñada para el sector de barbería y cuidado personal masculino de gama alta. Construida con una arquitectura minimalista y optimizada para rendimiento y posicionamiento.

## Tecnologías Utilizadas

- HTML5 Semántico
- Tailwind CSS v4 (Compilado mediante CLI nativo)
- JavaScript Vanilla (ES6+)
- pnpm (Gestor de paquetes rápido y eficiente)
- serve (Servidor local estático para previsualización)

## Características y Secciones

- Navegación Interactiva: Navbar adhesivo con desenfoque de fondo (backdrop blur) que responde al desplazamiento del usuario.
- Diseño Adaptativo: Grilla de galería optimizada para visualización fluida en dispositivos móviles, tabletas y ordenadores.
- Sección de Tarifas: Tarjetas de servicios detalladas con transiciones y sombras de realce sutiles al posicionar el cursor.
- Carrusel de Testimonios: Control deslizante programado con JavaScript vanilla con transiciones suaves, controles manuales e indicadores dinámicos.
- Integración de Reservas: Botón flotante de contacto directo a WhatsApp con mensaje preconfigurado y llamada a la acción en la cabecera.
- Optimización SEO: Uso estructurado de etiquetas de encabezado (H1-H4), metadescripción descriptiva y atributos accesibles en elementos de control.

## Decisiones de Diseño

El diseño de BarberKing Pro adopta un enfoque visual denominado "Dark Luxury" o lujo oscuro, que busca transmitir sofisticación, exclusividad y profesionalismo mediante los siguientes criterios:

- Paleta de Colores: Se utiliza un fondo negro mate profundo para reducir la fatiga visual y destacar los elementos de contenido. Los acentos dorados en tono champán guían al usuario hacia las llamadas a la acción principales, evitando el uso de tonos amarillos brillantes que restan sobriedad.
- Tipografía Editorial: La tipografía con serifa Playfair Display en títulos evoca tradición y elegancia, combinada con Inter para el cuerpo del texto para garantizar una legibilidad excepcional en pantallas pequeñas.
- Animación Sutil: El efecto de aparición al hacer scroll (scroll reveal) mediante IntersectionObserver evita sobrecargar el hilo principal del navegador y aporta dinamismo a la navegación sin resultar molesto.

## Instalación y Configuración Local

Siga estos pasos para ejecutar y desarrollar el proyecto localmente:

1. Clonar el repositorio o acceder al directorio del proyecto:
   ```bash
   cd /home/frangarkl/Documents/Projects/barberking-pro
   ```

2. Instalar las dependencias de desarrollo utilizando pnpm:
   ```bash
   pnpm install
   ```

3. Ejecutar el script de desarrollo para compilar Tailwind CSS v4 y escuchar cambios en tiempo real:
   ```bash
   pnpm run dev
   ```

4. En otra terminal, inicie el servidor de previsualización estática:
   ```bash
   pnpm run preview
   ```

5. Abra su navegador en la dirección local indicada por el comando serve (habitualmente http://localhost:3000 o similar).

## Scripts Disponibles

- `pnpm run dev`: Compila la hoja de estilos en modo de escucha activa (`--watch`) para desarrollo.
- `pnpm run build`: Genera y minifica la hoja de estilos de producción para un rendimiento óptimo.
- `pnpm run preview`: Inicia el servidor estático local sirviendo el directorio `public/`.

## Estructura del Directorio

```
barberking-pro/
├── .gitignore
├── package.json
├── pnpm-lock.yaml
├── README.md
├── src/
│   └── input.css
└── public/
    ├── index.html
    ├── dist/
    │   └── style.css
    ├── js/
    │   └── main.js
    └── assets/
        └── img/
            ├── hero.jpg
            └── gallery-1.jpg a gallery-8.jpg
```


## Capturas de Pantalla

A continuación se muestran las capturas de pantalla de la landing page en sus versiones de escritorio y móvil, reflejando el diseño adaptativo y los estilos premium:

### Vista de Escritorio (Desktop)

<p align="center">
  <img src="public/assets/img/screenshots/hero-desktop.png" alt="BarberKing Pro Desktop - Hero" width="90%"><br>
  <em>Sección de Inicio (Hero)</em>
</p>

<p align="center">
  <img src="public/assets/img/screenshots/gallery-services-desktop.png" alt="BarberKing Pro Desktop - Galería y Servicios" width="90%"><br>
  <em>Secciones de Galería de Autor y Tarifas de Servicios</em>
</p>

<p align="center">
  <img src="public/assets/img/screenshots/testimonials-contact-desktop.png" alt="BarberKing Pro Desktop - Opiniones y Contacto" width="90%"><br>
  <em>Secciones de Opiniones de Clientes, Ubicación y Horarios de Atención</em>
</p>

### Vista Móvil (Mobile)

<p align="center">
  <img src="public/assets/img/screenshots/hero-mobile.png" alt="BarberKing Pro Mobile - Inicio" width="45%">&nbsp;&nbsp;&nbsp;&nbsp;
  <img src="public/assets/img/screenshots/gallery-mobile.png" alt="BarberKing Pro Mobile - Galería y Menú" width="45%"><br>
  <em>Adaptabilidad de la interfaz en dispositivos móviles (Inicio, Galería y Menú de navegación)</em>
</p>

## Licencia

Este proyecto está distribuido bajo la Licencia MIT.
