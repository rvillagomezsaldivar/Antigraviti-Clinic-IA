# 🦷 Clinic IA — Landing Page Premium

> Landing page de lujo en modo oscuro para **Clinic IA**, clínica dental con tecnología de inteligencia artificial.

---

## 🚀 Stack Tecnológico

| Tecnología | Uso |
|-----------|-----|
| HTML5 Semántico | Estructura completa |
| CSS3 (Vanilla) | Estilos, animaciones, glassmorphism |
| JavaScript ES6+ | Interacciones, flip cards, contadores |
| Google Fonts | Plus Jakarta Sans + Inter |

---

## 🎨 Paleta de Colores

| Variable | Color | Uso |
|---------|-------|-----|
| `--primary-500` | `#10B981` | Color base principal |
| `--primary-400` | `#34d399` | Hover states, textos |
| `--primary-600` | `#059669` | Botones activos |
| `--bg-primary` | `#000000` | Fondo principal |
| `--bg-secondary` | `#09090B` | Secciones alternadas |
| `--text-primary` | `#FFFFFF` | Textos principales |
| `--text-tertiary` | `#A1A1AA` | Textos secundarios |

---

## 📁 Estructura del Proyecto

```
Tutorial Web YT/
├── index.html          ← Estructura HTML completa
├── styles.css          ← Estilos, animaciones, responsive
├── script.js           ← JavaScript (flip cards, contadores, scroll)
├── README.md           ← Este archivo
└── images/
    ├── logo.png           ✅ Logo generado con IA
    ├── hero_visual.png    ✅ Visual del hero 3D
    ├── service_1.png      ✅ Ortodoncia
    ├── service_2.png      ✅ Limpieza Dental
    ├── service_3.png      ✅ Blanqueamiento
    └── service_4.png      ✅ Implantes Dentales
```

---

## 📄 Secciones Incluidas

1. **🧭 Navbar** — Sticky con blur, logo, links de navegación, CTA
2. **🦸 Hero** — Título animado, visual 3D flotante, estadísticas, CTA doble
3. **✅ Social Proof** — Certificaciones y partners
4. **🔄 Servicios (Flip Cards)** — 6 cards con efecto flip 3D y imágenes reales
5. **⚡ Por Qué Nosotros** — 4 ventajas + Panel de diagnóstico IA animado
6. **💬 Testimonios** — 3 cards con glassmorphism
7. **🩺 Sobre Nosotros** — Logo + bio + skill bars animadas
8. **📩 Contacto** — Formulario completo + alternativas de contacto
9. **🦶 Footer** — Links en columnas + redes sociales

---

## ✨ Efectos y Animaciones

- **50 partículas flotantes** en el fondo
- **Flip cards 3D** (hover en desktop, tap en mobile)
- **Contadores animados** al entrar en viewport
- **Skill bars** con animación de llenado
- **Barras del dashboard** con animación retardada
- **Scroll reveal** con stagger effect (Intersection Observer)
- **Float animation** en elementos visuales del hero y about
- **Parallax suave** en partículas de fondo
- **Pulse glow** en botón CTA principal
- **Gradient shift** en botones primarios
- **Navbar blur** al hacer scroll

---

## 📱 Responsive Breakpoints

| Breakpoint | Descripción |
|-----------|-------------|
| `> 1200px` | Desktop XL — máximo esplendor |
| `768px–1023px` | Tablet — grids 2 columnas, hero centrado |
| `< 767px` | Mobile — 1 columna, menú hamburguesa |
| `< 480px` | Mobile S — ajustes adicionales de fuente y layout |

---

## 🛠️ Personalización Rápida

### Cambiar datos de contacto
En `index.html`, busca:
- `+34 900 000 000` → reemplaza con tu número real
- `Calle Principal 123` → reemplaza con tu dirección
- `https://wa.me/34600000000` → reemplaza con tu WhatsApp

### Cambiar color principal
En `styles.css`, modifica:
```css
--primary-500: #10B981; /* ← Cambia este HEX */
--primary-rgb: 16, 185, 129; /* ← Mismos valores en RGB */
```

### Agregar Google Analytics
Antes del cierre `</head>` en `index.html`:
```html
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

---

## 🚀 Cómo Publicar

### Opción 1: GitHub Pages (Gratis)
```bash
git init
git add .
git commit -m "Clinic IA landing page"
git remote add origin https://github.com/tu-usuario/clinic-ia.git
git push -u origin main
# Activar GitHub Pages en Settings → Pages
```

### Opción 2: Netlify (Gratis, drag & drop)
1. Ve a [netlify.com](https://netlify.com)
2. Arrastra la carpeta del proyecto
3. ¡Listo! Dominio personalizable

### Opción 3: Hosting tradicional (cPanel)
Sube todos los archivos mediante FTP a `public_html/`

---

## 📸 Imágenes Generadas con IA

| Archivo | Descripción | Estado |
|---------|-------------|--------|
| `logo.png` | Logo minimalista con tooth + neural network | ✅ |
| `hero_visual.png` | Visual 3D con forma dental holográfica | ✅ |
| `service_1.png` | Ortodoncia con brackets y acento verde | ✅ |
| `service_2.png` | Limpieza dental con herramientas | ✅ |
| `service_3.png` | Blanqueamiento con láser | ✅ |
| `service_4.png` | Implante de titanio macro | ✅ |
| `service_5.png` | Diseño de sonrisa (CSS visual) | 🎨 CSS |
| `service_6.png` | RX Digital IA (CSS visual) | 🎨 CSS |

---

## 📝 Créditos

- **Diseño & Desarrollo:** Antigravity AI Assistant
- **Fuentes:** Google Fonts (Plus Jakarta Sans, Inter)
- **Imágenes:** Generadas con IA (Gemini)
- **Año:** 2026

---

*© 2026 Clinic IA. Todos los derechos reservados.*
