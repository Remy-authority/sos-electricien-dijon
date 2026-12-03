/**
 * Bloc 1 des pages zone et prestation (chantier « bloc 1 partout », 03/12/2026).
 * Pour chaque page : le H1 coupé en deux lignes, une phrase propre à la page (tirée
 * de son texte, jamais un modèle où seul le nom change) et la photo de la prestation.
 * Photos : `public/bloc1/<slug>-telephone.webp` (portrait 2:3) et `-ordi.webp`.
 * Règle permanente : une photo DIFFÉRENTE par commune, jamais une rue, jamais `/hero.jpg`.
 */
export interface Bloc1Page {
  titre: [string, string]
  phrase: string
  alt: string
}

export const BLOC1_ZONES: Record<string, Bloc1Page> = {
  ahuy: {
    titre: ['Électricien', 'à Ahuy'],
    phrase: 'Noyau ancien et pavillons avec garage, sous-sol et terrain.',
    alt: 'Électricien mesurant un circuit au multimètre dans un tableau électrique',
  },
  chenove: {
    titre: ['Électricien', 'à Chenôve'],
    phrase: "Vieux bourg aux caves voûtées, grands ensembles, zones d'activités.",
    alt: 'Électricien casqué intervenant sur un tableau électrique ouvert',
  },
  'chevigny-saint-sauveur': {
    titre: ['Électricien à', 'Chevigny-Saint-Sauveur'],
    phrase: "Des lotissements par vagues : l'âge du réseau se lit dans la rue.",
    alt: "Mains d'électricien posant un disjoncteur dans un tableau",
  },
  daix: {
    titre: ['Électricien', 'à Daix'],
    phrase: 'Maisons de pierre du centre et constructions à flanc de pente.',
    alt: 'Main gantée désignant un disjoncteur différentiel dans une rangée',
  },
  fenay: {
    titre: ['Électricien', 'à Fénay'],
    phrase: 'Hameaux et pavillons, avec garages, ateliers et terrains à équiper.',
    alt: "Essai d'un interrupteur différentiel sur un tableau électrique",
  },
  'fontaine-les-dijon': {
    titre: ['Électricien à', 'Fontaine-lès-Dijon'],
    phrase: 'Bourg en pierre sur la butte, quartiers récents vers la plaine.',
    alt: 'Rangée de disjoncteurs divisionnaires câblés dans un tableau électrique',
  },
  longvic: {
    titre: ['Électricien', 'à Longvic'],
    phrase: "Pavillons des années 50 à 80, collectifs et zones d'activités.",
    alt: 'Coffret électrique ouvert avec ses disjoncteurs et son câblage',
  },
  'marsannay-la-cote': {
    titre: ['Électricien à', 'Marsannay-la-Côte'],
    phrase: 'Maisons de vigneron, leurs caves, et quartiers récents du coteau.',
    alt: "Tableau électrique neuf posé au mur, sac d'outils de l'électricien au pied",
  },
  'neuilly-crimolois': {
    titre: ['Électricien à', 'Neuilly-Crimolois'],
    phrase: 'Les cœurs de Neuilly-lès-Dijon et Crimolois, et leurs lotissements.',
    alt: "Tableau électrique ouvert dans l'entrée d'une maison",
  },
  'perrigny-les-dijon': {
    titre: ['Électricien à', 'Perrigny-lès-Dijon'],
    phrase: 'Un petit noyau ancien et des pavillons bâtis par étapes.',
    alt: 'Coffret électrique ouvert avec parafoudre et disjoncteurs',
  },
  'plombieres-les-dijon': {
    titre: ['Électricien à', 'Plombières-lès-Dijon'],
    phrase: "Vallée de l'Ouche : l'eau et le relief usent les installations.",
    alt: 'Tableau électrique ouvert fixé sur un mur de briques',
  },
  quetigny: {
    titre: ['Électricien', 'à Quetigny'],
    phrase: 'Des logements du même âge, qui vieillissent au même rythme.',
    alt: "Tableau électrique ouvert dans la pièce d'une maison",
  },
  'saint-apollinaire': {
    titre: ['Électricien à', 'Saint-Apollinaire'],
    phrase: "Maisons récentes : la demande porte sur l'évolution des usages.",
    alt: "Électricien ganté travaillant dans un tableau électrique ouvert",
  },
  'sennecey-les-dijon': {
    titre: ['Électricien à', 'Sennecey-lès-Dijon'],
    phrase: "Terrains généreux : une part de l'installation sort de la maison.",
    alt: "Électricien manœuvrant le disjoncteur de branchement d'un logement",
  },
  talant: {
    titre: ['Électricien', 'à Talant'],
    phrase: 'Vieux bourg, grands ensembles, pavillons : trois âges, trois pannes.',
    alt: 'Interrupteurs différentiels montés dans un coffret électrique',
  },
}

