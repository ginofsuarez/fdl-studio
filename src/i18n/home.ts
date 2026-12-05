import type { Lang } from './ui';

type Card = { title: string; text: string; points: string[] };
type Step = { title: string; text: string; tag: string };

export type HomeCopy = {
  hero: {
    eyebrow: string; title: string; rotating: string[]; lead: string; primary: string; secondary: string;
    chat: { title: string; greeting: string; placeholder: string; send: string; hint: string; thinking: string; reply: string; close: string };
  };
  services: { title: string; intro: string; items: Card[] };
  process: { title: string; intro: string; signal: string; action: string; thinking: string[]; steps: Step[] };
  models: {
    title: string; intro: string;
    labels: { model: string; what: string; ideal: string; how: string; outcomes: string; stages: string[] };
    items: { title: string; text: string; pill: string; ideal: string; how: string[]; outcomes: { value: string; label: string }[] }[];
  };
  team: { title: string; intro: string; photo: string; local: string; facts: string[] };
  work: { title: string; intro: string; customer: string; soon: string };
  contact: {
    eyebrow: string; title: string; lead: string; emailLabel: string; officesLabel: string; followLabel: string;
    form: { name: string; email: string; emailPlaceholder: string; company: string; message: string; topics: string; optional: string; submit: string; orWrite: string; subject: string };
  };
};

