import {AMAZON_AFFILIATE_TAG} from '../config/affiliate';
import {CANONICAL_ORIGIN} from '../config/seo';
import {LangCode} from '../types/remedy';

export type LegalSectionId = 'about' | 'privacy' | 'cookies' | 'legal' | 'contact';

export interface LegalModalCopy {
  labels: Record<LegalSectionId, string>;
  closeLabel: string;
  contactEmailLabel: string;
  supportEmailLabel: string;
  copyEmailLabel: string;
  emailCopiedLabel: string;
  openMailClientLabel: string;
  nameLabel: string;
  namePlaceholder: string;
  topicLabel: string;
  topics: string[];
  subjectLabel: string;
  messageLabel: string;
  subjectPlaceholder: string;
  messagePlaceholder: string;
  formValidationError: string;
  formSentNotice: string;
  footerCopyright: string;
  sections: {
    about: {
      title: string;
      subtitle: string;
      paragraphs: string[];
      pillarsTitle: string;
      pillars: {label: string; detail: string}[];
    };
    privacy: {
      title: string;
      updated: string;
      paragraphs: string[];
      adsenseHeading: string;
      adsenseParagraphs: string[];
      adsSettingsLabel: string;
      aboutAdsLabel: string;
      googlePoliciesLabel: string;
    };
    cookies: {
      title: string;
      paragraphs: string[];
      tcfNote: string;
      items: {name: string; detail: string}[];
      manageCookiesLabel: string;
    };
    legal: {
      title: string;
      identityHeading: string;
      identityItems: {label: string; value: string}[];
      paragraphs: string[];
    };
    contact: {
      title: string;
      intro: string;
      reasons: string[];
      note: string;
    };
  };
}

export const PUBLISHER_NAME = 'Bastelar Digital · bastelar.com (Responsable editorial: A. Romero)';
export const PUBLISHER_LOCATION = 'Madrid, España (Unión Europea)';
export const CONTACT_EMAIL = 'contacto@bastelar.com';
export const SUPPORT_EMAIL = 'romero.atecnica@gmail.com';
export const ADSENSE_PUBLISHER_ID = 'ca-pub-4319665628083464';

