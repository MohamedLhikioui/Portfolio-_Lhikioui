/**
 * Portfolio Mohamed Lhikioui
 * Modules : Menu Mobile Latéral Gauche, ScrollSpy, Onglets Expériences/Académique,
 * Filtres Compétences, Liens GitHub Projets, Galerie & Lightbox Certificats,
 * Galerie Photo Bento & Lightbox, Formulaire Contact (FormSubmit), Bilingue FR/EN (i18n)
 */

const FORMSUBMIT_ENDPOINT = 'https://formsubmit.co/ajax/mohamed.hakioui2005@gmail.com';

const PROJECT_REPOS = {
    'lhikioui-care': 'https://github.com/MohamedLhikioui/lhikioui-care-sih',
    'healthbridge-ai': 'https://github.com/MohamedLhikioui',
    'sgtm-dms': 'https://github.com/MohamedLhikioui/SGTM-document-management-system',
    'medical-data-visualizer': 'https://github.com/MohamedLhikioui/medical_data_visualizer'
};

const CV_FILES = {
    fr: {
        href: 'assets/docs/CV_Mohamed_LHIKIOUI.pdf',
        download: 'CV_Mohamed_LHIKIOUI.pdf',
        qr: 'assets/docs/qr-cv.svg',
        qrAlt: 'QR Code CV Mohamed Lhikioui (Français)'
    },
    en: {
        href: 'assets/docs/CV_Mohamed_LHIKIOUI_EN.pdf',
        download: 'CV_Mohamed_LHIKIOUI_EN.pdf',
        qr: 'assets/docs/qr-cv-en.svg',
        qrAlt: 'QR Code CV Mohamed Lhikioui (English)'
    }
};

/**
 * Albums de la Galerie — affichés sous forme de cartes éditoriales épurées.
 * Au clic sur une carte, la visionneuse plein écran s'ouvre avec navigation par flèches (← / →).
 */
const GALLERY_ALBUMS = [
    {
        id: 'china-seeds',
        category: 'china',
        title: {
            fr: 'Huawei Seeds for the Future — Chine',
            en: 'Huawei Seeds for the Future — China'
        },
        description: {
            fr: 'Représentant de SupTech Santé parmi 18 talents marocains à Shenzhen (20–28 sept.) : 5G & Data Centers, Huawei Cloud Stack (HCS), sécurité VPC, IA Large Models, Longgang Smart City, DJI, Dapeng Ancient City et China Folk Cultural Village.',
            en: 'Representing SupTech Santé among 18 selected Moroccan talents in Shenzhen (Sept 20–28): 5G & Data Centers, Huawei Cloud Stack (HCS), VPC security, AI large model training, Longgang Smart City, DJI drones, Dapeng Ancient City, and China Folk Cultural Village.'
        },
        location: {
            fr: 'Shenzhen, Chine • 20–28 Septembre',
            en: 'Shenzhen, China • Sept 20–28'
        },
        photos: [
            {
                src: 'assets/gallery/china/china-huawei-01.jpg',
                title: { fr: 'Huawei Seeds for the Future — Shenzhen', en: 'Huawei Seeds for the Future — Shenzhen' },
                caption: { fr: 'Immersion au cœur du programme international d’excellence Huawei Seeds for the Future.', en: 'Immersion in Huawei’s flagship international Seeds for the Future excellence program.' }
            },
            {
                src: 'assets/gallery/china/china-huawei-02.jpg',
                title: { fr: 'Campus Huawei Bantian — Shenzhen', en: 'Huawei Bantian Campus — Shenzhen' },
                caption: { fr: 'Visite des infrastructures et centres de R&D au siège mondial de Huawei.', en: 'Touring R&D centers and facilities at Huawei global headquarters.' }
            },
            {
                src: 'assets/gallery/china/china-huawei-03.jpg',
                title: { fr: 'Délégation Maroc (Huawei × MESRSI)', en: 'Morocco Delegation (Huawei × MESRSI)' },
                caption: { fr: 'Représentation du Maroc aux côtés des meilleurs talents universitaires en TIC.', en: 'Representing Morocco alongside top university ICT talents.' }
            },
            {
                src: 'assets/gallery/china/china-huawei-04.jpg',
                title: { fr: 'Campus Songshan Lake — Dongguan', en: 'Songshan Lake Campus — Dongguan' },
                caption: { fr: 'Découverte du campus R&D Huawei Songshan Lake et des usines intelligentes.', en: 'Exploring Huawei’s Songshan Lake R&D campus and smart manufacturing hubs.' }
            },
            {
                src: 'assets/gallery/china/china-huawei-05.jpg',
                title: { fr: 'Masterclasses IA, Cloud & 5G', en: 'AI, Cloud & 5G Masterclasses' },
                caption: { fr: 'Sessions animées par des experts internationaux sur l’IA, le Cloud Computing et la 5G.', en: 'Expert-led sessions covering Artificial Intelligence, Cloud Computing, and 5G.' }
            },
            {
                src: 'assets/gallery/china/china-huawei-06.jpg',
                title: { fr: 'Digital Power & Innovation Durable', en: 'Digital Power & Sustainable Innovation' },
                caption: { fr: 'Découverte des solutions Huawei Digital Power et Smart PV pour la transition énergétique.', en: 'Exploring Huawei Digital Power and Smart PV solutions for green transformation.' }
            },
            {
                src: 'assets/gallery/china/china-huawei-07.jpg',
                title: { fr: 'Compétition Tech4Good — Travail d’équipe', en: 'Tech4Good Competition — Teamwork' },
                caption: { fr: 'Conception de solutions technologiques à fort impact social lors du sprint Tech4Good.', en: 'Designing high-impact social innovation prototypes during the Tech4Good sprint.' }
            },
            {
                src: 'assets/gallery/china/china-huawei-08.jpg',
                title: { fr: 'Échanges Interculturels Internationaux', en: 'Global Cross-Cultural Exchange' },
                caption: { fr: 'Rencontres et collaboration avec des délégués étudiants venus de plusieurs pays.', en: 'Collaborating with student delegates and peers from around the world.' }
            },
            {
                src: 'assets/gallery/china/china-huawei-09.jpg',
                title: { fr: 'Huawei Exhibition Hall — Technologies Futures', en: 'Huawei Exhibition Hall — Future Tech' },
                caption: { fr: 'Démonstrations en direct des infrastructures numériques de nouvelle génération.', en: 'Live demonstrations of next-generation digital infrastructure and intelligent systems.' }
            },
            {
                src: 'assets/gallery/china/china-huawei-10.jpg',
                title: { fr: 'Immersion Culturelle en Chine', en: 'Cultural Immersion in China' },
                caption: { fr: 'Découverte du patrimoine et de la modernité technologique de Shenzhen.', en: 'Experiencing the cultural heritage and technological dynamism of Shenzhen.' }
            },
            {
                src: 'assets/gallery/china/china-huawei-11.jpg',
                title: { fr: 'Cérémonie de Clôture — Seeds for the Future', en: 'Closing Ceremony — Seeds for the Future' },
                caption: { fr: 'Cérémonie officielle célébrant les lauréats et projets présentés durant le programme.', en: 'Official ceremony celebrating the fellows and projects pitched during the program.' }
            },
            {
                src: 'assets/gallery/china/china-huawei-12.jpg',
                title: { fr: 'Souvenir de la Délégation en Chine', en: 'China Delegation Highlight' },
                caption: { fr: 'Une expérience humaine, académique et technologique marquante.', en: 'A defining human, academic, and technological milestone.' }
            }
        ]
    },
    {
        id: 'conf-gitex',
        category: 'conferences',
        title: {
            fr: 'GITEX Africa, Future Health & Morocco Medical Expo',
            en: 'GITEX Africa, Future Health & Morocco Medical Expo'
        },
        description: {
            fr: 'Participation aux grands salons internationaux Tech & Santé : Morocco Medical Expo, GITEX Future Health (IA médicale, robotique, keynote OMS) et GITEX Africa Morocco.',
            en: 'Attending major international Tech & Health summits: Morocco Medical Expo, GITEX Future Health (medical AI, robotics, WHO keynote), and GITEX Africa Morocco.'
        },
        location: {
            fr: 'Casablanca & Marrakech, Maroc',
            en: 'Casablanca & Marrakech, Morocco'
        },
        photos: [
            {
                src: 'assets/gallery/conferences/conf-01-badge.jpg',
                title: { fr: 'Morocco Medical Expo — Badge Officiel', en: 'Morocco Medical Expo — Official Badge' },
                caption: { fr: 'Accréditation officielle au Salon International de la Santé (Morocco Medical Expo, Casablanca).', en: 'Official attendee badge at the International Health Exhibition (Morocco Medical Expo, Casablanca).' }
            },
            {
                src: 'assets/gallery/conferences/conf-02-medical-expo.jpg',
                title: { fr: 'Salon International de la Santé — Casablanca', en: 'Morocco Medical Expo — Casablanca' },
                caption: { fr: 'Présence au Salon International de la Santé dédié aux innovations médicales et à la e-santé.', en: 'Attending Morocco Medical Expo showcasing medical innovation and digital healthcare.' }
            },
            {
                src: 'assets/gallery/conferences/conf-03-podium.jpg',
                title: { fr: 'Tribune Officielle — Morocco Medical Expo', en: 'Official Podium — Morocco Medical Expo' },
                caption: { fr: 'Instant sur la tribune du Salon International de la Santé sous le Haut Patronage Royal.', en: 'At the official podium of Morocco Medical Expo.' }
            },
            {
                src: 'assets/gallery/conferences/conf-04-ai-pathology.jpg',
                title: { fr: 'GITEX Future Health — AI Smart Pathology', en: 'GITEX Future Health — AI Smart Pathology' },
                caption: { fr: 'Échanges avec des experts internationaux autour des systèmes d’IA pour la pathologie numérique.', en: 'Exchanging with international experts on AI systems for digital pathology.' }
            },
            {
                src: 'assets/gallery/conferences/conf-05-health-robot.jpg',
                title: { fr: 'Robotique Médicale — Ministère de la Santé', en: 'Healthcare Robotics — Ministry of Health' },
                caption: { fr: 'Découverte du robot humanoïde au pavillon du Ministère de la Santé et de la Protection Sociale.', en: 'Exploring the humanoid robot at the Ministry of Health and Social Protection pavilion.' }
            },
            {
                src: 'assets/gallery/conferences/conf-06-who-keynote.jpg',
                title: { fr: 'GITEX Future Health — Intervention OMS', en: 'GITEX Future Health — WHO Keynote' },
                caption: { fr: 'Conférence plénière avec l’intervention du Directeur général de l’Organisation Mondiale de la Santé.', en: 'Plenary keynote featuring the Director-General of the World Health Organization (WHO).' }
            },
            {
                src: 'assets/gallery/conferences/conf-07-tesla-optimus.jpg',
                title: { fr: 'GITEX Africa — Tesla Optimus & Robotique IA', en: 'GITEX Africa — Tesla Optimus & AI Robotics' },
                caption: { fr: 'Découverte du robot humanoïde Tesla Optimus et des avancées en robotique autonome.', en: 'Exploring the Tesla Optimus humanoid robot and autonomous robotics breakthroughs.' }
            },
            {
                src: 'assets/gallery/conferences/conf-08-agentic-ai.jpg',
                title: { fr: 'GITEX Africa — Agentic AI & Data Pipelines', en: 'GITEX Africa — Agentic AI & Data Pipelines' },
                caption: { fr: 'Veille sur les agents IA locaux, l’automatisation intelligente et les pipelines de données.', en: 'Exploring local-first agentic AI, intelligent automation, and zero-code data pipelines.' }
            },
            {
                src: 'assets/gallery/conferences/conf-09-smart-ev.jpg',
                title: { fr: 'GITEX Africa — Mobilité Intelligente (Deepal)', en: 'GITEX Africa — Smart Mobility (Deepal)' },
                caption: { fr: 'Démonstration de véhicules intelligents connectés et systèmes embarqués nouvelle génération.', en: 'Showcasing next-generation connected smart electric vehicles and embedded systems.' }
            },
            {
                src: 'assets/gallery/gitex/gitex-01.jpg',
                title: { fr: 'GITEX Africa Morocco — Marrakech', en: 'GITEX Africa Morocco — Marrakech' },
                caption: { fr: 'Participation à GITEX Africa Morocco, carrefour incontournable de l’innovation technologique et digitale en Afrique.', en: 'Attending GITEX Africa Morocco, the continent’s flagship hub for digital and technological innovation.' }
            },
            {
                src: 'assets/gallery/gitex/gitex-02.jpg',
                title: { fr: 'Impact Stage — Conférences Innovation & Tech', en: 'Impact Stage — Innovation & Tech Talks' },
                caption: { fr: 'Sessions et keynotes sur l’Impact Stage autour de la transformation digitale et des technologies de rupture.', en: 'Keynotes and sessions on the Impact Stage covering digital transformation and breakthrough tech.' }
            },
            {
                src: 'assets/gallery/gitex/gitex-03.jpg',
                title: { fr: 'Pavillon ADD & Transition Numérique', en: 'ADD & Digital Transition Pavilion' },
                caption: { fr: 'Visite du pavillon de l’Agence de Développement du Digital (ADD) et du Ministère de la Transition Numérique.', en: 'Visiting the Digital Development Agency (ADD) and Ministry of Digital Transition pavilion.' }
            },
            {
                src: 'assets/gallery/gitex/gitex-04.jpg',
                title: { fr: 'Panel Discussion — Tech Made in Morocco', en: 'Panel Discussion — Tech Made in Morocco' },
                caption: { fr: 'Table ronde sur l’avenir de l’ingénierie et de la technologie marocaine à l’échelle internationale.', en: 'Panel discussion on shaping the future of Moroccan engineering and technology at global scale.' }
            }
        ]
    },
    {
        id: 'event-apex-aiesec',
        category: 'events',
        title: {
            fr: 'AIESEC & APEX DIGITAL — Vie Associative',
            en: 'AIESEC & APEX DIGITAL — Student Leadership'
        },
        description: {
            fr: 'Stand AIESEC à SupTech Santé, direction du département Outgoing Global Volunteer (oGV), coordination d’équipes et vie associative à l’Université Internationale Bleue.',
            en: 'AIESEC booth at SupTech Santé, leading the Outgoing Global Volunteer (oGV) department, team coordination, and student leadership at Blue International University.'
        },
        location: {
            fr: 'Mohammedia, Maroc • AIESEC & UIB',
            en: 'Mohammedia, Morocco • AIESEC & UIB'
        },
        photos: [
            {
                src: 'assets/gallery/events/aiesec-01-stand.jpg',
                title: { fr: 'Stand AIESEC — SupTech Santé', en: 'AIESEC Booth — SupTech Santé' },
                caption: { fr: 'Représentation d’AIESEC et présentation des opportunités de leadership et de mobilité internationale sur le campus SupTech Santé.', en: 'Representing AIESEC and presenting international leadership and volunteering opportunities on the SupTech Santé campus.' }
            },
            {
                src: 'assets/gallery/events/aiesec-02-campus.jpg',
                title: { fr: 'Animation Campus & Échanges Étudiants', en: 'Campus Activation & Student Engagement' },
                caption: { fr: 'Accueil et orientation des étudiants autour des programmes internationaux AIESEC.', en: 'Engaging and guiding students on AIESEC international exchange programs.' }
            },
            {
                src: 'assets/gallery/events/aiesec-03-team.jpg',
                title: { fr: 'Équipe Comité Local — AIESEC Mohammedia', en: 'Local Committee Team — AIESEC Mohammedia' },
                caption: { fr: 'Photo de groupe avec les membres engagés du comité local AIESEC.', en: 'Group photo with committed members of the AIESEC local committee.' }
            },
            {
                src: 'assets/gallery/events/aiesec-04-ogv-meeting.jpg',
                title: { fr: 'oGV Department Meeting — Leadership', en: 'oGV Department Meeting — Leadership' },
                caption: { fr: 'Réunion de pilotage du département Outgoing Global Volunteer (KPIs, objectifs et cohésion d’équipe).', en: 'Steering meeting for the Outgoing Global Volunteer department (KPIs, goals, and team alignment).' }
            },
            {
                src: 'assets/gallery/events/aiesec-05-changemakers.jpg',
                title: { fr: 'oGV ChangeMakers Meeting', en: 'oGV ChangeMakers Meeting' },
                caption: { fr: 'Session collaborative dédiée à l’accompagnement des volontaires et au développement du leadership.', en: 'Collaborative session focused on supporting volunteers and building leadership skills.' }
            }
        ]
    }
];