export const home: Record<Lang, HomeCopy> = {
  en: {
    hero: {
      eyebrow: 'Software engineering · Oracle APEX',
      title: 'Engineering that understands your business.',
      // Headlines the hero cycles through after `title` (keep them short; each ends with punctuation)
      rotating: ['Software shaped around how you work.', 'Oracle APEX, built by specialists.', 'From spreadsheets to secure apps.', 'Legacy systems, modernized.'],
      lead: 'We get to know your operation from the inside and own every decision that shapes the product: architecture, design, quality. AI helps us move faster; judgment and accountability stay with us.',
      primary: 'Start a conversation',
      chat: {
        title: 'Start a conversation',
        greeting: 'Hi! What would you like to build or improve? Pick a topic or describe it in your own words.',
        placeholder: 'Describe your project…',
        send: 'Send',
        hint: 'Enter to send · Shift+Enter for a new line',
        thinking: 'Reading',
        reply: 'Thanks! Add your contact details below and we’ll get back to you.',
        close: 'Close chat',
      },
      secondary: 'See our services',
    },
    services: {
      title: 'Domain expertise',
      intro: 'Four capabilities, one team that knows your system end to end.',
      items: [
        {
          title: 'Enterprise APEX applications',
          text: 'We turn manual, spreadsheet-driven processes into secure, fast web applications built on the Oracle Database.',
          points: ['New applications and portals', 'Legacy modernization: Forms, Access, Excel', 'PL/SQL and REST APIs with ORDS'],
        },
        {
          title: 'Applied AI & automation',
          text: 'AI inside your applications where it adds accuracy: reading documents, classifying requests and assisting your teams.',
          points: ['Document and data extraction', 'Assistants and semantic search', 'Workflow automation'],
        },
        {
          title: 'Oracle Cloud & DevOps',
          text: 'Reliable environments on Oracle Cloud, with monitoring, backups and delivery pipelines designed around the database.',
          points: ['APEX Service and Autonomous Database', 'CI/CD and environment strategy', 'Monitoring, backups and recovery'],
        },
        {
          title: 'Strategic consulting',
          text: 'Senior guidance on architecture, security and roadmap decisions for organizations with high compliance requirements.',
          points: ['Architecture and code reviews', 'Security and performance assessments', 'Technology roadmaps'],
        },
      ],
    },
    process: {
      title: 'How we work',
      intro: 'A clear path from idea to production, and a team that stays once the system is live.',
      signal: 'Idea',
      action: 'Feedback',
      thinking: ['Perusing', 'Discovering', 'Mapping', 'Architecting', 'Scoping', 'Estimating', 'Iterating', 'Building', 'Testing', 'Shipping', 'Refining', 'Evolving'],
      steps: [
        { title: 'Discover', text: 'Understand the problem and the people behind it', tag: 'Context' },
        { title: 'Design', text: 'Architecture, scope and estimate', tag: 'Architecture' },
        { title: 'Build', text: 'Short iterations with frequent demos', tag: 'Delivery' },
        { title: 'Evolve', text: 'Support, operation and continuous improvement', tag: 'Support' },
      ],
    },
    models: {
      title: 'Ways to work together',
      intro: 'Choose the model that fits your stage and budget.',
      labels: { model: 'Model', what: 'What it is', ideal: 'Ideal for', how: 'How it works', outcomes: 'Outcomes', stages: ['Build', 'Evolve', 'Operate'] },
      items: [
        {
          title: 'Projects', pill: 'Fixed scope / Milestones',
          text: 'Defined scope, timeline and budget for a new application or a modernization.',
          ideal: 'A new application, a portal or a Forms, Access or Excel modernization with a clear goal.',
          how: ['Discovery', 'Fixed proposal', 'Short sprints with demos', 'Go-live and handover'],
          // TODO: FICTITIOUS example figures — replace with real ones before launch
          outcomes: [{ value: '70%', label: 'Manual work removed' }, { value: '12 wks', label: 'Time to go-live' }, { value: '25', label: 'Processes digitized' }],
        },
        {
          title: 'Evolution hours', pill: 'Annual bank / Monthly report',
          text: 'An annual bank of hours for new features and changes, prioritized by you and reported monthly.',
          ideal: 'Live applications that need a steady stream of improvements without a new contract for each change.',
          how: ['You prioritize the backlog', 'We estimate and build', 'Hours logged per change', 'Monthly report'],
          // TODO: FICTITIOUS example figures — replace with real ones before launch
          outcomes: [{ value: '120', label: 'Changes shipped per year' }, { value: '5 days', label: 'Average lead time per change' }, { value: '100%', label: 'Hours reported monthly' }],
        },
        {
          title: 'Support & operations', pill: 'SLA / Managed cloud',
          text: 'Specialized support for your team and managed Oracle Cloud environments, with clear response times.',
          ideal: 'Teams running APEX and Oracle Cloud in production that need expert backup and clear response times.',
          how: ['Ticket or alert', 'Triage by severity', 'Fix within SLA', 'Monitoring, backups and patching'],
          // TODO: FICTITIOUS example figures — replace with real ones before launch
          outcomes: [{ value: '2 h', label: 'First response' }, { value: '99.9%', label: 'Availability' }, { value: '98%', label: 'Incidents fixed within SLA' }],
        },
      ],
    },
    team: {
      title: 'Our team',
      intro: 'A small senior team: you work directly with the people who design and build your system.',
      photo: 'Photo coming soon',
      local: 'local time',
      facts: ['EN · ES · FR', '2 countries', 'Overlapping business hours', 'Direct line to the people who build'],
    },
    work: {
      title: 'Customers',
      intro: 'Teams we’ve built with.',
      customer: 'Customer',
      soon: 'coming soon',
    },
    contact: {
      eyebrow: 'Contact',
      title: 'Let’s talk about your project',
      lead: 'Tell us what you need to build or improve, and we’ll set up a first conversation.',
      emailLabel: 'Email',
      officesLabel: 'Offices',
      followLabel: 'Follow',
      form: { name: 'Name', email: 'Work email', emailPlaceholder: 'you@company.com', company: 'Company', message: 'What do you need to build or improve?', topics: 'What can we help with?', optional: '(optional)', submit: 'Send message', orWrite: 'Or write to us at', subject: 'New inquiry from fdlstudio.net' },
    },
  },

  es: {
    hero: {
      eyebrow: 'Ingeniería de software · Oracle APEX',
      title: 'Ingeniería que entiende tu negocio.',
      rotating: ['Software a la medida de tu operación.', 'Oracle APEX, en manos de especialistas.', 'De hojas de cálculo a apps seguras.', 'Sistemas heredados, modernizados.'],
      lead: 'Conocemos tu operación desde adentro y nos hacemos cargo de cada decisión que define el producto: arquitectura, diseño, calidad. La IA nos ayuda a avanzar más rápido; el criterio y la responsabilidad siguen siendo nuestros.',
      primary: 'Conversemos',
      chat: {
        title: 'Inicia una conversación',
        greeting: '¡Hola! ¿Qué te gustaría construir o mejorar? Elige un tema o descríbelo con tus palabras.',
        placeholder: 'Describe tu proyecto…',
        send: 'Enviar',
        hint: 'Enter para enviar · Shift+Enter para nueva línea',
        thinking: 'Leyendo',
        reply: '¡Gracias! Completa tus datos de contacto abajo y te responderemos.',
        close: 'Cerrar chat',
      },
      secondary: 'Ver servicios',
    },
    services: {
      title: 'Experiencia en el dominio',
      intro: 'Cuatro capacidades y un solo equipo que conoce tu sistema de punta a punta.',
      items: [
        {
          title: 'Aplicaciones empresariales con APEX',
          text: 'Convertimos procesos manuales y hojas de cálculo en aplicaciones web seguras y rápidas sobre Oracle Database.',
          points: ['Nuevas aplicaciones y portales', 'Modernización: Forms, Access, Excel', 'PL/SQL y APIs REST con ORDS'],
        },
        {
          title: 'IA aplicada y automatización',
          text: 'IA dentro de tus aplicaciones donde aporta precisión: lectura de documentos, clasificación de solicitudes y asistencia a tus equipos.',
          points: ['Extracción de documentos y datos', 'Asistentes y búsqueda semántica', 'Automatización de flujos'],
        },
        {
          title: 'Oracle Cloud y DevOps',
          text: 'Ambientes confiables en Oracle Cloud, con monitoreo, respaldos y pipelines de entrega diseñados alrededor de la base de datos.',
          points: ['APEX Service y Autonomous Database', 'CI/CD y estrategia de ambientes', 'Monitoreo, respaldos y recuperación'],
        },
        {
          title: 'Consultoría estratégica',
          text: 'Acompañamiento senior en decisiones de arquitectura, seguridad y hoja de ruta para organizaciones con altos requisitos de cumplimiento.',
          points: ['Revisiones de arquitectura y código', 'Evaluaciones de seguridad y rendimiento', 'Hojas de ruta tecnológicas'],
        },
      ],
    },
    process: {
      title: 'Cómo trabajamos',
      intro: 'Un camino claro de la idea a producción, y un equipo que se queda cuando el sistema ya está en marcha.',
      signal: 'Idea',
      action: 'Feedback',
      thinking: ['Analizando', 'Descubriendo', 'Mapeando', 'Diseñando', 'Delimitando', 'Estimando', 'Iterando', 'Construyendo', 'Probando', 'Desplegando', 'Refinando', 'Evolucionando'],
      steps: [
        { title: 'Descubrir', text: 'Entender el problema y a las personas detrás', tag: 'Contexto' },
        { title: 'Diseñar', text: 'Arquitectura, alcance y estimación', tag: 'Arquitectura' },
        { title: 'Construir', text: 'Iteraciones cortas con demos frecuentes', tag: 'Entrega' },
        { title: 'Evolucionar', text: 'Soporte, operación y mejora continua', tag: 'Soporte' },
      ],
    },
    models: {
      title: 'Formas de trabajar juntos',
      intro: 'Elige el modelo que se ajusta a tu etapa y presupuesto.',
      labels: { model: 'Modelo', what: 'Qué es', ideal: 'Ideal para', how: 'Cómo funciona', outcomes: 'Resultados', stages: ['Construir', 'Evolucionar', 'Operar'] },
      items: [
        {
          title: 'Proyectos', pill: 'Alcance fijo / Hitos',
          text: 'Alcance, plazo y presupuesto definidos para una nueva aplicación o una modernización.',
          ideal: 'Una aplicación nueva, un portal o una modernización de Forms, Access o Excel con un objetivo claro.',
          how: ['Descubrimiento', 'Propuesta cerrada', 'Sprints cortos con demos', 'Puesta en producción y traspaso'],
          // TODO: FICTITIOUS example figures — replace with real ones before launch
          outcomes: [{ value: '70%', label: 'Trabajo manual eliminado' }, { value: '12 sem', label: 'Tiempo a producción' }, { value: '25', label: 'Procesos digitalizados' }],
        },
        {
          title: 'Bolsa de evolución', pill: 'Bolsa anual / Informe mensual',
          text: 'Horas anuales para nuevas funcionalidades y cambios, priorizadas por ti e informadas cada mes.',
          ideal: 'Aplicaciones en producción que necesitan mejoras constantes sin un contrato nuevo por cada cambio.',
          how: ['Tú priorizas el backlog', 'Estimamos y construimos', 'Horas registradas por cambio', 'Informe mensual'],
          // TODO: FICTITIOUS example figures — replace with real ones before launch
          outcomes: [{ value: '120', label: 'Cambios entregados al año' }, { value: '5 días', label: 'Tiempo promedio por cambio' }, { value: '100%', label: 'Horas reportadas cada mes' }],
        },
        {
          title: 'Soporte y operación', pill: 'SLA / Nube administrada',
          text: 'Soporte especializado para tu equipo y ambientes Oracle Cloud administrados, con tiempos de respuesta claros.',
          ideal: 'Equipos con APEX y Oracle Cloud en producción que necesitan respaldo experto y tiempos de respuesta claros.',
          how: ['Ticket o alerta', 'Clasificación por severidad', 'Solución dentro del SLA', 'Monitoreo, respaldos y parches'],
          // TODO: FICTITIOUS example figures — replace with real ones before launch
          outcomes: [{ value: '2 h', label: 'Primera respuesta' }, { value: '99.9%', label: 'Disponibilidad' }, { value: '98%', label: 'Incidentes resueltos en SLA' }],
        },
      ],
    },
    team: {
      title: 'Nuestro equipo',
      intro: 'Un equipo senior y cercano: trabajas directamente con quienes diseñan y construyen tu sistema.',
      photo: 'Foto próximamente',
      local: 'hora local',
      facts: ['EN · ES · FR', '2 países', 'Horarios compartidos', 'Trato directo con quien construye'],
    },
    work: {
      title: 'Clientes',
      intro: 'Equipos con los que hemos construido.',
      customer: 'Cliente',
      soon: 'próximamente',
    },
    contact: {
      eyebrow: 'Contacto',
      title: 'Hablemos de tu proyecto',
      lead: 'Cuéntanos qué necesitas construir o mejorar y coordinamos una primera conversación.',
      emailLabel: 'Correo',
      officesLabel: 'Oficinas',
      followLabel: 'Síguenos',
      form: { name: 'Nombre', email: 'Correo de trabajo', emailPlaceholder: 'tu@empresa.com', company: 'Empresa', message: '¿Qué necesitas construir o mejorar?', topics: '¿En qué te podemos ayudar?', optional: '(opcional)', submit: 'Enviar mensaje', orWrite: 'O escríbenos a', subject: 'Nueva consulta desde fdlstudio.net' },
    },
  },

  fr: {
    hero: {
      eyebrow: 'Génie logiciel · Oracle APEX',
      title: 'Une ingénierie qui comprend votre entreprise.',
      rotating: ['Des logiciels à votre mesure.', 'Oracle APEX, par des spécialistes.', 'Des tableurs aux applications sécurisées.', 'Vos systèmes existants, modernisés.'],
      lead: 'Nous apprenons à connaître votre organisation de l’intérieur et assumons chaque décision qui façonne le produit : architecture, conception, qualité. L’IA nous aide à avancer plus vite; le jugement et la responsabilité demeurent les nôtres.',
      primary: 'Discutons',
      chat: {
        title: 'Démarrer une conversation',
        greeting: 'Bonjour! Que souhaitez-vous bâtir ou améliorer? Choisissez un sujet ou décrivez-le dans vos mots.',
        placeholder: 'Décrivez votre projet…',
        send: 'Envoyer',
        hint: 'Entrée pour envoyer · Maj+Entrée pour une nouvelle ligne',
        thinking: 'Lecture',
        reply: 'Merci! Ajoutez vos coordonnées ci-dessous et nous vous répondrons.',
        close: 'Fermer le chat',
      },
      secondary: 'Nos services',
    },
    services: {
      title: 'Expertise métier',
      intro: 'Quatre expertises, une seule équipe qui connaît votre système de bout en bout.',
      items: [
        {
          title: 'Applications d’entreprise APEX',
          text: 'Nous transformons des processus manuels et des chiffriers en applications web sécurisées et performantes sur Oracle Database.',
          points: ['Nouvelles applications et portails', 'Modernisation : Forms, Access, Excel', 'PL/SQL et API REST avec ORDS'],
        },
        {
          title: 'IA appliquée et automatisation',
          text: 'L’IA au cœur de vos applications là où elle apporte de la précision : lecture de documents, classement des demandes et assistance aux équipes.',
          points: ['Extraction de documents et de données', 'Assistants et recherche sémantique', 'Automatisation des flux'],
        },
        {
          title: 'Oracle Cloud et DevOps',
          text: 'Des environnements fiables sur Oracle Cloud, avec surveillance, sauvegardes et pipelines de livraison pensés autour de la base de données.',
          points: ['APEX Service et Autonomous Database', 'CI/CD et stratégie d’environnements', 'Surveillance, sauvegardes et reprise'],
        },
        {
          title: 'Conseil stratégique',
          text: 'Un accompagnement senior pour vos décisions d’architecture, de sécurité et de feuille de route dans des milieux à fortes exigences de conformité.',
          points: ['Revues d’architecture et de code', 'Évaluations de sécurité et de performance', 'Feuilles de route technologiques'],
        },
      ],
    },
    process: {
      title: 'Notre méthode',
      intro: 'Un parcours clair de l’idée à la production, et une équipe qui reste une fois le système en service.',
      signal: 'Idée',
      action: 'Retours',
      thinking: ['Exploration', 'Découverte', 'Cartographie', 'Conception', 'Cadrage', 'Estimation', 'Itération', 'Construction', 'Tests', 'Déploiement', 'Affinage', 'Évolution'],
      steps: [
        { title: 'Comprendre', text: 'Le problème et les personnes concernées', tag: 'Contexte' },
        { title: 'Concevoir', text: 'Architecture, portée et estimation', tag: 'Architecture' },
        { title: 'Réaliser', text: 'Itérations courtes et démos fréquentes', tag: 'Livraison' },
        { title: 'Faire évoluer', text: 'Soutien, exploitation et amélioration continue', tag: 'Support' },
      ],
    },
    models: {
      title: 'Façons de travailler ensemble',
      intro: 'Choisissez le modèle adapté à votre étape et à votre budget.',
      labels: { model: 'Modèle', what: 'Ce que c’est', ideal: 'Idéal pour', how: 'Fonctionnement', outcomes: 'Résultats', stages: ['Bâtir', 'Faire évoluer', 'Exploiter'] },
      items: [
        {
          title: 'Projets', pill: 'Portée fixe / Jalons',
          text: 'Portée, échéancier et budget définis pour une nouvelle application ou une modernisation.',
          ideal: 'Une nouvelle application, un portail ou une modernisation Forms, Access ou Excel avec un objectif clair.',
          how: ['Découverte', 'Proposition ferme', 'Itérations courtes avec démos', 'Mise en production et transfert'],
          // TODO: FICTITIOUS example figures — replace with real ones before launch
          outcomes: [{ value: '70 %', label: 'Travail manuel éliminé' }, { value: '12 sem.', label: 'Délai de mise en production' }, { value: '25', label: 'Processus numérisés' }],
        },
        {
          title: 'Banque d’heures', pill: 'Banque annuelle / Rapport mensuel',
          text: 'Des heures annuelles pour de nouvelles fonctionnalités et des changements, priorisées par vous et suivies chaque mois.',
          ideal: 'Des applications en production qui demandent des améliorations régulières sans nouveau contrat à chaque changement.',
          how: ['Vous priorisez le carnet', 'Nous estimons et réalisons', 'Heures imputées par changement', 'Rapport mensuel'],
          // TODO: FICTITIOUS example figures — replace with real ones before launch
          outcomes: [{ value: '120', label: 'Changements livrés par an' }, { value: '5 jours', label: 'Délai moyen par changement' }, { value: '100 %', label: 'Heures rapportées chaque mois' }],
        },
        {
          title: 'Soutien et exploitation', pill: 'SLA / Cloud géré',
          text: 'Un soutien spécialisé pour votre équipe et des environnements Oracle Cloud gérés, avec des délais de réponse clairs.',
          ideal: 'Des équipes qui exploitent APEX et Oracle Cloud en production et ont besoin d’un appui expert et de délais de réponse clairs.',
          how: ['Billet ou alerte', 'Tri par gravité', 'Correction selon le SLA', 'Surveillance, sauvegardes et correctifs'],
          // TODO: FICTITIOUS example figures — replace with real ones before launch
          outcomes: [{ value: '2 h', label: 'Première réponse' }, { value: '99,9 %', label: 'Disponibilité' }, { value: '98 %', label: 'Incidents résolus selon le SLA' }],
        },
      ],
    },
    team: {
      title: 'Notre équipe',
      intro: 'Une petite équipe senior : vous travaillez directement avec ceux qui conçoivent et bâtissent votre système.',
      photo: 'Photo à venir',
      local: 'heure locale',
      facts: ['EN · ES · FR', '2 pays', 'Heures de bureau communes', 'Accès direct à ceux qui bâtissent'],
    },
    work: {
      title: 'Clients',
      intro: 'Les équipes avec qui nous avons bâti.',
      customer: 'Client',
      soon: 'bientôt',
    },
    contact: {
      eyebrow: 'Contact',
      title: 'Parlons de votre projet',
      lead: 'Dites-nous ce que vous souhaitez bâtir ou améliorer, et nous organiserons une première rencontre.',
      emailLabel: 'Courriel',
      officesLabel: 'Bureaux',
      followLabel: 'Suivez-nous',
      form: { name: 'Nom', email: 'Courriel professionnel', emailPlaceholder: 'vous@entreprise.com', company: 'Entreprise', message: 'Que souhaitez-vous bâtir ou améliorer?', topics: 'Comment pouvons-nous vous aider?', optional: '(facultatif)', submit: 'Envoyer le message', orWrite: 'Ou écrivez-nous à', subject: 'Nouvelle demande depuis fdlstudio.net' },
    },
  },
};
