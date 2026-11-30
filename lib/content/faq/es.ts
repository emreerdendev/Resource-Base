import type { FaqDoc } from "../types";

export const faqEs: FaqDoc = {
  title: "Preguntas frecuentes",
  intro: "Respuestas breves sobre el directorio, las contribuciones y tu cuenta.",
  sections: [
    {
      id: "general",
      title: "General",
      items: [
        {
          q: "¿Qué es Resource Base?",
          a: "Resource Base es un directorio gratuito con tres partes: recursos de desarrollo, diseño y más; empresas con la forma de postularse a cada una; y CV compartidos por la comunidad.",
        },
        { q: "¿Resource Base es gratis?", a: "Sí. Explorar, buscar y contribuir es gratis, y no hay ningún plan de pago." },
        {
          q: "¿Necesito una cuenta?",
          a: "No para explorar recursos y empresas. Necesitas una cuenta gratuita para abrir CV, guardar favoritos, seguir tus postulaciones y enviar sugerencias.",
        },
        {
          q: "¿En qué idiomas está disponible el sitio?",
          a: "La interfaz está disponible en inglés, turco, alemán, francés y español. Las descripciones de los recursos están sobre todo en inglés.",
        },
        {
          q: "¿Quién lo mantiene?",
          a: "Emre Erden creó Resource Base y revisa las contribuciones. El código fuente es público en GitHub.",
        },
      ],
    },
    {
      id: "resources",
      title: "Recursos",
      items: [
        {
          q: "¿Cómo se eligen los recursos?",
          a: "Se reúnen a mano y los sugiere la comunidad. Cada sugerencia se revisa antes de publicarse.",
        },
        {
          q: "¿Todos los recursos son gratuitos?",
          a: "No. Los recursos pueden indicar su precio, y puedes filtrar la lista para ver solo los gratuitos.",
        },
        {
          q: "¿Qué pasa con los enlaces rotos?",
          a: "Una comprobación automática visita los enlaces cada día. Un enlace se marca como roto solo tras dos fallos seguidos, así que una caída breve no basta.",
        },
      ],
    },
    {
      id: "companies",
      title: "Empresas y postulaciones",
      items: [
        {
          q: "¿De dónde salen los datos de las empresas?",
          a: "De fuentes públicas: correos para postularse, páginas de empleo y LinkedIn. Que una empresa aparezca no significa que esté contratando ahora ni que esté vinculada a Resource Base.",
        },
        {
          q: "¿Se puede corregir o eliminar una empresa?",
          a: "Sí. Usa el botón de sugerencia en la página de la empresa o escribe a emreerden@pm.me para pedir una corrección o eliminación.",
        },
        {
          q: "¿Quién puede ver mi seguimiento de postulaciones?",
          a: "Solo tú. Las empresas que guardas, su estado y tus notas son privados.",
        },
      ],
    },
    {
      id: "cvs",
      title: "CV",
      items: [
        {
          q: "¿Quién puede abrir un CV compartido?",
          a: "Solo los usuarios con sesión iniciada pueden abrir un CV. La lista con el puesto, el área y las tecnologías es visible para todos.",
        },
        {
          q: "¿Cómo comparto mi CV?",
          a: "Sube un PDF de hasta 2 MB en los ajustes de tu perfil. Se revisa antes de publicarse y puedes quitarlo cuando quieras.",
        },
      ],
    },
    {
      id: "contributing",
      title: "Contribuir",
      items: [
        {
          q: "¿Cómo sugiero un recurso o una empresa?",
          a: "Inicia sesión, abre el formulario y envía los datos. Se revisa y recibes un aviso cuando se aprueba o necesita cambios.",
        },
        {
          q: "¿Puedo corregir algo que está mal?",
          a: "Sí. Cada página de recurso o empresa tiene un botón de sugerencia para cambiar sus datos o avisar de que ya no existe.",
        },
        {
          q: "¿Se reconocen mis contribuciones?",
          a: "Sí. Los recursos y empresas aprobados muestran tu nombre de usuario, y la página de contribuciones incluye a todas las personas que han ayudado.",
        },
      ],
    },
    {
      id: "privacy",
      title: "Cuenta y privacidad",
      items: [
        { q: "¿Cómo puedo iniciar sesión?", a: "Con Google, GitHub, GitLab o con un correo y una contraseña." },
        {
          q: "¿Puedo exportar o eliminar mis datos?",
          a: "Sí. En los ajustes del perfil puedes exportar tus datos en JSON o eliminar tu cuenta de forma permanente.",
        },
        {
          q: "¿El sitio usa cookies?",
          a: "Las cookies esenciales mantienen tu sesión. Google Analytics guarda cookies solo si las aceptas en el aviso.",
        },
      ],
    },
  ],
};
