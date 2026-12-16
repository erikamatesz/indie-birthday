import type { Doc } from "../legal";

export const legalEs: { privacy: Doc; terms: Doc } = {
  privacy: {
    title: "Política de Privacidad",
    intro:
      "Indie Birthday es una libretita personal de cumpleaños. Esta política explica, en lenguaje sencillo, qué datos guarda la app, para qué y cómo puedes borrarlos.",
    blocks: [
      {
        h: "1. Qué guardamos",
        list: [
          "De tu cuenta de Google: tu correo y los datos básicos de perfil que Google envía al iniciar sesión (nombre y foto). Solo usamos el correo y el identificador de la cuenta para que puedas entrar.",
          "Lo que nos cuentas sobre ti: tu cumpleaños (para la cuenta regresiva), nombre o apodo y el color del pastel.",
          "Tus preferencias de idioma y tema.",
          "Los cumpleaños que añades: nombre, día, mes y, si quieres, año, color de la tarjeta, relación, ideas de regalo y número de WhatsApp.",
        ],
      },
      {
        h: "2. Para qué lo usamos",
        p: [
          "Solo para que la app funcione: mostrar tus cumpleaños, contar los días, preparar el calendario para imprimir y recordar tus preferencias. No usamos tus datos para publicidad, no creamos perfiles y no vendemos ni compartimos datos con terceros con fines comerciales.",
        ],
      },
      {
        h: "3. Quién ve tus datos",
        p: [
          "Cada cuenta solo ve sus propios cumpleaños. La base de datos usa reglas de seguridad por fila (RLS) que impiden que una cuenta lea o cambie los datos de otra.",
        ],
      },
      {
        h: "4. Dónde se guardan los datos",
        list: ["Supabase: base de datos e inicio de sesión.", "Vercel: alojamiento del sitio.", "Google: autenticación. Por ahora, entrar con Google es la única forma de acceder a la app."],
        p: ["Estos servicios pueden guardar datos fuera de tu país, según sus propias políticas de seguridad y privacidad."],
      },
      {
        h: "5. Cookies y almacenamiento en el navegador",
        p: [
          "La app no usa cookies de publicidad ni herramientas de análisis. Solo guarda en tu navegador lo necesario: tu sesión, el idioma elegido (la cookie \"lang\") y el tema (almacenamiento local).",
        ],
      },
      {
        h: "6. Datos de otras personas",
        p: [
          "Al añadir cumpleaños, guardas información de otras personas, como nombre, fecha y número de WhatsApp. Usa la app con fines personales y añade solo lo que esas personas estarían cómodas de ver anotado. El botón de WhatsApp solo abre una conversación en el propio WhatsApp cuando lo tocas.",
        ],
      },
      {
        h: "7. Durante cuánto tiempo",
        p: ["Mientras tu cuenta exista. Un cumpleaños borrado sale de la base de datos al instante. Al eliminar la cuenta, se borra todo."],
      },
      {
        h: "8. Tus derechos",
        p: [
          "Puedes ver, corregir y borrar tus datos en cualquier momento dentro de la app. En Ajustes, \"Eliminar mi cuenta\" borra de forma definitiva tu cuenta y todos tus cumpleaños.",
        ],
      },
      { h: "9. Cambios", p: ["Si esta política cambia, se actualizará la fecha en la parte superior de esta página."] },
    ],
  },
  terms: {
    title: "Términos de Uso",
    intro: "Al usar Indie Birthday, aceptas estos términos. Son cortos a propósito.",
    blocks: [
      {
        h: "1. El servicio",
        p: [
          "Indie Birthday es una app gratuita para anotar cumpleaños, ver cuánto falta para cada uno e imprimir un calendario. Se ofrece tal cual, por un proyecto independiente, y puede cambiar, dejar de estar disponible o cerrar.",
        ],
      },
      {
        h: "2. Tu cuenta",
        p: ["Por ahora, la única forma de entrar en la app es con una cuenta de Google. Eres responsable de lo que pase en tu cuenta. Mantén segura tu cuenta de Google."],
      },
      {
        h: "3. Uso adecuado",
        list: [
          "Usa la app con fines personales.",
          "Añade datos de otras personas con sentido común y respeto por su privacidad.",
          "No intentes acceder a datos de otras cuentas, sobrecargar el servicio ni usarlo para algo ilegal.",
        ],
      },
      {
        h: "4. Tus datos",
        p: ["Lo que añades sigue siendo tuyo. Puedes borrar cumpleaños o eliminar la cuenta cuando quieras. Consulta la Política de Privacidad para más detalles."],
      },
      {
        h: "5. Sin garantías",
        p: [
          "Hacemos lo posible para que la app funcione bien, pero no garantizamos que esté siempre disponible o libre de errores. No nos hacemos responsables de cumpleaños olvidados, recordatorios que no aparezcan ni pérdida de datos. Para fechas importantes, conviene tener un calendario impreso de respaldo.",
        ],
      },
      { h: "6. Cierre de cuentas", p: ["Las cuentas usadas para abusos o para incumplir estos términos pueden suspenderse o eliminarse."] },
      {
        h: "7. Cambios",
        p: ["Estos términos pueden actualizarse. La fecha en la parte superior indica la versión vigente, y seguir usando la app significa aceptarla."],
      },
    ],
  },
};
