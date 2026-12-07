import {LangCode} from '../types/remedy';

export interface PracticalExample {
  title: string;
  body: string;
}

export interface EditorialGuideCopy {
  navAbout: string;
  guideHeading: string;
  guideIntro: string;
  howToHeading: string;
  howToSteps: {title: string; detail: string}[];
  examplesHeading: string;
  examples: PracticalExample[];
  aboutSummaryHeading: string;
  aboutSummaryParagraphs: string[];
  readFullAboutLabel: string;
  cookieBanner: {
    title: string;
    body: string;
    acceptAll: string;
    essentialOnly: string;
    privacyLink: string;
    cookiesLink: string;
    footerButton: string;
  };
}

export const EDITORIAL_GUIDE_COPY: Record<LangCode, EditorialGuideCopy> = {
  en: {
    navAbout: 'About Us',
    guideHeading: 'How HomeRemedySteps Works & Practical Everyday Guide',
    guideIntro:
      'HomeRemedySteps is an educational and practical reference tool from bastelar.com designed to help households resolve minor daily discomforts and routine home-cleaning tasks using common pantry staples. Instead of vague folklore, every module specifies measurable ratios, water temperature ranges, contact times, and explicit chemical or skin-safety limits.',
    howToHeading: 'How to use this tool step by step',
    howToSteps: [
      {
        title: '1. Search by symptom or household surface',
        detail:
          'Type terms such as "sore throat", "mosquito bite", "burnt pan", or "kettle limescale" into the search bar, or filter between Everyday Wellness and Household Care.',
      },
      {
        title: '2. Filter with ingredients already at home',
        detail:
          'Select honey, salt, ginger, baking soda, white vinegar, or citric acid in the "What do you have at home?" panel to surface remedies you can prepare immediately.',
      },
      {
        title: '3. Follow the preparation diagram and checklist',
        detail:
          'Review the static botanical diagram for exact proportions and temperature cues, tick off completed steps, and read the yellow safety box before application.',
      },
      {
        title: '4. Save personal notes locally or print cards',
        detail:
          'Bookmark trusted solutions, record surface test results in browser localStorage, export a JSON backup anytime, or print clean reference cards.',
      },
    ],
    examplesHeading: 'Three practical everyday examples',
    examples: [
      {
        title: 'Lukewarm salt-and-honey throat comfort (ages 1+)',
        body: 'Dissolve half a teaspoon of table salt in 240 ml of lukewarm (not scalding) water for a 30-second gargle, or stir one teaspoon of honey into warm herbal tea for adults and children over 12 months.',
      },
      {
        title: 'Burnt stainless-steel pot recovery with baking soda',
        body: 'Cover scorched residue with warm water and two tablespoons of baking soda, bring to a gentle 8-minute simmer, let cool completely, and lift softened residue with a wooden spatula without scratching steel.',
      },
      {
        title: 'Odorless kettle descaling with citric acid',
        body: 'Dissolve one tablespoon of food-grade citric acid in 500 ml of water, heat once, let stand 20 minutes to dissolve calcium scale, then boil and discard two full fresh-water rinses.',
      },
    ],
    aboutSummaryHeading: 'About bastelar.com & Editorial Verification',
    aboutSummaryParagraphs: [
      'Maintained by the Bastelar Digital editorial and engineering team in Madrid, Spain, HomeRemedySteps operates 100% deterministically in your browser with zero accounts or paywalls.',
      'Every guide is reviewed against fundamental safety standards: zero reactive mixtures (never combining bleach with vinegar or citric acid), clear age contraindications (no honey under 12 months), forearm patch-testing reminders, and explicit criteria for when to consult a healthcare professional.',
    ],
    readFullAboutLabel: 'Read full About Us & Editorial Policy',
    cookieBanner: {
      title: 'Privacy & Cookie Preferences (EU / GDPR)',
      body: 'We store language and personal notes locally on your device. Google AdSense and third-party partners may use cookies (including DoubleClick) for ad delivery and measurement under IAB TCF v2.2 standards.',
      acceptAll: 'Accept all',
      essentialOnly: 'Essential only',
      privacyLink: 'Privacy Policy',
      cookiesLink: 'Cookies Policy',
      footerButton: 'Cookie Settings',
    },
  },

  es: {
    navAbout: 'Sobre nosotros',
    guideHeading: 'Cómo funciona HomeRemedySteps y guía práctica de uso',
    guideIntro:
      'HomeRemedySteps es una herramienta práctica y divulgativa de la red bastelar.com pensada para resolver molestias cotidianas leves y tareas frecuentes de limpieza o mantenimiento del hogar con ingredientes básicos de despensa. Frente a consejos imprecisos, cada ficha detalla proporciones medibles, temperatura del agua, tiempos de reposo y límites claros de seguridad.',
    howToHeading: 'Cómo usar el buscador paso a paso',
    howToSteps: [
      {
        title: '1. Busca por molestia o superficie del hogar',
        detail:
          'Escribe consultas directas como "dolor de garganta", "picaduras", "olla quemada" o "cal en hervidor", o filtra entre Bienestar Cotidiano y Hogar y Limpieza.',
      },
      {
        title: '2. Marca los ingredientes que tienes en casa',
        detail:
          'Selecciona miel, sal, jengibre, bicarbonato, vinagre blanco o ácido cítrico en el panel "¿Qué tienes en casa hoy?" para ver qué guías puedes preparar al momento.',
      },
      {
        title: '3. Sigue el esquema visual y la lista interactiva',
        detail:
          'Consulta el diagrama estático de proporciones y temperatura, marca los pasos completados y revisa siempre el cuadro de contraindicaciones antes de aplicar.',
      },
      {
        title: '4. Guarda notas locales o imprime tu ficha',
        detail:
          'Guarda tus remedios favoritos en localStorage sin crear cuentas, exporta tus notas en formato JSON o imprime la ficha limpia en papel.',
      },
    ],
    examplesHeading: 'Tres ejemplos prácticos paso a paso',
    examples: [
      {
        title: 'Alivio suave de garganta con agua tibia y sal',
        body: 'Disuelve media cucharadita de sal en 240 ml de agua tibia (nunca hirviendo) para hacer gárgaras durante 30 segundos, o añade una cucharadita de miel en infusión templada solo en mayores de 12 meses.',
      },
      {
        title: 'Recuperar una olla de acero inoxidable quemada',
        body: 'Cubre el fondo quemado con agua caliente y dos cucharadas de bicarbonato, hierve a fuego suave 8 minutos, deja templar por completo y retira los restos reblandecidos con espátula de madera.',
      },
      {
        title: 'Desincrustar cal del hervidor sin olores fuertes',
        body: 'Disuelve una cucharada de ácido cítrico alimentario en 500 ml de agua, calienta una vez, deja reposar 20 minutos para disolver la cal y realiza después dos hervidos de aclarado con agua limpia.',
      },
    ],
    aboutSummaryHeading: 'Sobre bastelar.com y verificación de contenidos',
    aboutSummaryParagraphs: [
      'HomeRemedySteps es desarrollado y mantenido por Bastelar Digital desde Madrid, España, con el propósito de ofrecer utilidades web rápidas, gratuitas y sin registro.',
      'Todos los contenidos se revisan siguiendo criterios estrictos de seguridad doméstica y divulgativa: prohibición expresa de mezclar lejía con ácidos como vinagre o ácido cítrico, exclusión de miel en menores de un año, prueba previa en piel o zona oculta y señales claras para acudir al médico.',
    ],
    readFullAboutLabel: 'Leer Sobre nosotros completo',
    cookieBanner: {
      title: 'Privacidad y Preferencias de Cookies (RGPD / UE)',
      body: 'Guardamos tus notas e idioma en el almacenamiento local de tu dispositivo. Google AdSense y terceros socios pueden usar cookies (incluida la cookie de DoubleClick) conforme al marco TCF v2.2 para mostrar y medir anuncios.',
      acceptAll: 'Aceptar todas',
      essentialOnly: 'Solo esenciales',
      privacyLink: 'Privacidad',
      cookiesLink: 'Cookies',
      footerButton: 'Configurar cookies',
    },
  },

  fr: {
    navAbout: 'À propos',
    guideHeading: 'Comment fonctionne HomeRemedySteps et guide pratique',
    guideIntro:
      'HomeRemedySteps est un outil pratique et éducatif du réseau bastelar.com conçu pour aider les foyers à gérer les petits inconforts quotidiens et l’entretien ménager courant avec des ingrédients du placard, en précisant dosages, températures et limites de sécurité.',
    howToHeading: 'Mode d’emploi étape par étape',
    howToSteps: [
      {title: '1. Recherchez par besoin ou surface', detail: 'Filtrez par symptôme, tache ou catégorie en un clic.'},
      {title: '2. Cochez vos ingrédients disponibles', detail: 'Sélectionnez miel, sel, bicarbonate ou vinaigre pour afficher les solutions prêtes.'},
      {title: '3. Suivez le schéma et les précautions', detail: 'Vérifiez les proportions, la température tiède et la notice de sécurité.'},
      {title: '4. Sauvegardez ou imprimez', detail: 'Conservez vos notes localement en JSON sans créer de compte.'},
    ],
    examplesHeading: 'Exemples pratiques courants',
    examples: [
      {title: 'Gargarisme doux à l’eau tiède salée', body: 'Dissolvez 1/2 cuillère à café de sel dans 240 ml d’eau tiède pour apaiser une gorge sèche (miel interdit avant 12 mois).'},
      {title: 'Casserole brûlée au bicarbonate', body: 'Faites frémir 2 cuillères à soupe de bicarbonate dans l’eau 8 minutes avant de décoller sans rayer l’inox.'},
      {title: 'Détartrage de bouilloire à l’acide citrique', body: 'Laissez agir 20 minutes puis rincez deux fois à l’eau claire bouillie.'},
    ],
    aboutSummaryHeading: 'À propos de bastelar.com & vérification éditoriale',
    aboutSummaryParagraphs: [
      'Développé par l’équipe Bastelar Digital à Madrid (Espagne), ce guide privilégie des fiches claires sans mélanges chimiques dangereux (jamais d’eau de Javel avec vinaigre ou acide citrique).',
    ],
    readFullAboutLabel: 'Lire la page À propos complète',
    cookieBanner: {
      title: 'Confidentialité et Cookies (RGPD / UE)',
      body: 'Vos notes restent en localStorage. Google AdSense et ses partenaires utilisent des cookies (dont DoubleClick) selon le cadre IAB TCF v2.2 pour diffuser des annonces.',
      acceptAll: 'Tout accepter',
      essentialOnly: 'Essentiels uniquement',
      privacyLink: 'Confidentialité',
      cookiesLink: 'Cookies',
      footerButton: 'Gérer les cookies',
    },
  },

  de: {
    navAbout: 'Über uns',
    guideHeading: 'Wie HomeRemedySteps funktioniert & Praxisleitfaden',
    guideIntro:
      'HomeRemedySteps ist ein praxisorientiertes Informationswerkzeug von bastelar.com für milde Alltagsbeschwerden und schonende Haushaltspflege mit klaren Mischverhältnissen, Temperaturen und Sicherheitshinweisen.',
    howToHeading: 'Schritt-für-Schritt-Anleitung',
    howToSteps: [
      {title: '1. Nach Anliegen oder Fläche suchen', detail: 'Nutzen Sie die Sofortsuche oder filtern Sie nach Kategorie.'},
      {title: '2. Vorhandene Zutaten auswählen', detail: 'Markieren Sie Salz, Honig, Natron oder Essig für sofort umsetzbare Tipps.'},
      {title: '3. Zubereitungsschema & Warnhinweise prüfen', detail: 'Prüfen Sie Temperaturangaben und Materialverträglichkeit.'},
      {title: '4. Lokal speichern oder drucken', detail: 'Sichern Sie Notizen als JSON im Browser ohne Registrierung.'},
    ],
    examplesHeading: 'Drei praktische Alltagsbeispiele',
    examples: [
      {title: 'Lauwarme Salzwasser-Gurgellösung', body: 'Einen halben Teelöffel Salz in 240 ml lauwarmem Wasser lösen; Honig niemals Kindern unter 12 Monaten geben.'},
      {title: 'Angebrannten Edelstahltopf mit Natron lösen', body: 'Mit Wasser und 2 EL Natron 8 Minuten sanft köcheln, abkühlen lassen und Rückstände abheben.'},
      {title: 'Wasserkocher geruchsfrei mit Zitronensäure entkalken', body: '20 Minuten einwirken lassen und anschließend zweimal mit klarem Wasser auskochen.'},
    ],
    aboutSummaryHeading: 'Über bastelar.com & redaktionelle Prüfung',
    aboutSummaryParagraphs: [
      'Betrieben von Bastelar Digital in Madrid (Spanien). Alle Anleitungen betonen Materialschutz, Altersgrenzen und das Verbot gefährlicher Mischungen wie Chlorbleiche mit Säuren.',
    ],
    readFullAboutLabel: 'Vollständige Seite „Über uns“ öffnen',
    cookieBanner: {
      title: 'Datenschutz & Cookie-Einstellungen (DSGVO)',
      body: 'Ihre Notizen bleiben lokal auf Ihrem Gerät. Google AdSense und Drittanbieter nutzen Cookies (inkl. DoubleClick) gemäß IAB TCF v2.2 zur Anzeigenauslieferung.',
      acceptAll: 'Alle akzeptieren',
      essentialOnly: 'Nur notwendige',
      privacyLink: 'Datenschutz',
      cookiesLink: 'Cookies',
      footerButton: 'Cookie-Einstellungen',
    },
  },

  pt: {
    navAbout: 'Sobre nós',
    guideHeading: 'Como o HomeRemedySteps funciona e guia prático',
    guideIntro:
      'O HomeRemedySteps é uma ferramenta educativa e prática da rede bastelar.com para cuidados leves do dia a dia e limpeza doméstica segura com ingredientes da despensa, medidas exatas e limites claros de segurança.',
    howToHeading: 'Como usar passo a passo',
    howToSteps: [
      {title: '1. Busque por sintoma ou superfície', detail: 'Filtre entre Bem-estar Diário e Casa e Limpeza instantaneamente.'},
      {title: '2. Marque o que tem em casa', detail: 'Selecione mel, sal, bicarbonato ou vinagre para ver receitas prontas.'},
      {title: '3. Siga o diagrama e avisos', detail: 'Confira medidas, temperatura morna e testes prévios antes de aplicar.'},
      {title: '4. Salve notas locais ou imprima', detail: 'Exporte backup em JSON sem cadastro ou imprima fichas limpas.'},
    ],
    examplesHeading: 'Três exemplos práticos do dia a dia',
    examples: [
      {title: 'Gargarejo morno com sal', body: 'Dissolva meia colher de chá de sal em 240 ml de água morna (nunca dê mel a menores de 12 meses).'},
      {title: 'Recuperar panela queimada com bicarbonato', body: 'Ferva em fogo brando por 8 minutos com 2 colheres de sopa de bicarbonato e deixe esfriar.'},
      {title: 'Descalcificar chaleira com ácido cítrico', body: 'Deixe agir 20 minutos e enxágue fervendo duas vezes com água limpa.'},
    ],
    aboutSummaryHeading: 'Sobre o bastelar.com e verificação editorial',
    aboutSummaryParagraphs: [
      'Desenvolvido pela Bastelar Digital em Madri, Espanha, com foco em segurança doméstica (nunca misturar água sanitária com ácidos) e transparência informativa.',
    ],
    readFullAboutLabel: 'Ler página completa Sobre nós',
    cookieBanner: {
      title: 'Privacidade e Preferências de Cookies (RGPD)',
      body: 'Suas notas ficam no localStorage do navegador. O Google AdSense e parceiros utilizam cookies (incluindo DoubleClick) conforme o IAB TCF v2.2 para exibir anúncios.',
      acceptAll: 'Aceitar tudo',
      essentialOnly: 'Apenas essenciais',
      privacyLink: 'Privacidade',
      cookiesLink: 'Cookies',
      footerButton: 'Configurar cookies',
    },
  },

  ar: {
    navAbout: 'من نحن',
    guideHeading: 'كيف يعمل HomeRemedySteps ودليل الاستخدام العملي',
    guideIntro:
      'HomeRemedySteps أداة تعليمية وعملية ضمن شبكة bastelar.com لمساعدة الأسر على التعامل مع الانزعاجات اليومية البسيطة ومهام التنظيف المنزلية بمقادير واضحة وإرشادات أمان دقيقة.',
    howToHeading: 'خطوات استخدام الأداة',
    howToSteps: [
      {title: '1. ابحث حسب الحالة أو السطح', detail: 'استخدم البحث أو الفلاتر بين العناية اليومية والتنظيف المنزلي.'},
      {title: '2. اختر المكونات المتوفرة لديك', detail: 'حدد الملح أو العسل أو صودا الخبز لعرض الحلول الجاهزة فورًا.'},
      {title: '3. اتبع المخطط وتنبيهات الأمان', detail: 'تحقق من النسب ودرجة الحرارة الفاترة قبل التطبيق.'},
      {title: '4. احفظ ملاحظاتك محليًا أو اطبع', detail: 'تُحفظ البيانات محليًا بصيغة JSON دون الحاجة لتسجيل.'},
    ],
    examplesHeading: 'ثلاثة أمثلة عملية شائعة',
    examples: [
      {title: 'غرغرة الماء الدافئ والملح', body: 'أذب نصف ملعقة صغيرة من الملح في 240 مل من الماء الفاتر (يُمنع العسل دون 12 شهرًا).'},
      {title: 'تنظيف القدر المحترق بصودا الخبز', body: 'اغلِ الماء مع ملعقتين من صودا الخبز 8 دقائق واتركه يبرد قبل التنظيف.'},
      {title: 'إزالة الكلس من الغلاية بحمض الستريك', body: 'اتركه 20 دقيقة ثم اشطف الغلاية مرتين بالماء النظيف المغلي.'},
    ],
    aboutSummaryHeading: 'حول bastelar.com والمراجعة التحريرية',
    aboutSummaryParagraphs: [
      'يُدار المشروع من قِبل Bastelar Digital في مدريد، إسبانيا، مع الالتزام بقواعد السلامة المنزلية وعدم خلط المبيض مع الأحماض أبدًا.',
    ],
    readFullAboutLabel: 'اقرأ صفحة من نحن الكاملة',
    cookieBanner: {
      title: 'تفضيلات الخصوصية وملفات تعريف الارتباط',
      body: 'تُحفظ ملاحظاتك محليًا. قد تستخدم Google AdSense وشركاؤها ملفات تعريف الارتباط (بما في ذلك DoubleClick) وفق إطار TCF v2.2 لعرض الإعلانات.',
      acceptAll: 'قبول الكل',
      essentialOnly: 'الأساسية فقط',
      privacyLink: 'الخصوصية',
      cookiesLink: 'ملفات تعريف الارتباط',
      footerButton: 'إعدادات ملفات الارتباط',
    },
  },

  hi: {
    navAbout: 'हमारे बारे में',
    guideHeading: 'HomeRemedySteps कैसे काम करता है और व्यावहारिक मार्गदर्शिका',
    guideIntro:
      'HomeRemedySteps, bastelar.com का एक व्यावहारिक और शैक्षिक संदर्भ उपकरण है जो स्पष्ट अनुपात, तापमान और सुरक्षा सीमाओं के साथ हल्की दैनिक असुविधाओं और घरेलू सफाई में मदद करता है।',
    howToHeading: 'चरण-दर-चरण उपयोग विधि',
    howToSteps: [
      {title: '1. समस्या या सतह खोजें', detail: 'दैनिक देखभाल या घरेलू सफाई श्रेणियों में तुरंत खोजें।'},
      {title: '2. घर में मौजूद सामग्री चुनें', detail: 'तैयार होने वाले उपाय तुरंत देखने के लिए सामग्री टिक करें।'},
      {title: '3. आरेख और सुरक्षा चेतावनी पढ़ें', detail: 'उपयोग से पहले अनुपात और सावधानियां जांचें।'},
      {title: '4. नोट्स सहेजें या प्रिंट करें', detail: 'बिना खाते के ब्राउज़र में JSON बैकअप सहेजें।'},
    ],
    examplesHeading: 'तीन व्यावहारिक दैनिक उदाहरण',
    examples: [
      {title: 'गुनगुने नमक पानी के गरारे', body: '240 मि.ली. गुनगुने पानी में आधा चम्मच नमक घोलें (12 महीने से छोटे बच्चों को शहद न दें)।'},
      {title: 'जले बर्तन के लिए बेकिंग सोडा उबाल', body: '2 बड़े चम्मच बेकिंग सोडा के साथ 8 मिनट धीमी आंच पर उबालकर ठंडा होने दें।'},
      {title: 'साइट्रिक एसिड से केतली की सफाई', body: '20 मिनट रखने के बाद दो बार साफ पानी उबालकर धो लें।'},
    ],
    aboutSummaryHeading: 'bastelar.com और संपादकीय सत्यापन',
    aboutSummaryParagraphs: [
      'मैड्रिड, स्पेन से Bastelar Digital द्वारा संचालित, कड़े घरेलू रसायन व सुरक्षा मानकों (ब्लीच और सिरका कभी न मिलाएं) के साथ।',
    ],
    readFullAboutLabel: 'पूरा "हमारे बारे में" पेज देखें',
    cookieBanner: {
      title: 'गोपनीयता और कुकी प्राथमिकताएं (GDPR)',
      body: 'आपके नोट्स केवल आपके डिवाइस पर सहेजे जाते हैं। Google AdSense और भागीदार IAB TCF v2.2 के तहत विज्ञापन दिखाने के लिए कुकीज़ (DoubleClick सहित) उपयोग कर सकते हैं।',
      acceptAll: 'सभी स्वीकार करें',
      essentialOnly: 'केवल आवश्यक',
      privacyLink: 'गोपनीयता',
      cookiesLink: 'कुकीज़',
      footerButton: 'कुकी सेटिंग्स',
    },
  },

  ru: {
    navAbout: 'О нас',
    guideHeading: 'Как работает HomeRemedySteps и практическое руководство',
    guideIntro:
      'HomeRemedySteps — практический справочный сервис сети bastelar.com, помогающий решать легкие бытовые задачи с точными пропорциями, температурой и правилами безопасности.',
    howToHeading: 'Пошаговое использование',
    howToSteps: [
      {title: '1. Поиск по задаче или поверхности', detail: 'Выберите повседневный уход или домашнюю уборку.'},
      {title: '2. Фильтр по имеющимся продуктам', detail: 'Отметьте соль, мёд, соду или уксус для готовых решений.'},
      {title: '3. Схема приготовления и предупреждения', detail: 'Проверьте пропорции и ограничения перед применением.'},
      {title: '4. Локальные заметки и печать', detail: 'Сохраняйте заметки в JSON локально без регистрации.'},
    ],
    examplesHeading: 'Три практических примера',
    examples: [
      {title: 'Теплое полоскание с солью', body: 'Пол-чайной ложки соли на 240 мл теплой воды (мёд запрещен детям до 12 месяцев).'},
      {title: 'Очистка пригоревшей кастрюли содой', body: 'Прокипятите воду с 2 ст. ложками соды 8 минут и дайте остыть.'},
      {title: 'Удаление накипи лимонной кислотой', body: 'Оставьте на 20 минут и дважды прокипятите чистую воду.'},
    ],
    aboutSummaryHeading: 'О проекте bastelar.com и проверке данных',
    aboutSummaryParagraphs: [
      'Проект поддерживается командой Bastelar Digital (Мадрид, Испания) с соблюдением правил совместимости бытовых средств и медицинских ограничений.',
    ],
    readFullAboutLabel: 'Подробнее о нас',
    cookieBanner: {
      title: 'Конфиденциальность и настройки Cookie (GDPR)',
      body: 'Заметки хранятся локально на устройстве. Google AdSense и партнеры используют файлы cookie (включая DoubleClick) согласно IAB TCF v2.2.',
      acceptAll: 'Принять все',
      essentialOnly: 'Только необходимые',
      privacyLink: 'Конфиденциальность',
      cookiesLink: 'Cookies',
      footerButton: 'Настройки cookie',
    },
  },

  zh: {
    navAbout: '关于我们',
    guideHeading: 'HomeRemedySteps 使用方法与实用日常指南',
    guideIntro:
      'HomeRemedySteps 是 bastelar.com 旗下的实用科普参考工具，帮助家庭使用常见厨房原料解决日常轻微不适与居家清洁难题，并明确标示比例、温度与安全禁忌。',
    howToHeading: '分步使用说明',
    howToSteps: [
      {title: '1. 按症状或清洁表面检索', detail: '一键切换日常舒缓与居家清洁分类。'},
      {title: '2. 勾选家中现有原料', detail: '选择食盐、蜂蜜、小苏打或白醋，即刻筛选可做方案。'},
      {title: '3. 参照示意图与禁忌提示', detail: '操作前确认比例、温水标准与材质禁忌。'},
      {title: '4. 本地保存笔记或打印', detail: '无需账号，支持导出 JSON 备份与打印卡片。'},
    ],
    examplesHeading: '三个常见实用示例',
    examples: [
      {title: '温盐水温和漱口', body: '240 毫升温水中溶入半茶匙食盐（12 个月以下婴儿严禁食用蜂蜜）。'},
      {title: '小苏打水煮恢复焦底锅', body: '加两汤匙小苏打温火煮 8 分钟，放凉后用木铲轻松清理。'},
      {title: '柠檬酸安全除水垢', body: '浸泡 20 分钟后，再用清水煮沸冲洗两次并倒掉。'},
    ],
    aboutSummaryHeading: '关于 bastelar.com 与内容审核',
    aboutSummaryParagraphs: [
      '由位于西班牙马德里的 Bastelar Digital 团队维护，严格遵循居家化学安全准则（严禁漂白剂与酸类混合）与医学提示边界。',
    ],
    readFullAboutLabel: '查看完整“关于我们”',
    cookieBanner: {
      title: '隐私与 Cookie 偏好设置 (GDPR)',
      body: '您的笔记仅保存于本地设备。Google AdSense 与合作方依据 IAB TCF v2.2 标准使用 Cookie（含 DoubleClick）展示和衡量广告。',
      acceptAll: '全部接受',
      essentialOnly: '仅必要项',
      privacyLink: '隐私政策',
      cookiesLink: 'Cookie 政策',
      footerButton: 'Cookie 设置',
    },
  },

  ja: {
    navAbout: '運営者情報',
    guideHeading: 'HomeRemedySteps の使い方と実用ガイド',
    guideIntro:
      'HomeRemedySteps は bastelar.com が提供する実用的な家庭ケア・掃除リファレンスツールです。身近な常備食材を使い、明確な分量・温度・安全上の注意点を添えて日常の困りごとをサポートします。',
    howToHeading: 'ステップごとの使い方',
    howToSteps: [
      {title: '1. 症状や掃除場所で検索', detail: '日常ケアと掃除・暮らしのカテゴリを瞬時に切り替えられます。'},
      {title: '2. 家にある材料を選択', detail: '塩・ハチミツ・重曹・酢などを選ぶとすぐ試せるガイドが表示されます。'},
      {title: '3. 図解と安全注意を確認', detail: '使用前に分量、ぬるま湯の温度目安、素材相性を確認してください。'},
      {title: '4. ローカル保存と印刷', detail: '登録不要で JSON 出力やカード印刷に対応しています。'},
    ],
    examplesHeading: '3つの具体的な活用例',
    examples: [
      {title: 'ぬるま湯と塩のやさしいうがい', body: 'ぬるま湯240mlに塩小さじ1/2を溶かします（1歳未満の乳児にハチミツは厳禁）。'},
      {title: '重曹の煮沸による焦げ鍋ケア', body: '水と重曹大さじ2を弱火で8分煮て冷ました後、木べらで落とします。'},
      {title: 'クエン酸によるケトルの水垢洗浄', body: '20分置いたあと、きれいな水で2回沸騰すすぎを行います。'},
    ],
    aboutSummaryHeading: 'bastelar.com について・編集方針',
    aboutSummaryParagraphs: [
      'スペイン・マドリードの Bastelar Digital チームが運営し、塩素系漂白剤と酸の混合禁止や受診目安の明記を徹底しています。',
    ],
    readFullAboutLabel: '運営者情報の詳細を見る',
    cookieBanner: {
      title: 'プライバシーと Cookie 設定 (GDPR)',
      body: 'メモは端末内にのみ保存されます。Google AdSense およびパートナーは IAB TCF v2.2 に準拠し、広告配信のため Cookie（DoubleClick を含む）を使用します。',
      acceptAll: 'すべて同意',
      essentialOnly: '必須のみ',
      privacyLink: 'プライバシー',
      cookiesLink: 'Cookie ポリシー',
      footerButton: 'Cookie 設定',
    },
  },
};