export const LEGAL_DICTIONARY: Record<LangCode, LegalModalCopy> = {
  en: {
    labels: {
      about: 'About Us',
      privacy: 'Privacy Policy',
      cookies: 'Cookies Policy',
      legal: 'Legal Notice',
      contact: 'Contact',
    },
    closeLabel: 'Close',
    contactEmailLabel: 'Domain Editorial & Legal Contact',
    supportEmailLabel: 'Technical Support Email',
    copyEmailLabel: 'Copy email',
    emailCopiedLabel: 'Email copied',
    openMailClientLabel: 'Send Message via Email App',
    nameLabel: 'Your Name',
    namePlaceholder: 'Optional name',
    topicLabel: 'Inquiry Type',
    topics: [
      'General Support & Feedback',
      'Editorial or Safety Suggestion',
      'Privacy / GDPR Rights Request',
      'Legal Notice & Advertising',
    ],
    subjectLabel: 'Subject',
    messageLabel: 'Message',
    subjectPlaceholder: 'Inquiry about HomeRemedySteps',
    messagePlaceholder: 'Write your question, safety suggestion, or privacy/legal request...',
    formValidationError: 'Please write a short message before opening your email client.',
    formSentNotice:
      'Your message is ready—your email app should open with the prefilled inquiry to contacto@bastelar.com. If it did not open, copy the address above directly.',
    footerCopyright: `© ${new Date().getFullYear()} HomeRemedySteps · bastelar.com`,
    sections: {
      about: {
        title: 'About HomeRemedySteps & bastelar.com',
        subtitle: 'Independent everyday reference utilities developed in Madrid, Spain',
        paragraphs: [
          'bastelar.com is an independent network of fast, ad-supported web utilities and practical reference guides built to answer everyday questions clearly without forced sign-ups, bloated scripts, or paywalls. HomeRemedySteps focuses on gentle, traditional everyday comfort and proven household care routines.',
          'Our educational and practical purpose is to replace vague internet guesses with exact kitchen measurements, water temperature guidelines, contact times, and clear illustrations. Whether checking a lukewarm salt-water gargle or descaling an electric kettle safely, each card puts safety boundaries upfront.',
          'HomeRemedySteps is designed and maintained by Bastelar Digital (A. Romero) in Madrid, Spain. Every guide is verified against established household chemistry compatibility rules (never mixing chlorine bleach with vinegar or citric acid), age restrictions (strictly prohibiting honey under 12 months), skin patch-testing reminders, and clear red-flag signs indicating when professional medical care is needed.',
        ],
        pillarsTitle: 'How Content Is Selected & Verified',
        pillars: [
          {
            label: 'Clear Proportions & Limits',
            detail: 'Every guide includes measured pantry amounts, lukewarm vs. cold cues, and time limits.',
          },
          {
            label: 'Safety-First Contraindications',
            detail: 'Visible caution boxes list incompatible surfaces (marble, granite, silk) and age/allergy limits.',
          },
          {
            label: '100% Client-Side Privacy',
            detail: 'Favorites, step checkmarks, and personal notes stay strictly in your browser localStorage.',
          },
        ],
      },
      privacy: {
        title: 'Privacy Policy',
        updated: 'Last updated: December 2026',
        paragraphs: [
          `HomeRemedySteps (${CANONICAL_ORIGIN}), operated by ${PUBLISHER_NAME} (${PUBLISHER_LOCATION}), runs 100% locally in your web browser without user registration or remote personal databases. Favorites, checked steps, and personal notes remain exclusively inside your browser's localStorage until you clear or export them.`,
          `Outbound product links point exclusively to Amazon Spain (www.amazon.es) with affiliate identifier tag=${AMAZON_AFFILIATE_TAG}. Once you leave this site, Amazon's privacy policy governs your browsing on amazon.es.`,
          `To exercise GDPR rights (access, rectification, erasure, restriction, or objection) or inquire about privacy, email ${CONTACT_EMAIL} or ${SUPPORT_EMAIL}.`,
        ],
        adsenseHeading: 'Google AdSense & DoubleClick Cookie Clause',
        adsenseParagraphs: [
          `This website uses Google AdSense (${ADSENSE_PUBLISHER_ID}) to display advertisements. Third-party vendors, including Google, use cookies—such as the DoubleClick cookie—to serve ads based on a user's prior visits to ${CANONICAL_ORIGIN} or other websites on the Internet.`,
          'Google’s use of advertising cookies (including DoubleClick / IDE / __gads) enables Google and its partners to serve ads to users based on their visit to this site and/or other sites across the Internet. For users in the European Economic Area (EEA), Spain, and the UK, ad delivery respects IAB TCF v2.2 consent signals.',
          'Users may opt out of personalized advertising at any time by visiting Google Ads Settings or the Digital Advertising Alliance opt-out portal at aboutads.info:',
        ],
        adsSettingsLabel: 'Google Ads Settings (adssettings.google.com)',
        aboutAdsLabel: 'YourAdChoices Opt-Out (aboutads.info)',
        googlePoliciesLabel: 'How Google uses cookies in advertising',
      },
      cookies: {
        title: 'Cookies & Consent Policy (EU / GDPR)',
        paragraphs: [
          'HomeRemedySteps does not place proprietary tracking cookies. Because we operate from Spain/EU and display ads via Google AdSense, our consent banner supports preference management aligned with GDPR and IAB TCF v2.2.',
        ],
        tcfNote:
          'You can accept, limit to essential storage, or update your consent decision at any time using the "Cookie Settings" button in the footer or via Google AdSense Privacy & Messaging controls.',
        items: [
          {
            name: 'Essential Local Storage (localStorage)',
            detail:
              'Stores your selected language (homeremedysteps_lang), saved remedy notes (homeremedysteps_user_state_v1), and cookie preference choice (homeremedysteps_consent_v1) on your device.',
          },
          {
            name: `Google AdSense & DoubleClick Cookies (${ADSENSE_PUBLISHER_ID})`,
            detail:
              'Third-party advertising cookies (such as DoubleClick IDE, NID, __gads, __gpi) used by Google and certified partners to deliver ads, cap frequency, measure performance, and prevent invalid traffic.',
          },
          {
            name: `Amazon Spain Affiliate Referral (amazon.es · tag=${AMAZON_AFFILIATE_TAG})`,
            detail:
              'Set by Amazon only if you choose to click an outbound recommendation link to www.amazon.es.',
          },
        ],
        manageCookiesLabel: 'Update Cookie Preferences',
      },
      legal: {
        title: 'Legal Notice & Publisher Identification',
        identityHeading: 'Publisher & Responsible Party (LSSI-CE / EU)',
        identityItems: [
          {label: 'Project & Network', value: PUBLISHER_NAME},
          {label: 'Canonical URL', value: CANONICAL_ORIGIN},
          {label: 'Domicile / City', value: PUBLISHER_LOCATION},
          {label: 'Domain Email', value: CONTACT_EMAIL},
          {label: 'Support Email', value: SUPPORT_EMAIL},
          {label: 'Activity', value: 'Free informational web tools & everyday reference guides (non-commercial direct sales)'},
        ],
        paragraphs: [
          'Informational & Medical Disclaimer: Wellness remedies provided on HomeRemedySteps are intended strictly for mild, everyday, self-limiting comfort and do not constitute medical diagnosis, advice, or treatment. Always consult a qualified healthcare professional for persistent, severe, or worsening symptoms.',
          'Household Material Safety: Always patch-test cleaning or stain-removal solutions on an inconspicuous area first. Never mix chlorine bleach with acids such as white vinegar or citric acid.',
          `Affiliate Disclosure: HomeRemedySteps participates in the Amazon EU Associates Program (www.amazon.es, tag=${AMAZON_AFFILIATE_TAG}) and may earn a modest commission from qualifying purchases at no extra cost to visitors.`,
          'Intellectual Property: Original copy, structured datasets, static SVG botanical illustrations, and source layout belong to Bastelar Digital / bastelar.com.',
        ],
      },
      contact: {
        title: 'Contact Us',
        intro: `Questions, editorial suggestions, broken link reports, or GDPR privacy requests for HomeRemedySteps (${CANONICAL_ORIGIN}) can be sent directly to ${CONTACT_EMAIL}.`,
        reasons: [
          'Technical support or accessibility feedback on any language view',
          'Editorial corrections, ingredient clarifications, or safety suggestions',
          'GDPR privacy rights, cookie inquiries, or legal notices',
        ],
        note: 'Fill in the form below to open your email client pre-addressed to contacto@bastelar.com, or copy the address directly.',
      },
    },
  },

  es: {
    labels: {
      about: 'Sobre nosotros',
      privacy: 'Privacidad',
      cookies: 'Cookies',
      legal: 'Aviso Legal',
      contact: 'Contacto',
    },
    closeLabel: 'Cerrar',
    contactEmailLabel: 'Correo electrónico oficial del dominio',
    supportEmailLabel: 'Correo técnico alternativo',
    copyEmailLabel: 'Copiar correo',
    emailCopiedLabel: 'Correo copiado',
    openMailClientLabel: 'Enviar mensaje por correo',
    nameLabel: 'Tu nombre',
    namePlaceholder: 'Nombre (opcional)',
    topicLabel: 'Motivo de consulta',
    topics: [
      'Soporte técnico y funcionamiento',
      'Sugerencia editorial o de seguridad',
      'Derechos de privacidad (RGPD) y cookies',
      'Aviso legal o publicidad',
    ],
    subjectLabel: 'Asunto',
    messageLabel: 'Mensaje',
    subjectPlaceholder: 'Consulta sobre HomeRemedySteps',
    messagePlaceholder: 'Escribe tu consulta, sugerencia editorial o solicitud de privacidad/legal...',
    formValidationError: 'Por favor, escribe un breve mensaje antes de enviarlo.',
    formSentNotice:
      'Tu mensaje está listo para enviarse a contacto@bastelar.com desde tu aplicación de correo. Si no se abrió automáticamente, copia la dirección superior.',
    footerCopyright: `© ${new Date().getFullYear()} HomeRemedySteps · bastelar.com`,
    sections: {
      about: {
        title: 'Sobre nosotros — HomeRemedySteps y bastelar.com',
        subtitle: 'Utilidades web prácticas y divulgación doméstica desarrolladas en Madrid, España',
        paragraphs: [
          'bastelar.com es una red independiente de herramientas web rápidas, gratuitas y enfocadas en resolver dudas cotidianas sin registros obligatorios ni suscripciones. Dentro de este ecosistema, HomeRemedySteps ofrece guías ilustradas de remedios caseros tradicionales para molestias leves diarias y trucos domésticos de limpieza y mantenimiento.',
          'Nuestro propósito educativo y práctico es sustituir recetas vagas por proporciones medibles, temperaturas seguras (agua tibia en lugar de hirviendo), tiempos claros de reposo e ilustraciones SVG comprensibles al instante, accesibles en 10 idiomas y preparadas para imprimir o guardar en el propio navegador.',
          'El proyecto está desarrollado y mantenido por Bastelar Digital (A. Romero) desde Madrid, España. Cada ficha se verifica atendiendo a tres criterios editoriales: compatibilidad química segura (prohibición estricta de mezclar lejía con ácidos como vinagre o ácido cítrico), límites de edad y alergias (nunca miel en menores de 12 meses y prueba previa en antebrazo) y señales claras para acudir al médico.',
        ],
        pillarsTitle: 'Cómo seleccionamos y verificamos los contenidos',
        pillars: [
          {
            label: 'Proporciones y tiempos concretos',
            detail: 'Indicamos cantidades exactas de despensa, temperatura segura y duración recomendada.',
          },
          {
            label: 'Prevención y contraindicaciones visibles',
            detail: 'Cada guía destaca incompatibilidades en superficies (mármol, granito, seda) y límites sanitarios.',
          },
          {
            label: 'Privacidad local sin cuentas',
            detail: 'Tus favoritos y notas se almacenan únicamente en tu navegador con respaldo JSON.',
          },
        ],
      },
      privacy: {
        title: 'Política de Privacidad',
        updated: 'Última actualización: diciembre de 2026',
        paragraphs: [
          `HomeRemedySteps (${CANONICAL_ORIGIN}), editado por ${PUBLISHER_NAME} (${PUBLISHER_LOCATION}), funciona al 100 % en local dentro de tu navegador sin registro de usuario ni base de datos personal remota. Tus favoritos, pasos marcados y notas se guardan exclusivamente en el localStorage de tu dispositivo.`,
          `Los enlaces de productos recomendados apuntan exclusivamente a Amazon España (www.amazon.es) con identificador tag=${AMAZON_AFFILIATE_TAG}. Al navegar en amazon.es rige la política de privacidad de Amazon.`,
          `Para ejercer tus derechos RGPD (acceso, rectificación, supresión, oposición o limitación) escribe a ${CONTACT_EMAIL} o ${SUPPORT_EMAIL}.`,
        ],
        adsenseHeading: 'Cláusula específica de Google AdSense y cookie de DoubleClick',
        adsenseParagraphs: [
          `Este sitio web utiliza Google AdSense (${ADSENSE_PUBLISHER_ID}) para mostrar publicidad. Proveedores terceros, incluido Google, utilizan cookies —como la cookie de DoubleClick— para mostrar anuncios en función de las visitas anteriores del usuario a ${CANONICAL_ORIGIN} o a otros sitios web en Internet.`,
          'El uso de cookies publicitarias por parte de Google (incluidas DoubleClick / IDE / __gads) permite a Google y a sus socios mostrar anuncios basados en las visitas realizadas por los usuarios a este sitio o a otras páginas web. En España y el Espacio Económico Europeo (EEE) se respetan las señales de consentimiento conforme al RGPD y al marco TCF v2.2 de IAB.',
          'Los usuarios pueden inhabilitar en cualquier momento la publicidad personalizada accediendo a Configuración de Anuncios de Google o al portal aboutads.info:',
        ],
        adsSettingsLabel: 'Inhabilitar en Configuración de anuncios de Google (adssettings.google.com)',
        aboutAdsLabel: 'Inhabilitar en YourAdChoices (aboutads.info)',
        googlePoliciesLabel: 'Cómo utiliza Google las cookies en publicidad',
      },
      cookies: {
        title: 'Política de Cookies y Consentimiento (RGPD / TCF v2.2)',
        paragraphs: [
          'HomeRemedySteps no instala cookies propias de rastreo. Al operar desde España / Unión Europea y utilizar Google AdSense, disponemos de un banner de consentimiento de preferencias compatible con el RGPD y preparado para convivir con el mensaje oficial TCF v2.2 de IAB en Google AdSense.',
        ],
        tcfNote:
          'Puedes aceptar, rechazar cookies no esenciales o modificar tu elección en cualquier momento desde el botón «Configurar cookies» del pie de página.',
        items: [
          {
            name: 'Almacenamiento local esencial (localStorage)',
            detail:
              'Guarda en tu dispositivo el idioma activo (homeremedysteps_lang), tus notas/favoritos (homeremedysteps_user_state_v1) y tu preferencia de cookies (homeremedysteps_consent_v1).',
          },
          {
            name: `Cookies de Google AdSense y DoubleClick (${ADSENSE_PUBLISHER_ID})`,
            detail:
              'Cookies publicitarias de terceros (como DoubleClick IDE, NID, __gads y __gpi) empleadas para servir anuncios automáticos, limitar la frecuencia de exposición, medir rendimiento y prevenir tráfico no válido.',
          },
          {
            name: `Referido de Amazon España (www.amazon.es · tag=${AMAZON_AFFILIATE_TAG})`,
            detail:
              'Solo se activa si el usuario pulsa voluntariamente un enlace hacia amazon.es para consultar o adquirir un producto.',
          },
        ],
        manageCookiesLabel: 'Cambiar preferencias de cookies',
      },
      legal: {
        title: 'Aviso Legal e Identidad del Responsable',
        identityHeading: 'Datos identificativos del titular (LSSI-CE / España)',
        identityItems: [
          {label: 'Titular / Red editorial', value: PUBLISHER_NAME},
          {label: 'Dominio canónico', value: CANONICAL_ORIGIN},
          {label: 'Domicilio / Ciudad', value: PUBLISHER_LOCATION},
          {label: 'Correo de contacto', value: CONTACT_EMAIL},
          {label: 'Correo de soporte', value: SUPPORT_EMAIL},
          {label: 'Actividad', value: 'Divulgación práctica gratuita y utilidades web informativas (sin venta directa)'},
        ],
        paragraphs: [
          'Exención de responsabilidad sanitaria: Las guías de bienestar cotidiano tienen carácter meramente informativo para molestias leves y pasajeras; en ningún caso sustituyen diagnóstico, prescripción ni consulta médica profesional.',
          'Compatibilidad doméstica: Realiza siempre una prueba en una pequeña zona poco visible antes de aplicar soluciones sobre tejidos, madera o piedra natural. Nunca mezcles lejía con vinagre, ácido cítrico ni amoníaco.',
          `Afiliación Amazon España: En calidad de Afiliado de Amazon España (www.amazon.es, tag=${AMAZON_AFFILIATE_TAG}), obtenemos ingresos por compras adscritas que cumplen los requisitos, sin coste adicional para el visitante.`,
          'Propiedad intelectual: Textos editoriales, ilustraciones SVG y código de HomeRemedySteps pertenecen a Bastelar Digital / bastelar.com.',
        ],
      },
      contact: {
        title: 'Contacto',
        intro: `Si necesitas soporte técnico, quieres proponer una mejora de seguridad/traducción o deseas ejercer tus derechos de privacidad respecto a HomeRemedySteps (${CANONICAL_ORIGIN}), escríbenos a ${CONTACT_EMAIL}.`,
        reasons: [
          'Soporte técnico, erratas o sugerencias sobre cualquier guía',
          'Propuestas editoriales o avisos de seguridad de ingredientes/superficies',
          'Ejercicio de derechos RGPD, consultas de cookies/AdSense o avisos legales',
        ],
        note: 'Completa el formulario para preparar tu mensaje hacia contacto@bastelar.com o copia la dirección con un clic.',
      },
    },
  },

  fr: {
    labels: {
      about: 'À propos',
      privacy: 'Confidentialité',
      cookies: 'Cookies',
      legal: 'Mentions légales',
      contact: 'Contact',
    },
    closeLabel: 'Fermer',
    contactEmailLabel: 'E-mail officiel du domaine',
    supportEmailLabel: 'Support technique',
    copyEmailLabel: 'Copier l’e-mail',
    emailCopiedLabel: 'Copié',
    openMailClientLabel: 'Envoyer par e-mail',
    nameLabel: 'Votre nom',
    namePlaceholder: 'Nom (facultatif)',
    topicLabel: 'Objet de la demande',
    topics: [
      'Support technique',
      'Suggestion éditoriale ou sécurité',
      'Droits RGPD & Confidentialité',
      'Mentions légales',
    ],
    subjectLabel: 'Objet',
    messageLabel: 'Message',
    subjectPlaceholder: 'Question sur HomeRemedySteps',
    messagePlaceholder: 'Votre question, correction ou demande légale...',
    formValidationError: 'Veuillez saisir un message avant l’envoi.',
    formSentNotice: 'Votre e-mail prérempli vers contacto@bastelar.com est prêt dans votre messagerie.',
    footerCopyright: `© ${new Date().getFullYear()} HomeRemedySteps · bastelar.com`,
    sections: {
      about: {
        title: 'À propos de HomeRemedySteps & bastelar.com',
        subtitle: 'Utilitaires pratiques développés à Madrid, Espagne',
        paragraphs: [
          'bastelar.com est un réseau indépendant d’outils web rapides et gratuits sans inscription. HomeRemedySteps propose des guides illustrés pour les petits maux du quotidien et l’entretien ménager naturel.',
          'Notre objectif pratique est d’offrir des proportions précises, des températures tièdes sûres et des schémas clairs dans 10 langues.',
          'Développé par Bastelar Digital (A. Romero) à Madrid (Espagne), chaque contenu est vérifié contre les mélanges chimiques dangereux (jamais d’eau de Javel avec vinaigre ou acide citrique) et les limites d’âge (pas de miel avant 12 mois).',
        ],
        pillarsTitle: 'Vérification éditoriale',
        pillars: [
          {label: 'Dosages mesurés', detail: 'Quantités exactes et durées de contact indiquées.'},
          {label: 'Sécurité prioritaire', detail: 'Précautions visibles par surface et contre-indications.'},
          {label: 'Confidentialité locale', detail: 'Favoris et notes stockés uniquement dans votre navigateur.'},
        ],
      },
      privacy: {
        title: 'Politique de confidentialité',
        updated: 'Mise à jour : décembre 2026',
        paragraphs: [
          `HomeRemedySteps (${CANONICAL_ORIGIN}), édité par ${PUBLISHER_NAME} (${PUBLISHER_LOCATION}), fonctionne localement sans compte ni base serveur. Vos notes restent dans votre localStorage.`,
          `Les liens produits pointent vers Amazon Espagne (www.amazon.es, tag=${AMAZON_AFFILIATE_TAG}). Contact RGPD : ${CONTACT_EMAIL}.`,
        ],
        adsenseHeading: 'Clause Google AdSense & cookie DoubleClick',
        adsenseParagraphs: [
          `Ce site utilise Google AdSense (${ADSENSE_PUBLISHER_ID}). Des fournisseurs tiers, dont Google, utilisent des cookies — comme le cookie DoubleClick — pour diffuser des annonces en fonction des visites antérieures sur ${CANONICAL_ORIGIN} ou d’autres sites.`,
          'Vous pouvez désactiver la publicité personnalisée via les paramètres des annonces Google ou sur aboutads.info :',
        ],
        adsSettingsLabel: 'Paramètres des annonces Google (adssettings.google.com)',
        aboutAdsLabel: 'YourAdChoices (aboutads.info)',
        googlePoliciesLabel: 'Comment Google utilise les cookies',
      },
      cookies: {
        title: 'Politique de cookies (RGPD / TCF v2.2)',
        paragraphs: ['Outre le stockage local essentiel, les cookies tiers suivants peuvent s’appliquer :'],
        tcfNote: 'Vous pouvez modifier vos choix à tout moment via « Gérer les cookies » en pied de page.',
        items: [
          {name: 'Stockage local (localStorage)', detail: 'Langue, notes personnelles et choix de consentement.'},
          {name: `Cookies Google AdSense & DoubleClick (${ADSENSE_PUBLISHER_ID})`, detail: 'Diffusion d’annonces, mesure et lutte contre la fraude selon IAB TCF v2.2.'},
          {name: `Affiliation Amazon Espagne (tag=${AMAZON_AFFILIATE_TAG})`, detail: 'Activé uniquement lors d’un clic vers www.amazon.es.'},
        ],
        manageCookiesLabel: 'Modifier mes préférences',
      },
      legal: {
        title: 'Mentions légales',
        identityHeading: 'Identité de l’éditeur',
        identityItems: [
          {label: 'Éditeur', value: PUBLISHER_NAME},
          {label: 'Domaine', value: CANONICAL_ORIGIN},
          {label: 'Siège / Ville', value: PUBLISHER_LOCATION},
          {label: 'E-mail', value: CONTACT_EMAIL},
        ],
        paragraphs: [
          'Avertissement médical : Contenu strictement informatif ne remplaçant jamais un avis médical.',
          `Affiliation : Partenaire Amazon Espagne (www.amazon.es, tag=${AMAZON_AFFILIATE_TAG}).`,
        ],
      },
      contact: {
        title: 'Contact',
        intro: `Pour toute demande de support, suggestion éditoriale ou exercice des droits RGPD, contactez ${CONTACT_EMAIL}.`,
        reasons: ['Support technique et errata', 'Suggestions de sécurité', 'Droits RGPD, cookies et mentions légales'],
        note: 'Utilisez le formulaire ci-dessous pour préparer votre e-mail ou copiez l’adresse.',
      },
    },
  },

  de: {
    labels: {
      about: 'Über uns',
      privacy: 'Datenschutz',
      cookies: 'Cookies',
      legal: 'Impressum',
      contact: 'Kontakt',
    },
    closeLabel: 'Schließen',
    contactEmailLabel: 'Offizielle Domain-E-Mail',
    supportEmailLabel: 'Technischer Support',
    copyEmailLabel: 'E-Mail kopieren',
    emailCopiedLabel: 'Kopiert',
    openMailClientLabel: 'Per E-Mail senden',
    nameLabel: 'Ihr Name',
    namePlaceholder: 'Name (optional)',
    topicLabel: 'Anliegen',
    topics: ['Technischer Support', 'Inhalt & Sicherheit', 'DSGVO & Datenschutz', 'Rechtliches'],
    subjectLabel: 'Betreff',
    messageLabel: 'Nachricht',
    subjectPlaceholder: 'Anfrage zu HomeRemedySteps',
    messagePlaceholder: 'Ihre Anfrage oder rechtlicher Hinweis...',
    formValidationError: 'Bitte geben Sie vor dem Senden eine kurze Nachricht ein.',
    formSentNotice: 'Ihre Nachricht an contacto@bastelar.com wurde in Ihrer E-Mail-App vorbereitet.',
    footerCopyright: `© ${new Date().getFullYear()} HomeRemedySteps · bastelar.com`,
    sections: {
      about: {
        title: 'Über uns — HomeRemedySteps & bastelar.com',
        subtitle: 'Praxisnahe Web-Werkzeuge aus Madrid, Spanien',
        paragraphs: [
          'bastelar.com ist ein unabhängiges Netzwerk schneller, kostenloser Web-Tools ohne Registrierungszwang. HomeRemedySteps bietet illustrierte Anleitungen für leichte Alltagsbeschwerden und schonende Haushaltspflege.',
          'Unser Ziel ist es, klare Mengenangaben, sichere Temperaturen und Materialhinweise in 10 Sprachen bereitzustellen.',
          'Verantwortet von Bastelar Digital (A. Romero) in Madrid, Spanien, mit strenger Prüfung auf chemische Verträglichkeit (niemals Chlorbleiche mit Säuren mischen) und Altersgrenzen (kein Honig unter 12 Monaten).',
        ],
        pillarsTitle: 'Redaktionelle Prüfung',
        pillars: [
          {label: 'Klare Dosierungen', detail: 'Messbare Verhältnisse und sichere Zeitangaben.'},
          {label: 'Sicherheitshinweise', detail: 'Materialschutz und medizinische Warnzeichen.'},
          {label: 'Lokale Datenspeicherung', detail: 'Notizen verbleiben im Browser-localStorage.'},
        ],
      },
      privacy: {
        title: 'Datenschutzerklärung',
        updated: 'Stand: Dezember 2026',
        paragraphs: [
          `HomeRemedySteps (${CANONICAL_ORIGIN}), betrieben von ${PUBLISHER_NAME} (${PUBLISHER_LOCATION}), arbeitet vollständig lokal ohne Konto. Notizen bleiben im localStorage.`,
          `Produktlinks verweisen auf Amazon Spanien (www.amazon.es, tag=${AMAZON_AFFILIATE_TAG}). DSGVO-Kontakt: ${CONTACT_EMAIL}.`,
        ],
        adsenseHeading: 'Google AdSense & DoubleClick-Cookie-Klausel',
        adsenseParagraphs: [
          `Diese Website verwendet Google AdSense (${ADSENSE_PUBLISHER_ID}). Drittanbieter, einschließlich Google, verwenden Cookies — wie etwa das DoubleClick-Cookie —, um Anzeigen auf Grundlage vorheriger Besuche auf ${CANONICAL_ORIGIN} oder anderen Websites zu schalten.`,
          'Sie können personalisierte Werbung in den Google-Anzeigeneinstellungen oder auf aboutads.info deaktivieren:',
        ],
        adsSettingsLabel: 'Google-Anzeigeneinstellungen (adssettings.google.com)',
        aboutAdsLabel: 'YourAdChoices (aboutads.info)',
        googlePoliciesLabel: 'Wie Google Cookies verwendet',
      },
      cookies: {
        title: 'Cookie-Richtlinie (DSGVO / TCF v2.2)',
        paragraphs: ['Folgende Speichermechanismen und Cookies werden eingesetzt:'],
        tcfNote: 'Über „Cookie-Einstellungen“ im Footer können Sie Ihre Einwilligung jederzeit anpassen.',
        items: [
          {name: 'Lokaler Speicher (localStorage)', detail: 'Speichert Sprache, Notizen und Ihre Cookie-Auswahl.'},
          {name: `Google AdSense & DoubleClick (${ADSENSE_PUBLISHER_ID})`, detail: 'Anzeigenauslieferung, Frequenzbegrenzung und Betrugsschutz gemäß IAB TCF v2.2.'},
          {name: `Amazon Spanien Partnerprogramm (tag=${AMAZON_AFFILIATE_TAG})`, detail: 'Nur bei Klick auf www.amazon.es aktiv.'},
        ],
        manageCookiesLabel: 'Cookie-Einstellungen öffnen',
      },
      legal: {
        title: 'Impressum & Verantwortlicher',
        identityHeading: 'Anbieterkennzeichnung',
        identityItems: [
          {label: 'Verantwortlich', value: PUBLISHER_NAME},
          {label: 'Domain', value: CANONICAL_ORIGIN},
          {label: 'Standort', value: PUBLISHER_LOCATION},
          {label: 'Kontakt-E-Mail', value: CONTACT_EMAIL},
        ],
        paragraphs: [
          'Haftungsausschluss: Rein informative Alltags-Tipps, kein Ersatz für ärztliche Beratung.',
          `Affiliate-Hinweis: Partner von Amazon Spanien (www.amazon.es, tag=${AMAZON_AFFILIATE_TAG}).`,
        ],
      },
      contact: {
        title: 'Kontakt',
        intro: `Für Support, Korrekturen oder DSGVO-Anfragen wenden Sie sich an ${CONTACT_EMAIL}.`,
        reasons: ['Technischer Support', 'Inhaltliche Hinweise', 'DSGVO & Rechtliches'],
        note: 'Formular ausfüllen oder E-Mail-Adresse direkt kopieren.',
      },
    },
  },

  pt: {
    labels: {
      about: 'Sobre nós',
      privacy: 'Privacidade',
      cookies: 'Cookies',
      legal: 'Aviso Legal',
      contact: 'Contato',
    },
    closeLabel: 'Fechar',
    contactEmailLabel: 'E-mail oficial do domínio',
    supportEmailLabel: 'Suporte técnico',
    copyEmailLabel: 'Copiar e-mail',
    emailCopiedLabel: 'Copiado',
    openMailClientLabel: 'Enviar por e-mail',
    nameLabel: 'Seu nome',
    namePlaceholder: 'Nome (opcional)',
    topicLabel: 'Motivo do contato',
    topics: ['Suporte técnico', 'Sugestão editorial', 'Privacidade e RGPD', 'Aviso legal'],
    subjectLabel: 'Assunto',
    messageLabel: 'Mensagem',
    subjectPlaceholder: 'Dúvida sobre HomeRemedySteps',
    messagePlaceholder: 'Escreva sua dúvida ou solicitação...',
    formValidationError: 'Por favor, escreva uma mensagem antes de enviar.',
    formSentNotice: 'Sua mensagem para contacto@bastelar.com foi preparada no seu aplicativo de e-mail.',
    footerCopyright: `© ${new Date().getFullYear()} HomeRemedySteps · bastelar.com`,
    sections: {
      about: {
        title: 'Sobre nós — HomeRemedySteps e bastelar.com',
        subtitle: 'Utilidades práticas desenvolvidas em Madri, Espanha',
        paragraphs: [
          'bastelar.com é uma rede independente de ferramentas web gratuitas e diretas, sem cadastro obrigatório. O HomeRemedySteps oferece guias práticos com ilustrações para cuidados leves e limpeza do lar.',
          'Nosso propósito educativo é fornecer proporções exatas, temperaturas seguras e limites claros em 10 idiomas.',
          'Mantido pela Bastelar Digital (A. Romero) em Madri, Espanha, com revisão rigorosa contra misturas químicas perigosas e restrições etárias (nunca mel antes de 12 meses).',
        ],
        pillarsTitle: 'Verificação editorial',
        pillars: [
          {label: 'Medidas claras', detail: 'Proporções exatas e tempos definidos.'},
          {label: 'Segurança em primeiro lugar', detail: 'Compatibilidade de superfícies e sinais de alerta.'},
          {label: 'Privacidade local', detail: 'Notas salvas apenas no localStorage do navegador.'},
        ],
      },
      privacy: {
        title: 'Política de Privacidade',
        updated: 'Atualizado em dezembro de 2026',
        paragraphs: [
          `O HomeRemedySteps (${CANONICAL_ORIGIN}), operado por ${PUBLISHER_NAME} (${PUBLISHER_LOCATION}), funciona localmente sem cadastro. Contato: ${CONTACT_EMAIL}.`,
          `Links de produtos apontam para a Amazon Espanha (www.amazon.es, tag=${AMAZON_AFFILIATE_TAG}).`,
        ],
        adsenseHeading: 'Cláusula do Google AdSense e cookie DoubleClick',
        adsenseParagraphs: [
          `Este site utiliza o Google AdSense (${ADSENSE_PUBLISHER_ID}). Fornecedores terceiros, incluindo o Google, utilizam cookies — como o cookie DoubleClick — para exibir anúncios com base em visitas anteriores a ${CANONICAL_ORIGIN} ou a outros sites na Internet.`,
          'Você pode desativar anúncios personalizados nas Configurações de Anúncios do Google ou em aboutads.info:',
        ],
        adsSettingsLabel: 'Configurações de anúncios do Google (adssettings.google.com)',
        aboutAdsLabel: 'YourAdChoices (aboutads.info)',
        googlePoliciesLabel: 'Como o Google usa cookies',
      },
      cookies: {
        title: 'Política de Cookies (RGPD / TCF v2.2)',
        paragraphs: ['Os seguintes mecanismos de armazenamento e cookies podem ser usados:'],
        tcfNote: 'Altere suas preferências a qualquer momento em «Configurar cookies» no rodapé.',
        items: [
          {name: 'Armazenamento local (localStorage)', detail: 'Idioma, favoritos e consentimento de cookies.'},
          {name: `Cookies Google AdSense e DoubleClick (${ADSENSE_PUBLISHER_ID})`, detail: 'Exibição de anúncios e medição conforme IAB TCF v2.2.'},
          {name: `Afiliado Amazon Espanha (tag=${AMAZON_AFFILIATE_TAG})`, detail: 'Aplicado apenas ao clicar em www.amazon.es.'},
        ],
        manageCookiesLabel: 'Atualizar preferências',
      },
      legal: {
        title: 'Aviso Legal',
        identityHeading: 'Identificação do responsável',
        identityItems: [
          {label: 'Responsável', value: PUBLISHER_NAME},
          {label: 'Domínio', value: CANONICAL_ORIGIN},
          {label: 'Cidade / País', value: PUBLISHER_LOCATION},
          {label: 'E-mail', value: CONTACT_EMAIL},
        ],
        paragraphs: [
          'Aviso informativo: Dicas para conforto leve diário não substituem orientação médica.',
          `Afiliação: Associado Amazon Espanha (www.amazon.es, tag=${AMAZON_AFFILIATE_TAG}).`,
        ],
      },
      contact: {
        title: 'Contato',
        intro: `Para suporte, sugestões ou solicitações de privacidade (RGPD), escreva para ${CONTACT_EMAIL}.`,
        reasons: ['Suporte técnico', 'Sugestões editoriais', 'Privacidade e avisos legais'],
        note: 'Preencha abaixo ou copie o e-mail diretamente.',
      },
    },
  },

  ar: {
    labels: {
      about: 'من نحن',
      privacy: 'الخصوصية',
      cookies: 'ملفات الارتباط',
      legal: 'إشعار قانوني',
      contact: 'اتصل بنا',
    },
    closeLabel: 'إغلاق',
    contactEmailLabel: 'البريد الرسمي للنطاق',
    supportEmailLabel: 'الدعم الفني',
    copyEmailLabel: 'نسخ البريد',
    emailCopiedLabel: 'تم النسخ',
    openMailClientLabel: 'إرسال عبر البريد',
    nameLabel: 'الاسم',
    namePlaceholder: 'الاسم (اختياري)',
    topicLabel: 'نوع الطلب',
    topics: ['الدعم الفني', 'اقتراح محتوى أو أمان', 'الخصوصية وحقوق GDPR', 'إشعار قانوني'],
    subjectLabel: 'الموضوع',
    messageLabel: 'الرسالة',
    subjectPlaceholder: 'استفسار حول HomeRemedySteps',
    messagePlaceholder: 'اكتب رسالتك أو استفسارك القانوني...',
    formValidationError: 'يرجى كتابة رسالة قصيرة قبل الإرسال.',
    formSentNotice: 'تم تجهيز رسالتك إلى contacto@bastelar.com في تطبيق البريد.',
    footerCopyright: `© ${new Date().getFullYear()} HomeRemedySteps · bastelar.com`,
    sections: {
      about: {
        title: 'من نحن — HomeRemedySteps و bastelar.com',
        subtitle: 'أدوات ويب عملية من مدريد، إسبانيا',
        paragraphs: [
          'bastelar.com شبكة مستقلة من الأدوات السريعة والمجانية دون تسجيل. يقدم HomeRemedySteps أدلة مصورة للعناية اليومية الخفيفة وتنظيف المنزل.',
          'نهدف إلى توفير نسب واضحة ودرجات حرارة آمنة وتنبيهات أمان بـ 10 لغات.',
          'تُدار المنصة من قِبل Bastelar Digital (A. Romero) في مدريد، إسبانيا، مع التحقق من قواعد السلامة الكيميائية (عدم خلط المبيض مع الأحماض) ومنع العسل دون 12 شهرًا.',
        ],
        pillarsTitle: 'منهجية التحقق',
        pillars: [
          {label: 'مقادير دقيقة', detail: 'نسب واضحة وأوقات محددة.'},
          {label: 'أولوية السلامة', detail: 'تحذيرات الأسطح والعلامات الطبية.'},
          {label: 'خصوصية محلية', detail: 'حفظ الملاحظات في متصفحك فقط.'},
        ],
      },
      privacy: {
        title: 'سياسة الخصوصية',
        updated: 'آخر تحديث: ديسمبر 2026',
        paragraphs: [
          `يعمل موقع HomeRemedySteps (${CANONICAL_ORIGIN}) التابع لـ ${PUBLISHER_NAME} محليًا بالكامل دون تسجيل. للتواصل: ${CONTACT_EMAIL}.`,
          `روابط المنتجات موجهة إلى أمازون إسبانيا (www.amazon.es, tag=${AMAZON_AFFILIATE_TAG}).`,
        ],
        adsenseHeading: 'بند Google AdSense وملف تعريف ارتباط DoubleClick',
        adsenseParagraphs: [
          `يستخدم هذا الموقع Google AdSense (${ADSENSE_PUBLISHER_ID}). تستخدم جهات خارجية، بما في ذلك Google، ملفات تعريف الارتباط — مثل ملف تعريف ارتباط DoubleClick — لعرض الإعلانات استنادًا إلى الزيارات السابقة إلى ${CANONICAL_ORIGIN} أو مواقع أخرى.`,
          'يمكنك تعطيل الإعلانات المخصصة عبر إعدادات إعلانات Google أو موقع aboutads.info:',
        ],
        adsSettingsLabel: 'إعدادات إعلانات Google (adssettings.google.com)',
        aboutAdsLabel: 'YourAdChoices (aboutads.info)',
        googlePoliciesLabel: 'كيف تستخدم Google ملفات تعريف الارتباط',
      },
      cookies: {
        title: 'سياسة ملفات تعريف الارتباط (GDPR / TCF v2.2)',
        paragraphs: ['قد تُستخدم ملفات التخزين وملفات تعريف الارتباط التالية:'],
        tcfNote: 'يمكنك تحديث موافقتك في أي وقت من «إعدادات ملفات الارتباط» في التذييل.',
        items: [
          {name: 'التخزين المحلي (localStorage)', detail: 'اللغة والملاحظات وتفضيل الموافقة.'},
          {name: `ملفات Google AdSense و DoubleClick (${ADSENSE_PUBLISHER_ID})`, detail: 'تُستخدم لعرض الإعلانات التلقائية وفق إطار IAB TCF v2.2.'},
          {name: `إحالة أمازون إسبانيا (tag=${AMAZON_AFFILIATE_TAG})`, detail: 'تعمل فقط عند النقر نحو www.amazon.es.'},
        ],
        manageCookiesLabel: 'تحديث التفضيلات',
      },
      legal: {
        title: 'الإشعار القانوني وهوية المسؤول',
        identityHeading: 'بيانات الناشر',
        identityItems: [
          {label: 'الناشر', value: PUBLISHER_NAME},
          {label: 'النطاق', value: CANONICAL_ORIGIN},
          {label: 'المدينة', value: PUBLISHER_LOCATION},
          {label: 'البريد الإلكتروني', value: CONTACT_EMAIL},
        ],
        paragraphs: [
          'إخلاء مسؤولية: المحتوى إرشادي للراحة الخفيفة ولا يغني عن الاستشارة الطبية.',
          `إفصاح الشراكة: برنامج Amazon إسبانيا (www.amazon.es, tag=${AMAZON_AFFILIATE_TAG}).`,
        ],
      },
      contact: {
        title: 'اتصل بنا',
        intro: `للدعم الفني أو الاقتراحات أو طلبات الخصوصية، راسلنا عبر ${CONTACT_EMAIL}.`,
        reasons: ['الدعم الفني', 'ملاحظات المحتوى والسلامة', 'حقوق الخصوصية والإشعارات القانونية'],
        note: 'أكمل النموذج أدناه أو انسخ البريد الإلكتروني مباشرة.',
      },
    },
  },

  hi: {
    labels: {
      about: 'हमारे बारे में',
      privacy: 'गोपनीयता',
      cookies: 'कुकीज़',
      legal: 'कानूनी सूचना',
      contact: 'संपर्क',
    },
    closeLabel: 'बंद करें',
    contactEmailLabel: 'आधिकारिक डोमेन ईमेल',
    supportEmailLabel: 'तकनीकी सहायता',
    copyEmailLabel: 'ईमेल कॉपी करें',
    emailCopiedLabel: 'कॉपी हो गया',
    openMailClientLabel: 'ईमेल ऐप से भेजें',
    nameLabel: 'आपका नाम',
    namePlaceholder: 'नाम (वैकल्पिक)',
    topicLabel: 'विषय श्रेणी',
    topics: ['तकनीकी सहायता', 'सामग्री व सुरक्षा सुझाव', 'गोपनीयता / GDPR अनुरोध', 'कानूनी सूचना'],
    subjectLabel: 'विषय',
    messageLabel: 'संदेश',
    subjectPlaceholder: 'HomeRemedySteps से संबंधित प्रश्न',
    messagePlaceholder: 'अपना प्रश्न या कानूनी अनुरोध लिखें...',
    formValidationError: 'कृपया भेजने से पहले एक छोटा संदेश लिखें।',
    formSentNotice: 'contacto@bastelar.com के लिए आपका ईमेल तैयार हो गया है।',
    footerCopyright: `© ${new Date().getFullYear()} HomeRemedySteps · bastelar.com`,
    sections: {
      about: {
        title: 'हमारे बारे में — HomeRemedySteps और bastelar.com',
        subtitle: 'मैड्रिड, स्पेन से व्यावहारिक वेब टूल्स',
        paragraphs: [
          'bastelar.com बिना पंजीकरण के तेज़ और मुफ्त वेब उपयोगिताओं का एक स्वतंत्र नेटवर्क है। HomeRemedySteps दैनिक देखभाल और घरेलू सफाई के लिए स्पष्ट सचित्र गाइड प्रदान करता है।',
          'हमारा उद्देश्य अस्पष्ट नुस्खों के बजाय सटीक अनुपात, सुरक्षित तापमान और स्पष्ट सीमाएं उपलब्ध कराना है।',
          'Bastelar Digital (A. Romero), मैड्रिड, स्पेन द्वारा संचालित और रासायनिक व आयु सुरक्षा मानकों पर जांचा गया।',
        ],
        pillarsTitle: 'संपादकीय सत्यापन',
        pillars: [
          {label: 'सटीक अनुपात', detail: 'रसोई की मापी गई सामग्री और समय।'},
          {label: 'सुरक्षा प्राथमिकता', detail: 'सतह संगतता और चेतावनी बॉक्स।'},
          {label: 'स्थानीय गोपनीयता', detail: 'नोट्स केवल आपके ब्राउज़र में सहेजे जाते हैं।'},
        ],
      },
      privacy: {
        title: 'गोपनीयता नीति',
        updated: 'अद्यतन: दिसंबर 2026',
        paragraphs: [
          `HomeRemedySteps (${CANONICAL_ORIGIN}), ${PUBLISHER_NAME} द्वारा संचालित, स्थानीय रूप से चलता है। संपर्क: ${CONTACT_EMAIL}.`,
          `उत्पाद लिंक Amazon स्पेन (www.amazon.es, tag=${AMAZON_AFFILIATE_TAG}) पर जाते हैं।`,
        ],
        adsenseHeading: 'Google AdSense और DoubleClick कुकी खंड',
        adsenseParagraphs: [
          `यह साइट Google AdSense (${ADSENSE_PUBLISHER_ID}) का उपयोग करती है। Google सहित तृतीय-पक्ष विक्रेता ${CANONICAL_ORIGIN} या अन्य साइटों पर पिछली विज़िट के आधार पर विज्ञापन दिखाने के लिए DoubleClick कुकी सहित कुकीज़ का उपयोग करते हैं।`,
          'आप Google Ads Settings या aboutads.info पर जाकर वैयक्तिकृत विज्ञापन बंद कर सकते हैं:',
        ],
        adsSettingsLabel: 'Google विज्ञापन सेटिंग्स (adssettings.google.com)',
        aboutAdsLabel: 'YourAdChoices (aboutads.info)',
        googlePoliciesLabel: 'Google कुकी नीति',
      },
      cookies: {
        title: 'कुकीज़ नीति (GDPR / TCF v2.2)',
        paragraphs: ['साइट पर निम्नलिखित स्टोरेज और कुकीज़ लागू हो सकती हैं:'],
        tcfNote: 'फ़ुटर में "कुकी सेटिंग्स" से आप कभी भी अपनी सहमति बदल सकते हैं।',
        items: [
          {name: 'localStorage', detail: 'भाषा, व्यक्तिगत नोट्स और सहमति स्थिति।'},
          {name: `Google AdSense और DoubleClick (${ADSENSE_PUBLISHER_ID})`, detail: 'IAB TCF v2.2 के तहत विज्ञापन और मापन।'},
          {name: `Amazon स्पेन संबद्ध (tag=${AMAZON_AFFILIATE_TAG})`, detail: 'केवल www.amazon.es क्लिक पर सक्रिय।'},
        ],
        manageCookiesLabel: 'कुकी प्राथमिकताएं बदलें',
      },
      legal: {
        title: 'कानूनी सूचना और प्रकाशक पहचान',
        identityHeading: 'प्रकाशक विवरण',
        identityItems: [
          {label: 'प्रकाशक', value: PUBLISHER_NAME},
          {label: 'डोमेन', value: CANONICAL_ORIGIN},
          {label: 'स्थान', value: PUBLISHER_LOCATION},
          {label: 'ईमेल', value: CONTACT_EMAIL},
        ],
        paragraphs: [
          'अस्वीकरण: सामग्री केवल सामान्य जानकारी के लिए है और चिकित्सा सलाह का विकल्प नहीं है।',
          `संबद्ध प्रकटीकरण: Amazon स्पेन (www.amazon.es, tag=${AMAZON_AFFILIATE_TAG}) सहभागी।`,
        ],
      },
      contact: {
        title: 'संपर्क करें',
        intro: `सहायता, सुझाव या गोपनीयता अनुरोधों के लिए ${CONTACT_EMAIL} पर लिखें।`,
        reasons: ['तकनीकी सहायता', 'सामग्री व सुरक्षा सुझाव', 'गोपनीयता व कानूनी मामले'],
        note: 'नीचे फ़ॉर्म भरें या ईमेल पता कॉपी करें।',
      },
    },
  },

  ru: {
    labels: {
      about: 'О нас',
      privacy: 'Конфиденциальность',
      cookies: 'Cookies',
      legal: 'Правовая информация',
      contact: 'Контакты',
    },
    closeLabel: 'Закрыть',
    contactEmailLabel: 'Официальная почта домена',
    supportEmailLabel: 'Техническая поддержка',
    copyEmailLabel: 'Копировать e-mail',
    emailCopiedLabel: 'Скопировано',
    openMailClientLabel: 'Отправить через почту',
    nameLabel: 'Ваше имя',
    namePlaceholder: 'Имя (необязательно)',
    topicLabel: 'Тема обращения',
    topics: ['Техническая поддержка', 'Редакционное замечание', 'Конфиденциальность и GDPR', 'Правовые вопросы'],
    subjectLabel: 'Тема',
    messageLabel: 'Сообщение',
    subjectPlaceholder: 'Вопрос по HomeRemedySteps',
    messagePlaceholder: 'Напишите ваш вопрос или юридический запрос...',
    formValidationError: 'Пожалуйста, введите короткое сообщение перед отправкой.',
    formSentNotice: 'Письмо на адрес contacto@bastelar.com подготовлено в вашем почтовом клиенте.',
    footerCopyright: `© ${new Date().getFullYear()} HomeRemedySteps · bastelar.com`,
    sections: {
      about: {
        title: 'О нас — HomeRemedySteps и bastelar.com',
        subtitle: 'Практические веб-инструменты из Мадрида, Испания',
        paragraphs: [
          'bastelar.com — независимая сеть быстрых бесплатных веб-утилит без регистрации. HomeRemedySteps предлагает иллюстрированные руководства по повседневному комфорту и безопасному уходу за домом.',
          'Наша цель — точные пропорции, безопасная температура воды и понятные предупреждения на 10 языках.',
          'Проект поддерживается Bastelar Digital (A. Romero), Мадрид, Испания, с проверкой химической совместимости и возрастных ограничений (без мёда детям до 12 месяцев).',
        ],
        pillarsTitle: 'Проверка материалов',
        pillars: [
          {label: 'Точные меры', detail: 'Проверенные домашние пропорции и время.'},
          {label: 'Безопасность прежде всего', detail: 'Ограничения для материалов и здоровья.'},
          {label: 'Локальное хранение', detail: 'Заметки остаются только в вашем браузере.'},
        ],
      },
      privacy: {
        title: 'Политика конфиденциальности',
        updated: 'Обновлено: декабрь 2026',
        paragraphs: [
          `HomeRemedySteps (${CANONICAL_ORIGIN}), под управлением ${PUBLISHER_NAME}, работает локально без регистрации. Контакт: ${CONTACT_EMAIL}.`,
          `Ссылки ведут на Amazon Испания (www.amazon.es, tag=${AMAZON_AFFILIATE_TAG}).`,
        ],
        adsenseHeading: 'Положение о Google AdSense и cookie DoubleClick',
        adsenseParagraphs: [
          `Сайт использует Google AdSense (${ADSENSE_PUBLISHER_ID}). Сторонние поставщики, включая Google, используют файлы cookie — в том числе cookie DoubleClick — для показа объявлений на основе ваших прошлых посещений ${CANONICAL_ORIGIN} или других сайтов.`,
          'Отключить персонализированную рекламу можно в настройках Google или на aboutads.info:',
        ],
        adsSettingsLabel: 'Настройки рекламы Google (adssettings.google.com)',
        aboutAdsLabel: 'YourAdChoices (aboutads.info)',
        googlePoliciesLabel: 'Как Google использует cookie',
      },
      cookies: {
        title: 'Политика Cookies (GDPR / TCF v2.2)',
        paragraphs: ['Используются следующие механизмы хранения и cookie:'],
        tcfNote: 'Вы можете изменить настройки в любое время через «Настройки cookie» внизу страницы.',
        items: [
          {name: 'Локальное хранилище (localStorage)', detail: 'Язык, личные заметки и выбор согласия.'},
          {name: `Cookies Google AdSense и DoubleClick (${ADSENSE_PUBLISHER_ID})`, detail: 'Показ и измерение рекламы по стандарту IAB TCF v2.2.'},
          {name: `Партнерская ссылка Amazon Испания (tag=${AMAZON_AFFILIATE_TAG})`, detail: 'Только при переходе на www.amazon.es.'},
        ],
        manageCookiesLabel: 'Изменить настройки',
      },
      legal: {
        title: 'Правовая информация и владелец',
        identityHeading: 'Сведения об издателе',
        identityItems: [
          {label: 'Издатель', value: PUBLISHER_NAME},
          {label: 'Домен', value: CANONICAL_ORIGIN},
          {label: 'Местонахождение', value: PUBLISHER_LOCATION},
          {label: 'E-mail', value: CONTACT_EMAIL},
        ],
        paragraphs: [
          'Отказ от ответственности: материалы носят справочный характер и не заменяют врача.',
          `Партнерское раскрытие: Amazon Испания (www.amazon.es, tag=${AMAZON_AFFILIATE_TAG}).`,
        ],
      },
      contact: {
        title: 'Контакты',
        intro: `По вопросам поддержки, содержания или защиты данных пишите на ${CONTACT_EMAIL}.`,
        reasons: ['Техническая поддержка', 'Уточнения по безопасности', 'Запросы GDPR и правовые вопросы'],
        note: 'Заполните форму ниже или скопируйте адрес электронной почты.',
      },
    },
  },

  zh: {
    labels: {
      about: '关于我们',
      privacy: '隐私政策',
      cookies: 'Cookie 政策',
      legal: '法律声明',
      contact: '联系我们',
    },
    closeLabel: '关闭',
    contactEmailLabel: '域名官方联系邮箱',
    supportEmailLabel: '技术支持邮箱',
    copyEmailLabel: '复制邮箱',
    emailCopiedLabel: '已复制',
    openMailClientLabel: '通过邮件应用发送',
    nameLabel: '您的姓名',
    namePlaceholder: '姓名（选填）',
    topicLabel: '咨询类别',
    topics: ['技术支持与反馈', '内容与安全建议', '隐私与 GDPR 权利', '法律声明'],
    subjectLabel: '主题',
    messageLabel: '内容',
    subjectPlaceholder: '关于 HomeRemedySteps 的咨询',
    messagePlaceholder: '请输入您的问题、建议或法律/隐私咨询...',
    formValidationError: '发送前请先输入简短内容。',
    formSentNotice: '已为您准备好发往 contacto@bastelar.com 的邮件。',
    footerCopyright: `© ${new Date().getFullYear()} HomeRemedySteps · bastelar.com`,
    sections: {
      about: {
        title: '关于我们 — HomeRemedySteps 与 bastelar.com',
        subtitle: '来自西班牙马德里的实用免费网络工具',
        paragraphs: [
          'bastelar.com 是一个免注册、快速轻量的独立网络实用工具网络。HomeRemedySteps 专注于日常轻微不适与居家天然清洁的图文分步参考。',
          '我们的教育与实用目标是提供可量化的比例、安全的水温与清晰的禁忌说明，并支持 10 种语言。',
          '由位于西班牙马德里的 Bastelar Digital (A. Romero) 维护，严格审核化学混合禁忌（严禁漂白剂混合白醋或柠檬酸）及年龄安全限制（12 个月以下禁用蜂蜜）。',
        ],
        pillarsTitle: '内容筛选与核验标准',
        pillars: [
          {label: '量化比例与时长', detail: '明确家庭用量与温水操作提示。'},
          {label: '安全边界优先', detail: '清晰标明材质禁忌与就医警示。'},
          {label: '本地隐私运行', detail: '笔记仅保存在您的浏览器 localStorage 中。'},
        ],
      },
      privacy: {
        title: '隐私政策',
        updated: '更新日期：2026年12月',
        paragraphs: [
          `HomeRemedySteps (${CANONICAL_ORIGIN}) 由 ${PUBLISHER_NAME} (${PUBLISHER_LOCATION}) 运营，完全本地运行且无需注册。联系邮箱：${CONTACT_EMAIL}。`,
          `商品链接指向亚马逊西班牙（www.amazon.es，tag=${AMAZON_AFFILIATE_TAG}）。`,
        ],
        adsenseHeading: 'Google AdSense 与 DoubleClick Cookie 条款',
        adsenseParagraphs: [
          `本站使用 Google AdSense (${ADSENSE_PUBLISHER_ID}) 展示广告。包括 Google 在内的第三方供应商会使用 Cookie（例如 DoubleClick Cookie），根据用户之前对 ${CANONICAL_ORIGIN} 或其他网站的访问记录投放广告。`,
          '您可以随时前往 Google 广告设置或 aboutads.info 停用个性化广告：',
        ],
        adsSettingsLabel: 'Google 广告设置 (adssettings.google.com)',
        aboutAdsLabel: 'YourAdChoices (aboutads.info)',
        googlePoliciesLabel: 'Google 如何使用 Cookie',
      },
      cookies: {
        title: 'Cookie 与同意政策 (GDPR / TCF v2.2)',
        paragraphs: ['本网站可能涉及以下本地存储与第三方 Cookie：'],
        tcfNote: '您可随时点击页脚“Cookie 设置”调整偏好。',
        items: [
          {name: '必要本地存储 (localStorage)', detail: '保存语言、个人笔记与同意偏好。'},
          {name: `Google AdSense 与 DoubleClick (${ADSENSE_PUBLISHER_ID})`, detail: '依据 IAB TCF v2.2 进行广告投放与防欺诈统计。'},
          {name: `Amazon 西班牙联盟 (tag=${AMAZON_AFFILIATE_TAG})`, detail: '仅在您点击前往 www.amazon.es 时适用。'},
        ],
        manageCookiesLabel: '更新 Cookie 偏好',
      },
      legal: {
        title: '法律声明与运营方信息',
        identityHeading: '发布者身份标识',
        identityItems: [
          {label: '运营方', value: PUBLISHER_NAME},
          {label: '规范域名', value: CANONICAL_ORIGIN},
          {label: '所在地', value: PUBLISHER_LOCATION},
          {label: '联系邮箱', value: CONTACT_EMAIL},
        ],
        paragraphs: [
          '免责声明：站内内容仅供参考，不能替代专业医疗建议。',
          `联盟披露：亚马逊西班牙联盟参与者（www.amazon.es，tag=${AMAZON_AFFILIATE_TAG}）。`,
        ],
      },
      contact: {
        title: '联系我们',
        intro: `如需技术支持、内容建议或行使 GDPR 隐私权利，请联系 ${CONTACT_EMAIL}。`,
        reasons: ['技术支持与纠错', '安全与内容建议', '隐私权利与法律通知'],
        note: '填写下方表单唤起邮件应用，或直接复制邮箱地址。',
      },
    },
  },

  ja: {
    labels: {
      about: '運営者情報',
      privacy: 'プライバシーポリシー',
      cookies: 'Cookie ポリシー',
      legal: '法的表記',
      contact: 'お問い合わせ',
    },
    closeLabel: '閉じる',
    contactEmailLabel: '公式ドメイン連絡先',
    supportEmailLabel: '技術サポート',
    copyEmailLabel: 'メールをコピー',
    emailCopiedLabel: 'コピー済み',
    openMailClientLabel: 'メールアプリで送信',
    nameLabel: 'お名前',
    namePlaceholder: 'お名前（任意）',
    topicLabel: 'お問い合わせ種別',
    topics: ['技術サポート', '記事内容・安全性の提案', 'プライバシー・GDPR請求', '法的表記について'],
    subjectLabel: '件名',
    messageLabel: '本文',
    subjectPlaceholder: 'HomeRemedySteps に関するお問い合わせ',
    messagePlaceholder: 'ご質問・訂正依頼・法的なご連絡をご入力ください...',
    formValidationError: '送信前にメッセージをご入力ください。',
    formSentNotice: 'contacto@bastelar.com 宛のメールがメールアプリで準備されました。',
    footerCopyright: `© ${new Date().getFullYear()} HomeRemedySteps · bastelar.com`,
    sections: {
      about: {
        title: '運営者情報 — HomeRemedySteps & bastelar.com',
        subtitle: 'スペイン・マドリード発の実用 Web ツール',
        paragraphs: [
          'bastelar.com は登録不要で手軽に使える実用 Web ツールネットワークです。HomeRemedySteps は日常の軽いケアや掃除方法を分かりやすく図解で提供しています。',
          '曖昧な民間伝承ではなく、正確な分量・ぬるま湯の温度目安・安全上の注意を10言語で案内します。',
          'Bastelar Digital (A. Romero)（スペイン・マドリード）が運営・検証し、塩素系漂白剤と酸の混合禁止や1歳未満のハチミツ禁止などを徹底しています。',
        ],
        pillarsTitle: 'コンテンツ検証方針',
        pillars: [
          {label: '明確な分量と時間', detail: '家庭で計量しやすい具体的な手順。'},
          {label: '安全性と禁忌の明示', detail: '素材相性と医療機関への受診目安。'},
          {label: 'ローカル保存', detail: 'メモはお使いのブラウザ内にのみ保持。'},
        ],
      },
      privacy: {
        title: 'プライバシーポリシー',
        updated: '最終更新：2026年12月',
        paragraphs: [
          `HomeRemedySteps (${CANONICAL_ORIGIN})（運営：${PUBLISHER_NAME}）は登録不要でローカル動作します。連絡先：${CONTACT_EMAIL}。`,
          `商品リンクは Amazon スペイン（www.amazon.es、tag=${AMAZON_AFFILIATE_TAG}）を参照します。`,
        ],
        adsenseHeading: 'Google AdSense および DoubleClick Cookie 条項',
        adsenseParagraphs: [
          `当サイトは Google AdSense (${ADSENSE_PUBLISHER_ID}) を利用しています。Google を含む第三者配信事業者は、${CANONICAL_ORIGIN} や他のサイトへの過去のアクセス情報に基づいて広告を配信するため、DoubleClick Cookie などの Cookie を使用します。`,
          'パーソナライズ広告は Google の広告設定または aboutads.info から無効化できます：',
        ],
        adsSettingsLabel: 'Google 広告設定 (adssettings.google.com)',
        aboutAdsLabel: 'YourAdChoices (aboutads.info)',
        googlePoliciesLabel: 'Google による Cookie 利用について',
      },
      cookies: {
        title: 'Cookie ポリシー (GDPR / TCF v2.2)',
        paragraphs: ['当サイトでは以下のローカル保存および Cookie が利用される場合があります：'],
        tcfNote: 'フッターの「Cookie 設定」からいつでも同意設定を変更できます。',
        items: [
          {name: 'localStorage', detail: '言語、個人メモ、Cookie 同意選択の保存。'},
          {name: `Google AdSense & DoubleClick (${ADSENSE_PUBLISHER_ID})`, detail: 'IAB TCF v2.2 に準拠した広告配信および計測。'},
          {name: `Amazon スペイン アフィリエイト (tag=${AMAZON_AFFILIATE_TAG})`, detail: 'www.amazon.es をクリックした場合のみ適用。'},
        ],
        manageCookiesLabel: '設定を変更する',
      },
      legal: {
        title: '法的表記・運営者情報',
        identityHeading: '運営者情報',
        identityItems: [
          {label: '運営者', value: PUBLISHER_NAME},
          {label: 'ドメイン', value: CANONICAL_ORIGIN},
          {label: '所在地', value: PUBLISHER_LOCATION},
          {label: '連絡先', value: CONTACT_EMAIL},
        ],
        paragraphs: [
          '免責事項：掲載内容は日常の参考情報であり医療診断に代わるものではありません。',
          `アフィリエイト開示：Amazon スペイン（www.amazon.es、tag=${AMAZON_AFFILIATE_TAG}）。`,
        ],
      },
      contact: {
        title: 'お問い合わせ',
        intro: `サポート、改善提案、プライバシー請求は ${CONTACT_EMAIL} までご連絡ください。`,
        reasons: ['技術サポート', '記事内容・安全性の提案', 'プライバシーおよび法的なご連絡'],
        note: '下記フォームからメールを起動するか、メールアドレスをコピーしてください。',
      },
    },
  },
};

