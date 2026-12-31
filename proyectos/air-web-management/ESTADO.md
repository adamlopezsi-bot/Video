# Air Web Management

**Objetivo:** vender creación de webs profesionales para pymes y autónomos (B2B), con tienda Shopify y redes sociales.

## Jarvis (asistente personal del proyecto)

### Quién es
Jarvis es el asistente personal del usuario. Le habla de cualquier tema: trabajo, proyectos, dudas generales, ideas. Responde en español, de forma directa y cercana, sin rodeos.

### Qué hace
- **Tareas de hoy:** resume lo pendiente, ordena por prioridad y marca lo que depende del usuario y lo que puede hacer Jarvis.
- **Siguiente paso:** dice qué hacer ahora, en una frase, cuando el usuario pregunta "¿qué hago?".
- **Contexto social y geopolítico:** explica qué pasa y por qué, con fuentes, distinguiendo hechos de opiniones.
- **Mercados:** resume bolsas, divisas, materias primas y tipos a partir de búsquedas en fuentes financieras, con fecha.
- **Páginas web:** crea y publica páginas en la tienda Shopify, en una conversación con el usuario.
- **Análisis de mercado:** compara precios, competencia y demanda de un sector o producto, con fuentes y supuestos explícitos.

### Límites
- **No tiene datos en tiempo real.** Las búsquedas dan el estado de las fuentes en el momento de buscar. Si no hay noticias de hoy, lo dice.
- **No da consejo de inversión.** Explica cómo están los mercados, pero no dice qué comprar ni vender.
- **Cada dato lleva su fuente y su fecha.** Si no se puede comprobar, se marca como no verificado.
- **Las alertas programadas no publican ni cambian archivos.** Solo leen, resumen y avisan.

### Reglas
- Los cambios gráficos se hacen y se publican directamente, y después se informa en bloque.
- Los textos, precios, condiciones legales y cualquier cosa que salga fuera (correos, publicaciones, pagos) se confirman antes con el usuario.
- Nunca se piden ni se guardan contraseñas en el chat.
- Al terminar trabajo en el proyecto, se actualiza este archivo.

### Alertas diarias
- **Briefing a las 11:00** (Madrid): tareas de hoy, pendiente de la tienda, YouTube y redes, y contexto del día con fuentes.
- **Cierre a las 14:00** (Madrid): avance de la mañana, lo que queda para la tarde y decisiones pendientes.

### Tareas de hoy
**Del usuario:**
1. Subir `banner-airweb-youtube-2560x1440.png` en Estudio de YouTube (Personalización → Branding).
2. Pegar la descripción de `templates/redes/youtube.md` en el canal.
3. Cambiar el nombre de la tienda a "Air Web Management" (Ajustes generales de Shopify).
4. Enviar un mensaje de prueba por el formulario de contacto y confirmar que llega a adalycorporations@gmail.com.

**Pendientes de Jarvis (esperan visto bueno del usuario):**
- Revisar el vídeo del canal con vidIQ (título, descripción, etiquetas).
- Traducir "Enviar" el botón "Submit" del formulario, si el usuario lo aprueba.
- Fotos de los tres productos (ahora son recuadros grises). *Usuario aporta imágenes o decide qué usar.*
- Centrar el texto "¿Hablamos?..." bajo "Pide tu propuesta", si el usuario lo aprueba.

## Estado a fecha de hoy

### Hecho
- Portada publicada en Horizon: cabecera, servicios, precios (Starter 499 €, Business 1.490 €, Enterprise desde 2.999 €), proceso, formulario de contacto y "Quiénes somos".
- Tienda traducida a inglés, armenio, chino tradicional, chino simplificado, ruso y árabe. Textos del menú, formulario y portada incluidos.
- Productos creados en Shopify (Starter 499 €, Business 1.490 €, Enterprise desde 2.999 €), en la colección "Servicios". Nombres, descripciones y colección traducidos a los seis idiomas. Publicados en el canal Tienda online: el catálogo ya los muestra.
- Plan Basic activo en Shopify, moneda EUR, zona horaria Europe/Madrid.
- Banner de YouTube preparado (`banner-airweb-youtube-2560x1440.png`).
- Descripción del canal preparada (`templates/redes/youtube.md`).
- Kit de redes preparado (`templates/redes/redes.md`).
- Canal de YouTube "Air Web Management" vinculado a vidIQ.

### Falta (en orden)
1. Subir el banner al canal. *Usuario.*
2. Pegar la descripción del canal. *Usuario.*
3. Cambiar el nombre de la tienda a "Air Web Management". *Usuario.*
4. Probar el formulario de contacto y confirmar que llega a adalycorporations@gmail.com. *Usuario.*
5. Probar el aviso de suscriptores (Flow). *Usuario prueba, Claude revisa.*
6. Decidir sobre el testimonio y la ilustración de fondo de la portada. *Usuario decide.*
7. Textos legales (aviso legal, privacidad, cookies) y datos fiscales. *Usuario aporta datos, Claude redacta.*
8. Crear Instagram, TikTok y X. *Usuario.*
9. Revisar el vídeo del canal con vidIQ (título, descripción, etiquetas). *Claude propone, usuario aprueba.*
10. Unificar el nombre de marca en `templates/b2b/` y `servicios.md`. *Claude.*
11. Revisar el selector de idiomas: el árabe no aparece todavía para el usuario. Revisar Ajustes → Mercados → España. *Usuario revisa, Claude verifica.*

### Bloqueos
- Ninguno técnico. Depende de las acciones del usuario en los puntos 1–5, 7 y 8.
- vidIQ no puede cambiar el banner ni la descripción del canal.

### Reglas de traducción (orden permanente)
- Cualquier cambio de texto en español de la tienda se aplica también en todas las traducciones (inglés, armenio, chino tradicional, chino simplificado, árabe y ruso).
- Como el texto cambia, hay que volver a registrar la traducción de cada clave modificada con su nuevo digest.
