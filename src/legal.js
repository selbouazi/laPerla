// Textos legales (en castellano). Plantilla basada en la LSSI-CE, el RGPD y la LOPDGDD.
// IMPORTANTE: rellena los datos PENDIENTE en business.legal (content.js) y haz que un
// gestor o asesor revise estos textos antes de publicar.
import { business } from './content.js';

const L = business.legal;
const who = `${L.holder}${L.nif ? `, con NIF ${L.nif}` : ''}`;
const mail = L.email ? `, correo electrónico ${L.email}` : '';
const reach = L.email ? `escribiendo a ${L.email}` : `llamando al ${L.phone}`;

export const legalPages = {
  'aviso-legal': {
    title: 'Aviso legal',
    sections: [
      ['Titular del sitio web', [
        `En cumplimiento de la Ley 34/2002, de servicios de la sociedad de la información y de comercio electrónico (LSSI-CE), se informa de que este sitio web pertenece a ${who}, con domicilio en ${L.address}.`,
        `Contacto: teléfono ${L.phone}${mail}.`,
        ...(L.registry ? [L.registry] : []),
      ]],
      ['Objeto', [
        'Este sitio web informa sobre los productos y servicios de La Perla (pastelería, panadería, cafetería y catering) y facilita el contacto por teléfono y WhatsApp. No se realizan ventas en línea.',
      ]],
      ['Condiciones de uso', [
        'Quien visita el sitio se compromete a usarlo de forma lícita y a no dañar su funcionamiento. Los precios y productos mostrados son orientativos y pueden cambiar sin previo aviso; el presupuesto de catering se confirma siempre de forma personalizada.',
      ]],
      ['Propiedad intelectual', [
        'Los textos, fotografías, logotipo y diseño de este sitio pertenecen a su titular o se usan con autorización. No se permite su reproducción con fines comerciales sin permiso previo.',
      ]],
      ['Enlaces a terceros', [
        'El sitio enlaza a servicios de terceros (WhatsApp, Instagram, Google Maps). El titular no se hace responsable de sus contenidos ni de sus políticas, que conviene consultar en cada caso.',
      ]],
      ['Legislación aplicable', [
        'Este aviso legal se rige por la legislación española.',
      ]],
    ],
  },

  privacidad: {
    title: 'Política de privacidad',
    sections: [
      ['Responsable del tratamiento', [
        `${who}, con domicilio en ${L.address}, teléfono ${L.phone}${mail}.`,
      ]],
      ['Qué datos tratamos y para qué', [
        'Esta web no tiene formularios que envíen datos a nuestros servidores ni crea cuentas de usuario.',
        'El formulario de presupuesto solo prepara un mensaje en tu propio dispositivo y abre WhatsApp. Si decides enviarlo, recibiremos por WhatsApp los datos que escribas (nombre, fecha, número de personas y lo que nos cuentes) y tu número de teléfono. Lo mismo ocurre si nos llamas o escribes directamente.',
        'Usamos esos datos únicamente para responder a tu consulta, preparar tu presupuesto y, si lo contratas, gestionar el encargo.',
      ]],
      ['Base legal', [
        'La aplicación de medidas precontractuales a petición tuya y, en su caso, la ejecución del contrato (artículo 6.1.b del RGPD).',
      ]],
      ['Cuánto tiempo los conservamos', [
        'Durante el tiempo necesario para atender tu solicitud. Si se formaliza un encargo, durante los plazos que exija la normativa fiscal y mercantil.',
      ]],
      ['Con quién se comparten', [
        'No cedemos tus datos a terceros salvo obligación legal.',
        'La comunicación por WhatsApp está sujeta a la política de privacidad de WhatsApp (Meta). Si aceptas las cookies del mapa, Google tratará datos de navegación según su propia política. El proveedor de alojamiento de la web (Vercel Inc.) trata datos técnicos, como la dirección IP, para servir las páginas y por seguridad.',
        'Algunos de estos proveedores pueden tratar datos fuera del Espacio Económico Europeo con las garantías previstas en el RGPD, como el Marco de Privacidad de Datos UE-EE. UU.',
      ]],
      ['Tus derechos', [
        `Puedes ejercer tus derechos de acceso, rectificación, supresión, oposición, limitación del tratamiento y portabilidad ${reach} o en la tienda, en ${L.address}.`,
        'Si consideras que no hemos atendido correctamente tu solicitud, puedes presentar una reclamación ante la Agencia Española de Protección de Datos (www.aepd.es).',
      ]],
    ],
  },

  cookies: {
    title: 'Política de cookies',
    sections: [
      ['Qué son las cookies', [
        'Las cookies son pequeños archivos que los sitios web guardan en tu navegador. Algunas son necesarias para que la web funcione y otras, como las de terceros, solo se pueden usar con tu consentimiento.',
      ]],
      ['Qué usa esta web', [
        'Almacenamiento técnico propio: guardamos en tu navegador (localStorage y sessionStorage) el idioma elegido, tu decisión sobre las cookies y, mientras dura la visita, lo que añades en «Monta tu Sabe3». Es necesario para recordar tus preferencias y no requiere consentimiento.',
        'Cookies de terceros de Google Maps: solo si las aceptas, cargamos el mapa de Google, que puede instalar sus propias cookies para funcionar, recordar preferencias y con otros fines descritos en la política de Google (policies.google.com/technologies/cookies).',
        'No usamos cookies de analítica ni de publicidad propias.',
      ]],
      ['Cómo cambiar tu elección', [
        'Puedes aceptar o rechazar las cookies cuando quieras con el botón «Configurar cookies» del pie de la página. También puedes borrarlas o bloquearlas desde la configuración de tu navegador.',
        'Si las rechazas, el resto de la web funciona igual; solo no se mostrará el mapa, y podrás seguir usando el enlace «Cómo llegar».',
      ]],
    ],
  },
};

export const legalUpdated = L.updated;