const TRANSLATIONS = {
    fr: {
        'meta.title': 'Mohamed Lhikioui — Portfolio Ingénierie Digitale, Data & IA',
        'meta.desc': "Portfolio de Mohamed Lhikioui - Élève Ingénieur en Ingénierie Digitale & IA Appliquée à la Santé (SupTech Santé).",

        // Navigation & Drawer
        'nav.open_menu': 'Ouvrir le menu de navigation',
        'nav.close_menu': 'Fermer le menu',
        'nav.brand_aria': 'Accueil Mohamed Lhikioui',
        'nav.main_aria': 'Navigation principale',
        'nav.drawer_aria': 'Menu de navigation mobile',
        'nav.lang_aria': 'Sélecteur de langue',
        'nav.lang_label': 'Langue',
        'nav.social_aria': 'Réseaux sociaux',
        'nav.home': 'ACCUEIL',
        'nav.about': 'À PROPOS',
        'nav.experience': 'EXPÉRIENCES',
        'nav.skills': 'COMPÉTENCES',
        'nav.projects': 'PROJETS',
        'nav.certificates': 'CERTIFICATS',
        'nav.gallery': 'GALERIE',
        'nav.contact': 'CONTACT',
        'nav.drawer_home': 'Accueil',
        'nav.drawer_about': 'À propos',
        'nav.drawer_experience': 'Expériences',
        'nav.drawer_skills': 'Compétences',
        'nav.drawer_projects': 'Projets',
        'nav.drawer_certificates': 'Certificats',
        'nav.drawer_gallery': 'Galerie',
        'nav.drawer_contact': 'Contact',

        // Hero
        'hero.badge_tag': 'PORTFOLIO // INGÉNIEUR',
        'hero.subtitle': 'Transformation Digitale, Data & IA',
        'hero.tagline': "Conception d'applications full-stack, pipelines de données et systèmes intelligents.",
        'hero.pillars_aria': 'Domaines clés',
        'hero.pillar1': 'IA & Data',
        'hero.pillar2': 'Full-Stack',
        'hero.pillar3': 'Architecture Logicielle',
        'hero.cta_projects': 'Découvrir mes projets',
        'hero.cta_cv': 'Télécharger CV',
        'hero.cta_cv_aria': 'Télécharger le CV de Mohamed Lhikioui',
        'hero.cta_contact': 'Me contacter',
        'hero.bottom_left': 'IA • DATA • FULL-STACK',
        'hero.scroll_cue': 'Découvrir le profil',
        'hero.scroll_aria': 'Défiler vers la section À propos',
        'hero.location': 'CASABLANCA, MAROC',

        // À propos
        'about.eyebrow': '01 // PROFIL & VISION',
        'about.title': 'À Propos',
        'about.lead': 'Concevoir des systèmes digitaux intelligents, de la donnée au produit.',
        'about.p1': 'Spécialisé en ingénierie digitale, data et intelligence artificielle, je conçois des architectures logicielles complètes — du <span class="about-accent">développement full-stack</span> à l\'exploitation de <span class="about-accent">modèles prédictifs</span>. Mon objectif : transformer des besoins métiers complexes en applications fiables, rapides et directement exploitables en production.',
        'about.p2': 'J\'interviens à l\'intersection de la technique et de la <span class="about-accent">stratégie digitale</span>, avec une approche pragmatique centrée sur la qualité des données, la clarté des interfaces et la maintenabilité du code. Chaque projet est pensé pour apporter une valeur mesurable et accompagner efficacement la <span class="about-accent">transformation numérique</span>.',
        'about.json_aria': 'Profil au format JSON',

        // Expériences (Professionnelles, Associatives & Parcours Académique)
        'exp.eyebrow': '02 // PARCOURS & FORMATION',
        'exp.title': 'Expériences',
        'exp.right_eyebrow': 'RÉALISATIONS & CURSUS',
        'exp.tabs_aria': "Filtrer par type d'expérience",
        'exp.tab_pro': 'Professionnelles & Associatives',
        'exp.tab_academic': 'Parcours Académique',
        'exp.e1.date': 'Juillet – Août',
        'exp.e1.role': 'Développeur Full-Stack (Stagiaire IT)',
        'exp.e1.org': 'SGTM (Société Générale des Travaux du Maroc) • Casablanca',
        'exp.e1.p1': "<strong>Mission :</strong> Digitalisation des processus métiers du Bureau d'Études à travers la conception et le développement complet (from scratch) d'une plateforme web de gestion documentaire et de planification de tâches.",
        'exp.e1.p2': "<strong>Réalisations techniques :</strong> Architecture du Back-End avec la création d'APIs RESTful performantes, modélisation de la base de données relationnelle et développement d'une interface Front-End interactive.",
        'exp.e2.date': '20 – 28 Septembre',
        'exp.e2.role': 'Délégué Étudiant — Seeds for the Future',
        'exp.e2.org': 'Huawei Maroc & MESRSI • Shenzhen, Chine',
        'exp.e2.p1': "<strong>Mission :</strong> Sélectionné parmi <strong>18 talents marocains</strong> pour représenter le Maroc et SupTech Santé lors de <strong>10 jours de formation</strong> intensive du programme <em>Seeds for the Future</em> de Huawei à Shenzhen.",
        'exp.e2.p2': "<strong>Réalisations & Immersion :</strong> Formation avancée en <strong>Huawei Cloud Stack (HCS)</strong>, sécurité <strong>VPC</strong>, entraînement de grands modèles d'IA, 5G et Data Centers. Visites du <em>Longgang Smart City Operation Center</em>, du <em>Shenzhen Electronic Market</em> et découverte des technologies drones <strong>DJI</strong>.",
        'exp.e3.date': 'Mai Présent',
        'exp.e3.role': 'Secrétaire Général',
        'exp.e3.org': 'APEX DIGITAL (Université Internationale Bleue)',
        'exp.e3.p1': "<strong>Mission :</strong> Pilotage de la gouvernance et de la stratégie organisationnelle au sein d'une communauté technologique et digitale étudiante.",
        'exp.e3.p2': "<strong>Réalisations :</strong> Direction de l'administration, optimisation des processus de documentation interne et supervision de la communication. Coordination des équipes de leadership (gestion de projet agile) pour assurer le succès des initiatives technologiques.",
        'exp.e3.tag1': 'Gouvernance Tech',
        'exp.e3.tag2': 'Méthodes Agiles',
        'exp.e4.date': "Jusqu'en Janvier",
        'exp.e4.role': 'Team Leader (Gestion de Projets)',
        'exp.e4.org': 'AIESEC • Mohammedia',
        'exp.e4.p1': '<strong>Mission :</strong> Direction du département Outgoing Global Volunteer.',
        'exp.e4.p2': "<strong>Réalisations :</strong> Management d'équipe, suivi des indicateurs de performance (KPIs) et résolution de problèmes dans un environnement interculturel et collaboratif. Développement d'un leadership agile et d'une grande adaptabilité.",
        'exp.e4.tag3': 'Gestion de Projets',

        // Parcours Académique
        'academic.item1.period': '2ème année — En cours',
        'academic.item1.degree': 'Cycle Ingénieur — Génie Digital & Intelligence Artificielle Appliquée en Santé',
        'academic.item1.school': 'École SupTech Santé • Université Internationale Bleue',
        'academic.item1.desc': "Formation d'ingénieur spécialisée dans l'architecture logicielle full-stack, la science des données, l'apprentissage automatique et la conception de systèmes d'information intelligents.",
        'academic.item1.tag1': 'Ingénierie Digitale',
        'academic.item1.tag2': 'Intelligence Artificielle',
        'academic.item1.tag3': 'Data Science',
        'academic.item1.tag4': "Systèmes d'Information",
        'academic.item2.period': 'Cycle Préparatoire Validé',
        'academic.item2.degree': 'Classe Préparatoire Intégrée',
        'academic.item2.school': 'École SupTech Santé',
        'academic.item2.desc': "Acquisition d'un socle scientifique et technique rigoureux en mathématiques appliquées, algorithmique avancée, structures de données et programmation système.",
        'academic.item2.tag1': 'Mathématiques Appliquées',
        'academic.item2.tag2': 'Algorithmique',
        'academic.item2.tag3': 'Python & C',
        'academic.item3.period': '2022 – 2023',
        'academic.item3.degree': 'Baccalauréat Scientifique',
        'academic.item3.school': 'Enseignement Secondaire Qualifiant • Maroc',
        'academic.item3.desc': "Diplôme national de fin d'études secondaires à dominante mathématiques, sciences physiques et raisonnement analytique.",
        'academic.item3.tag1': 'Sciences & Mathématiques',
        'academic.item3.tag2': 'Physique-Chimie',

        // Compétences
        'skills.eyebrow': '03 // EXPERTISE TECHNIQUE',
        'skills.title': 'Compétences',
        'skills.legend_aria': 'Légende de maîtrise',
        'skills.legend_core': 'Pratique & Projets',
        'skills.legend_base': 'Fondamentaux & Exploration',
        'skills.filters_aria': 'Filtrer les compétences par domaine',
        'skills.filter_all': 'Tout',
        'skills.filter_ai': 'IA & Data',
        'skills.filter_web': 'Full-Stack',
        'skills.filter_data': 'Data & SI',
        'skills.filter_cloud': 'Cloud & Outils',
        'skills.card1_title': 'IA & Data Science',
        'skills.card2_title': 'Développement Full-Stack',
        'skills.card3_title': 'Bases de Données & SI',
        'skills.card4_title': 'Cloud, Réseaux & Outils',
        'skills.eda': 'Analyse Exploratoire (EDA)',
        'skills.genai': 'IA Générative',
        'skills.unsupervised': 'Apprentissage non supervisé',
        'skills.expert_sys': 'Systèmes Experts',
        'skills.backend_arch': 'Architecture Backend',
        'skills.db_modeling': 'Modélisation & Normalisation',
        'skills.info_sys': "Systèmes d'Information",
        'skills.dms': 'Gestion Documentaire (GED)',
        'skills.networks': '5G & Réseaux TCP/IP',
        'skills.cyber': 'Cybersécurité',
        'skills.soft_aria': 'Compétences transversales et leadership',
        'skills.soft_label': 'LEADERSHIP & TRANSVERSAL',
        'skills.soft1': 'Leadership',
        'skills.soft2': 'Gestion de projet',
        'skills.soft3': 'Esprit analytique',
        'skills.soft4': 'Résolution de problèmes',
        'skills.soft5': 'Communication professionnelle',
        'skills.soft6': 'Collaboration internationale',

        // Projets
        'proj.eyebrow': '04 // TRAVAUX & CRÉATIONS',
        'proj.title': 'Projets Techniques',
        'proj.github_link': 'VOIR TOUT SUR GITHUB →',
        'proj.github_btn': 'Code source',
        'proj.details_summary': 'Détails techniques du projet',
        'proj.p1.cat': 'SAAS // FULL-STACK • DATA SCIENCE',
        'proj.p1.subtitle': "Système d'Information interactif SaaS intégrant des modèles d'intelligence artificielle pour l'aide à la décision clinique.",
        'proj.p1.d1': "<strong>Mission :</strong> Conception et développement complet d'une solution logicielle web intégrant des workflows d'IA pour le traitement en temps réel des données de santé.",
        'proj.p1.d2': "<strong>Réalisations :</strong> Interface interactive de consultation de données médicales, intégration de pipelines de classification prédictive et architecture backend fluide et modulaire.",
        'proj.p2.cat': 'R&D // INNOVATION DE RUPTURE',
        'proj.p2.subtitle': "Solution d'IA de rupture développée et soumise à la compétition internationale d'innovation étudiante.",
        'proj.p2.award': 'Bronze Award — China International Innovation Competition',
        'proj.p2.tag1': 'Intelligence Artificielle',
        'proj.cert_btn': 'Voir le certificat',
        'proj.popover_aria': 'Aperçu du certificat HealthBridge AI',
        'proj.popover_cta': 'Cliquer pour voir le PDF',
        'proj.popover_close': "Fermer l'aperçu",
        'proj.popover_open_aria': 'Ouvrir le certificat HealthBridge AI en grand dans un nouvel onglet',
        'proj.p2.d1': "<strong>Mission :</strong> Ingénierie et soumission d'une solution de pointe lors de la <em>China International College Students' Innovation Competition</em> (Division Maroc).",
        'proj.p2.d2': "<strong>Réalisations :</strong> Démarche R&D exploratoire pour répondre aux verrous technologiques du secteur, modélisation conceptuelle à haute valeur ajoutée et soutenance technique d'excellence.",
        'proj.p3.cat': 'ENTERPRISE // FULL-STACK GED',
        'proj.p3.title': 'SGTM — Document Management System',
        'proj.p3.subtitle': "Plateforme web de gestion électronique documentaire (GED) et de planification des tâches conçue pour le Bureau d'Études de la SGTM.",
        'proj.p3.d1': "<strong>Mission :</strong> Conception complète (from scratch) d'un outil interne pour centraliser les documents techniques, suivre les validations et planifier les tâches des ingénieurs.",
        'proj.p3.d2': '<strong>Réalisations :</strong> API RESTful sécurisée avec FastAPI, base de données MySQL normalisée et tableau de bord interactif en React.',
        'proj.p4.cat': 'DATA SCIENCE // HEALTH ANALYTICS',
        'proj.p4.title': 'Medical Data Visualizer',
        'proj.p4.subtitle': "Pipeline d'analyse exploratoire (EDA) et de visualisation statistique de données médicales cardiovasculaires en Python.",
        'proj.p4.d1': "<strong>Mission :</strong> Nettoyage de données cliniques, calcul d'indicateurs biométriques (IMC) et extraction de corrélations liées aux pathologies cardiovasculaires.",
        'proj.p4.d2': '<strong>Réalisations :</strong> Génération automatisée de graphiques catégoriels et matrices de corrélation (heatmaps) avec Seaborn et Matplotlib.',

        // Certificats & Modale Lightbox
        'certs.eyebrow': '05 // ACCRÉDITATIONS & PRIX',
        'certs.title': 'Certificats',
        'certs.count_badge': '12 CERTIFICATS OFFICIELS',
        'certs.filters_aria': 'Filtrer les certificats par domaine',
        'certs.filter_all': 'Tout (12)',
        'certs.filter_award': 'Distinctions & Recherche (2)',
        'certs.filter_ai': 'IA & Data (2)',
        'certs.filter_web': 'Full-Stack & Web (4)',
        'certs.filter_dev': 'Programmation & Outils (4)',
        'certs.tag_award': 'Prix International',
        'certs.tag_ai': 'IA Générative',
        'certs.tag_data': 'Data Science',
        'certs.tag_web': 'Front-End',
        'certs.tag_tools': 'Git & DevOps',
        'certs.tag_prog': 'Programmation',
        'certs.tag_conf': 'Conférence IEEE',
        'certs.btn_preview': 'Aperçu',
        'certs.preview_aria': 'Visualiser le certificat en grand',
        'certs.download_aria': 'Télécharger le certificat (PDF)',
        'certs.modal_fullscreen': 'Plein écran',
        'certs.modal_download': 'Télécharger',
        'certs.modal_close': "Fermer l'aperçu du certificat",

        'certs.c1.issuer': 'Beijing Institute of Technology • CICSIC',
        'certs.c1.date': 'Juillet',
        'certs.c1.title': 'Certificate of Honor — Bronze Award (HealthBridge AI)',
        'certs.c1.meta': "China International College Students' Innovation Competition (Division Maroc) — Chef d'équipe.",
        'certs.c2.issuer': 'Anthropic',
        'certs.c2.date': 'Certifié',
        'certs.c2.title': 'Claude 101 — Certificate of Completion',
        'certs.c2.meta': "Fondamentaux des grands modèles de langage (LLM), ingénierie de prompts et intégration responsable de l'IA.",
        'certs.c3.issuer': 'freeCodeCamp',
        'certs.c3.date': '2 Sept. 2025',
        'certs.c3.title': 'Data Analysis with Python — Developer Certification',
        'certs.c3.meta': 'Certification développeur représentant environ 300 heures de pratique (NumPy, Pandas, Matplotlib, Seaborn, EDA).',
        'certs.c4.issuer': 'Meta • Coursera',
        'certs.c4.date': '10 Août',
        'certs.c4.title': 'React Basics',
        'certs.c4.meta': "Architecture par composants, gestion d'état (hooks, props), routage SPA et interfaces réactives modernes. Réf. CKZAJ7Z0HD2Y.",
        'certs.c5.issuer': 'Meta • Coursera',
        'certs.c5.date': '25 Juil.',
        'certs.c5.title': 'HTML and CSS in depth',
        'certs.c5.meta': 'HTML5 sémantique, accessibilité web, mises en page CSS Grid & Flexbox avancées et design responsive. Réf. E1CXOWR8XI00.',
        'certs.c6.issuer': 'Meta • Coursera',
        'certs.c6.date': '3 Juil.',
        'certs.c6.title': 'Programming with JavaScript',
        'certs.c6.meta': 'JavaScript moderne (ES6+), programmation orientée objet et fonctionnelle, manipulation du DOM et tests unitaires. Réf. FGNBVLA2L35T.',
        'certs.c7.issuer': 'Meta • Coursera',
        'certs.c7.date': '17 Juin',
        'certs.c7.title': 'Introduction to Front-End Development',
        'certs.c7.meta': "Architecture du Web, standards UI/UX, développement d'interfaces responsives et écosystème Front-End moderne. Réf. 89FHNTUWCLA0.",
        'certs.c8.issuer': 'Meta • Coursera',
        'certs.c8.date': '10 Juil.',
        'certs.c8.title': 'Version Control',
        'certs.c8.meta': 'Gestion de code source avec Git, workflows collaboratifs GitHub, branches, revue de code et ligne de commande Linux. Réf. 81F5LVQIY0E0.',
        'certs.c9.issuer': 'Sololearn',
        'certs.c9.date': '24 Déc. 2025',
        'certs.c9.title': 'Introduction to C',
        'certs.c9.meta': 'Maîtrise théorique et pratique de la programmation en langage C : gestion mémoire, pointeurs, structures et fonctions. Réf. CC-CYXYBMZ9.',
        'certs.c10.issuer': 'ITB • IEEE Indonesia Section',
        'certs.c10.date': '3–4 Sept. 2025',
        'certs.c10.title': 'ICISS 2025 — International Conference on ICT for Smart Society',
        'certs.c10.meta': "Certificat d'appréciation — Participation scientifique à la conférence internationale organisée par l'Institut Teknologi Bandung.",
        'certs.c11.issuer': 'University of Leeds • FutureLearn',
        'certs.c11.date': '2 Mai 2025',
        'certs.c11.title': 'An Introduction to Programming Using Python',
        'certs.c11.meta': 'School of Computing (Click Start) — Algorithmique, logique propositionnelle et programmation Python (Score final : 93%).',
        'certs.c12.issuer': 'Alison • CPD Certified',
        'certs.c12.date': 'Certifié CPD',
        'certs.c12.title': 'Diploma in Python Programming',
        'certs.c12.meta': 'Diplôme certifié CPD couvrant les structures de données Python, la programmation modulaire et la gestion des erreurs. Réf. 1535-48313298.',

        // Galerie
        'gallery.eyebrow': '06 // MOMENTS & IMMERSION',
        'gallery.title': 'Galerie',
        'gallery.right_eyebrow': 'CHINE • CONFÉRENCES • ÉVÉNEMENTS',
        'gallery.filters_aria': 'Filtrer la galerie par catégorie',
        'gallery.filter_all': 'Tout',
        'gallery.filter_china': 'Chine',
        'gallery.filter_conferences': 'Conférences',
        'gallery.filter_events': 'Événements',
        'gallery.cat_china': 'Chine',
        'gallery.cat_conferences': 'Conférences',
        'gallery.cat_events': 'Événements',
        'gallery.modal_close': 'Fermer la galerie',
        'gallery.modal_prev': 'Photo précédente',
        'gallery.modal_next': 'Photo suivante',
        'gallery.open_album': "Voir l'album",
        'gallery.photos_unit': 'photos',
        'gallery.coming_soon': 'Bientôt disponible',
        'gallery.placeholder_hint': 'Photos à venir — ajoutez vos images dans assets/gallery/ puis renseignez-les dans GALLERY_ALBUMS (script.js).',

        // Contact & Footer
        'contact.eyebrow': '07 // CONTACT & OPPORTUNITÉS',
        'contact.title': 'Contact',
        'contact.lead': 'Un projet, un stage ou une opportunité ? Discutons-en.',
        'contact.p1': "Actuellement élève ingénieur à SupTech Santé, je suis ouvert et disponible pour des opportunités de <strong>stage</strong> ou d'<strong>alternance</strong> dans l'Intelligence Artificielle, la Data Science et le développement Web Full-Stack.",
        'contact.p2': 'Pour échanger autour d\'un défi technologique, explorer une collaboration ou intégrer vos équipes, contactez-moi directement via le formulaire ci-dessous.',
        'contact.form_name': 'Nom complet',
        'contact.form_name_ph': 'Votre nom complet',
        'contact.form_email': 'Adresse email',
        'contact.form_email_ph': 'vous@exemple.com',
        'contact.form_subject': 'Objet',
        'contact.form_subject_ph': 'Stage, collaboration, opportunité...',
        'contact.form_message': 'Message',
        'contact.form_message_ph': 'Décrivez votre projet ou votre demande...',
        'contact.form_submit': 'Envoyer le message',
        'contact.form_sending': 'Envoi en cours...',
        'contact.form_err_fields': 'Veuillez remplir correctement tous les champs (email valide et message de 10 caractères minimum).',
        'contact.form_err_config': "Configurez d'abord votre adresse Gmail dans FORMSUBMIT_ENDPOINT (script.js).",
        'contact.form_success': 'Merci ! Votre message a bien été envoyé. Je vous répondrai très rapidement.',
        'contact.form_error': "Une erreur est survenue lors de l'envoi. Vous pouvez aussi m'écrire directement à mohamed.hakioui2005@gmail.com.",
        'contact.coords_eyebrow': 'COORDONNÉES',
        'contact.coords_title': 'Mes coordonnées & réseaux',
        'contact.email_line': '<strong>Email :</strong> mohamed.hakioui2005@gmail.com',
        'contact.location_line': '<strong>Localisation :</strong> Casablanca, Maroc',
        'contact.phone_line': '<strong>Téléphone :</strong> +212 6 46 51 04 80',
        'contact.cv_btn': 'TÉLÉCHARGER MON CV COMPLET (PDF)',
        'contact.cv_aria': 'Télécharger le CV de Mohamed Lhikioui en format PDF',
        'contact.qr_aria': 'QR Code pour télécharger le CV',
        'contact.qr_tag': 'SCANNER MON CV',
        'contact.qr_title': 'Accès rapide sur mobile',
        'contact.qr_desc': 'Scannez ce QR Code avec votre téléphone pour consulter et télécharger directement mon CV au format PDF.',
        'footer.role': 'Élève Ingénieur — SupTech Santé',
        'footer.rights': '© Mohamed Lhikioui - Tous droits réservés.'
    },

    en: {
        'meta.title': 'Mohamed Lhikioui — Digital Engineering, Data & AI Portfolio',
        'meta.desc': 'Portfolio of Mohamed Lhikioui — Engineering Student in Digital Engineering & Applied AI in Healthcare (SupTech Santé).',

        // Navigation & Drawer
        'nav.open_menu': 'Open navigation menu',
        'nav.close_menu': 'Close menu',
        'nav.brand_aria': 'Mohamed Lhikioui Home',
        'nav.main_aria': 'Main navigation',
        'nav.drawer_aria': 'Mobile navigation menu',
        'nav.lang_aria': 'Language selector',
        'nav.lang_label': 'Language',
        'nav.social_aria': 'Social profiles',
        'nav.home': 'HOME',
        'nav.about': 'ABOUT',
        'nav.experience': 'EXPERIENCE',
        'nav.skills': 'SKILLS',
        'nav.projects': 'PROJECTS',
        'nav.certificates': 'CERTIFICATIONS',
        'nav.gallery': 'GALLERY',
        'nav.contact': 'CONTACT',
        'nav.drawer_home': 'Home',
        'nav.drawer_about': 'About',
        'nav.drawer_experience': 'Experience',
        'nav.drawer_skills': 'Skills',
        'nav.drawer_projects': 'Projects',
        'nav.drawer_certificates': 'Certifications',
        'nav.drawer_gallery': 'Gallery',
        'nav.drawer_contact': 'Contact',

        // Hero
        'hero.badge_tag': 'PORTFOLIO // ENGINEER',
        'hero.subtitle': 'Digital Transformation, Data & AI',
        'hero.tagline': 'Designing full-stack applications, data pipelines, and intelligent software systems.',
        'hero.pillars_aria': 'Core domains',
        'hero.pillar1': 'AI & Data',
        'hero.pillar2': 'Full-Stack',
        'hero.pillar3': 'Software Architecture',
        'hero.cta_projects': 'Explore my projects',
        'hero.cta_cv': 'Download CV',
        'hero.cta_cv_aria': "Download Mohamed Lhikioui's CV",
        'hero.cta_contact': 'Contact me',
        'hero.bottom_left': 'AI • DATA • FULL-STACK',
        'hero.scroll_cue': 'Discover profile',
        'hero.scroll_aria': 'Scroll to About section',
        'hero.location': 'CASABLANCA, MOROCCO',

        // About
        'about.eyebrow': '01 // PROFILE & VISION',
        'about.title': 'About',
        'about.lead': 'Engineering intelligent digital systems, from raw data to production products.',
        'about.p1': 'Specializing in digital engineering, data, and artificial intelligence, I design end-to-end software architectures — from <span class="about-accent">full-stack development</span> to deploying <span class="about-accent">predictive models</span>. My goal: turn complex business requirements into reliable, fast, production-ready applications.',
        'about.p2': 'I work at the intersection of engineering and <span class="about-accent">digital strategy</span>, taking a pragmatic approach focused on data quality, interface clarity, and maintainable code. Every project is built to deliver measurable impact and drive sustainable <span class="about-accent">digital transformation</span>.',
        'about.json_aria': 'JSON profile overview',

        // Experience (Professional, Associative & Academic)
        'exp.eyebrow': '02 // TRACK RECORD & EDUCATION',
        'exp.title': 'Experience',
        'exp.right_eyebrow': 'ACHIEVEMENTS & EDUCATION',
        'exp.tabs_aria': 'Switch between professional and academic background',
        'exp.tab_pro': 'Professional & Associative',
        'exp.tab_academic': 'Academic Background',
        'exp.e1.date': 'July – August',
        'exp.e1.role': 'Full-Stack Developer (IT Intern)',
        'exp.e1.org': 'SGTM (Société Générale des Travaux du Maroc) • Casablanca',
        'exp.e1.p1': '<strong>Mission:</strong> Digitalized Engineering Office workflows by designing and building from scratch a web-based document management and task scheduling platform.',
        'exp.e1.p2': '<strong>Key deliverables:</strong> Back-end architecture with high-performance RESTful APIs, relational database modeling, and an interactive Front-End interface.',
        'exp.e2.date': 'Sept 20 – 28',
        'exp.e2.role': 'Student Delegate — Seeds for the Future',
        'exp.e2.org': 'Huawei Morocco & MESRSI • Shenzhen, China',
        'exp.e2.p1': "<strong>Mission:</strong> Selected among <strong>18 Moroccan talents</strong> to represent Morocco and SupTech Santé during a <strong>10-day intensive training</strong> in Huawei's flagship <em>Seeds for the Future</em> program in Shenzhen.",
        'exp.e2.p2': '<strong>Highlights & Tech Dive:</strong> Explored 5G business applications, Data Center solutions, <strong>Huawei Cloud Stack (HCS)</strong>, <strong>VPC</strong> security, and AI large model training. Visited the <em>Longgang Smart City Operation Center</em>, <em>Shenzhen Electronic Market</em>, and <strong>DJI</strong> drone technologies.',
        'exp.e3.date': 'May Present',
        'exp.e3.role': 'Secretary General',
        'exp.e3.org': 'APEX DIGITAL (Blue International University)',
        'exp.e3.p1': '<strong>Mission:</strong> Leading governance and organizational strategy within a student digital and engineering community.',
        'exp.e3.p2': '<strong>Key deliverables:</strong> Directed administration, streamlined internal documentation workflows, oversaw communications, and coordinated agile project teams to deliver tech initiatives.',
        'exp.e3.tag1': 'Tech Governance',
        'exp.e3.tag2': 'Agile Methods',
        'exp.e4.date': 'Until January',
        'exp.e4.role': 'Team Leader (Project Management)',
        'exp.e4.org': 'AIESEC • Mohammedia',
        'exp.e4.p1': '<strong>Mission:</strong> Led the Outgoing Global Volunteer department.',
        'exp.e4.p2': '<strong>Key deliverables:</strong> Team management, KPI tracking, and cross-cultural problem solving in a fast-paced collaborative environment, strengthening agile leadership and adaptability.',
        'exp.e4.tag3': 'Project Management',

        // Academic Background
        'academic.item1.period': '2nd Year — In Progress',
        'academic.item1.degree': 'Engineering Degree — Digital Engineering & Applied AI in Healthcare',
        'academic.item1.school': 'École SupTech Santé • Blue International University',
        'academic.item1.desc': 'Graduate engineering curriculum focused on full-stack software architecture, data science, machine learning, and intelligent healthcare information systems.',
        'academic.item1.tag1': 'Digital Engineering',
        'academic.item1.tag2': 'Artificial Intelligence',
        'academic.item1.tag3': 'Data Science',
        'academic.item1.tag4': 'Information Systems',
        'academic.item2.period': 'Completed Preparatory Cycle',
        'academic.item2.degree': 'Integrated Preparatory Classes',
        'academic.item2.school': 'École SupTech Santé',
        'academic.item2.desc': 'Intensive scientific and technical foundation in applied mathematics, advanced algorithms, data structures, and systems programming.',
        'academic.item2.tag1': 'Applied Mathematics',
        'academic.item2.tag2': 'Algorithms',
        'academic.item2.tag3': 'Python & C',
        'academic.item3.period': '2022 – 2023',
        'academic.item3.degree': 'Scientific Baccalaureate (High School Diploma)',
        'academic.item3.school': 'Secondary Education • Morocco',
        'academic.item3.desc': 'National scientific high school diploma specializing in mathematics, physics, and analytical reasoning.',
        'academic.item3.tag1': 'Mathematics & Sciences',
        'academic.item3.tag2': 'Physics & Chemistry',

        // Skills
        'skills.eyebrow': '03 // TECHNICAL EXPERTISE',
        'skills.title': 'Skills',
        'skills.legend_aria': 'Proficiency legend',
        'skills.legend_core': 'Hands-on & Projects',
        'skills.legend_base': 'Fundamentals & Exploration',
        'skills.filters_aria': 'Filter skills by domain',
        'skills.filter_all': 'All',
        'skills.filter_ai': 'AI & Data',
        'skills.filter_web': 'Full-Stack',
        'skills.filter_data': 'Data & IS',
        'skills.filter_cloud': 'Cloud & Tools',
        'skills.card1_title': 'AI & Data Science',
        'skills.card2_title': 'Full-Stack Development',
        'skills.card3_title': 'Databases & Information Systems',
        'skills.card4_title': 'Cloud, Networking & Tools',
        'skills.eda': 'Exploratory Data Analysis (EDA)',
        'skills.genai': 'Generative AI',
        'skills.unsupervised': 'Unsupervised Learning',
        'skills.expert_sys': 'Expert Systems',
        'skills.backend_arch': 'Backend Architecture',
        'skills.db_modeling': 'Data Modeling & Normalization',
        'skills.info_sys': 'Information Systems',
        'skills.dms': 'Document Management (DMS)',
        'skills.networks': '5G & TCP/IP Networking',
        'skills.cyber': 'Cybersecurity',
        'skills.soft_aria': 'Leadership and soft skills',
        'skills.soft_label': 'LEADERSHIP & SOFT SKILLS',
        'skills.soft1': 'Leadership',
        'skills.soft2': 'Project Management',
        'skills.soft3': 'Analytical Thinking',
        'skills.soft4': 'Problem Solving',
        'skills.soft5': 'Professional Communication',
        'skills.soft6': 'International Collaboration',

        // Projects
        'proj.eyebrow': '04 // SELECTED WORKS',
        'proj.title': 'Technical Projects',
        'proj.github_link': 'VIEW ALL ON GITHUB →',
        'proj.github_btn': 'View on GitHub',
        'proj.details_summary': 'Technical project details',
        'proj.p1.cat': 'SAAS // FULL-STACK • DATA SCIENCE',
        'proj.p1.subtitle': 'Interactive SaaS clinical information system integrating machine learning models for medical decision support.',
        'proj.p1.d1': '<strong>Mission:</strong> End-to-end design and development of a web software platform embedding AI workflows for real-time healthcare data processing.',
        'proj.p1.d2': '<strong>Key deliverables:</strong> Interactive medical data consultation interface, predictive classification pipelines, and a modular backend architecture.',
        'proj.p2.cat': 'R&D // BREAKTHROUGH INNOVATION',
        'proj.p2.subtitle': 'Breakthrough AI solution engineered and submitted to the International College Students Innovation Competition.',
        'proj.p2.award': 'Bronze Award — China International Innovation Competition',
        'proj.p2.tag1': 'Artificial Intelligence',
        'proj.cert_btn': 'View certificate',
        'proj.popover_aria': 'HealthBridge AI certificate preview',
        'proj.popover_cta': 'Click to view full PDF',
        'proj.popover_close': 'Close preview',
        'proj.popover_open_aria': 'Open HealthBridge AI certificate in a new tab',
        'proj.p2.d1': "<strong>Mission:</strong> Engineered and pitched an AI healthcare solution at the <em>China International College Students' Innovation Competition</em> (Moroccan Regional Division).",
        'proj.p2.d2': '<strong>Key deliverables:</strong> Exploratory R&D addressing core healthcare bottlenecks, high-value conceptual modeling, and an award-winning technical defense.',
        'proj.p3.cat': 'ENTERPRISE // FULL-STACK DMS',
        'proj.p3.title': 'SGTM — Document Management System',
        'proj.p3.subtitle': 'Web-based Document Management System (DMS) and task scheduling platform built for SGTM Engineering Office.',
        'proj.p3.d1': '<strong>Mission:</strong> Built from scratch an internal platform to centralize technical documents, track approvals, and schedule engineering tasks.',
        'proj.p3.d2': '<strong>Key deliverables:</strong> Secure RESTful API with FastAPI, normalized MySQL relational schema, and an interactive React dashboard.',
        'proj.p4.cat': 'DATA SCIENCE // HEALTH ANALYTICS',
        'proj.p4.title': 'Medical Data Visualizer',
        'proj.p4.subtitle': 'Exploratory Data Analysis (EDA) and statistical visualization pipeline for cardiovascular clinical datasets in Python.',
        'proj.p4.d1': '<strong>Mission:</strong> Clinical dataset cleaning, biometric feature engineering (BMI), and correlation discovery across cardiovascular indicators.',
        'proj.p4.d2': '<strong>Key deliverables:</strong> Automated categorical plots and correlation heatmaps built with Pandas, Seaborn, and Matplotlib.',

        // Certifications & Lightbox Modal
        'certs.eyebrow': '05 // CREDENTIALS & AWARDS',
        'certs.title': 'Certifications',
        'certs.count_badge': '12 VERIFIED CREDENTIALS',
        'certs.filters_aria': 'Filter certifications by domain',
        'certs.filter_all': 'All (12)',
        'certs.filter_award': 'Awards & Research (2)',
        'certs.filter_ai': 'AI & Data (2)',
        'certs.filter_web': 'Full-Stack & Web (4)',
        'certs.filter_dev': 'Programming & Tools (4)',
        'certs.tag_award': 'International Award',
        'certs.tag_ai': 'Generative AI',
        'certs.tag_data': 'Data Science',
        'certs.tag_web': 'Front-End',
        'certs.tag_tools': 'Git & DevOps',
        'certs.tag_prog': 'Programming',
        'certs.tag_conf': 'IEEE Conference',
        'certs.btn_preview': 'Preview',
        'certs.preview_aria': 'Preview certificate in large view',
        'certs.download_aria': 'Download certificate (PDF)',
        'certs.modal_fullscreen': 'Fullscreen',
        'certs.modal_download': 'Download',
        'certs.modal_close': 'Close certificate preview',

        'certs.c1.issuer': 'Beijing Institute of Technology • CICSIC',
        'certs.c1.date': 'July',
        'certs.c1.title': 'Certificate of Honor — Bronze Award (HealthBridge AI)',
        'certs.c1.meta': "China International College Students' Innovation Competition (Moroccan Regional Division) — Project Team Leader.",
        'certs.c2.issuer': 'Anthropic',
        'certs.c2.date': 'Verified',
        'certs.c2.title': 'Claude 101 — Certificate of Completion',
        'certs.c2.meta': 'Core principles of large language models (LLMs), prompt engineering, and responsible AI integration.',
        'certs.c3.issuer': 'freeCodeCamp',
        'certs.c3.date': 'Sept 2, 2025',
        'certs.c3.title': 'Data Analysis with Python — Developer Certification',
        'certs.c3.meta': 'Developer certification representing ~300 hours of hands-on coursework (NumPy, Pandas, Matplotlib, Seaborn, EDA).',
        'certs.c4.issuer': 'Meta • Coursera',
        'certs.c4.date': 'Aug 10,',
        'certs.c4.title': 'React Basics',
        'certs.c4.meta': 'Component-driven architecture, state management (hooks, props), SPA routing, and modern reactive UIs. ID CKZAJ7Z0HD2Y.',
        'certs.c5.issuer': 'Meta • Coursera',
        'certs.c5.date': 'Jul 25,',
        'certs.c5.title': 'HTML and CSS in depth',
        'certs.c5.meta': 'Semantic HTML5, web accessibility, advanced CSS Grid & Flexbox layouts, and responsive design. ID E1CXOWR8XI00.',
        'certs.c6.issuer': 'Meta • Coursera',
        'certs.c6.date': 'Jul 3,',
        'certs.c6.title': 'Programming with JavaScript',
        'certs.c6.meta': 'Modern JavaScript (ES6+), OOP and functional patterns, DOM manipulation, and unit testing. ID FGNBVLA2L35T.',
        'certs.c7.issuer': 'Meta • Coursera',
        'certs.c7.date': 'Jun 17,',
        'certs.c7.title': 'Introduction to Front-End Development',
        'certs.c7.meta': 'Web architecture, UI/UX standards, responsive interface engineering, and modern front-end ecosystems. ID 89FHNTUWCLA0.',
        'certs.c8.issuer': 'Meta • Coursera',
        'certs.c8.date': 'Jul 10,',
        'certs.c8.title': 'Version Control',
        'certs.c8.meta': 'Source code management with Git, collaborative GitHub workflows, branching, code reviews, and Linux CLI. ID 81F5LVQIY0E0.',
        'certs.c9.issuer': 'Sololearn',
        'certs.c9.date': 'Dec 24, 2025',
        'certs.c9.title': 'Introduction to C',
        'certs.c9.meta': 'Theoretical and practical proficiency in C programming: memory management, pointers, structs, and functions. ID CC-CYXYBMZ9.',
        'certs.c10.issuer': 'ITB • IEEE Indonesia Section',
        'certs.c10.date': 'Sept 3–4, 2025',
        'certs.c10.title': 'ICISS 2025 — International Conference on ICT for Smart Society',
        'certs.c10.meta': 'Certificate of Appreciation — Active participant in the international smart-society conference hosted by Institut Teknologi Bandung.',
        'certs.c11.issuer': 'University of Leeds • FutureLearn',
        'certs.c11.date': 'May 2, 2025',
        'certs.c11.title': 'An Introduction to Programming Using Python',
        'certs.c11.meta': 'School of Computing (Click Start) — Algorithms, propositional logic, and Python programming (Overall score: 93%).',
        'certs.c12.issuer': 'Alison • CPD Certified',
        'certs.c12.date': 'CPD Certified',
        'certs.c12.title': 'Diploma in Python Programming',
        'certs.c12.meta': 'CPD-certified diploma covering Python data structures, modular programming, and error handling. ID 1535-48313298.',

        // Gallery
        'gallery.eyebrow': '06 // MOMENTS & IMMERSION',
        'gallery.title': 'Gallery',
        'gallery.right_eyebrow': 'CHINA • CONFERENCES • EVENTS',
        'gallery.filters_aria': 'Filter gallery by category',
        'gallery.filter_all': 'All',
        'gallery.filter_china': 'China',
        'gallery.filter_conferences': 'Conferences',
        'gallery.filter_events': 'Events',
        'gallery.cat_china': 'China',
        'gallery.cat_conferences': 'Conferences',
        'gallery.cat_events': 'Events',
        'gallery.modal_close': 'Close gallery preview',
        'gallery.modal_prev': 'Previous photo',
        'gallery.modal_next': 'Next photo',
        'gallery.open_album': 'Explore album',
        'gallery.photos_unit': 'photos',
        'gallery.coming_soon': 'Coming soon',
        'gallery.placeholder_hint': 'Photos coming soon — drop your images into assets/gallery/ and add them to GALLERY_ALBUMS (script.js).',

        // Contact & Footer
        'contact.eyebrow': '07 // CONTACT & OPPORTUNITIES',
        'contact.title': 'Contact',
        'contact.lead': 'Have a project, internship, or opportunity in mind? Let’s talk.',
        'contact.p1': 'Currently an engineering student at SupTech Santé, I am open to <strong>internship</strong> and <strong>work-study</strong> opportunities in Artificial Intelligence, Data Science, and Full-Stack Web Development.',
        'contact.p2': 'To discuss a technical challenge, explore a collaboration, or welcome me onto your engineering team, reach out directly using the form below.',
        'contact.form_name': 'Full Name',
        'contact.form_name_ph': 'Your full name',
        'contact.form_email': 'Email Address',
        'contact.form_email_ph': 'you@example.com',
        'contact.form_subject': 'Subject',
        'contact.form_subject_ph': 'Internship, collaboration, opportunity...',
        'contact.form_message': 'Message',
        'contact.form_message_ph': 'Tell me about your project or inquiry...',
        'contact.form_submit': 'Send Message',
        'contact.form_sending': 'Sending...',
        'contact.form_err_fields': 'Please complete all fields properly (valid email and message of at least 10 characters).',
        'contact.form_err_config': 'Please replace VOTRE_EMAIL@gmail.com in FORMSUBMIT_ENDPOINT (script.js) first.',
        'contact.form_success': 'Thank you! Your message has been sent successfully. I will get back to you shortly.',
        'contact.form_error': 'Something went wrong while sending your message. You can also email me directly at mohamed.hakioui2005@gmail.com.',
        'contact.coords_eyebrow': 'CONTACT DETAILS',
        'contact.coords_title': 'Direct channels & networks',
        'contact.email_line': '<strong>Email:</strong> mohamed.hakioui2005@gmail.com',
        'contact.location_line': '<strong>Location:</strong> Casablanca, Morocco',
        'contact.phone_line': '<strong>Phone:</strong> +212 6 46 51 04 80',
        'contact.cv_btn': 'DOWNLOAD FULL RESUME (PDF)',
        'contact.cv_aria': "Download Mohamed Lhikioui's full CV in PDF format",
        'contact.qr_aria': 'QR Code to download CV',
        'contact.qr_tag': 'SCAN MY RESUME',
        'contact.qr_title': 'Instant mobile access',
        'contact.qr_desc': 'Scan this QR code with your phone to view and download my full CV directly in PDF format.',
        'footer.role': 'Engineering Student — SupTech Santé',
        'footer.rights': '© Mohamed Lhikioui - All rights reserved.'
    }
};

