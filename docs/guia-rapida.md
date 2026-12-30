# Guía rápida

Antes de cualquier comando, abre la carpeta del proyecto y ejecuta `nvm use 26`.

## Eventos

**Próximos.** Publícalos en Meetup. El sitio lee el calendario cada seis horas y los muestra solo.

**Pasados.** Al terminar, pasan solos a "Pasados". Meetup solo publica los diez últimos, así que guarda el historial una vez al mes:

```sh
npm run events:sync
```

El comando agrega los eventos nuevos a `src/data/eventos-pasados.json` y no cambia lo que ya escribiste. Para agregar uno a mano, copia un bloque dentro de los corchetes:

```json
{
  "titulo": "Nombre del evento",
  "fecha": "2026-06-15",
  "inicio": "19:00",
  "fin": "21:00",
  "lugar": "UPB, La Paz",
  "inscritos": 40,
  "enlace": "https://www.meetup.com/aws-sbg-at-bolivian-private-university-campus-fernando/events/NUMERO/"
}
```

- Separa los bloques con una coma. El orden no importa: el sitio los ordena por fecha.
- Para un evento virtual escribe `"lugar": "En línea"`.
- `inscritos` es opcional. Si dura varios días, agrega `"fechaFin": "2026-06-17"`.

## Fotos

Usa este comando. Reduce la foto y borra la ubicación que guarda el celular:

```sh
npm run photo -- ~/Descargas/foto.jpg src/assets/photos/community-day-bolivia-2026/1.jpg
```

| Carpeta en `src/assets/photos` | Dónde aparece |
|---|---|
| `community-day-bolivia-2026` | Santa Cruz, 29 de agosto |
| `student-community-day-bolivia-2026` | Cochabamba, 10 de octubre |
| `community-leadership-summit-2026` | Bogotá, 12 y 13 de noviembre |
| `road-to-certification` | Encabezado del Road to Certification (usa la primera) |

Numera las fotos: `1.jpg`, `2.jpg`, `3.jpg`. Con varias, la tarjeta se desliza. Publica solo fotos de personas que dieron su permiso.

## Enlaces, números y textos

- Redes, correo y ventana emergente: `src/data/site.yaml`.
- Números de la comunidad (`facts`) y textos: `src/i18n/es.json` y `src/i18n/en.json`. Cambia los dos.

## Ver los cambios

```sh
npm run dev
```
