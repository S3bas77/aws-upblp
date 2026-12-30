# Guía visual

El sitio usa la identidad del AWS SBG UPB La Paz: el chip, las pistas de circuito y los iconos, sobre un fondo noche. Primero se muestra y después se explica.

## Colores

| Nombre | Color | Uso |
|---|---|---|
| Noche | `#160E30` | Fondo, y texto sobre colores vivos |
| Morado | `#C785FF` | Color principal |
| Lila | `#E9B3FB` | Acento suave |
| Verde | `#A0FF52` | Botones y datos importantes |
| Crema | `#FFF1F1` | Texto sobre noche y secciones claras |

Los colores están en `src/styles/global.css` y `src/lib/catalog.ts`, donde también se elige el color y el icono de cada tipo de evento.

## Tipografía

- Títulos y números: Ubuntu Sans Mono, en negrita.
- Texto: Sora.

## Iconos

- Los diez dibujos están en `src/lib/shapes.ts` y salen de `SBG_Iconos`.
- Un icono va siempre dentro de un cuadro de color sólido, nunca suelto ni transparente.
- Dos iconos iguales no van juntos. `npm test` lo revisa en los mosaicos.

## Formas y movimiento

- Esquinas rectas y líneas finas. Sin degradados.
- **Mosaico** (`Mosaic.astro`): el dibujo depende del texto en `seed`, así que cada página tiene siempre el mismo.
- **Portada con icono** (`IconCover.astro`): reemplaza la foto que falta.
- **Cambio de icono** (`.swap` y `.swap-next`, en `global.css`): el icono gira, se encoge y deja su lugar a otro.
- Todo movimiento se detiene si la persona pide menos movimiento en su equipo.

## Logo

- `logo-cream.svg` y `logo-night.svg`: el logo completo, sobre fondo oscuro o claro.
- `chip.svg`: solo el chip, para tamaños pequeños.
- `favicon.svg`: el icono de la pestaña.

Los iconos de interfaz vienen de [Lucide](https://lucide.dev/icons).