let currentLang = 'fr';

function t(key) {
    const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.fr;
    return Object.prototype.hasOwnProperty.call(dict, key) ? dict[key] : key;
}

/**
 * 1. Gestion du Menu Mobile (Drawer coulissant depuis la gauche + Overlay)
 */
function initMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const drawer = document.getElementById('mobile-drawer');
    const overlay = document.getElementById('mobile-drawer-overlay');
    const closeBtn = document.getElementById('mobile-drawer-close');
    if (!mobileMenuBtn || !drawer || !overlay) return;

    let hideOverlayTimer = null;

    const openDrawer = () => {
        if (hideOverlayTimer) {
            clearTimeout(hideOverlayTimer);
            hideOverlayTimer = null;
        }
        overlay.hidden = false;
        requestAnimationFrame(() => {
            overlay.classList.add('is-open');
            drawer.classList.add('is-open');
        });
        drawer.setAttribute('aria-hidden', 'false');
        mobileMenuBtn.setAttribute('aria-expanded', 'true');
        document.body.classList.add('drawer-lock');
        if (closeBtn) closeBtn.focus();
    };

    const closeDrawer = (restoreFocus = false) => {
        if (!drawer.classList.contains('is-open')) return;
        drawer.classList.remove('is-open');
        overlay.classList.remove('is-open');
        drawer.setAttribute('aria-hidden', 'true');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
        document.body.classList.remove('drawer-lock');

        hideOverlayTimer = setTimeout(() => {
            overlay.hidden = true;
            hideOverlayTimer = null;
        }, 250);

        if (restoreFocus) {
            mobileMenuBtn.focus();
        }
    };

    mobileMenuBtn.addEventListener('click', (e) => {
        e.preventDefault();
        if (drawer.classList.contains('is-open')) {
            closeDrawer();
        } else {
            openDrawer();
        }
    });

    if (closeBtn) {
        closeBtn.addEventListener('click', () => closeDrawer(true));
    }

    overlay.addEventListener('click', () => closeDrawer());

    drawer.querySelectorAll('a[href]').forEach((link) => {
        link.addEventListener('click', () => closeDrawer());
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
            closeDrawer(true);
        }
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth > 1120 && drawer.classList.contains('is-open')) {
            closeDrawer();
        }
    });
}