export const BLOC1_SERVICES: Record<string, Bloc1Page> = {
  'disjoncteur-qui-saute': {
    titre: ['Disjoncteur qui saute', 'à répétition à Dijon'],
    phrase: 'Il coupe pour une raison : nous trouvons laquelle et la traitons.',
    alt: 'Disjoncteur retombé dans un tableau électrique',
  },
  'electricien-syndic-copropriete-professionnels': {
    titre: ['Électricien à Dijon pour', 'copropriétés et professionnels'],
    phrase: 'Parties communes, commerces, bureaux : devis et rapport écrits.',
    alt: "Parties communes d'un immeuble et leur installation électrique",
  },
  'mise-aux-normes-nfc15100': {
    titre: ['Mise aux normes', 'électriques à Dijon'],
    phrase: "Les points de sécurité levés un par un, les vrais risques d'abord.",
    alt: 'Tableau électrique aux normes, chaque départ repéré',
  },
  'panne-de-courant-coupure-electricite': {
    titre: ["Coupure d'électricité,", 'panne de courant à Dijon'],
    phrase: 'Tout le logement ou une seule pièce : la cause trouvée, réparée.',
    alt: 'Tableau électrique éclairé à la lampe torche pendant une coupure',
  },
  'recherche-de-panne-electrique': {
    titre: ['Recherche de panne', 'électrique à Dijon'],
    phrase: "Circuit par circuit, nous remontons jusqu'au point de défaut.",
    alt: "Recherche d'un défaut électrique sur un tableau",
  },
  'remplacement-prises-interrupteurs-eclairage': {
    titre: ['Prises, interrupteurs', 'et éclairage à Dijon'],
    phrase: "La prise qui manque, l'appareillage fendu, l'éclairage du couloir.",
    alt: "Pose d'une prise électrique murale",
  },
  'renovation-tableau-electrique': {
    titre: ['Rénovation de tableau', 'électrique à Dijon'],
    phrase: 'Différentiels ajoutés, circuits réorganisés, chaque départ repéré.',
    alt: 'Tableau électrique rénové avec ses différentiels',
  },
  'urgence-depannage-electricien': {
    titre: ["Électricien d'urgence", 'à Dijon, dépannage 7j/7'],
    phrase: 'Week-ends et jours fériés compris, avec le tarif annoncé avant.',
    alt: "Électricien en intervention d'urgence sur un tableau électrique",
  },
}

export function photoBloc1(slug: string, alt: string) {
  return { ordi: `/bloc1/${slug}-ordi.webp`, telephone: `/bloc1/${slug}-telephone.webp`, alt }
}

/**
 * Photo du corps de chaque page de commune : une prestation électrique, différente
 * d'une commune à l'autre et liée à ce que dit son texte (caves, extérieurs,
 * chauffage…). Jamais une rue, jamais la photo du bloc 1.
 */
export const PHOTO_CORPS_ZONES: Record<string, { src: string; alt: string }> = {
  ahuy: { src: '/conseils/installer-prise-exterieure-jardin-securite-1.jpg', alt: 'Prise électrique extérieure avec boîtier étanche fermé, fixée sur un mur de jardin' },
  chenove: { src: '/services/electricien-syndic-copropriete-professionnels-communs.jpg', alt: "Tableau électrique général dans un local technique d'immeuble, circuits repérés" },
  'chevigny-saint-sauveur': { src: '/services/remplacement-prises-interrupteurs-eclairage-pose.jpg', alt: "Pose d'une prise murale neuve dans une boîte d'encastrement, conducteurs préparés" },
  daix: { src: '/conseils/eclairage-exterieur-terrasse-regles-securite-1.jpg', alt: 'Applique murale extérieure étanche éclairant une terrasse, câblage encastré invisible' },
  fenay: { src: '/gallery/03-prise-echauffement.jpg', alt: 'Prise murale démontée dont les bornes ont noirci' },
  'fontaine-les-dijon': { src: '/services/disjoncteur-qui-saute-rangee.jpg', alt: 'Rangée de disjoncteurs modulaires dont un est en position basse' },
  longvic: { src: '/conseils/installer-prise-exterieure-jardin-securite-2.jpg', alt: "Prise électrique extérieure fixée en hauteur, à distance du tuyau d'arrosage" },
  'marsannay-la-cote': { src: '/conseils/humidite-cave-tableau-electrique-risque-1.jpg', alt: 'Tableau électrique fixé sur un mur de cave en pierre calcaire' },
  'neuilly-crimolois': { src: '/conseils/eclairage-exterieur-terrasse-regles-securite-2.jpg', alt: "Détecteur de mouvement sous un auvent, éclairage extérieur allumé au crépuscule" },
  'perrigny-les-dijon': { src: '/conseils/chauffe-eau-electrique-disjoncte-automne-1.jpg', alt: 'Chauffe-eau électrique mural dans un local technique, tableau en arrière-plan' },
  'plombieres-les-dijon': { src: '/conseils/eclairage-exterieur-terrasse-regles-securite.jpg', alt: 'Appliques murales extérieures allumées sur une façade en pierre, terrasse éclairée' },
  quetigny: { src: '/conseils/convecteur-ne-chauffe-plus-panne-appareil-ou-circuit-1.jpg', alt: 'Convecteur électrique mural dans un salon, tableau électrique en arrière-plan' },
  'saint-apollinaire': { src: '/services/recherche-de-panne-electrique-differentiel.jpg', alt: "Interrupteur différentiel en position basse au milieu d'une rangée de disjoncteurs" },
  'sennecey-les-dijon': { src: '/conseils/humidite-cave-tableau-electrique-risque-2.jpg', alt: "Cave voûtée en pierre avec traces d'humidité et coffret électrique ancien" },
  talant: { src: '/conseils/renover-electricite-maison-ancienne-dijon-1.jpg', alt: "Tableau électrique rénové dans le couloir d'une maison ancienne en pierre" },
}
