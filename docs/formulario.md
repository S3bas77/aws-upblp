# Formulario del Road to Certification

El formulario propio está en la página "Certificación" y guarda cada inscripción en una hoja de cálculo de Google. Mientras `formEndpoint` esté vacío, la página muestra el de Google Forms (`formUrl`).

## Conectarlo a la hoja

1. Abre la hoja de cálculo con la cuenta del grupo. En **Compartir**, cambia el acceso general a **Restringido**: ahí habrá datos personales.
2. Ve a **Extensiones → Apps Script**. Borra lo que haya, pega todo [`inscripciones.gs`](inscripciones.gs) y guarda.
3. Elige **Implementar → Nueva implementación**. En el engranaje, elige **Aplicación web**.
4. En **Ejecutar como**, elige **Yo**. En **Quién tiene acceso**, elige **Cualquier persona**. Eso permite enviar el formulario, no ver la hoja.
5. Pulsa **Implementar** y autoriza el acceso. Si Google avisa que no verificó la app, entra en **Configuración avanzada** y continúa: es tu propio código.
6. Copia la dirección de la aplicación web, que termina en `/exec`.
7. En `src/data/site.yaml`, quita el `#` de `formEndpoint` y pega la dirección. Publica el cambio.
8. Envía una inscripción de prueba. Debe aparecer en la pestaña "Inscritos", que se crea sola. Después borra esa fila.

## Cambios

- **Código de Apps Script:** después de editarlo, ve a **Implementar → Gestionar implementaciones**, pulsa el lápiz y elige **Nueva versión**. Así la dirección no cambia. Si cambian las columnas, la pestaña anterior se guarda con otro nombre y se crea una nueva.
- **Preguntas y carreras:** están en `src/components/SignupForm.astro`, y sus textos en `certification.form`, en `src/i18n`. Una pregunta nueva también necesita su columna en Apps Script.
- **Cerrar inscripciones:** pon un `#` delante de `formEndpoint` y de `formUrl`. El botón "Inscríbete" vuelve a llevar a Meetup.