/**
 * 2. ScrollSpy pour synchroniser les liens actifs (Navbar Desktop + Drawer Mobile)
 */
function initScrollSpy() {
    const navLinks = document.querySelectorAll('.main-nav .nav-link, .mobile-drawer-nav .mobile-drawer-link');
    const observedSections = document.querySelectorAll('main > section[id]');
    if (!observedSections.length || !navLinks.length) return;

    function onScroll() {
        let currentSectionId = observedSections[0].getAttribute('id') || '';
        const scrollPosition = window.scrollY + 160;

        observedSections.forEach((section) => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            if (scrollPosition >= top && scrollPosition < top + height) {
                currentSectionId = section.getAttribute('id');
            }
        });

        if (currentSectionId) {
            navLinks.forEach((link) => {
                const href = (link.getAttribute('href') || '').replace('#', '');
                link.classList.toggle('nav-active', href === currentSectionId);
            });
        }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
}

/**
 * 3. Défilement fluide vers l'ancre si présente dans l'URL
 */
function handleHashScroll() {
    if (window.location.hash) {
        const target = document.querySelector(window.location.hash);
        if (target) {
            setTimeout(() => {
                target.scrollIntoView({ behavior: 'smooth' });
            }, 100);
        }
    }
}

/**
 * 4. Onglets interactifs Expériences (Professionnelles & Associatives / Parcours Académique)
 */
