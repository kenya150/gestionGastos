---
name: Gestión de Gastos — MisGastos
description: Sistema visual editorial fintech, cálido y táctil para administrar finanzas personales sin conexión.
---

# Design System: Gestión de Gastos (`MisGastos`)

## Dirección visual

Interfaz editorial de finanzas personales: papel marfil, tinta carbón, acento coral y matices de salvia. Evita la apariencia convencional de un panel de administración: combina titulares serif, cifras tabulares, superficies cálidas, navegación lateral y una barra flotante compacta en móvil.

## Color y temas

Los tokens de `app/globals.css` controlan las superficies, el texto, los acentos semánticos y los botones. El tema oscuro sigue `prefers-color-scheme`.

### Tema claro

- Lienzo: `#F5F0E7`; superficies: `#FFFDF8`; paneles: `#EEE7DC`.
- Texto principal: `#28241F`; texto secundario: `#766E62`.
- Acción principal coral: `#BD4F3D`; ingresos/salud salvia: `#63816A`.
- Gastos y avisos: `#C78D3D`; botón de gasto `#AD5C32`; errores/destructivo: `#B7473F`.

### Tema oscuro

- Lienzo: `#211F1B`; superficies: `#2B2822`; paneles: `#373229`.
- Texto principal: `#F5EEE3`; texto secundario: `#B9AD9B`.
- Coral, salvia, ámbar y rojo se aclaran para conservar contraste.

## Tipografía

- UI: Plus Jakarta Sans, alojada localmente para mantener el uso offline.
- Títulos principales: Georgia/serif, peso medio y espaciado compacto.
- Importes, porcentajes y fechas: `font-variant-numeric: tabular-nums`.
- Inputs y controles de formulario conservan un mínimo de 16 px para evitar el zoom automático en iOS.

## Estructura y componentes

- Header translúcido y persistente, con marca tipográfica e indicadores compactos.
- Escritorio: rail lateral con las cuatro secciones y un resumen del saldo; área principal amplia con tarjetas editoriales.
- Móvil: navegación inferior flotante, contrastada y adaptada a `safe-area-inset-bottom`.
- Resumen: saldo como pieza visual principal, presupuesto, actividad, lectura del periodo y categorías interactivas.
- Registro: selector de ingreso/gasto, importes rápidos, formulario y simulación de impacto.
- Movimientos: búsqueda, filtros, orden, totales y acciones de editar/eliminar/deshacer.
- Preferencias: presupuesto, alertas, importación/exportación y borrado protegido.
- Los botones de acción usan coral, formas redondeadas y estados visibles; los valores financieros reciben jerarquía tipográfica.

## Instalación PWA

- El botón «Instalar» invoca el evento `beforeinstallprompt` cuando el navegador Chromium lo ofrece.
- Si no está disponible, abre instrucciones apropiadas para el dispositivo; los navegadores no permiten forzar desde una web el diálogo nativo.
- Safari en iOS requiere «Compartir» → «Agregar a pantalla de inicio».
- El sitio publicado debe servirse por HTTPS y contar con un manifiesto e iconos válidos. La PWA instalada oculta el botón.

## Interacción y accesibilidad

- Acciones táctiles de al menos 44 px cuando sea posible; foco visible y estados `aria` preservados.
- Animaciones breves para confirmar cambios; respetar `prefers-reduced-motion`.
- Alertas, importaciones y acciones destructivas mantienen su feedback y confirmación existentes.
- Los datos y funciones financieras permanecen locales; el cambio visual no altera su formato ni su persistencia.
