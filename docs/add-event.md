# Página de un evento

La mayoría de los eventos no necesita nada: publícalos en Meetup y el sitio los muestra, primero en "Próximos" y después en "Pasados". Mira la [guía rápida](guia-rapida.md). Estos pasos son para un evento que merece su propia página.

Cada evento es una carpeta en `src/content/events`. Su nombre es la dirección: `taller-bedrock-2027` abre en `/eventos/taller-bedrock-2027` y en `/en/events/taller-bedrock-2027`.

## Antes del evento

Publícalo primero en Meetup. Después crea su página:

```sh
npm run events:sync -- --pages
```

El comando crea una carpeta por cada evento próximo de Meetup que no tenga página, con su fecha y su número. Abre la carpeta y complétala. El borrador dice que el evento es en línea: si es presencial, cambia `online` y agrega `venue`.

**`event.yaml`**

```yaml
type: workshop          # charla, workshop, hackathon, ia, certification, reinvent, news o comunidad
role: organizer         # organizer, co-organizer o supporter
start: 2027-03-11T19:00:00-04:00
end: 2027-03-11T21:00:00-04:00
online: false
venue:                  # bórralo si es en línea
  name: UPB
  address: Campus La Paz
  city: La Paz
meetupId: "123456789"   # el número en la dirección de Meetup
```

**`es.md`** y **`en.md`**

```markdown
---
title: Taller de Amazon Bedrock
summary: Una frase de 50 a 200 caracteres que explica el evento a alguien que nunca oyó hablar de él.
---

Aquí va el texto de la página.
```

Mientras `event.yaml` tenga `draft: true`, la página solo se ve con `npm run dev`. Borra esa línea para publicarla.

Hasta que el evento ocurra, la fecha y la hora de Meetup reemplazan a las del archivo. Si lo reprogramas, cambia las dos.

## Después del evento

1. Cuenta qué pasó en `es.md` y `en.md`: temas, ponentes y materiales.
2. Escribe el número de inscritos de Meetup en `registrations`.
3. Elige de una a cuatro fotos. Este comando reduce la foto y borra la ubicación que guarda el celular:

   ```sh
   npm run photo -- ~/Downloads/foto.jpg src/content/events/taller-bedrock-2027/cover.jpg
   ```

4. Agrega las fotos a `event.yaml`, con una descripción para quienes usan lector de pantalla:

   ```yaml
   cover:
     src: ./cover.jpg
     alt:
       es: Participantes del taller en el laboratorio de la UPB
       en: Workshop participants in a UPB lab
   gallery:
     - src: ./equipo.jpg
       alt:
         es: Un equipo presenta su proyecto
         en: A team presents its project
   ```

Sin portada, el sitio dibuja un mosaico con el color y el icono del tipo de evento. Publica solo fotos de personas que dieron su permiso.

## Revisar

```sh
npm run dev
npm run check
npm test
```