function initExperienceTabs() {
    const tabs = document.querySelectorAll('#experience [data-exp-tab]');
    const panels = document.querySelectorAll('#experience [data-exp-panel]');
    if (!tabs.length || !panels.length) return;

    const activateTab = (targetKey) => {
        tabs.forEach((tab) => {
            const isActive = tab.dataset.expTab === targetKey;
            tab.classList.toggle('is-active', isActive);
            tab.setAttribute('aria-selected', String(isActive));
        });

        panels.forEach((panel) => {
            const isActive = panel.dataset.expPanel === targetKey;
            panel.hidden = !isActive;
            if (isActive) {
                requestAnimationFrame(() => {
                    panel.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'));
                });
            }
        });
    };

    tabs.forEach((tab) => {
        tab.addEventListener('click', () => {
            if (tab.dataset.expTab) {
                activateTab(tab.dataset.expTab);
            }
        });
    });
}

/**
 * 5. Filtres interactifs de la matrice Compétences (#skills)
 */
function initSkillsFilter() {
    const filterButtons = document.querySelectorAll('#skills .skills-filter-btn');
    const matrix = document.querySelector('#skills .skills-matrix');
    const cards = document.querySelectorAll('#skills .skills-card');
    if (!filterButtons.length || !matrix || !cards.length) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const hideTimers = new WeakMap();

    const applyFilter = (selectedFilter) => {
        matrix.classList.toggle('is-filtered', selectedFilter !== 'all');

        cards.forEach((card) => {
            const existingTimer = hideTimers.get(card);
            if (existingTimer) {
                clearTimeout(existingTimer);
                hideTimers.delete(card);
            }

            const shouldShow = selectedFilter === 'all' || card.dataset.cat === selectedFilter;

            if (shouldShow) {
                if (card.classList.contains('is-hidden')) {
                    card.classList.remove('is-hidden');
                    if (!prefersReducedMotion) {
                        card.classList.add('is-filtering');
                        requestAnimationFrame(() => {
                            requestAnimationFrame(() => {
                                card.classList.remove('is-filtering');
                            });
                        });
                    } else {
                        card.classList.remove('is-filtering');
                    }
                } else {
                    card.classList.remove('is-filtering');
                }
            } else if (prefersReducedMotion) {
                card.classList.add('is-hidden');
                card.classList.remove('is-filtering');
            } else if (!card.classList.contains('is-hidden')) {
                card.classList.add('is-filtering');
                const timer = setTimeout(() => {
                    card.classList.add('is-hidden');
                    hideTimers.delete(card);
                }, 200);
                hideTimers.set(card, timer);
            }
        });
    };

    filterButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            const selectedFilter = btn.dataset.filter || 'all';
            filterButtons.forEach((other) => {
                const isActive = other === btn;
                other.classList.toggle('is-active', isActive);
                other.setAttribute('aria-selected', String(isActive));
            });
            applyFilter(selectedFilter);
        });
    });
}

