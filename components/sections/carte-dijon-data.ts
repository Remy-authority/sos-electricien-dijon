/**
 * Secteur servi : toutes les communes dont le centre est à 40 km de Dijon ou moins, plus celles
 * qui ont leur page, sans aucun trou gris (#R60). Contours : public/carte/secteur-*.svg.
 * Source : geo.api.gouv.fr (contours IGN Admin Express, départements 21, 70, 39, 71),
 * projection équirectangulaire centrée sur Dijon, carte ronde de 46 km de rayon, simplifiée.
 * Généré par scripts/carte-dijon.py : ne pas éditer à la main.
 */
export const CARTE = { w: 1000, h: 1000, cx: 500, cy: 500, rayon: 435, cadre: 500, km: 40, servies: 439 }

type Etiquette = { x: number; y: number; taille: number; lignes: string[] }

/** Communes qui ont leur page : cliquables vers /zones/<slug>. */
export const PAGES: { slug: string; nom: string; km: number; x: number; y: number; etiquette: Etiquette | null; d: string }[] = [
  { slug: 'fontaine-les-dijon', nom: "Fontaine-lès-Dijon", km: 3.1, x: 486, y: 469, etiquette: { x: 485, y: 411, taille: 16, lignes: ["Fontaine-", "lès-Dijon"] }, d: 'M475 472l0-8l5-8l-2-1l1-3l5-1l11 9l0 8l3 15l-8 0l-2 3z' },
  { slug: 'talant', nom: "Talant", km: 3.9, x: 463, y: 479, etiquette: { x: 448, y: 492, taille: 16, lignes: ["Talant"] }, d: 'M445 469l5-9l18 16l3-4l4 0l5 7l-4 19l-9-7l-10-5l-1-6l-7-4l0-6z' },
  { slug: 'longvic', nom: "Longvic", km: 4.2, x: 514, y: 543, etiquette: { x: 572, y: 614, taille: 16, lignes: ["Longvic"] }, d: 'M506 564l-3 1l-13-8l-2-6l4-6l-2-3l1-5l-2-7l10-3l5 4l4-5l-1-5l4 3l1 3l6-3l13 15l2-1l7 4l-1 5l-2 1l-12-1l-15 15l-3-3z' },
  { slug: 'saint-apollinaire', nom: "Saint-Apollinaire", km: 4.3, x: 543, y: 482, etiquette: { x: 589, y: 469, taille: 16, lignes: ["Saint-", "Apollinaire"] }, d: 'M533 466l9-2l4-4l5-1l7 8l-1 9l7 6l-4 2l-3 13l-5 0l0 2l-2-1l-2 1l2 4l-2 0l-7 1l-4-3l-11 0l1-6l-3-4l4-1l-5-12l0-5l5 1z' },
  { slug: 'chenove', nom: "Chenôve", km: 4.6, x: 466, y: 537, etiquette: { x: 471, y: 536, taille: 16, lignes: ["Chenôve"] }, d: 'M442 529l-2-1l8-7l3 2l19 3l4-3l9 3l1-3l-1 4l3 3l1-3l3 3l1 7l-2 15l-30-10z' },
  { slug: 'quetigny', nom: "Quetigny", km: 5.3, x: 558, y: 501, etiquette: { x: 564, y: 501, taille: 16, lignes: ["Quetigny"] }, d: 'M564 482l10 0l6 12l-2 5l5 5l-3 4l-2 0l0 2l-4-2l-5 2l-3 4l-12 5l-18-3l-3-7l5 0l0-5l12-1l-2-4l2-1l2 1l0-2l5 0l3-13z' },
  { slug: 'ahuy', nom: "Ahuy", km: 5.6, x: 481, y: 442, etiquette: { x: 419, y: 442, taille: 16, lignes: ["Ahuy"] }, d: 'M479 452l-4 0l-5-5l-5-15l-4-5l1-2l3 3l14 0l6-4l2 3l6 3l3 9l5 0l-4 1l1 2l-2 1l3 17l-4 1l-1-3l-5-1l1-3l-6-1l0-2z' },
  { slug: 'sennecey-les-dijon', nom: "Sennecey-lès-Dijon", km: 5.9, x: 553, y: 535, etiquette: { x: 552, y: 536, taille: 16, lignes: ["Sennecey-", "lès-Dijon"] }, d: 'M540 542l-1-8l7-10l14 6l7 0l-1 1l-3 12l-8 1l-2 3l-4-4l-4 2z' },
  { slug: 'marsannay-la-cote', nom: "Marsannay-la-Côte", km: 6.1, x: 456, y: 550, etiquette: { x: 394, y: 569, taille: 16, lignes: ["Marsannay-", "la-Côte"] }, d: 'M496 561l-1 8l-9-4l-5-5l1-2l-9-1l-5 2l-2 11l-18-6l-7 0l-4-4l-9-2l0-5l-5-3l-7 1l7-4l0-4l6-8l13-6l17 13l29 8l2 7z' },
  { slug: 'daix', nom: "Daix", km: 6.9, x: 444, y: 450, etiquette: { x: 418, y: 469, taille: 16, lignes: ["Daix"] }, d: 'M475 472l-4 0l-3 4l-18-16l-6 9l-5-1l-9-8l-12-1l-3-2l-3 2l-4-9l6-13l0-7l2-6l11 14l12 6l11 3l6 7l5 1l8-3l10 0l-1 3l2 1l-5 8z' },
  { slug: 'chevigny-saint-sauveur', nom: "Chevigny-Saint-Sauveur", km: 7.3, x: 574, y: 528, etiquette: { x: 656, y: 534, taille: 16, lignes: ["Chevigny-", "Saint-Sauveur"] }, d: 'M546 524l2-3l18-7l3-4l5-2l4 2l0-2l2 0l3-4l7 2l7 3l2 11l4 7l-7 12l-1 1l-12-3l-4 7l0 7l-17-3l5-18l-7 0z' },
  { slug: 'plombieres-les-dijon', nom: "Plombières-lès-Dijon", km: 7.3, x: 423, y: 482, etiquette: { x: 370, y: 501, taille: 16, lignes: ["Plombières-", "lès-Dijon"] }, d: 'M461 489l-7 5l-7-4l-12 5l1 5l8 2l-5 4l-16-4l-5-10l-7 4l-2-1l-1-11l-6 4l1-5l-4-1l8-5l-5-6l-11 0l2 8l-9-1l4-2l5-10l-4-7l5 6l9 1l8-3l1-4l3-2l3 2l12 1l9 8l9 1l1 7l7 4l1 6z' },
  { slug: 'perrigny-les-dijon', nom: "Perrigny-lès-Dijon", km: 7.5, x: 482, y: 579, etiquette: { x: 483, y: 579, taille: 16, lignes: ["Perrigny-", "lès-Dijon"] }, d: 'M495 569l-2 19l6 4l-2 4l-3-1l-3 6l-6 0l-1-3l4-2l-13-12l-4-8l-6-3l3-14l6-2l8 1l-1 2l5 5z' },
  { slug: 'neuilly-crimolois', nom: "Neuilly-Crimolois", km: 7.7, x: 560, y: 559, etiquette: { x: 566, y: 578, taille: 16, lignes: ["Neuilly-", "Crimolois"] }, d: 'M540 542l5 3l4-2l4 4l2-3l6-2l2 1l-1 5l11 3l8-1l3 8l-12 10l-7 7l-2-1l-2 2l-7-6l-17-9l2-7l-3-3l3-4z' },
  { slug: 'fenay', nom: "Fénay", km: 8.5, x: 510, y: 592, etiquette: { x: 510, y: 611, taille: 16, lignes: ["Fénay"] }, d: 'M496 561l7 4l3-1l1 3l-2 2l4 4l2-3l4 4l-1 5l9 5l-4 5l17 19l-8 15l-5-3l3-4l-6-6l-2-2l-3 4l-7-3l-5-6l-14 1l-5-1l1-2l6 0l3-6l3 1l2-4l-6-4z' },
]

