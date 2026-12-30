# Actualizar el equipo

Cada persona tiene un archivo `.yaml` y una foto en `src/content/team`. La página "Equipo" aparece en el menú cuando hay al menos una persona.

1. Prepara una foto cuadrada, con la cara en el centro:

   ```sh
   npm run photo -- ~/Downloads/foto.jpg src/content/team/nombre-apellido.jpg
   ```

2. Crea `nombre-apellido.yaml`:

   ```yaml
   name: Nombre Apellido
   order: 1                      # posición en la página
   core: true                    # core team; con false sale en "Miembros por área"
   role: { es: Comunicación, en: Communications }
   photo: ./nombre-apellido.jpg
   certifications: [CLF]         # bórralo si no tiene
   links:                        # todos son opcionales; si no hay, escribe links: {}
     linkedin: https://www.linkedin.com/in/usuario/
     github: https://github.com/usuario
     builderCenter: https://builder.aws.com/community/@usuario
   ```

`certifications` acepta `CLF`, `AIF` y `SAA`. Para incluir otra, agrega su código y nombre en `src/lib/catalog.ts`, y su insignia en `src/assets/certs` y `src/views/Team.astro`.

Para quitar a alguien, borra sus dos archivos. Pide permiso antes de publicar una foto o un perfil.