/**
 * 6. Synchronisation centralisée des liens GitHub des projets
 */
function initProjectRepos() {
    document.querySelectorAll('[data-project-repo]').forEach((link) => {
        const key = link.getAttribute('data-project-repo');
        if (key && PROJECT_REPOS[key]) {
            link.setAttribute('href', PROJECT_REPOS[key]);
        }
    });
}

/**
 * 7. Aperçu interactif du certificat HealthBridge AI (#projects)
 */
function initCertificatePreview() {
    const trigger = document.querySelector('#projects .project-cert-btn');
    const popover = document.getElementById('healthbridge-cert-popover');
    if (!trigger || !popover) return;

    const closeBtn = popover.querySelector('.cert-popover-close');
    const frame = popover.querySelector('.cert-popover-frame');
    const openLinks = popover.querySelectorAll('.cert-popover-cta, .cert-popover-preview');

    const closePopover = (restoreFocus = false) => {
        if (popover.hidden) return;
        popover.classList.remove('is-open');
        popover.hidden = true;
        trigger.setAttribute('aria-expanded', 'false');
        if (restoreFocus) {
            trigger.focus();
        }
    };

    const openPopover = () => {
        if (frame && !frame.getAttribute('src') && frame.dataset.src) {
            frame.setAttribute('src', frame.dataset.src);
        }
        popover.hidden = false;
        trigger.setAttribute('aria-expanded', 'true');
        requestAnimationFrame(() => {
            popover.classList.add('is-open');
        });
    };

    trigger.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (popover.hidden) {
            openPopover();
        } else {
            closePopover();
        }
    });

    if (closeBtn) {
        closeBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            closePopover(true);
        });
    }

    openLinks.forEach((link) => {
        link.addEventListener('click', () => {
            setTimeout(() => closePopover(), 0);
        });
    });

    document.addEventListener('click', (e) => {
        if (popover.hidden) return;
        if (!popover.contains(e.target) && !trigger.contains(e.target)) {
            closePopover();
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !popover.hidden) {
            closePopover(true);
        }
    });
}