/** Noms des autres communes servies (les plus peuplées, tant qu'il y a la place). */
export const NOMS: { nom: string; etiquette: Etiquette }[] = [
  { nom: "Beaune", etiquette: { x: 326, y: 854, taille: 14, lignes: ["Beaune"] } },
  { nom: "Auxonne", etiquette: { x: 808, y: 660, taille: 14, lignes: ["Auxonne"] } },
  { nom: "Nuits-Saint-Georges", etiquette: { x: 412, y: 704, taille: 14, lignes: ["Nuits-Saint-", "Georges"] } },
  { nom: "Genlis", etiquette: { x: 647, y: 598, taille: 14, lignes: ["Genlis"] } },
  { nom: "Is-sur-Tille", etiquette: { x: 552, y: 255, taille: 14, lignes: ["Is-sur-", "Tille"] } },
  { nom: "Gevrey-Chambertin", etiquette: { x: 443, y: 624, taille: 14, lignes: ["Gevrey-", "Chambertin"] } },
  { nom: "Damparis", etiquette: { x: 802, y: 806, taille: 14, lignes: ["Damparis"] } },
  { nom: "Arc-sur-Tille", etiquette: { x: 660, y: 479, taille: 14, lignes: ["Arc-sur-", "Tille"] } },
  { nom: "Brazey-en-Plaine", etiquette: { x: 634, y: 721, taille: 14, lignes: ["Brazey-en-", "Plaine"] } },
  { nom: "Selongey", etiquette: { x: 634, y: 161, taille: 14, lignes: ["Selongey"] } },
  { nom: "Seurre", etiquette: { x: 599, y: 876, taille: 14, lignes: ["Seurre"] } },
  { nom: "Foucherans", etiquette: { x: 826, y: 783, taille: 14, lignes: ["Foucherans"] } },
  { nom: "Varois-et-Chaignot", etiquette: { x: 575, y: 431, taille: 14, lignes: ["Varois-et-", "Chaignot"] } },
  { nom: "Mirebeau-sur-Bèze", etiquette: { x: 730, y: 399, taille: 14, lignes: ["Mirebeau-", "sur-Bèze"] } },
  { nom: "Saint-Aubin", etiquette: { x: 731, y: 849, taille: 14, lignes: ["Saint-Aubin"] } },
  { nom: "Saint-Julien", etiquette: { x: 580, y: 396, taille: 14, lignes: ["Saint-", "Julien"] } },
  { nom: "Ladoix-Serrigny", etiquette: { x: 391, y: 806, taille: 14, lignes: ["Ladoix-", "Serrigny"] } },
  { nom: "Marcilly-sur-Tille", etiquette: { x: 572, y: 293, taille: 14, lignes: ["Marcilly-", "sur-Tille"] } },
  { nom: "Losne", etiquette: { x: 700, y: 792, taille: 14, lignes: ["Losne"] } },
  { nom: "Messigny-et-Vantoux", etiquette: { x: 469, y: 374, taille: 14, lignes: ["Messigny-", "et-Vantoux"] } },
  { nom: "Belleneuve", etiquette: { x: 691, y: 453, taille: 14, lignes: ["Belleneuve"] } },
  { nom: "Fleurey-sur-Ouche", etiquette: { x: 308, y: 538, taille: 14, lignes: ["Fleurey-", "sur-Ouche"] } },
  { nom: "Pouilly-en-Auxois", etiquette: { x: 99, y: 571, taille: 14, lignes: ["Pouilly-", "en-Auxois"] } },
  { nom: "Tart", etiquette: { x: 632, y: 654, taille: 14, lignes: ["Tart"] } },
  { nom: "Aiserey", etiquette: { x: 606, y: 680, taille: 14, lignes: ["Aiserey"] } },
  { nom: "Champvans", etiquette: { x: 815, y: 764, taille: 14, lignes: ["Champvans"] } },
  { nom: "Lamarche-sur-Saône", etiquette: { x: 774, y: 557, taille: 14, lignes: ["Lamarche-", "sur-Saône"] } },
  { nom: "Saint-Usage", etiquette: { x: 671, y: 756, taille: 14, lignes: ["Saint-Usage"] } },
  { nom: "Pontailler-sur-Saône", etiquette: { x: 799, y: 518, taille: 14, lignes: ["Pontailler-", "sur-Saône"] } },
  { nom: "Savigny-lès-Beaune", etiquette: { x: 297, y: 791, taille: 14, lignes: ["Savigny-", "lès-Beaune"] } },
  { nom: "Villers-les-Pots", etiquette: { x: 748, y: 632, taille: 14, lignes: ["Villers-", "les-Pots"] } },
  { nom: "Longecourt-en-Plaine", etiquette: { x: 574, y: 649, taille: 14, lignes: ["Longecourt-", "en-Plaine"] } },
  { nom: "Longeault-Pluvault", etiquette: { x: 665, y: 629, taille: 14, lignes: ["Longeault-", "Pluvault"] } },
  { nom: "Longchamp", etiquette: { x: 696, y: 572, taille: 14, lignes: ["Longchamp"] } },
  { nom: "Noiron-sous-Gevrey", etiquette: { x: 534, y: 685, taille: 14, lignes: ["Noiron-sous-", "Gevrey"] } },
  { nom: "Til-Châtel", etiquette: { x: 626, y: 257, taille: 14, lignes: ["Til-Châtel"] } },
  { nom: "Sampans", etiquette: { x: 834, y: 735, taille: 14, lignes: ["Sampans"] } },
  { nom: "Collonges-et-Premières", etiquette: { x: 743, y: 600, taille: 12, lignes: ["Collonges-et-", "Premières"] } },
  { nom: "Vitteaux", etiquette: { x: 90, y: 408, taille: 14, lignes: ["Vitteaux"] } },
  { nom: "Sombernon", etiquette: { x: 221, y: 515, taille: 14, lignes: ["Sombernon"] } },
  { nom: "Labergement-lès-Seurre", etiquette: { x: 526, y: 889, taille: 14, lignes: ["Labergement-", "lès-Seurre"] } },
  { nom: "Corgoloin", etiquette: { x: 411, y: 778, taille: 14, lignes: ["Corgoloin"] } },
  { nom: "Arceau", etiquette: { x: 636, y: 433, taille: 14, lignes: ["Arceau"] } },
  { nom: "Gemeaux", etiquette: { x: 589, y: 322, taille: 14, lignes: ["Gemeaux"] } },
  { nom: "Norges-la-Ville", etiquette: { x: 530, y: 376, taille: 12, lignes: ["Norges-", "la-Ville"] } },
  { nom: "Beire-le-Châtel", etiquette: { x: 630, y: 373, taille: 14, lignes: ["Beire-le-", "Châtel"] } },
  { nom: "Fontaine-Française", etiquette: { x: 766, y: 253, taille: 14, lignes: ["Fontaine-", "Française"] } },
  { nom: "Izeure", etiquette: { x: 568, y: 716, taille: 14, lignes: ["Izeure"] } },
  { nom: "Vignoles", etiquette: { x: 385, y: 856, taille: 14, lignes: ["Vignoles"] } },
  { nom: "Savigny-le-Sec", etiquette: { x: 502, y: 336, taille: 14, lignes: ["Savigny-", "le-Sec"] } },
]

/** Repère de Dijon (centre de la carte). */
export const DIJON = { x: 492, y: 488 }