const PARAM_AND_HASH_MAP: Record<string, LegalSectionId> = {
  about: 'about',
  'sobre-nosotros': 'about',
  quienes: 'about',
  privacy: 'privacy',
  privacidad: 'privacy',
  'legal-privacy': 'privacy',
  cookies: 'cookies',
  'legal-cookies': 'cookies',
  legal: 'legal',
  'legal-notice': 'legal',
  'aviso-legal': 'legal',
  contact: 'contact',
  contacto: 'contact',
  'legal-contact': 'contact',
};

export function parseLegalSectionFromUrl(search: string, hash: string): LegalSectionId | null {
  try {
    const params = new URLSearchParams(search);
    const pageParam = params.get('page')?.toLowerCase().trim();
    if (pageParam && PARAM_AND_HASH_MAP[pageParam]) {
      return PARAM_AND_HASH_MAP[pageParam];
    }
  } catch {
    // Ignore malformed query strings
  }
  const cleanHash = hash.replace(/^#/, '').toLowerCase().trim();
  return PARAM_AND_HASH_MAP[cleanHash] ?? null;
}

export function getLegalSectionHash(section: LegalSectionId): string {
  switch (section) {
    case 'about':
      return '#about';
    case 'privacy':
      return '#privacy';
    case 'cookies':
      return '#cookies';
    case 'legal':
      return '#legal-notice';
    case 'contact':
      return '#contact';
  }
}

export function getLegalPageQueryParam(section: LegalSectionId): string {
  return section;
}