/**
 * 8. Galerie de Certificats (#certificates) — Filtres & Modale Lightbox PDF
 */
function initCertificatesGallery() {
    const filterBtns = document.querySelectorAll('#certificates .certs-filter-btn');
    const cards = document.querySelectorAll('#certificates .cert-card');
    const modal = document.getElementById('cert-lightbox');
    if (!cards.length) return;

    filterBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
            const cat = btn.dataset.certFilter || 'all';
            filterBtns.forEach((other) => {
                const active = other === btn;
                other.classList.toggle('is-active', active);
                other.setAttribute('aria-selected', String(active));
            });

            cards.forEach((card) => {
                const cardCats = (card.dataset.certCat || '').split(/\s+/);
                const visible = cat === 'all' || cardCats.includes(cat);
                card.classList.toggle('is-hidden', !visible);
            });
        });
    });

    if (!modal) return;

    const backdrop = document.getElementById('cert-lightbox-backdrop');
    const closeBtn = document.getElementById('cert-lightbox-close');
    const frame = document.getElementById('cert-lightbox-frame');
    const issuerEl = document.getElementById('cert-lightbox-issuer');
    const titleEl = document.getElementById('cert-lightbox-title');
    const fullscreenLink = document.getElementById('cert-lightbox-fullscreen');
    const downloadLink = document.getElementById('cert-lightbox-download');

    let lastTriggerEl = null;
    let activeCard = null;

    const syncModalText = (card) => {
        if (!card) return;
        const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.fr;
        const titleKey = card.dataset.certTitleKey;
        const issuerKey = card.dataset.certIssuerKey;
        const dateKey = card.dataset.certDateKey;

        const titleText = (titleKey && dict[titleKey]) || card.querySelector('.cert-title')?.textContent || '';
        const issuerText = (issuerKey && dict[issuerKey]) || '';
        const dateText = (dateKey && dict[dateKey]) || card.querySelector('.cert-date')?.textContent || '';

        if (titleEl) titleEl.textContent = titleText;
        if (issuerEl) issuerEl.textContent = dateText ? `${issuerText} — ${dateText}` : issuerText;
    };

    const openModal = (card, triggerEl) => {
        const src = card.dataset.certSrc;
        if (!src) return;

        activeCard = card;
        lastTriggerEl = triggerEl || card;
        syncModalText(card);

        if (frame) {
            frame.setAttribute('src', `${src}#toolbar=0&navpanes=0&view=FitH`);
        }
        if (fullscreenLink) {
            fullscreenLink.setAttribute('href', src);
        }
        if (downloadLink) {
            downloadLink.setAttribute('href', src);
            const fileName = src.split('/').pop() || 'certificate.pdf';
            downloadLink.setAttribute('download', fileName);
        }

        modal.hidden = false;
        document.body.classList.add('drawer-lock');
        if (closeBtn) closeBtn.focus();
    };

    const closeModal = () => {
        if (modal.hidden) return;
        modal.hidden = true;
        activeCard = null;
        if (frame) frame.removeAttribute('src');
        const drawer = document.getElementById('mobile-drawer');
        if (!drawer || !drawer.classList.contains('is-open')) {
            document.body.classList.remove('drawer-lock');
        }
        if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
            lastTriggerEl.focus();
        }
    };

    cards.forEach((card) => {
        const previewBtn = card.querySelector('.cert-preview-btn');
        if (previewBtn) {
            previewBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                openModal(card, previewBtn);
            });
        }

        card.addEventListener('click', (e) => {
            if (e.target.closest('.cert-dl-btn')) return;
            openModal(card, previewBtn || card);
        });
    });

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (backdrop) backdrop.addEventListener('click', closeModal);

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !modal.hidden) {
            closeModal();
        }
    });

    document.addEventListener('portfolio:langchange', () => {
        if (activeCard && !modal.hidden) {
            syncModalText(activeCard);
        }
    });
}

/**
 * 9. Section Galerie (#gallery) — Cartes Albums Éditoriales & Lightbox à Flèches (← / →)
 */
function initGallery() {
    const grid = document.getElementById('gallery-grid');
    const filterBtns = document.querySelectorAll('#gallery .gallery-filter-btn');
    const modal = document.getElementById('gallery-lightbox');
    if (!grid) return;

    const backdrop = document.getElementById('gallery-lightbox-backdrop');
    const closeBtn = document.getElementById('gallery-lightbox-close');
    const prevBtn = document.getElementById('gallery-lightbox-prev');
    const nextBtn = document.getElementById('gallery-lightbox-next');
    const imgEl = document.getElementById('gallery-lightbox-img');
    const emptyEl = document.getElementById('gallery-lightbox-empty');
    const locEl = document.getElementById('gallery-lightbox-loc');
    const titleEl = document.getElementById('gallery-lightbox-title');
    const captionEl = document.getElementById('gallery-lightbox-caption');
    const counterEl = document.getElementById('gallery-lightbox-counter');

    let activeFilter = 'all';
    let activeAlbum = null;
    let photoIndex = 0;
    let lastTrigger = null;

    const getVisibleAlbums = () =>
        activeFilter === 'all'
            ? GALLERY_ALBUMS
            : GALLERY_ALBUMS.filter((album) => album.category === activeFilter);

    const getCatLabel = (cat) => t(`gallery.cat_${cat}`);

    const renderLightboxPhoto = () => {
        if (!activeAlbum || !modal) return;
        const lang = currentLang === 'en' ? 'en' : 'fr';
        const photos = activeAlbum.photos || [];

        if (locEl) locEl.textContent = activeAlbum.location[lang];

        if (photos.length > 0) {
            const safeIdx = ((photoIndex % photos.length) + photos.length) % photos.length;
            photoIndex = safeIdx;
            const photo = photos[safeIdx];

            if (titleEl) titleEl.textContent = photo.title[lang];
            if (captionEl) captionEl.textContent = photo.caption[lang];
            if (counterEl) counterEl.textContent = `${safeIdx + 1} / ${photos.length}`;

            if (imgEl) {
                imgEl.src = photo.src;
                imgEl.alt = photo.title[lang];
                imgEl.hidden = false;
            }
            if (emptyEl) emptyEl.hidden = true;
            if (prevBtn) prevBtn.hidden = photos.length <= 1;
            if (nextBtn) nextBtn.hidden = photos.length <= 1;
        } else {
            if (titleEl) titleEl.textContent = activeAlbum.title[lang];
            if (captionEl) captionEl.textContent = activeAlbum.description[lang];
            if (counterEl) counterEl.textContent = '0 / 0';
            if (imgEl) {
                imgEl.removeAttribute('src');
                imgEl.hidden = true;
            }
            if (emptyEl) {
                emptyEl.textContent = t('gallery.placeholder_hint');
                emptyEl.hidden = false;
            }
            if (prevBtn) prevBtn.hidden = true;
            if (nextBtn) nextBtn.hidden = true;
        }
    };

    const openAlbumLightbox = (album, triggerEl) => {
        if (!modal) return;
        activeAlbum = album;
        photoIndex = 0;
        lastTrigger = triggerEl || null;
        renderLightboxPhoto();
        modal.hidden = false;
        document.body.classList.add('drawer-lock');
        if (closeBtn) closeBtn.focus();
    };

    const closeLightbox = () => {
        if (!modal || modal.hidden) return;
        modal.hidden = true;
        activeAlbum = null;
        const drawer = document.getElementById('mobile-drawer');
        if (!drawer || !drawer.classList.contains('is-open')) {
            document.body.classList.remove('drawer-lock');
        }
        if (lastTrigger && typeof lastTrigger.focus === 'function') {
            lastTrigger.focus();
        }
    };

    const renderGrid = () => {
        const albums = getVisibleAlbums();
        const lang = currentLang === 'en' ? 'en' : 'fr';
        grid.innerHTML = '';

        albums.forEach((album) => {
            const count = album.photos.length;
            const card = document.createElement('article');
            card.className = 'gallery-album-card';
            card.setAttribute('tabindex', '0');
            card.setAttribute('role', 'button');
            card.setAttribute('aria-label', `${album.title[lang]} — ${album.location[lang]}`);

            const countLabel = count > 0
                ? `${count} ${t('gallery.photos_unit')}`
                : t('gallery.coming_soon');

            card.innerHTML = `
                <div class="gallery-album-head">
                    <span class="gallery-album-badge">${getCatLabel(album.category)}</span>
                    <span class="gallery-album-count">
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                            <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                            <circle cx="8.5" cy="8.5" r="1.5"></circle>
                            <polyline points="21 15 16 10 5 21"></polyline>
                        </svg>
                        <span>${countLabel}</span>
                    </span>
                </div>
                <div class="gallery-album-body">
                    <span class="gallery-album-loc">${album.location[lang]}</span>
                    <h3 class="gallery-album-title">${album.title[lang]}</h3>
                    <p class="gallery-album-desc">${album.description[lang]}</p>
                </div>
                <div class="gallery-album-foot">
                    <span class="gallery-album-cta">
                        <span>${t('gallery.open_album')}</span>
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                            <line x1="5" y1="12" x2="19" y2="12"></line>
                            <polyline points="12 5 19 12 12 19"></polyline>
                        </svg>
                    </span>
                </div>
            `;

            card.addEventListener('click', () => openAlbumLightbox(album, card));
            card.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openAlbumLightbox(album, card);
                }
            });

            grid.appendChild(card);
        });
    };

    filterBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
            activeFilter = btn.dataset.galleryFilter || 'all';
            filterBtns.forEach((other) => {
                const isActive = other === btn;
                other.classList.toggle('is-active', isActive);
                other.setAttribute('aria-selected', String(isActive));
            });
            renderGrid();
        });
    });

    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
    if (backdrop) backdrop.addEventListener('click', closeLightbox);
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            photoIndex -= 1;
            renderLightboxPhoto();
        });
    }
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            photoIndex += 1;
            renderLightboxPhoto();
        });
    }

    document.addEventListener('keydown', (e) => {
        if (!modal || modal.hidden) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft' && activeAlbum && activeAlbum.photos.length > 1) {
            photoIndex -= 1;
            renderLightboxPhoto();
        }
        if (e.key === 'ArrowRight' && activeAlbum && activeAlbum.photos.length > 1) {
            photoIndex += 1;
            renderLightboxPhoto();
        }
    });

    document.addEventListener('portfolio:langchange', () => {
        renderGrid();
        if (modal && !modal.hidden) {
            renderLightboxPhoto();
        }
    });

    renderGrid();
}

