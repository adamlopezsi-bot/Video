/**
 * Respuesta automática a los mensajes del formulario de la web (Air Web Management),
 * con el dossier oficial adjunto.
 *
 * NO está activado. Pasos para activarlo (en la cuenta adalycorporations@gmail.com):
 * 1. Sube dossier-oficial.pdf a Google Drive y copia su ID en DOSSIER_FILE_ID.
 * 2. Pon TEST_EMAIL con tu correo para probar: todo se enviará a ese correo.
 *    Cuando la prueba sea correcta, deja TEST_EMAIL vacío para que llegue a las personas reales.
 * 3. Ejecuta enviarDossierAFormularios() una vez a mano y autoriza los permisos.
 * 4. Crea un disparador por tiempo (cada 5 minutos) para esta función.
 *
 * Cada mensaje del formulario recibe la respuesta una sola vez: el hilo se marca con la etiqueta "Dossier enviado".
 */
const DOSSIER_FILE_ID = '1KceYl1GTr1WTJ88WLKaTBC1NMXxp9kdP'; // dossier oficial en Drive (adalycorporations@gmail.com)
const TEST_EMAIL = ''; // p. ej. 'adamlopezsi@gmail.com' para probar
const LABEL_SENT = 'Dossier enviado';
const SEARCH = 'subject:"Nuevo mensaje de cliente" -label:"Dossier enviado" newer_than:2d';

function enviarDossierAFormularios() {
  GmailApp.getUserLabelByName(LABEL_SENT) || GmailApp.createLabel(LABEL_SENT);
  const label = GmailApp.getUserLabelByName(LABEL_SENT);
  const dossier = DriveApp.getFileById(DOSSIER_FILE_ID).getBlob();

  GmailApp.search(SEARCH, 0, 20).forEach(function (thread) {
    const texto = thread.getMessages()[0].getPlainBody();

    // El aviso de Shopify trae "Name:" y "Correo electrónico:" con los datos que escribió la persona.
    const nombre = extraer(texto, /Name:\s*(.+)/i) || 'hola';
    const correo = extraer(texto, /Correo electrónico:\s*(\S+@\S+)/i);
    if (!correo) return; // sin correo válido no enviamos nada

    const destino = TEST_EMAIL || correo;
    const asunto = 'Gracias por escribirnos. Aquí tienes nuestro dossier de servicios';
    const cuerpo = [
      'Hola ' + nombre + ',',
      '',
      'Gracias por contactar con Air Web Management. Hemos recibido tu mensaje y te responderemos en menos de 24 horas laborables con una propuesta cerrada.',
      '',
      'Mientras tanto, te adjuntamos nuestro dossier de servicios, con los paquetes, el proceso de trabajo y las preguntas frecuentes:',
      '',
      '- Starter (499 €): hasta 5 páginas, plantilla adaptada a tu marca y formulario de contacto.',
      '- Business (1.490 €): hasta 12 páginas, diseño a medida y tres meses de mantenimiento.',
      '- Enterprise (desde 2.999 €): alcance completo, integraciones a medida y mantenimiento anual.',
      '',
      'Si quieres adelantar la conversación, responde a este correo con una frase sobre tu negocio y lo que necesitas.',
      '',
      'Un saludo,',
      'El equipo de Air Web Management',
      'adalycorporations@gmail.com'
    ].join('\n');

    GmailApp.sendEmail(destino, asunto, cuerpo, {
      name: 'Air Web Management',
      replyTo: 'adalycorporations@gmail.com',
      attachments: [dossier]
    });
    thread.addLabel(label);
  });
}

function extraer(texto, patron) {
  const m = texto.match(patron);
  return m ? m[1].trim() : '';
}
