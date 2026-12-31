/**
 * Respuesta automática a mensajes del formulario de la web, con el dossier adjunto.
 *
 * NO está activado. Antes de activarlo:
 * 1. Sube dossier-servicios.docx a Google Drive y copia su ID en DOSSIER_FILE_ID.
 * 2. En Gmail, crea un filtro para los mensajes del formulario de Shopify y
 *    aplícales la etiqueta "Formulario web".
 * 3. Prueba con un correo tuyo antes de activar el disparador.
 *
 * Cada hilo recibe la respuesta una sola vez (se marca con la etiqueta "Dossier enviado").
 */
const DOSSIER_FILE_ID = 'PON_AQUI_EL_ID_DEL_DOSSIER';
const LABEL_FORM = 'Formulario web';
const LABEL_SENT = 'Dossier enviado';

function enviarDossierAFormularios() {
  const labelForm = GmailApp.getUserLabelByName(LABEL_FORM);
  if (!labelForm) return;
  const labelSent = GmailApp.getUserLabelByName(LABEL_SENT) || GmailApp.createLabel(LABEL_SENT);

  const threads = labelForm.getThreads(0, 20);
  const dossier = DriveApp.getFileById(DOSSIER_FILE_ID).getBlob();

  threads.forEach(function (thread) {
    if (thread.getLabels().some(function (l) { return l.getName() === LABEL_SENT; })) return;

    const message = thread.getMessages()[0];
    const nombre = (message.getFrom().split('<')[0] || '').trim() || 'hola';
    const cuerpo = [
      'Hola ' + nombre + ',',
      '',
      'Gracias por contactar con Air Web Management. Hemos recibido tu mensaje y te responderemos en menos de 24 horas laborables con una propuesta cerrada.',
      '',
      'Mientras tanto, te adjuntamos nuestro dossier de servicios, con los paquetes, el proceso de trabajo y las preguntas frecuentes.',
      '',
      'Un saludo,',
      'El equipo de Air Web Management',
      'adalycorporations@gmail.com'
    ].join('\n');

    thread.reply(cuerpo, { attachments: [dossier] });
    thread.addLabel(labelSent);
  });
}