/**
 * 10. Formulaire de Contact connecté à Gmail via FormSubmit (AJAX POST JSON)
 */
function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    const submitBtn = document.getElementById('contact-submit');
    const submitText = document.getElementById('contact-submit-text');
    const spinner = document.getElementById('contact-spinner');
    const statusBox = document.getElementById('contact-status');

    const showStatus = (type, message) => {
        if (!statusBox) return;
        statusBox.textContent = message;
        statusBox.className = `form-status form-status--${type}`;
        statusBox.hidden = false;
    };

    const setLoading = (isLoading) => {
        if (submitBtn) submitBtn.disabled = isLoading;
        if (spinner) spinner.hidden = !isLoading;
        if (submitText) {
            submitText.textContent = isLoading ? t('contact.form_sending') : t('contact.form_submit');
        }
    };

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (statusBox) statusBox.hidden = true;

        const formData = new FormData(form);
        // Anti-spam honeypot check
        if ((formData.get('_honey') || '').toString().trim() !== '') {
            return;
        }

        const name = (formData.get('name') || '').toString().trim();
        const email = (formData.get('email') || '').toString().trim();
        const subject = (formData.get('subject') || '').toString().trim();
        const message = (formData.get('message') || '').toString().trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (name.length < 2 || !emailRegex.test(email) || subject.length < 3 || message.length < 10) {
            showStatus('error', t('contact.form_err_fields'));
            return;
        }

        if (FORMSUBMIT_ENDPOINT.includes('VOTRE_EMAIL@gmail.com')) {
            showStatus('error', t('contact.form_err_config'));
            return;
        }

        setLoading(true);

        try {
            const response = await fetch(FORMSUBMIT_ENDPOINT, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Accept: 'application/json'
                },
                body: JSON.stringify({
                    name,
                    email,
                    subject,
                    message,
                    _subject: `[Portfolio] ${subject}`,
                    _captcha: 'false'
                })
            });

            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`);
            }

            form.reset();
            showStatus('success', t('contact.form_success'));
        } catch (err) {
            showStatus('error', t('contact.form_error'));
        } finally {
            setLoading(false);
        }
    });
}

/**
 * 11. Système Bilingue Complet (FR / EN) avec persistance localStorage
 */
function initI18n() {
    const langButtons = document.querySelectorAll('[data-lang-switch]');

    const applyLanguage = (lang, persist = true) => {
        const resolvedLang = TRANSLATIONS[lang] ? lang : 'fr';
        currentLang = resolvedLang;
        const dict = TRANSLATIONS[resolvedLang];

        document.documentElement.setAttribute('lang', resolvedLang);

        if (dict['meta.title']) {
            document.title = dict['meta.title'];
        }
        const metaDesc = document.querySelector('meta[name="description"]');
        if (metaDesc && dict['meta.desc']) {
            metaDesc.setAttribute('content', dict['meta.desc']);
        }

        document.querySelectorAll('[data-i18n]').forEach((el) => {
            const key = el.getAttribute('data-i18n');
            if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
                el.textContent = dict[key];
            }
        });

        document.querySelectorAll('[data-i18n-html]').forEach((el) => {
            const key = el.getAttribute('data-i18n-html');
            if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
                el.innerHTML = dict[key];
            }
        });

        document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
            const key = el.getAttribute('data-i18n-aria');
            if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
                el.setAttribute('aria-label', dict[key]);
            }
        });

        document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
            const key = el.getAttribute('data-i18n-placeholder');
            if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
                el.setAttribute('placeholder', dict[key]);
            }
        });

        langButtons.forEach((btn) => {
            const isActive = btn.getAttribute('data-lang-switch') === resolvedLang;
            btn.classList.toggle('is-active', isActive);
            btn.setAttribute('aria-pressed', String(isActive));
        });

        const cv = CV_FILES[resolvedLang] || CV_FILES.fr;
        document.querySelectorAll('[data-cv-link]').forEach((link) => {
            link.setAttribute('href', cv.href);
            link.setAttribute('download', cv.download);
        });
        document.querySelectorAll('[data-cv-qr]').forEach((img) => {
            img.setAttribute('src', cv.qr);
            img.setAttribute('alt', cv.qrAlt);
        });

        if (persist) {
            try {
                localStorage.setItem('lang', resolvedLang);
            } catch (e) {
                console.warn('localStorage non disponible', e);
            }
        }

        document.dispatchEvent(new CustomEvent('portfolio:langchange', { detail: { lang: resolvedLang } }));
    };

    let initialLang = 'fr';
    try {
        const saved = localStorage.getItem('lang');
        if (saved === 'en' || saved === 'fr') {
            initialLang = saved;
        }
    } catch (e) {
        initialLang = 'fr';
    }

    applyLanguage(initialLang, false);

    langButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            const targetLang = btn.getAttribute('data-lang-switch');
            if (targetLang && targetLang !== currentLang) {
                applyLanguage(targetLang, true);
            }
        });
    });
}

/**
 * 12. Animations d'apparition progressive au défilement (Scroll Reveal)
 * Le Hero reste visible immédiatement ; toutes les sections suivantes (À propos, Expériences,
 * Compétences, Projets, Certificats, Galerie, Contact & Footer) apparaissent en descendant.
 */
function initScrollReveal() {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const REVEAL_SELECTOR = [
        'main > section:not(#hero) .section-heading',
        '#about .about-narrative',
        '#about .profile-json',
        '#experience .exp-tabs',
        '#experience .exp-card',
        '#experience .academic-unified-card',
        '#skills .skills-filters',
        '#skills .skills-card',
        '#skills .skills-soft',
        '#projects .project-card',
        '#certificates .certs-toolbar',
        '#certificates .cert-card',
        '#gallery .gallery-filters',
        '#gallery .gallery-album-card',
        '#contact .contact-lead',
        '#contact .contact-form',
        '#contact .contact-details',
        '#contact .contact-qr-card',
        '.site-footer'
    ].join(', ');

    // Révèle uniquement les éléments déjà dépassés au-dessus du viewport (ex. saut par ancre)
    const revealPassedOrAnchor = (includeVisible = false) => {
        const vh = window.innerHeight || document.documentElement.clientHeight;
        document.querySelectorAll('.reveal:not(.is-visible)').forEach((el) => {
            if (el.offsetParent === null) return;
            const rect = el.getBoundingClientRect();
            if (rect.bottom < 0 || (includeVisible && rect.top <= vh - 40)) {
                el.classList.add('is-visible');
            }
        });
    };

    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
        document.querySelectorAll(REVEAL_SELECTOR).forEach((el) => {
            el.classList.add('reveal', 'is-visible');
        });
        return;
    }

    const observer = new IntersectionObserver(
        (entries, obs) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    obs.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.14,
            rootMargin: '0px 0px -80px 0px'
        }
    );

    const registerElements = () => {
        const targets = document.querySelectorAll(REVEAL_SELECTOR);
        targets.forEach((el, idx) => {
            if (el.dataset.revealBound === 'true') return;
            el.dataset.revealBound = 'true';
            el.classList.add('reveal');

            const stagger = (idx % 3) * 85;
            el.style.transitionDelay = `${stagger}ms`;
            observer.observe(el);
        });
        revealPassedOrAnchor(false);
    };

    registerElements();

    // MutationObserver pour tout contenu injecté dynamiquement (ex. cartes Galerie après filtre)
    const mainEl = document.getElementById('content');
    if (mainEl && typeof MutationObserver !== 'undefined') {
        const mutationObs = new MutationObserver(() => registerElements());
        mutationObs.observe(mainEl, { childList: true, subtree: true });
    }

    // Filet de sécurité lors des sauts par ancre (#contact, #projects...)
    window.addEventListener('hashchange', () => {
        setTimeout(() => revealPassedOrAnchor(true), 180);
    });
    window.addEventListener('scroll', () => revealPassedOrAnchor(false), { passive: true });
}

// Initialisation globale au chargement du DOM
document.addEventListener('DOMContentLoaded', () => {
    initI18n();
    initMobileMenu();
    initScrollSpy();
    handleHashScroll();
    initExperienceTabs();
    initSkillsFilter();
    initProjectRepos();
    initCertificatePreview();
    initCertificatesGallery();
    initGallery();
    initContactForm();
    initScrollReveal();
});
