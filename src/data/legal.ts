import {AMAZON_AFFILIATE_TAG} from '../config/affiliate';
import {CANONICAL_ORIGIN} from '../config/seo';
import {LangCode} from '../types/remedy';

export type LegalSectionId = 'privacy' | 'cookies' | 'legal' | 'contact';

export interface LegalModalCopy {
  labels: Record<LegalSectionId, string>;
  closeLabel: string;
  contactEmailLabel: string;
  copyEmailLabel: string;
  emailCopiedLabel: string;
  openMailClientLabel: string;
  subjectLabel: string;
  messageLabel: string;
  subjectPlaceholder: string;
  messagePlaceholder: string;
  footerCopyright: string;
  sections: {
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
      items: {name: string; detail: string}[];
    };
    legal: {
      title: string;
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

export const CONTACT_EMAIL = 'romero.atecnica@gmail.com';
export const ADSENSE_PUBLISHER_ID = 'ca-pub-4319665628083464';

export const LEGAL_DICTIONARY: Record<LangCode, LegalModalCopy> = {
  en: {
    labels: {
      privacy: 'Privacy Policy',
      cookies: 'Cookies Policy',
      legal: 'Legal Notice',
      contact: 'Contact',
    },
    closeLabel: 'Close',
    contactEmailLabel: 'Direct Contact Email',
    copyEmailLabel: 'Copy email',
    emailCopiedLabel: 'Email copied',
    openMailClientLabel: 'Send via Email App',
    subjectLabel: 'Subject',
    messageLabel: 'Message',
    subjectPlaceholder: 'Inquiry about HomeRemedySteps',
    messagePlaceholder: 'Write your question, correction, or legal request...',
    footerCopyright: `© ${new Date().getFullYear()} HomeRemedySteps · bastelar.com`,
    sections: {
      privacy: {
        title: 'Privacy Policy',
        updated: 'Last updated: December 2026',
        paragraphs: [
          `HomeRemedySteps (${CANONICAL_ORIGIN}) operates 100% locally in your web browser. We do not require user registration, accounts, or server-side personal profiles. Any saved remedies, step checkmarks, and personal notes remain exclusively in your browser's localStorage until you clear or export them.`,
          `Outbound product recommendations point exclusively to Amazon Spain (www.amazon.es) with affiliate identifier tag=${AMAZON_AFFILIATE_TAG}. When you click an external link, Amazon's own privacy policy governs any interaction on their domain.`,
          `For any privacy questions or data inquiries, you may contact the publisher at ${CONTACT_EMAIL}.`,
        ],
        adsenseHeading: 'Google AdSense & Third-Party Advertising Clause',
        adsenseParagraphs: [
          `This website uses Google AdSense (${ADSENSE_PUBLISHER_ID}) to display advertisements. Google, as a third-party vendor, uses cookies to serve ads on this site based on your prior visits to ${CANONICAL_ORIGIN} and/or other websites across the Internet.`,
          'Google’s use of advertising cookies enables Google and its partners to serve ads to users based on their visit to this website and/or other sites. Where required by applicable law (such as EEA/UK regulations), non-personalized or consent-based ad delivery applies.',
          'You may opt out of personalized advertising at any time by visiting Google Ads Settings or the Digital Advertising Alliance opt-out portal:',
        ],
        adsSettingsLabel: 'Google Ads Settings (adssettings.google.com)',
        aboutAdsLabel: 'YourAdChoices Opt-Out (aboutads.info)',
        googlePoliciesLabel: 'How Google uses cookies in advertising',
      },
      cookies: {
        title: 'Cookies & Local Storage Policy',
        paragraphs: [
          'HomeRemedySteps itself sets no tracking cookies. To provide a fast, offline-friendly experience and fund free access, the following browser storage and third-party cookies may apply:',
        ],
        items: [
          {
            name: 'Essential Local Storage (localStorage)',
            detail:
              'Stores your selected language (homeremedysteps_lang) and your personal remedy favorites, checked steps, and notes (homeremedysteps_user_state_v1) strictly on your own device.',
          },
          {
            name: `Google AdSense Advertising Cookies (${ADSENSE_PUBLISHER_ID})`,
            detail:
              'Google and certified ad technology providers may store and read cookies (such as __gads, __gpi, or NID/IDE) to serve ads, cap ad frequency, prevent fraud, and measure ad performance.',
          },
          {
            name: `Amazon Spain Affiliate Referral (amazon.es · tag=${AMAZON_AFFILIATE_TAG})`,
            detail:
              'If you click a product recommendation link to www.amazon.es, Amazon may place a referral session cookie on their domain to attribute qualifying purchases.',
          },
        ],
      },
      legal: {
        title: 'Legal Notice & Disclaimers',
        paragraphs: [
          `Website & Canonical Domain: HomeRemedySteps (${CANONICAL_ORIGIN}), published under the bastelar.com digital network.`,
          `Contact & Publisher Inquiries: ${CONTACT_EMAIL}.`,
          'Informational & Safety Disclaimer: All wellness remedies on this site address mild, everyday, self-limiting comfort only and do not constitute medical diagnosis, advice, or treatment. Household and cleaning guides must always be patch-tested on an inconspicuous surface; never mix incompatible household substances such as chlorine bleach with vinegar or citric acid.',
          `Affiliate Disclosure: HomeRemedySteps participates in the Amazon EU Associates Program (amazon.es, identifier tag=${AMAZON_AFFILIATE_TAG}) and earns commissions from qualifying purchases at no additional cost to you.`,
          'Intellectual Property: Original editorial guides, curated static SVG diagrams, and interface code are protected by applicable copyright laws.',
        ],
      },
      contact: {
        title: 'Contact',
        intro: `Have a correction, safety suggestion, translation improvement, or legal/privacy inquiry regarding HomeRemedySteps? Reach out directly by email at ${CONTACT_EMAIL}.`,
        reasons: [
          'Safety feedback or ingredient clarification on any guide',
          'Privacy, cookie, or Google AdSense compliance inquiries',
          'Broken links, accessibility feedback, or legal notices',
        ],
        note: 'Compose a message below to open it in your default email app, or copy the address directly.',
      },
    },
  },

  es: {
    labels: {
      privacy: 'Privacidad',
      cookies: 'Cookies',
      legal: 'Aviso Legal',
      contact: 'Contacto',
    },
    closeLabel: 'Cerrar',
    contactEmailLabel: 'Correo electrónico de contacto',
    copyEmailLabel: 'Copiar correo',
    emailCopiedLabel: 'Correo copiado',
    openMailClientLabel: 'Enviar desde mi gestor de correo',
    subjectLabel: 'Asunto',
    messageLabel: 'Mensaje',
    subjectPlaceholder: 'Consulta sobre HomeRemedySteps',
    messagePlaceholder: 'Escribe tu consulta, sugerencia editorial o solicitud legal...',
    footerCopyright: `© ${new Date().getFullYear()} HomeRemedySteps · bastelar.com`,
    sections: {
      privacy: {
        title: 'Política de Privacidad',
        updated: 'Última actualización: diciembre de 2026',
        paragraphs: [
          `HomeRemedySteps (${CANONICAL_ORIGIN}) funciona al 100 % en local dentro de tu navegador. No exige registro de usuario, no recopila cuentas personales ni almacena tus datos en bases de datos remotas. Tus favoritos, pasos marcados y notas personales se guardan exclusivamente en el localStorage de tu propio dispositivo.`,
          `Los enlaces de recomendación de productos apuntan exclusivamente a Amazon España (www.amazon.es) con el identificador tag=${AMAZON_AFFILIATE_TAG}. Al acceder a Amazon.es se aplicará la política de privacidad propia de Amazon.`,
          `Para cualquier consulta de privacidad o ejercicio de derechos puedes escribir a ${CONTACT_EMAIL}.`,
        ],
        adsenseHeading: 'Cláusula de Google AdSense y Proveedores Terceros',
        adsenseParagraphs: [
          `Este sitio web utiliza Google AdSense (${ADSENSE_PUBLISHER_ID}) para mostrar anuncios automáticos. Google, como proveedor tercero, utiliza cookies para publicar anuncios en este sitio basados en las visitas anteriores de los usuarios a ${CANONICAL_ORIGIN} o a otros sitios web en Internet.`,
          'El uso de cookies publicitarias por parte de Google permite a Google y a sus socios mostrar anuncios basados en las visitas realizadas a este sitio o a otras páginas de Internet. En el Espacio Económico Europeo (EEE) y el Reino Unido se aplican las preferencias de consentimiento correspondientes.',
          'Puedes inhabilitar la publicidad personalizada en cualquier momento desde la Configuración de Anuncios de Google o mediante aboutads.info:',
        ],
        adsSettingsLabel: 'Configuración de anuncios de Google (adssettings.google.com)',
        aboutAdsLabel: 'Inhabilitar publicidad personalizada (aboutads.info)',
        googlePoliciesLabel: 'Cómo utiliza Google las cookies en publicidad',
      },
      cookies: {
        title: 'Política de Cookies y Almacenamiento Local',
        paragraphs: [
          'HomeRemedySteps no instala cookies de seguimiento propias. Para ofrecer el funcionamiento local gratuito y mostrar publicidad, intervienen los siguientes mecanismos técnicos:',
        ],
        items: [
          {
            name: 'Almacenamiento local esencial (localStorage)',
            detail:
              'Guarda únicamente en tu navegador el idioma seleccionado (homeremedysteps_lang) y tus guías guardadas, pasos completados y notas (homeremedysteps_user_state_v1).',
          },
          {
            name: `Cookies publicitarias de Google AdSense (${ADSENSE_PUBLISHER_ID})`,
            detail:
              'Google y sus proveedores publicitarios pueden leer y almacenar cookies en tu navegador para mostrar anuncios automáticos, limitar la frecuencia, prevenir fraude y medir impresiones.',
          },
          {
            name: `Cookies de afiliación de Amazon España (amazon.es · tag=${AMAZON_AFFILIATE_TAG})`,
            detail:
              'Solo si haces clic en un producto recomendado hacia www.amazon.es, Amazon puede registrar una cookie técnica en su dominio para atribuir compras adscritas.',
          },
        ],
      },
      legal: {
        title: 'Aviso Legal',
        paragraphs: [
          `Titularidad y dominio canónico: HomeRemedySteps (${CANONICAL_ORIGIN}), parte de la red digital bastelar.com.`,
          `Contacto directo: ${CONTACT_EMAIL}.`,
          'Exención de responsabilidad informativa y sanitaria: Todas las guías de bienestar tienen carácter estrictamente divulgativo para molestias cotidianas leves y nunca sustituyen diagnóstico, consejo ni tratamiento médico profesional. Las soluciones domésticas deben probarse primero en una zona oculta; nunca mezcles productos incompatibles como lejía con vinagre o ácido cítrico.',
          `Afiliación comercial: En calidad de Afiliado de Amazon España (www.amazon.es, tag=${AMAZON_AFFILIATE_TAG}), obtenemos ingresos por las compras adscritas que cumplen los requisitos aplicables, sin coste adicional para el usuario.`,
          'Propiedad intelectual: Los textos editoriales, diagramas vectoriales SVG y el diseño de esta aplicación pertenecen a HomeRemedySteps / bastelar.com.',
        ],
      },
      contact: {
        title: 'Contacto',
        intro: `Si deseas comunicar una errata, sugerencia de seguridad, consulta sobre privacidad/AdSense o aviso legal en HomeRemedySteps, puedes escribir directamente a ${CONTACT_EMAIL}.`,
        reasons: [
          'Dudas o sugerencias de seguridad sobre ingredientes y superficies',
          'Consultas sobre privacidad, cookies o Google AdSense',
          'Notificación de enlaces rotos, accesibilidad o avisos legales',
        ],
        note: 'Puedes redactar tu mensaje aquí para abrirlo en tu aplicación de correo o copiar la dirección directamente.',
      },
    },
  },

  fr: {
    labels: {
      privacy: 'Confidentialité',
      cookies: 'Cookies',
      legal: 'Mentions légales',
      contact: 'Contact',
    },
    closeLabel: 'Fermer',
    contactEmailLabel: 'E-mail de contact',
    copyEmailLabel: 'Copier l’e-mail',
    emailCopiedLabel: 'Copié',
    openMailClientLabel: 'Envoyer par e-mail',
    subjectLabel: 'Objet',
    messageLabel: 'Message',
    subjectPlaceholder: 'Question sur HomeRemedySteps',
    messagePlaceholder: 'Votre question ou demande légale...',
    footerCopyright: `© ${new Date().getFullYear()} HomeRemedySteps · bastelar.com`,
    sections: {
      privacy: {
        title: 'Politique de confidentialité',
        updated: 'Mise à jour : décembre 2026',
        paragraphs: [
          `HomeRemedySteps (${CANONICAL_ORIGIN}) fonctionne 100 % localement dans votre navigateur sans compte ni base de données serveur. Vos favoris et notes restent dans le localStorage de votre appareil.`,
          `Les liens produits mènent vers Amazon Espagne (www.amazon.es, tag=${AMAZON_AFFILIATE_TAG}). Contact confidentialité : ${CONTACT_EMAIL}.`,
        ],
        adsenseHeading: 'Clause Google AdSense & partenaires tiers',
        adsenseParagraphs: [
          `Ce site utilise Google AdSense (${ADSENSE_PUBLISHER_ID}). En tant que fournisseur tiers, Google utilise des cookies pour diffuser des annonces selon vos visites précédentes sur ce site et d’autres sites Internet.`,
          'Vous pouvez désactiver la publicité personnalisée via les paramètres des annonces Google ou aboutads.info :',
        ],
        adsSettingsLabel: 'Paramètres des annonces Google',
        aboutAdsLabel: 'YourAdChoices (aboutads.info)',
        googlePoliciesLabel: 'Utilisation des cookies publicitaires par Google',
      },
      cookies: {
        title: 'Politique de cookies',
        paragraphs: [
          'HomeRemedySteps ne dépose aucun cookie de pistage interne. Les éléments suivants peuvent être utilisés :',
        ],
        items: [
          {
            name: 'Stockage local (localStorage)',
            detail: 'Conserve votre langue et vos notes personnelles uniquement sur votre appareil.',
          },
          {
            name: `Cookies Google AdSense (${ADSENSE_PUBLISHER_ID})`,
            detail: 'Permettent l’affichage des annonces automatiques, la limitation de fréquence et la mesure.',
          },
          {
            name: `Affiliation Amazon Espagne (tag=${AMAZON_AFFILIATE_TAG})`,
            detail: 'Appliquée uniquement lors d’un clic vers www.amazon.es.',
          },
        ],
      },
      legal: {
        title: 'Mentions légales',
        paragraphs: [
          `Éditeur & domaine : HomeRemedySteps (${CANONICAL_ORIGIN}) · bastelar.com · Contact : ${CONTACT_EMAIL}.`,
          'Avertissement : Contenu strictement informatif ne remplaçant pas un avis médical. Testez toujours les solutions ménagères sur une zone cachée.',
          `Affiliation : Partenaire Amazon Espagne (amazon.es, tag=${AMAZON_AFFILIATE_TAG}).`,
        ],
      },
      contact: {
        title: 'Contact',
        intro: `Pour toute question éditoriale, de sécurité ou relative à la confidentialité/AdSense, contactez ${CONTACT_EMAIL}.`,
        reasons: [
          'Remarques de sécurité ou corrections',
          'Demandes RGPD, confidentialité ou AdSense',
          'Notifications légales',
        ],
        note: 'Rédigez ci-dessous pour ouvrir votre messagerie ou copiez l’adresse.',
      },
    },
  },

  de: {
    labels: {
      privacy: 'Datenschutz',
      cookies: 'Cookies',
      legal: 'Impressum',
      contact: 'Kontakt',
    },
    closeLabel: 'Schließen',
    contactEmailLabel: 'Kontakt-E-Mail',
    copyEmailLabel: 'E-Mail kopieren',
    emailCopiedLabel: 'Kopiert',
    openMailClientLabel: 'Per E-Mail-App senden',
    subjectLabel: 'Betreff',
    messageLabel: 'Nachricht',
    subjectPlaceholder: 'Anfrage zu HomeRemedySteps',
    messagePlaceholder: 'Ihre Anfrage oder rechtlicher Hinweis...',
    footerCopyright: `© ${new Date().getFullYear()} HomeRemedySteps · bastelar.com`,
    sections: {
      privacy: {
        title: 'Datenschutzerklärung',
        updated: 'Stand: Dezember 2026',
        paragraphs: [
          `HomeRemedySteps (${CANONICAL_ORIGIN}) arbeitet vollständig lokal im Browser ohne Registrierung oder Server-Datenbank. Favoriten und Notizen verbleiben im localStorage.`,
          `Produktempfehlungen führen ausschließlich zu Amazon Spanien (www.amazon.es, tag=${AMAZON_AFFILIATE_TAG}). Datenschutzkontakt: ${CONTACT_EMAIL}.`,
        ],
        adsenseHeading: 'Google AdSense & Drittanbieter-Cookies',
        adsenseParagraphs: [
          `Diese Website nutzt Google AdSense (${ADSENSE_PUBLISHER_ID}). Google verwendet als Drittanbieter Cookies zur Auslieferung von Anzeigen auf Grundlage vorheriger Besuche auf dieser Website oder anderen Websites.`,
          'Sie können personalisierte Werbung in den Google-Anzeigeneinstellungen oder auf aboutads.info deaktivieren:',
        ],
        adsSettingsLabel: 'Google-Anzeigeneinstellungen',
        aboutAdsLabel: 'YourAdChoices (aboutads.info)',
        googlePoliciesLabel: 'Wie Google Cookies für Werbung nutzt',
      },
      cookies: {
        title: 'Cookie-Richtlinie',
        paragraphs: ['Folgende Speichermechanismen und Cookies können verwendet werden:'],
        items: [
          {
            name: 'Lokaler Browserspeicher (localStorage)',
            detail: 'Speichert Sprache, Favoriten und Notizen lokal auf Ihrem Gerät.',
          },
          {
            name: `Google AdSense Cookies (${ADSENSE_PUBLISHER_ID})`,
            detail: 'Dienen der Anzeigenauslieferung, Frequenzbegrenzung und Betrugsprävention.',
          },
          {
            name: `Amazon Spanien Partnerprogramm (tag=${AMAZON_AFFILIATE_TAG})`,
            detail: 'Wird nur beim Klick auf einen Amazon.es-Produktlink gesetzt.',
          },
        ],
      },
      legal: {
        title: 'Impressum & Rechtliche Hinweise',
        paragraphs: [
          `Domain & Netzwerk: HomeRemedySteps (${CANONICAL_ORIGIN}) · bastelar.com · Kontakt: ${CONTACT_EMAIL}.`,
          'Hinweis: Rein informative Alltags-Tipps, kein Ersatz für ärztliche Beratung. Haushaltslösungen stets vorab verdeckt testen.',
          `Affiliate-Hinweis: Partner von Amazon Spanien (www.amazon.es, tag=${AMAZON_AFFILIATE_TAG}).`,
        ],
      },
      contact: {
        title: 'Kontakt',
        intro: `Bei Fragen, Korrekturen oder Datenschutz-/AdSense-Anliegen erreichen Sie uns unter ${CONTACT_EMAIL}.`,
        reasons: [
          'Redaktionelle Korrekturen & Sicherheitshinweise',
          'Datenschutz- und AdSense-Anfragen',
          'Rechtliche Mitteilungen',
        ],
        note: 'Nachricht verfassen oder E-Mail-Adresse direkt kopieren.',
      },
    },
  },

  pt: {
    labels: {
      privacy: 'Privacidade',
      cookies: 'Cookies',
      legal: 'Aviso Legal',
      contact: 'Contato',
    },
    closeLabel: 'Fechar',
    contactEmailLabel: 'E-mail de contato',
    copyEmailLabel: 'Copiar e-mail',
    emailCopiedLabel: 'Copiado',
    openMailClientLabel: 'Enviar por e-mail',
    subjectLabel: 'Assunto',
    messageLabel: 'Mensagem',
    subjectPlaceholder: 'Dúvida sobre HomeRemedySteps',
    messagePlaceholder: 'Escreva sua dúvida ou solicitação...',
    footerCopyright: `© ${new Date().getFullYear()} HomeRemedySteps · bastelar.com`,
    sections: {
      privacy: {
        title: 'Política de Privacidade',
        updated: 'Atualizado em dezembro de 2026',
        paragraphs: [
          `O HomeRemedySteps (${CANONICAL_ORIGIN}) funciona 100 % localmente no navegador, sem cadastro nem banco de dados remoto. Favoritos e notas ficam no localStorage do usuário.`,
          `Os links de produtos direcionam para a Amazon Espanha (www.amazon.es, tag=${AMAZON_AFFILIATE_TAG}). Contato: ${CONTACT_EMAIL}.`,
        ],
        adsenseHeading: 'Cláusula do Google AdSense e Terceiros',
        adsenseParagraphs: [
          `Este site utiliza o Google AdSense (${ADSENSE_PUBLISHER_ID}). O Google, como fornecedor de terceiros, usa cookies para exibir anúncios com base em visitas anteriores a este site ou a outros sites na Internet.`,
          'Você pode desativar anúncios personalizados nas Configurações de Anúncios do Google ou em aboutads.info:',
        ],
        adsSettingsLabel: 'Configurações de anúncios do Google',
        aboutAdsLabel: 'YourAdChoices (aboutads.info)',
        googlePoliciesLabel: 'Como o Google usa cookies em publicidade',
      },
      cookies: {
        title: 'Política de Cookies',
        paragraphs: ['Os seguintes armazenamentos e cookies podem estar presentes:'],
        items: [
          {
            name: 'Armazenamento local (localStorage)',
            detail: 'Salva idioma, favoritos e notas apenas no seu dispositivo.',
          },
          {
            name: `Cookies do Google AdSense (${ADSENSE_PUBLISHER_ID})`,
            detail: 'Utilizados para exibição de anúncios automáticos e medição.',
          },
          {
            name: `Afiliado Amazon Espanha (tag=${AMAZON_AFFILIATE_TAG})`,
            detail: 'Aplicado somente quando você acessa um link da www.amazon.es.',
          },
        ],
      },
      legal: {
        title: 'Aviso Legal',
        paragraphs: [
          `Site canônico: HomeRemedySteps (${CANONICAL_ORIGIN}) · bastelar.com · Contato: ${CONTACT_EMAIL}.`,
          'Aviso informativo: Dicas para conforto leve diário não substituem orientação médica. Teste soluções domésticas em uma área oculta.',
          `Afiliação: Associado Amazon Espanha (www.amazon.es, tag=${AMAZON_AFFILIATE_TAG}).`,
        ],
      },
      contact: {
        title: 'Contato',
        intro: `Para correções, questões de segurança, privacidade ou AdSense, escreva para ${CONTACT_EMAIL}.`,
        reasons: [
          'Sugestões editoriais e de segurança',
          'Solicitações de privacidade e AdSense',
          'Avisos legais',
        ],
        note: 'Redija abaixo para abrir no seu aplicativo de e-mail ou copie o endereço.',
      },
    },
  },

  ar: {
    labels: {
      privacy: 'الخصوصية',
      cookies: 'ملفات تعريف الارتباط',
      legal: 'إشعار قانوني',
      contact: 'اتصل بنا',
    },
    closeLabel: 'إغلاق',
    contactEmailLabel: 'البريد الإلكتروني للتواصل',
    copyEmailLabel: 'نسخ البريد',
    emailCopiedLabel: 'تم النسخ',
    openMailClientLabel: 'إرسال عبر البريد',
    subjectLabel: 'الموضوع',
    messageLabel: 'الرسالة',
    subjectPlaceholder: 'استفسار حول HomeRemedySteps',
    messagePlaceholder: 'اكتب رسالتك أو استفسارك القانوني...',
    footerCopyright: `© ${new Date().getFullYear()} HomeRemedySteps · bastelar.com`,
    sections: {
      privacy: {
        title: 'سياسة الخصوصية',
        updated: 'آخر تحديث: ديسمبر 2026',
        paragraphs: [
          `يعمل موقع HomeRemedySteps (${CANONICAL_ORIGIN}) محليًا بالكامل في المتصفح دون تسجيل أو خوادم لتخزين البيانات. تبقى ملاحظاتك ومفضلاتك في localStorage بجهازك.`,
          `تُوجَّه روابط المنتجات إلى أمازون إسبانيا (www.amazon.es, tag=${AMAZON_AFFILIATE_TAG}). للتواصل: ${CONTACT_EMAIL}.`,
        ],
        adsenseHeading: 'بند إعلانات Google AdSense والأطراف الثالثة',
        adsenseParagraphs: [
          `يستخدم هذا الموقع خدمة Google AdSense (${ADSENSE_PUBLISHER_ID}) لعرض الإعلانات. تستخدم Google ملفات تعريف الارتباط لعرض إعلانات مخصصة استنادًا إلى زياراتك السابقة لهذا الموقع أو مواقع أخرى.`,
          'يمكنك تعطيل الإعلانات المخصصة عبر إعدادات إعلانات Google أو موقع aboutads.info:',
        ],
        adsSettingsLabel: 'إعدادات إعلانات Google',
        aboutAdsLabel: 'YourAdChoices (aboutads.info)',
        googlePoliciesLabel: 'كيف تستخدم Google ملفات تعريف الارتباط',
      },
      cookies: {
        title: 'سياسة ملفات تعريف الارتباط (Cookies)',
        paragraphs: ['قد تُستخدم الآليات التالية أثناء التصفح:'],
        items: [
          {
            name: 'التخزين المحلي الأساسي (localStorage)',
            detail: 'لحفظ اللغة والملاحظات والمفضلات على جهازك فقط.',
          },
          {
            name: `ملفات تعريف الارتباط من Google AdSense (${ADSENSE_PUBLISHER_ID})`,
            detail: 'لعرض الإعلانات التلقائية وقياس الأداء ومنع الاحتيال.',
          },
          {
            name: `إحالة أمازون إسبانيا (tag=${AMAZON_AFFILIATE_TAG})`,
            detail: 'تعمل فقط عند النقر على رابط منتج في www.amazon.es.',
          },
        ],
      },
      legal: {
        title: 'الإشعار القانوني وإخلاء المسؤولية',
        paragraphs: [
          `النطاق الرسمي: HomeRemedySteps (${CANONICAL_ORIGIN}) · bastelar.com · البريد: ${CONTACT_EMAIL}.`,
          'إخلاء مسؤولية: المحتوى إرشادي للراحة الخفيفة ولا يغني عن الاستشارة الطبية المتخصصة.',
          `إفصاح الشراكة: مشارك في برنامج Amazon إسبانيا (tag=${AMAZON_AFFILIATE_TAG}).`,
        ],
      },
      contact: {
        title: 'اتصل بنا',
        intro: `لأي استفسارات حول الخصوصية أو AdSense أو المحتوى، تواصل معنا عبر ${CONTACT_EMAIL}.`,
        reasons: [
          'ملاحظات السلامة والمحتوى',
          'استفسارات الخصوصية وAdSense',
          'الإشعارات القانونية',
        ],
        note: 'اكتب رسالتك أدناه لفتح تطبيق البريد أو انسخ العنوان مباشرة.',
      },
    },
  },

  hi: {
    labels: {
      privacy: 'गोपनीयता',
      cookies: 'कुकीज़',
      legal: 'कानूनी सूचना',
      contact: 'संपर्क',
    },
    closeLabel: 'बंद करें',
    contactEmailLabel: 'संपर्क ईमेल',
    copyEmailLabel: 'ईमेल कॉपी करें',
    emailCopiedLabel: 'कॉपी हो गया',
    openMailClientLabel: 'ईमेल ऐप से भेजें',
    subjectLabel: 'विषय',
    messageLabel: 'संदेश',
    subjectPlaceholder: 'HomeRemedySteps से संबंधित प्रश्न',
    messagePlaceholder: 'अपना प्रश्न या कानूनी अनुरोध लिखें...',
    footerCopyright: `© ${new Date().getFullYear()} HomeRemedySteps · bastelar.com`,
    sections: {
      privacy: {
        title: 'गोपनीयता नीति',
        updated: 'अद्यतन: दिसंबर 2026',
        paragraphs: [
          `HomeRemedySteps (${CANONICAL_ORIGIN}) पूरी तरह आपके ब्राउज़र में स्थानीय रूप से चलता है। आपके पसंदीदा और नोट्स केवल localStorage में सहेजे जाते हैं।`,
          `उत्पाद लिंक Amazon स्पेन (www.amazon.es, tag=${AMAZON_AFFILIATE_TAG}) पर जाते हैं। संपर्क: ${CONTACT_EMAIL}.`,
        ],
        adsenseHeading: 'Google AdSense और तृतीय-पक्ष कुकी खंड',
        adsenseParagraphs: [
          `यह साइट विज्ञापन दिखाने के लिए Google AdSense (${ADSENSE_PUBLISHER_ID}) का उपयोग करती है। तृतीय-पक्ष विक्रेता के रूप में Google इस साइट और अन्य वेबसाइटों पर पिछली विज़िट के आधार पर विज्ञापन दिखाने हेतु कुकीज़ का उपयोग करता है।`,
          'आप Google Ads Settings या aboutads.info पर जाकर वैयक्तिकृत विज्ञापन बंद कर सकते हैं:',
        ],
        adsSettingsLabel: 'Google विज्ञापन सेटिंग्स',
        aboutAdsLabel: 'YourAdChoices (aboutads.info)',
        googlePoliciesLabel: 'Google विज्ञापन कुकीज़ का उपयोग कैसे करता है',
      },
      cookies: {
        title: 'कुकीज़ नीति',
        paragraphs: ['साइट पर निम्नलिखित स्टोरेज और कुकीज़ उपयोग हो सकती हैं:'],
        items: [
          {
            name: 'ब्राउज़र localStorage',
            detail: 'आपकी भाषा, पसंदीदा गाइड और व्यक्तिगत नोट्स स्थानीय रूप से सहेजता है।',
          },
          {
            name: `Google AdSense कुकीज़ (${ADSENSE_PUBLISHER_ID})`,
            detail: 'स्वचालित विज्ञापन दिखाने और प्रदर्शन मापने के लिए उपयोग की जाती हैं।',
          },
          {
            name: `Amazon स्पेन संबद्ध लिंक (tag=${AMAZON_AFFILIATE_TAG})`,
            detail: 'केवल www.amazon.es लिंक पर क्लिक करने पर लागू होता है।',
          },
        ],
      },
      legal: {
        title: 'कानूनी सूचना',
        paragraphs: [
          `डोमेन: HomeRemedySteps (${CANONICAL_ORIGIN}) · bastelar.com · ईमेल: ${CONTACT_EMAIL}.`,
          'अस्वीकरण: सामग्री केवल सामान्य जानकारी के लिए है और चिकित्सा सलाह का विकल्प नहीं है।',
          `संबद्ध प्रकटीकरण: Amazon स्पेन (tag=${AMAZON_AFFILIATE_TAG}) सहभागी।`,
        ],
      },
      contact: {
        title: 'संपर्क करें',
        intro: `गोपनीयता, AdSense या किसी सुधार से जुड़े प्रश्न के लिए ${CONTACT_EMAIL} पर संपर्क करें।`,
        reasons: ['सुरक्षा व सामग्री सुझाव', 'गोपनीयता व AdSense प्रश्न', 'कानूनी सूचनाएं'],
        note: 'नीचे संदेश लिखकर अपना ईमेल ऐप खोलें या ईमेल पता कॉपी करें।',
      },
    },
  },

  ru: {
    labels: {
      privacy: 'Конфиденциальность',
      cookies: 'Cookies',
      legal: 'Правовая информация',
      contact: 'Контакты',
    },
    closeLabel: 'Закрыть',
    contactEmailLabel: 'Контактный e-mail',
    copyEmailLabel: 'Копировать e-mail',
    emailCopiedLabel: 'Скопировано',
    openMailClientLabel: 'Отправить через почту',
    subjectLabel: 'Тема',
    messageLabel: 'Сообщение',
    subjectPlaceholder: 'Вопрос по HomeRemedySteps',
    messagePlaceholder: 'Напишите ваш вопрос или юридический запрос...',
    footerCopyright: `© ${new Date().getFullYear()} HomeRemedySteps · bastelar.com`,
    sections: {
      privacy: {
        title: 'Политика конфиденциальности',
        updated: 'Обновлено: декабрь 2026',
        paragraphs: [
          `HomeRemedySteps (${CANONICAL_ORIGIN}) работает на 100 % локально в браузере без регистрации. Избранное и заметки хранятся только в localStorage на вашем устройстве.`,
          `Ссылки на товары ведут на Amazon Испания (www.amazon.es, tag=${AMAZON_AFFILIATE_TAG}). Контакт: ${CONTACT_EMAIL}.`,
        ],
        adsenseHeading: 'Положение о Google AdSense и сторонних файлах cookie',
        adsenseParagraphs: [
          `На сайте используется Google AdSense (${ADSENSE_PUBLISHER_ID}). Google как сторонний поставщик использует файлы cookie для показа объявлений на основе ваших предыдущих посещений этого и других сайтов.`,
          'Вы можете отключить персонализированную рекламу в настройках Google или на сайте aboutads.info:',
        ],
        adsSettingsLabel: 'Настройки рекламы Google',
        aboutAdsLabel: 'YourAdChoices (aboutads.info)',
        googlePoliciesLabel: 'Как Google использует cookie в рекламе',
      },
      cookies: {
        title: 'Политика использования Cookies',
        paragraphs: ['Используются следующие механизмы хранения и cookie:'],
        items: [
          {
            name: 'Локальное хранилище (localStorage)',
            detail: 'Хранит выбранный язык, избранные руководства и ваши заметки локально.',
          },
          {
            name: `Файлы cookie Google AdSense (${ADSENSE_PUBLISHER_ID})`,
            detail: 'Используются для показа автоматических объявлений, ограничения частоты и статистики.',
          },
          {
            name: `Партнерская ссылка Amazon Испания (tag=${AMAZON_AFFILIATE_TAG})`,
            detail: 'Применяется только при переходе на www.amazon.es.',
          },
        ],
      },
      legal: {
        title: 'Правовая информация',
        paragraphs: [
          `Домен: HomeRemedySteps (${CANONICAL_ORIGIN}) · bastelar.com · Контакт: ${CONTACT_EMAIL}.`,
          'Отказ от ответственности: материалы носят информационный характер и не заменяют врача.',
          `Партнерское раскрытие: участник программы Amazon Испания (tag=${AMAZON_AFFILIATE_TAG}).`,
        ],
      },
      contact: {
        title: 'Контакты',
        intro: `По вопросам содержания, конфиденциальности или Google AdSense пишите на ${CONTACT_EMAIL}.`,
        reasons: ['Исправления и безопасность', 'Вопросы конфиденциальности и AdSense', 'Юридические обращения'],
        note: 'Заполните поля ниже для открытия почтового клиента или скопируйте адрес.',
      },
    },
  },

  zh: {
    labels: {
      privacy: '隐私政策',
      cookies: 'Cookie 政策',
      legal: '法律声明',
      contact: '联系我们',
    },
    closeLabel: '关闭',
    contactEmailLabel: '联系邮箱',
    copyEmailLabel: '复制邮箱',
    emailCopiedLabel: '已复制',
    openMailClientLabel: '通过邮件应用发送',
    subjectLabel: '主题',
    messageLabel: '内容',
    subjectPlaceholder: '关于 HomeRemedySteps 的咨询',
    messagePlaceholder: '请输入您的问题、建议或法律/隐私咨询...',
    footerCopyright: `© ${new Date().getFullYear()} HomeRemedySteps · bastelar.com`,
    sections: {
      privacy: {
        title: '隐私政策',
        updated: '更新日期：2026年12月',
        paragraphs: [
          `HomeRemedySteps (${CANONICAL_ORIGIN}) 完全在您的浏览器本地运行，无需注册账号。收藏与个人笔记仅保存在本地 localStorage 中。`,
          `商品链接指向亚马逊西班牙（www.amazon.es，tag=${AMAZON_AFFILIATE_TAG}）。隐私咨询邮箱：${CONTACT_EMAIL}。`,
        ],
        adsenseHeading: 'Google AdSense 与第三方广告条款',
        adsenseParagraphs: [
          `本站使用 Google AdSense (${ADSENSE_PUBLISHER_ID}) 展示广告。作为第三方供应商，Google 会使用 Cookie 根据您先前对本站或其他网站的访问记录展示广告。`,
          '您可随时前往 Google 广告设置或 aboutads.info 选择停用个性化广告：',
        ],
        adsSettingsLabel: 'Google 广告设置',
        aboutAdsLabel: 'YourAdChoices (aboutads.info)',
        googlePoliciesLabel: 'Google 如何在广告中使用 Cookie',
      },
      cookies: {
        title: 'Cookie 与本地存储说明',
        paragraphs: ['本网站可能涉及以下本地存储或第三方 Cookie：'],
        items: [
          {
            name: '必要本地存储 (localStorage)',
            detail: '仅在您的设备本地保存语言选择、收藏及笔记数据。',
          },
          {
            name: `Google AdSense 广告 Cookie (${ADSENSE_PUBLISHER_ID})`,
            detail: '用于自动广告投放、展示频次控制及反欺诈统计。',
          },
          {
            name: `Amazon 西班牙联盟链接 (tag=${AMAZON_AFFILIATE_TAG})`,
            detail: '仅当您点击跳转至 www.amazon.es 时由亚马逊域记录。',
          },
        ],
      },
      legal: {
        title: '法律声明与免责提示',
        paragraphs: [
          `规范域名：HomeRemedySteps (${CANONICAL_ORIGIN}) · bastelar.com · 联系：${CONTACT_EMAIL}。`,
          '免责声明：站内内容仅供参考，不能替代专业医疗建议；清洁方案请先在小面积隐蔽处测试。',
          `联盟披露：亚马逊西班牙联盟参与者（tag=${AMAZON_AFFILIATE_TAG}）。`,
        ],
      },
      contact: {
        title: '联系我们',
        intro: `如有内容建议、安全反馈、隐私或 AdSense 相关问题，请发送邮件至 ${CONTACT_EMAIL}。`,
        reasons: ['内容勘误与安全反馈', '隐私、Cookie 与 AdSense 咨询', '法律声明联络'],
        note: '可在下方填写内容并唤起邮件客户端，或直接复制邮箱地址。',
      },
    },
  },

  ja: {
    labels: {
      privacy: 'プライバシーポリシー',
      cookies: 'Cookie ポリシー',
      legal: '法的表記',
      contact: 'お問い合わせ',
    },
    closeLabel: '閉じる',
    contactEmailLabel: '連絡先メール',
    copyEmailLabel: 'メールをコピー',
    emailCopiedLabel: 'コピー済み',
    openMailClientLabel: 'メールアプリで送信',
    subjectLabel: '件名',
    messageLabel: '本文',
    subjectPlaceholder: 'HomeRemedySteps に関するお問い合わせ',
    messagePlaceholder: 'ご質問・訂正依頼・法的なご連絡をご入力ください...',
    footerCopyright: `© ${new Date().getFullYear()} HomeRemedySteps · bastelar.com`,
    sections: {
      privacy: {
        title: 'プライバシーポリシー',
        updated: '最終更新：2026年12月',
        paragraphs: [
          `HomeRemedySteps (${CANONICAL_ORIGIN}) はブラウザ上で100%ローカル動作し、会員登録やサーバー保存は行いません。お気に入りやメモはお使いの端末の localStorage のみに保存されます。`,
          `商品リンクは Amazon スペイン（www.amazon.es、tag=${AMAZON_AFFILIATE_TAG}）を参照します。お問い合わせ先：${CONTACT_EMAIL}。`,
        ],
        adsenseHeading: 'Google AdSense および第三者配信事業者に関する条項',
        adsenseParagraphs: [
          `当サイトは広告配信のために Google AdSense (${ADSENSE_PUBLISHER_ID}) を利用しています。Google などの第三者配信事業者は、当サイトや他のサイトへの過去のアクセス情報に基づいて広告を配信するために Cookie を使用します。`,
          'パーソナライズ広告は Google の広告設定または aboutads.info からいつでも無効化できます：',
        ],
        adsSettingsLabel: 'Google 広告設定',
        aboutAdsLabel: 'YourAdChoices (aboutads.info)',
        googlePoliciesLabel: 'Google の広告における Cookie の利用について',
      },
      cookies: {
        title: 'Cookie ポリシー',
        paragraphs: ['当サイトでは以下のストレージおよび Cookie が利用される場合があります：'],
        items: [
          {
            name: '必須ローカルストレージ (localStorage)',
            detail: '選択言語、お気に入り、個人メモを端末内にのみ保存します。',
          },
          {
            name: `Google AdSense 広告 Cookie (${ADSENSE_PUBLISHER_ID})`,
            detail: '自動広告の配信、表示回数の制御、不正防止のために使用されます。',
          },
          {
            name: `Amazon スペイン アフィリエイト (tag=${AMAZON_AFFILIATE_TAG})`,
            detail: 'www.amazon.es へのリンクをクリックした場合にのみ適用されます。',
          },
        ],
      },
      legal: {
        title: '法的表記・免責事項',
        paragraphs: [
          `運営サイト：HomeRemedySteps (${CANONICAL_ORIGIN}) · bastelar.com · 連絡先：${CONTACT_EMAIL}。`,
          '免責事項：掲載内容は日常の参考情報であり医療診断に代わるものではありません。掃除液は必ず目立たない場所で事前テストしてください。',
          `アフィリエイト開示：Amazon スペイン アソシエイト（tag=${AMAZON_AFFILIATE_TAG}）。`,
        ],
      },
      contact: {
        title: 'お問い合わせ',
        intro: `内容の訂正、プライバシー・AdSense に関するご相談、法的ご連絡は ${CONTACT_EMAIL} までお送りください。`,
        reasons: ['ガイド内容や安全性に関するご意見', 'プライバシー・Cookie・AdSense のお問い合わせ', '法的ご連絡'],
        note: '下記からメールアプリを起動するか、メールアドレスをコピーしてご連絡ください。',
      },
    },
  },
};

const HASH_TO_LEGAL_SECTION: Record<string, LegalSectionId> = {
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

export function parseLegalSectionFromHash(hash: string): LegalSectionId | null {
  const clean = hash.replace(/^#/, '').toLowerCase().trim();
  return HASH_TO_LEGAL_SECTION[clean] ?? null;
}

export function getLegalSectionHash(section: LegalSectionId): string {
  switch (section) {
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
