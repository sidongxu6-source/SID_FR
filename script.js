var words = [
    "a",
    "abandon",
    "abattement",
    "abdomen",
    "ablette",
    "abonner",
    "aboutissants",
    "abricotier",
    "abside",
    "absoudre",
    "absurdité",
    "académisme",
    "accélérateur",
    "accepter",
    "accessoirement",
    "accointances",
    "accomplissement",
    "accouchement",
    "accrocheur",
    "acculer",
    "acerbe",
    "achoppement",
    "acquérir",
    "acrobatie",
    "actinie",
    "activisme",
    "adaptation",
    "adhésif",
    "admettre",
    "admirer",
    "adorateur",
    "adroit",
    "adverse",
    "aérospatial",
    "affairé",
    "affectif",
    "affichette",
    "affligeant",
    "affréter",
    "africaniser",
    "agenda",
    "agile",
    "agneau",
    "agréablement",
    "agricole",
    "aide-mémoire",
    "aigu",
    "ailé",
    "aîné",
    "airain",
    "aisément",
    "alanguissement",
    "alentour",
    "aliénant",
    "aliter",
    "$",
    "allergie",
    "allonger",
    "allusion",
    "alphanumérique",
    "alto",
    "amateurisme",
    "ambre",
    "amender",
    "américanisation",
    "amidonnage",
    "amoralisme",
    "amourette",
    "ampoule",
    "anacarde",
    "ananas",
    "anciennement",
    "ânesse",
    "anglo-saxon",
    "animosité",
    "annexion",
    "annuité",
    "antagoniste",
    "anthropométrique",
    "antidémocratique",
    "antipodiste",
    "anus",
    "aperçu",
    "aplatissement",
    "apostropher",
    "apparenter",
    "appauvrissement",
    "appendicite",
    "appoint",
    "appréhension",
    "approchant",
    "approprier",
    "âpre",
    "après-midi",
    "arable",
    "arcanes",
    "architecturer",
    "argenté",
    "aristocratie",
    "armistice",
    "arracheur",
    "arrhes",
    "arrière-pensée",
    "arroger",
    "artériel",
    "artificiellement",
    "ascète",
    "aspirant",
    "assassinat",
    "asservissement",
    "assiettée",
    "assistant",
    "assommer",
    "assouvissement",
    "assureur",
    "astronaute",
    "atmosphère",
    "atrophié",
    "attaquant",
    "attelage",
    "attentatoire",
    "attiédir",
    "attrape",
    "aubade",
    "audiovisuel",
    "aulne",
    "aussitôt",
    "autarcie",
    "autocritique",
    "automobile",
    "autoroute",
    "autrefois",
    "autrichien",
    "avaliser",
    "avanie",
    "avantageux",
    "avatar",
    "aventuré",
    "aveuglant",
    "avilissant",
    "avoine",
    "axer",
    "b",
    "bacillaire",
    "bafouilleur",
    "baguer",
    "bailleur",
    "bajoue",
    "balancer",
    "baldaquin",
    "ballonné",
    "banal",
    "bandelette",
    "banqueroute",
    "baraqué",
    "barboteuse",
    "baronne",
    "barricade",
    "basalte",
    "bas-fond",
    "bas-ventre",
    "batifolage",
    "batte",
    "bauge",
    "bazarder",
    "beaucoup",
    "bécane",
    "bel",
    "bénéfice",
    "benoîtement",
    "bermuda",
    "bétail",
    "beurre",
    "biblique",
    "bien-aimé",
    "bienfaiteur",
    "bienvenu",
    "bigler",
    "bilinguisme",
    "biparti",
    "bistré",
    "blaguer",
    "blanc-bec",
    "blé",
    "bleuâtre",
    "blondeur",
    "bobiner",
    "boisé",
    "bombardier",
    "bonasse",
    "bonhomie",
    "bonus",
    "borgne",
    "botter",
    "boucherie",
    "bouddhique",
    "bougainvillée",
    "bouilloire",
    "bouleversement",
    "bourdon",
    "bourreau",
    "boursouflure",
    "boutade",
    "boutonnière",
    "braguette",
    "brandy",
    "brasero",
    "bravo",
    "brève",
    "bridger",
    "brimade",
    "brise-tout",
    "broderie",
    "brouiller",
    "bruit",
    "brumaire",
    "brutalité",
    "buissonneux",
    "bureaucratiser",
    "butiner",
    "c",
    "câbler",
    "cacaoyer",
    "cachette",
    "cadet",
    "café-concert",
    "caïd",
    "calamiteux",
    "calebasse",
    "câlinerie",
    "calot",
    "camée",
    "campagnol",
    "canal",
    "candidat",
    "canoë",
    "cantonnier",
    "capharnaüm",
    "capitan",
    "Capricorne",
    "caquetage",
    "caractéristique",
    "caravelle",
    "carénage",
    "carillon",
    "carotteur",
    "carrée",
    "carrosser",
    "cartel",
    "casanier",
    "caserne",
    "casse-croûte",
    "casse-tout",
    "catalyse",
    "catégorie",
    "causalité",
    "causerie",
    "cavalièrement",
    "ceci",
    "cedex",
    "céleri",
    "cendré",
    "centigrade",
    "centrer",
    "cercler",
    "cerne",
    "certes",
    "cesse",
    "chafouin",
    "chaînette",
    "chaleureusement",
    "chambrée",
    "champignonnière",
    "chanfreiner",
    "chansonnette",
    "chantilly",
    "chapellerie",
    "charbonnage",
    "chargé",
    "charivari",
    "charpenté",
    "chasselas",
    "chateaubriand",
    "chaudement",
    "chaufferette",
    "chavirer",
    "chemin de fer",
    "chenil",
    "chercheur",
    "chevalet",
    "cheviotte",
    "chicane",
    "chiendent",
    "chimie",
    "chirurgien",
    "choir",
    "choper",
    "chou",
    "christianisme",
    "chuinter",
    "ci-contre",
    "cimetière",
    "cintrer",
    "circonvolution",
    "cirrhose",
    "citoyenneté",
    "claie",
    "clam",
    "clarine",
    "classeur",
    "clavicule",
    "clientèle",
    "cliquetis",
    "clopiner",
    "coagulable",
    "cochenille",
    "code",
    "coexistence",
    "cognée",
    "coincement",
    "coléreux",
    "collecter",
    "collerette",
    "colocataire",
    "colorer",
    "combien",
    "comblement",
    "commande",
    "commedia dell'arte",
    "commentaire",
    "commis",
    "communal",
    "communisme",
    "comparativement",
    "compère-loriot",
    "complètement",
    "complimenter",
    "composite",
    "comprenette",
    "comptage",
    "compte-rendu",
    "concavité",
    "concerter",
    "concitoyen",
    "concret",
    "condamner",
    "conditionnement",
    "confectionner",
    "confidence",
    "confluent",
    "confrérie",
    "congratulations",
    "conjuration",
    "connivence",
    "consciencieusement",
    "consentir",
    "considérer",
    "consolateur",
    "conspirateur",
    "constituer",
    "consulter",
    "contempler",
    "contenu",
    "contingentement",
    "contraceptif",
    "contrainte",
    "contre-allée",
    "contredit",
    "contre-performance",
    "contrevent",
    "controversé",
    "convenir",
    "conversion",
    "convoler",
    "copeau",
    "coquelet",
    "corde",
    "coréen",
    "corolle",
    "correctement",
    "corrida",
    "corruptible",
    "cosmogonie",
    "côté",
    "côtelette",
    "couche",
    "cou-de-pied",
    "couleur",
    "coulissement",
    "coupable",
    "coupé",
    "couperet",
    "courage",
    "courbature",
    "courlis",
    "course",
    "courtage",
    "coussinet",
    "couturé",
    "couvre-pieds",
    "crachin",
    "cran",
    "crassier",
    "créditer",
    "crénelé",
    "creuset",
    "crevette",
    "criminalité",
    "cristallisation",
    "crochetage",
    "croiser",
    "croque-monsieur",
    "croustade",
    "crue",
    "cuirassier",
    "culasse",
    "cultivé",
    "cure-dents",
    "cyanure",
    "d",
    "damné",
    "danser",
    "dauber",
    "déambuler",
    "débat",
    "débiteur",
    "débosseler",
    "debout",
    "débusquement",
    "décalitre",
    "décélération",
    "décharge",
    "déchirer",
    "décilitre",
    "déclic",
    "décolorer",
    "déconsidérer",
    "découpé",
    "décrescendo",
    "dédaigneusement",
    "dédoubler",
    "défaveur",
    "défenseur",
    "défigurer",
    "déformant",
    "dégaine",
    "déglutir",
    "dégoutter",
    "dégrisement",
    "déicide",
    "délasser",
    "délibérer",
    "délimiter",
    "déluré",
    "démantèlement",
    "démêlé",
    "démeubler",
    "demi-journée",
    "démocratique",
    "démontable",
    "dénégation",
    "dénonciateur",
    "dentifrice",
    "département",
    "dépendance",
    "dépeupler",
    "dépliage",
    "dépositaire",
    "dépoussiérage",
    "dépuratif",
    "dérapage",
    "dermatologue",
    "dérouler",
    "désabonnement",
    "désappointement",
    "désastreux",
    "descente",
    "désensabler",
    "déshabillage",
    "désincarné",
    "désireux",
    "désorganiser",
    "dessert",
    "dessous-de-bouteille",
    "destinée",
    "détail",
    "détective",
    "détermination",
    "détourné",
    "dette",
    "devancier",
    "devenir",
    "devinette",
    "dévorer",
    "diablement",
    "dialoguer",
    "didactique",
    "différend",
    "diffuser",
    "digue",
    "diminué",
    "diplomatie",
    "direct",
    "directive",
    "discipliné",
    "discourtoisie",
    "discuteur",
    "disparité",
    "dispositif",
    "dissemblable",
    "dissociable",
    "distendre",
    "distraire",
    "divers",
    "diviseur",
    "docilité",
    "dogmatiquement",
    "domestiquer",
    "dompter",
    "donneur",
    "dorénavant",
    "dossard",
    "doublet",
    "douloureuse",
    "douzaine",
    "drap",
    "droguerie",
    "drôlement",
    "duodécimal",
    "durcissement",
    "dyslexique",
    "e",
    "éblouissant",
    "ébullition",
    "ecclésiastique",
    "échapper",
    "échec",
    "échographie",
    "éclairement",
    "écliptique",
    "économique",
    "écouler",
    "écrémage",
    "écrivassier",
    "écussonner",
    "édulcorer",
    "effectuer",
    "effilement",
    "effréné",
    "égalable",
    "égérie",
    "égrillard",
    "élargissement",
    "électrogène",
    "élémentaire",
    "éleveur",
    "élogieux",
    "émail",
    "embarras",
    "emberlificoter",
    "embouteillage",
    "embrochement",
    "émetteur",
    "emmanchement",
    "émoustiller",
    "empennage",
    "empirer",
    "empoisonnement",
    "empressement",
    "E.N.A.",
    "encaissement",
    "enchaîner",
    "enclencher",
    "encorner",
    "encyclopédiste",
    "enduire",
    "énervé",
    "enfilade",
    "enfouissement",
    "engeance",
    "engoulevent",
    "enjambement",
    "enlisement",
    "énoncé",
    "enragé",
    "enrobage",
    "enseigner",
    "ensommeillé",
    "entassement",
    "entendu",
    "enthousiasmer",
    "entourage",
    "entraîneur",
    "entrebâillement",
    "entrefilet",
    "entrer",
    "entrevoir",
    "envelopper",
    "envieux",
    "envoûter",
    "épandage",
    "épaulard",
    "éphéméride",
    "épiloguer",
    "épistémologue",
    "époumoner",
    "éprouver",
    "équerre",
    "équiper",
    "éreintage",
    "erreur",
    "escale",
    "esclavage",
    "espacé",
    "espiègle",
    "esquif",
    "essayer",
    "essuie-mains",
    "estimable",
    "estrade",
    "étage",
    "étalonnage",
    "étatique",
    "étendu",
    "ethnie",
    "étoffer",
    "étoupe",
    "étrangler",
    "étrenner",
    "étui",
    "évadé",
    "évasif",
    "éventuel",
    "évocation",
    "ex aequo",
    "exaucement",
    "excepter",
    "excitation",
    "exclusivement",
    "exécutant",
    "exempt",
    "exergue",
    "exigibilité",
    "exorbité",
    "expédition",
    "expirer",
    "exploit",
    "exposant",
    "expressionnisme",
    "extensif",
    "extinction",
    "extraordinairement",
    "ex-voto",
    "f",
    "face-à-face",
    "facilement",
    "faconde",
    "fada",
    "faiblement",
    "faire",
    "$",
    "faire-part",
    "faiseur",
    "fallacieusement",
    "familier",
    "fanfaronnade",
    "faon",
    "farouchement",
    "fatigant",
    "faussaire",
    "faux-fuyant",
    "favorablement",
    "feignant",
    "femmelette",
    "fermé",
    "férocement",
    "festoyer",
    "feuillage",
    "fi",
    "fichier",
    "fidéliser",
    "figement",
    "figurine",
    "filé",
    "filin",
    "filtrer",
    "final",
    "finement",
    "finition",
    "fixité",
    "flambée",
    "flapi",
    "flécher",
    "fleuret",
    "floréal",
    "fluctuer",
    "foie",
    "folio",
    "fonctionnaire",
    "fondamental",
    "fondrière",
    "forage",
    "forcement",
    "foret",
    "forme",
    "Formica",
    "forte",
    "forteresse",
    "fou",
    "fougueusement",
    "foulque",
    "fourmi-lion",
    "fourreau",
    "fracassant",
    "frais",
    "français",
    "francophonie",
    "fraternisation",
    "frelon",
    "frère",
    "frigide",
    "frisette",
    "froidement",
    "froncement",
    "frottis",
    "frustrant",
    "full",
    "funérailles",
    "fusée",
    "futurisme",
    "g",
    "gageure",
    "gai",
    "galanterie",
    "gallinacé",
    "gandin",
    "garantie",
    "garde-à-vous",
    "garder",
    "gardiennage",
    "garnissage",
    "gâterie",
    "gaulois",
    "geai",
    "gémissant",
    "général",
    "génératif",
    "genièvre",
    "gentiane",
    "géologue",
    "germination",
    "gibus",
    "girouette",
    "glaciaire",
    "glèbe",
    "globe-trotter",
    "glucose",
    "goinfrerie",
    "gordien",
    "goujat",
    "goûter",
    "gouvernante",
    "gracier",
    "graine",
    "$",
    "grand-angle",
    "grand-rue",
    "grassement",
    "gratuit",
    "gravure",
    "grégarisme",
    "grever",
    "grillade",
    "grincement",
    "grivèlerie",
    "gros-porteur",
    "grossissant",
    "grume",
    "guérite",
    "gueux",
    "guimbarde",
    "h",
    "habit",
    "hâbleur",
    "haler",
    "handicapé",
    "hardiesse",
    "harpie",
    "haubert",
    "haut-commissariat",
    "hébreu",
    "hémisphérique",
    "héréditairement",
    "héroïquement",
    "heure",
    "heurté",
    "hiérarchique",
    "historicité",
    "hollandais",
    "homogénéisation",
    "honnir",
    "honteusement",
    "horrible",
    "hospitaliser",
    "houspiller",
    "hululement",
    "humide",
    "hurrah",
    "hyperbole",
    "hypotendu",
    "i",
    "idéalement",
    "identité",
    "igname",
    "illisibilité",
    "îlot",
    "imbattable",
    "immangeable",
    "immixtion",
    "immunité",
    "impayable",
    "imperméabilité",
    "implication",
    "importateur",
    "imposition",
    "imprenable",
    "imprimerie",
    "impudent",
    "inaccessible",
    "inapplication",
    "incapacité",
    "inchangé",
    "inclure",
    "incommunicabilité",
    "inconnue",
    "inconvénient",
    "incroyable",
    "indécis",
    "indéniablement",
    "indication",
    "indignation",
    "indiscutable",
    "individuel",
    "industrie",
    "inepte",
    "inexplicable",
    "infantiliser",
    "infernal",
    "infirmer",
    "influer",
    "infroissable",
    "ingratitude",
    "inintelligemment",
    "injouable",
    "innocuité",
    "inopiné",
    "insalubre",
    "insensiblement",
    "insistant",
    "inspecteur",
    "instamment",
    "instinctif",
    "instruit",
    "insurmontable",
    "intelligemment",
    "intensification",
    "interclasse",
    "intérêt",
    "intérimaire",
    "internationalisation",
    "interprète",
    "interrupteur",
    "interviewer",
    "intoxiqué",
    "intrinsèquement",
    "intuitivement",
    "inventeur",
    "invincibilité",
    "iodé",
    "irréel",
    "irrétrécissable",
    "isolement",
    "ivoirien",
    "j",
    "jalousement",
    "jambonneau",
    "jaunâtre",
    "jetable",
    "jeu",
    "jeune",
    "joindre",
    "jonction",
    "jouet",
    "journal",
    "journalisme",
    "judas",
    "juillet",
    "juridique",
    "justement",
    "justificatif",
    "k",
    "kinésithérapeute",
    "l",
    "là-bas",
    "lâcheté",
    "laideron",
    "laisser-aller",
    "lamé",
    "Iancer",
    "lange",
    "lanterne",
    "largement",
    "lasagne",
    "lauréat",
    "leader",
    "légat",
    "législation",
    "lentille",
    "leste",
    "levage",
    "levrette",
    "libéralement",
    "libre-échange",
    "lichen",
    "lieu commun",
    "lignée",
    "limer",
    "lingère",
    "lis",
    "lithographier",
    "livrée",
    "location",
    "logiquement",
    "lointain",
    "longe",
    "lorsque",
    "loueur",
    "loustic",
    "lugubrement",
    "lunetterie",
    "luxembourgeois",
    "m",
    "machine-outil",
    "maestoso",
    "magma",
    "maigrement",
    "mainate",
    "maintenance",
    "maïs",
    "maître-autel",
    "majoritaire",
    "malade",
    "malchanceux",
    "malhabile",
    "malicieusement",
    "malséant",
    "mancheron",
    "mangeoire",
    "maniéré",
    "manigance",
    "manque",
    "manteau",
    "maquisard",
    "marché",
    "marcheur",
    "marguerite",
    "marivaudage",
    "marqueterie",
    "marteau-pilon",
    "masculiniser",
    "masser",
    "matador",
    "maternellement",
    "matois",
    "mauve",
    "mécanisation",
    "mécontentement",
    "médiéval",
    "mégalomane",
    "mêler",
    "même",
    "mémorial",
    "ménagerie",
    "mensonger",
    "menuet",
    "mercier",
    "merluche",
    "mesurable",
    "métallurgique",
    "méticulosité",
    "meuble",
    "meunerie",
    "micro-onde",
    "mieux-être",
    "mildiou",
    "millésimé",
    "mine",
    "miniaturisation",
    "minuit",
    "mirer",
    "miséreux",
    "mitoyen",
    "mobilité",
    "modération",
    "modiste",
    "$",
    "moire",
    "molette",
    "momie",
    "mondial",
    "monographie",
    "monstruosité",
    "monteur",
    "montreur",
    "moralement",
    "mordicus",
    "morphologique",
    "morte-saison",
    "mot-à-mot",
    "mouchard",
    "mouillette",
    "mouron",
    "moutonné",
    "moyen",
    "muet",
    "multiplicateur",
    "mûr",
    "musclé",
    "mutant",
    "mystérieusement",
    "n",
    "naïvement",
    "narval",
    "natter",
    "naturisme",
    "nazisme",
    "néanmoins",
    "nectarine",
    "négociateur",
    "néphrite",
    "nettement",
    "neutron",
    "niable",
    "nigaud",
    "noceur",
    "noirâtre",
    "no man's land",
    "non",
    "non-aligné",
    "non-prolifération",
    "norme",
    "notice",
    "nourrissant",
    "nouvelliste",
    "nuageux",
    "nullard",
    "numismate",
    "o",
    "objection",
    "obligeamment",
    "Obscurantisme",
    "observatoire",
    "obstructionniste",
    "occasionnel",
    "occurrence",
    "odalisque",
    "œil-de-bœuf",
    "off",
    "officieusement",
    "oh!",
    "oléiculteur",
    "ombré",
    "onctuosité",
    "onzièmement",
    "opérer",
    "opposant",
    "oppositionnel",
    "opulence",
    "orateur",
    "ordonnance",
    "ordure",
    "organigramme",
    "orgueil",
    "original",
    "ornithologie",
    "oscillation",
    "ôter",
    "oublier",
    "ouï-dire",
    "outrageant",
    "ouvrable",
    "ouvroir",
    "p",
    "pagination",
    "pair",
    "pakistanais",
    "paletot",
    "palpation",
    "panaméricanisme",
    "panneton",
    "pantouflard",
    "papillotant",
    "para",
    "parader",
    "parallèle",
    "paraphe",
    "parchemin",
    "pare-balles",
    "paréo",
    "parfois",
    "parjurer",
    "parleur",
    "parolier",
    "partage",
    "partance",
    "participial",
    "partiel",
    "partisan",
    "pascal",
    "passable",
    "passé",
    "$",
    "passereau",
    "passivement",
    "pâte",
    "pâteux",
    "patineur",
    "patronnesse",
    "pauvre",
    "paye",
    "P.-D.G.",
    "pécore",
    "peigner",
    "peintre",
    "pelletée",
    "penaud",
    "pendentif",
    "pénible",
    "penseur",
    "pensionné",
    "perception",
    "percussionniste",
    "perdreau",
    "perfection",
    "périlleusement",
    "périple",
    "permis",
    "perpétuel",
    "persienne",
    "personnel",
    "personnifié",
    "pertinence",
    "peser",
    "pète-sec",
    "pétitionnaire",
    "peuh!",
    "peuplement",
    "pharisien",
    "philosophie",
    "photocopier",
    "physiquement",
    "pièce",
    "pied-à-terre",
    "pierre",
    "pif!",
    "pilon",
    "pincement",
    "pipeau",
    "piquet",
    "pissaladière",
    "pitoyable",
    "placebo",
    "plagiaire",
    "plaintivement",
    "plan",
    "planchéier",
    "plante",
    "plaquer",
    "platane",
    "plèbe",
    "plénitude",
    "plie",
    "plongeur",
    "plupart",
    "plusieurs",
    "plus-value",
    "podium",
    "poignant",
    "$",
    "pointage",
    "point-virgule",
    "polaire",
    "politesse",
    "polyglotte",
    "pompe",
    "pondération",
    "populace",
    "porridge",
    "porte-cigarettes",
    "porte-serviettes",
    "porto",
    "poseur",
    "possédé",
    "postdater",
    "postposition",
    "potentialité",
    "pouffer",
    "$",
    "pourboire",
    "pourrissement",
    "pousse",
    "poussoir",
    "pratiquement",
    "précautionner",
    "précipitamment",
    "prédateur",
    "préfabriqué",
    "préjudiciable",
    "première",
    "$",
    "preneur",
    "préparatifs",
    "présage",
    "présence",
    "présentoir",
    "presqu'île",
    "pressurisation",
    "prétendre",
    "prêtresse",
    "prévisionnel",
    "primer",
    "principalement",
    "priser",
    "privilégier",
    "procéder",
    "proclitique",
    "productivité",
    "profession",
    "profond",
    "programmer",
    "proie",
    "prolixe",
    "promettre",
    "pronom",
    "prophète",
    "proposer",
    "propre-à-rien",
    "prosaïquement",
    "prostatique",
    "protester",
    "proverbe",
    "provisorat",
    "psaume",
    "puanteur",
    "puceau",
    "puisard",
    "pulluler",
    "pupitreur",
    "puritain",
    "q",
    "qualitatif",
    "quantième",
    "quartier-maître",
    "québécois",
    "quelconque",
    "quelque...que",
    "question",
    "queue-de-cheval",
    "quignon",
    "quitter",
    "quorum",
    "r",
    "rabattu",
    "raccommodeur",
    "racheter",
    "racoleur",
    "radicalement",
    "radiologie",
    "raffinerie",
    "rageur",
    "raie",
    "raisonnable",
    "rajuster",
    "ramage",
    "ramer",
    "rancard",
    "rangé",
    "rapetassage",
    "rappeler",
    "rapportage",
    "rapprovisionner",
    "rascasse",
    "ratage",
    "rationaliser",
    "raturage",
    "raviser",
    "rayonnant",
    "réactionnaire",
    "réaliste",
    "rebiquer",
    "recalculer",
    "réceptivité",
    "recharge",
    "rechuter",
    "reclassement",
    "recommencement",
    "reconnaissant",
    "record",
    "recréation",
    "rectifiable",
    "reculer",
    "rédemption",
    "redouter",
    "rééditer",
    "référence",
    "réflexion",
    "refrènement",
    "réfutable",
    "regarnir",
    "régionalisation",
    "réglementaire",
    "regretter",
    "réhabiliter",
    "réinvestir",
    "réjouissance",
    "relationnel",
    "relief",
    "religiosité",
    "remarquer",
    "remédier",
    "remeubler",
    "remontoir",
    "remplacer",
    "rémunérateur",
    "rencontrer",
    "rendu",
    "renforcé",
    "renommée",
    "rénovateur",
    "renversant",
    "réoccupation",
    "réparation",
    "repeigner",
    "répertorier",
    "repleuvoir",
    "réponse",
    "reposé",
    "représailles",
    "représentativité",
    "repriser",
    "reptile",
    "requête",
    "réservé",
    "résident",
    "résolu",
    "respectabilité",
    "responsable",
    "resserre",
    "ressusciter",
    "restituer",
    "résulter",
    "retardataire",
    "rétention",
    "retombées",
    "retouche",
    "retracer",
    "retraitement",
    "rétrograde",
    "réunionnais",
    "rêvasser",
    "revenant",
    "revente",
    "réverbère",
    "reveur",
    "révoltant",
    "revue",
    "ribambelle",
    "ridelle",
    "riesling",
    "rigoureusement",
    "riposter",
    "risque-tout",
    "rivière",
    "rocher",
    "roitelet",
    "romancier",
    "ronchonneur",
    "ronfleur",
    "roseau",
    "rouan",
    "rouget",
    "rouler",
    "roulotte",
    "router",
    "ruade",
    "ruée",
    "ruisselant",
    "rusticité",
    "s",
    "saccade",
    "sacrément",
    "sagaie",
    "saindoux",
    "saisissant",
    "salamalecs",
    "salinité",
    "saltimbanque",
    "sanctionner",
    "sanglot",
    "santon",
    "sarment",
    "satisfait",
    "saumon",
    "sauterelle",
    "sauvetage",
    "savoir-faire",
    "savoureusement",
    "scarlatine",
    "schématique",
    "science-fiction",
    "scoliose",
    "sculpté",
    "sécant",
    "secondaire",
    "secrétairerie",
    "sectaire",
    "sédatif",
    "seigneurial",
    "selle",
    "semblablement",
    "semi-",
    "sénégalais",
    "sensibiliser",
    "senteur",
    "seoir",
    "sépia",
    "séraphin",
    "serin",
    "serrage",
    "sérum",
    "serviette",
    "serviteur",
    "sève",
    "sextant",
    "siamois",
    "sic",
    "sifflement",
    "signalétique",
    "silence",
    "simonie",
    "simulacre",
    "singulièrement",
    "sirène",
    "sixième",
    "sobriquet",
    "socioculturel",
    "soigner",
    "soixantaine",
    "solennité",
    "solliciteur",
    "sommeil",
    "sonar",
    "sonnerie",
    "sort",
    "$",
    "S.O.S",
    "soudage",
    "soufflerie",
    "souhaitable",
    "soulier",
    "soupçonneusement",
    "sourcier",
    "sournois",
    "sous-diaconat",
    "sous-peuplement",
    "soutenu",
    "souvenir",
    "spatialement",
    "spectaculaire",
    "spiritisme",
    "sportif",
    "stalactite",
    "station-service",
    "stéréotypé",
    "stockage",
    "stratosphère",
    "stuc",
    "styliste",
    "sublimer",
    "substantiel",
    "subversion",
    "succursale",
    "sueur",
    "suffrage",
    "suivant",
    "sujet",
    "superbement",
    "superposition",
    "supplicié",
    "suppôt",
    "sûr",
    "surarmement",
    "surévaluation",
    "surmonter",
    "surprise",
    "surveiller",
    "susnommé",
    "suturer",
    "symétrique",
    "syndic",
    "syphilitique",
    "t",
    "tableautin",
    "tacite",
    "tailleur",
    "tambourin",
    "tangage",
    "tante",
    "tapeur",
    "tarder",
    "tas",
    "taurillon",
    "teck",
    "télé",
    "téléski",
    "tempérance",
    "tenable",
    "tenace",
    "tendrement",
    "$",
    "tennis",
    "tente",
    "terminaison",
    "termite",
    "terrasse",
    "terreau",
    "territoire",
    "tête",
    "tête-à-queue",
    "texture",
    "théorème",
    "thésauriseur",
    "tien",
    "timbre-poste",
    "tiraillement",
    "$",
    "tiret",
    "titillation",
    "toc",
    "tôlée",
    "$",
    "tombereau",
    "tondu",
    "tonsuré",
    "tordu",
    "torticolis",
    "torve",
    "touche-à-tout",
    "touiller",
    "tourbe",
    "tourmentant",
    "$",
    "tournesol",
    "$",
    "tout-à-l'égout",
    "toxicomanie",
    "traditionalisme",
    "tragiquement",
    "traîne",
    "traitable",
    "traîtreusement",
    "tranquille",
    "transférer",
    "transitaire",
    "transpiration",
    "transversalement",
    "travailler",
    "travers",
    "traviole",
    "tremblote",
    "trépied",
    "triage",
    "tricorne",
    "trio",
    "tripotée",
    "trois-mâts",
    "trop",
    "troubadour",
    "trousseau",
    "trublion",
    "tubercule",
    "tunisien",
    "tympan",
    "u",
    "uniformément",
    "universalité",
    "usagé",
    "usurier",
    "v",
    "vachement",
    "vagissant",
    "vaille que vaille",
    "valablement",
    "valeureusement",
    "valorisant",
    "vanillé",
    "vaporeusement",
    "varier",
    "vasque",
    "vectoriel",
    "veillée",
    "velléité",
    "vendredi",
    "venimeux",
    "vente",
    "ventriculaire",
    "verbeux",
    "vérifier",
    "vermine",
    "verrue",
    "versifier",
    "vertueusement",
    "vétérinaire",
    "viatique",
    "vicinal",
    "vidéo",
    "vieillard",
    "vieillissant",
    "vif-argent",
    "vigueur",
    "ville-dortoir",
    "violemment",
    "virago",
    "vis",
    "visible",
    "visqueux",
    "viticulteur",
    "vivarium",
    "vivrière",
    "vogue",
    "voilà",
    "voire",
    "voisin",
    "volage",
    "voler",
    "volontiers",
    "volute",
    "voulu",
    "vouvoiement",
    "vraiment",
    "vulcanologie",
    "w",
    "x",
    "y",
    "z",
    "zona",         
];



/* =========================
   Larousse Unified Engine - stable build
   ========================= */

(() => {
  'use strict';

  const GLOBAL_ERROR_PREFIX = '[Larousse V19]';
  function reportGlobalError(message) {
    try {
      const el = document.getElementById('status');
      if (el) { el.textContent = message || '页面运行出现异常'; el.dataset.tone = 'error'; }
    } catch (_) {}
    try { console.error(GLOBAL_ERROR_PREFIX, message); } catch (_) {}
  }

  const zeroPad = (num, places) => String(num).padStart(places, '0');

  const DEFAULT_WIKI_API = 'https://fr.wiktionary.org/w/api.php';
  const DEFAULT_TATOEBA_API = 'https://api.tatoeba.org/v1/sentences';
  const LAROUSSE_DESKTOP = 'https://langenscheidt.s3.us-east-1.amazonaws.com/larousse/larousse-';
  const LAROUSSE_MOBILE = 'https://langenscheidt.s3.us-east-1.amazonaws.com/larousse/m-larousse-';
  const CACHE_PREFIX = 'larousse-unified:';
  const KOKORO_VOICE = 'ff_siwis';
  const APP_BUILD = 'stable-local-tts';

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

  const hasSourceSwitcher = !!$('.source-btn');
  const savedSource = localStorage.getItem('dict.source');
  const initialSource = savedSource === 'larousse' || savedSource === 'text'
    ? savedSource
    : (hasSourceSwitcher ? 'text' : 'larousse');

  const state = {
    source: initialSource,
    pageIndex: 0,
    lastWord: localStorage.getItem('dict.lastWord') || '',
    wikiApi: localStorage.getItem('dict.wikiApi') || DEFAULT_WIKI_API,
    tatoebaApi: localStorage.getItem('dict.tatoebaApi') || DEFAULT_TATOEBA_API,
    requestId: 0,
    controller: null,
    currentWord: ''
  };

  const normalizedWords = words.map(cleanWord);

  let currentAudio = null;
  let currentAudioUrl = '';
  let speakingTarget = null;
  let speechToken = 0;

  function cleanWord(value) {
    return String(value || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[’']/g, '')
      .replace(/[.\-!]/g, '')
      .toLowerCase()
      .trim()
      .replace(/^s'|^se /, '')
      .replace(/\s+/g, '');
  }

  function lookupWord(value) {
    return String(value || '').trim().replace(/\s+/g, ' ');
  }

  function cleanText(value) {
    return String(value || '')
      .replace(/\u00a0/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function escapeHtml(value) {
    return String(value || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function cleanTranslation(value) {
    let text = cleanText(value);
    if (!text) return '';

    text = text
      .replace(/^(?:\[?\s*)(?:zh|zho|chi|cmn|zh-hans|zh-hant|yue)(?:[-_ ](?:cn|hans|hant))?(?:\s*\]?)[\s]*[:：、,，;；\-–—|]?[\s]*/i, '')
      .replace(/^(?:\((?:zh|zho|chi|cmn|zh-hans|zh-hant|yue)\)|【(?:zh|zho|chi|cmn|zh-hans|zh-hant|yue)】)[\s]*[:：、,，;；\-–—|]?[\s]*/i, '')
      .replace(/^(?:中文|汉语|普通话)[\s]*[:：、,，;；\-–—|]?[\s]*/i, '')
      .replace(/^(?:zh|zho|chi|cmn|zh-hans|zh-hant|yue)\s*$/i, '');

    return cleanText(text);
  }

  function unique(values) {
    const seen = new Set();
    const out = [];
    for (const value of values || []) {
      const v = cleanText(value);
      if (!v || seen.has(v)) continue;
      seen.add(v);
      out.push(v);
    }
    return out;
  }

  function stripWikiMarkup(value) {
    let text = String(value || '');
    text = text.replace(/<!--.*?-->/gs, '');
    text = text.replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, '$2');
    text = text.replace(/\[\[([^\]]+)\]\]/g, '$1');
    text = text.replace(/\[https?:\/\/[^\s\]]+\s+([^\]]+)\]/g, '$1');
    text = text.replace(/\[https?:\/\/[^\s\]]+\]/g, '');
    text = text.replace(/'{2,5}/g, '');
    text = text.replace(/<[^>]*>/g, '');
    text = text.replace(/&nbsp;/gi, ' ');
    text = text.replace(/&amp;/gi, '&');
    return cleanText(text);
  }

  function splitTemplateParts(body) {
    const parts = [];
    let current = '';
    let depth = 0;
    for (let i = 0; i < body.length; i += 1) {
      const pair = body.slice(i, i + 2);
      if (pair === '{{') {
        depth += 1;
        current += pair;
        i += 1;
        continue;
      }
      if (pair === '}}' && depth > 0) {
        depth -= 1;
        current += pair;
        i += 1;
        continue;
      }
      if (body[i] === '|' && depth === 0) {
        parts.push(current.trim());
        current = '';
      } else {
        current += body[i];
      }
    }
    parts.push(current.trim());
    return parts;
  }

  function parseTemplate(template) {
    const inner = template.slice(2, -2);
    const parts = splitTemplateParts(inner);
    const name = cleanText(parts.shift() || '').toLowerCase();
    const args = {};
    let positional = 1;
    for (const raw of parts) {
      const eq = raw.indexOf('=');
      if (eq > -1) {
        args[raw.slice(0, eq).trim()] = raw.slice(eq + 1).trim();
      } else {
        args[String(positional)] = raw;
        positional += 1;
      }
    }
    return { name, args };
  }

  function findTemplates(text) {
    const result = [];
    let depth = 0;
    let start = -1;

    for (let i = 0; i < text.length - 1; i += 1) {
      const pair = text.slice(i, i + 2);
      if (pair === '{{') {
        if (depth === 0) start = i;
        depth += 1;
        i += 1;
      } else if (pair === '}}' && depth > 0) {
        depth -= 1;
        i += 1;
        if (depth === 0 && start >= 0) {
          result.push(text.slice(start, i + 1));
          start = -1;
        }
      }
    }
    return result;
  }

  function isChineseCode(code) {
    return ['zh', 'cmn', 'zho', 'chi', 'zh-hans', 'zh-hant', 'yue'].includes(cleanText(code).toLowerCase());
  }

  function extractTemplateTerm(parsed) {
    return parsed.args.dif || parsed.args['2'] || parsed.args.term || parsed.args['1'] || parsed.args['3'] || '';
  }

  function extractTranslationsFromWikitext(section) {
    const result = [];
    const templates = findTemplates(section);

    for (const templateText of templates) {
      const t = parseTemplate(templateText);
      if (!['trad', 'trad-', 'trad+', 't', 'zh-trad', 'zh-trad-'].includes(t.name)) continue;
      const lang = t.args['1'] || t.args.lang || t.args.code || '';
      if (!isChineseCode(lang)) continue;
      const term = cleanTranslation(stripWikiMarkup(extractTemplateTerm(t)));
      if (term) result.push(term);
    }

    return unique(result).slice(0, 24);
  }

  function parseFrenchSection(wikitext) {
    const text = String(wikitext || '').replace(/\r\n?/g, '\n');
    const headingMatches = [...text.matchAll(/^==+\s*(?:\{\{\s*(?:langue|lang)\s*\|\s*fr\s*\}\}|français|francais)\s*==+\s*$/gim)];
    if (!headingMatches.length) return text;

    const start = headingMatches[0].index + headingMatches[0][0].length;
    const rest = text.slice(start);
    const next = rest.search(/^==+\s+/m);
    return next >= 0 ? rest.slice(0, next) : rest;
  }

  function posFromHeading(heading) {
    const s = stripWikiMarkup(heading).toLowerCase();
    const mapping = [
      [/nom commun|nom\s+masculin|nom\s+féminin/, 'Nom'],
      [/nom propre/, 'Nom propre'],
      [/verbe/, 'Verbe'],
      [/adjectif/, 'Adjectif'],
      [/adverbe/, 'Adverbe'],
      [/pronom/, 'Pronom'],
      [/préposition|preposition/, 'Préposition'],
      [/conjonction/, 'Conjonction'],
      [/interjection/, 'Interjection'],
      [/article/, 'Article'],
      [/déterminant|determinant/, 'Déterminant'],
      [/locution/, 'Locution'],
      [/participe/, 'Participe']
    ];
    for (const [rx, label] of mapping) {
      if (rx.test(s)) return label;
    }
    return '';
  }

  function extractDefinitions(section) {
    const lines = section.split('\n');
    const defs = [];
    let currentPos = '';
    let translationArea = false;

    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (!line) continue;

      if (/^===+/.test(line)) {
        currentPos = posFromHeading(line);
        translationArea = /-trad-/.test(line.toLowerCase()) || /traduction/i.test(line);
        continue;
      }
      if (/^==+/.test(line)) break;
      if (translationArea || !/^#/.test(line)) continue;

      const lineNoTemplate = line.replace(/^#+\s*/, '').replace(/^[:*]+\s*/, '');
      if (!lineNoTemplate || /^\{\{/.test(lineNoTemplate)) continue;

      const cleaned = stripWikiMarkup(lineNoTemplate)
        .replace(/\{\{[^{}]+\}\}/g, '')
        .replace(/\s*;\s*$/, '')
        .trim();

      if (cleaned.length >= 2 && cleaned.length <= 600) {
        defs.push({ pos: currentPos || 'Définition', text: cleaned });
      }
    }

    return defs.slice(0, 40);
  }

  function extractPhoneticFromWikitext(wikitext) {
    const candidates = [];
    for (const templateText of findTemplates(wikitext)) {
      const t = parseTemplate(templateText);
      if (!['pron', 'prononciation', 'phon'].includes(t.name)) continue;
      const val = t.args['1'] || t.args['2'] || t.args.valeur || '';
      if (val) candidates.push(stripWikiMarkup(val));
    }
    return unique(candidates).find(v => /[\/\[\]]/.test(v) || /[ɑɛɔœəʃʒŋɲ̃ː]/.test(v)) || candidates[0] || '';
  }

  function extractPhoneticFromHtml(html) {
    const doc = new DOMParser().parseFromString(html || '', 'text/html');
    const nodes = [...doc.querySelectorAll('.API, .IPA, .api-parsed, span[title*="prononciation" i]')];
    const vals = nodes.map(n => cleanText(n.textContent)).filter(Boolean);
    return unique(vals).find(v => /[\/\[\]]/.test(v) || /[ɑɛɔœəʃʒŋɲ̃ː]/.test(v)) || '';
  }

  function extractChineseFromHtml(html) {
    const doc = new DOMParser().parseFromString(html || '', 'text/html');
    const found = [];
    let inTranslation = false;

    for (const el of [...doc.querySelectorAll('h3, h4, li, dd, p, div')]) {
      const text = cleanText(el.textContent);
      if (!text) continue;

      if (/^traductions?$/i.test(text) || /^translations?$/i.test(text)) {
        inTranslation = true;
        continue;
      }

      if (inTranslation && /^h[234]$/i.test(el.tagName) && !/traductions?|translations?/i.test(text)) {
        inTranslation = false;
        continue;
      }

      if (!inTranslation) continue;

      const langLabel = el.querySelector('.titre-langue, .langue, .language')?.textContent || '';
      if (!/chinois|mandarin|中文/i.test(`${langLabel} ${text}`)) continue;

      for (const link of el.querySelectorAll('a')) {
        const candidate = cleanTranslation(link.textContent);
        if (candidate && !/chinois|mandarin|中文/i.test(candidate)) found.push(candidate);
      }
    }

    return unique(found).slice(0, 24);
  }

  function parseWikiResponse(payload, word) {
    const html = payload?.parse?.text || '';
    const wikitext = payload?.parse?.wikitext || '';
    const french = parseFrenchSection(wikitext);

    let translations = extractTranslationsFromWikitext(french);
    const htmlTranslations = extractChineseFromHtml(html);
    translations = unique([...translations, ...htmlTranslations]);

    let defs = extractDefinitions(french);
    if (!defs.length && html) {
      const doc = new DOMParser().parseFromString(html, 'text/html');
      defs = unique(
        [...doc.querySelectorAll('ol > li, .sens, .definition')]
          .map(x => stripWikiMarkup(x.textContent))
          .filter(x => x.length > 1 && x.length < 600)
      ).slice(0, 40).map(text => ({ pos: 'Définition', text }));
    }

    return {
      word,
      phonetic: extractPhoneticFromWikitext(french) || extractPhoneticFromHtml(html),
      defs,
      translations,
      examples: [],
      wikiUrl: `https://fr.wiktionary.org/wiki/${encodeURIComponent(word)}`
    };
  }

  async function fetchJson(url, options = {}) {
    const timeoutMs = Number.isFinite(options.timeoutMs) ? options.timeoutMs : 15000;
    const externalSignal = options.signal || null;
    const controller = new AbortController();
    let timer = null;

    const forwardAbort = () => { try { controller.abort(); } catch (_) {} };
    if (externalSignal) {
      if (externalSignal.aborted) forwardAbort();
      else externalSignal.addEventListener('abort', forwardAbort, { once: true });
    }

    timer = setTimeout(() => { try { controller.abort(); } catch (_) {} }, timeoutMs);

    try {
      const res = await fetch(url, {
        ...options,
        signal: controller.signal,
        timeoutMs: undefined,
        headers: { Accept: 'application/json', ...(options.headers || {}) },
        credentials: 'omit',
        cache: 'no-store'
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } catch (err) {
      if (controller.signal.aborted) {
        if (externalSignal?.aborted) throw new DOMException('Aborted', 'AbortError');
        throw new Error('网络请求超时');
      }
      throw err;
    } finally {
      if (timer) clearTimeout(timer);
      if (externalSignal) { try { externalSignal.removeEventListener('abort', forwardAbort); } catch (_) {} }
    }
  }

  async function fetchWiki(word, signal) {
    const url = new URL(state.wikiApi || DEFAULT_WIKI_API);
    url.searchParams.set('action', 'parse');
    url.searchParams.set('page', word);
    url.searchParams.set('prop', 'text|wikitext');
    url.searchParams.set('format', 'json');
    url.searchParams.set('formatversion', '2');
    url.searchParams.set('redirects', '1');
    url.searchParams.set('origin', '*');

    const payload = await fetchJson(url.toString(), { signal });
    if (payload?.error) throw new Error(payload.error.info || 'Wiktionnaire 查询失败');
    if (!payload?.parse) throw new Error('没有找到词条');
    return parseWikiResponse(payload, word);
  }

  async function fetchTatoeba(word, signal) {
    const url = new URL(state.tatoebaApi || DEFAULT_TATOEBA_API);
    url.searchParams.set('lang', 'fra');
    url.searchParams.set('q', word);
    url.searchParams.set('sort', 'relevance');
    url.searchParams.set('limit', '8');
    url.searchParams.set('showtrans:lang', 'cmn');
    url.searchParams.set('trans:lang', 'cmn');
    url.searchParams.set('trans:is_direct', 'yes');

    const payload = await fetchJson(url.toString(), { signal });
    const rows = Array.isArray(payload?.data) ? payload.data : [];
    const out = [];

    for (const row of rows) {
      const fr = cleanText(row?.text);
      const translations = Array.isArray(row?.translations) ? row.translations.flat(Infinity) : [];
      const zh = cleanTranslation(
        translations.find(x => isChineseCode(x?.lang))?.text || ''
      );
      if (fr && zh) out.push({ fr, zh });
    }

    const seen = new Set();
    return out.filter(item => {
      const key = `${item.fr}\n${item.zh}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    }).slice(0, 5);
  }

  function cacheKey(word) {
    return CACHE_PREFIX + encodeURIComponent(cleanWord(word));
  }

  function readCache(word) {
    try {
      const raw = localStorage.getItem(cacheKey(word));
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed?.data) return null;
      const data = parsed.data;
      if (Array.isArray(data.translations)) {
        data.translations = unique(data.translations.map(cleanTranslation));
      }
      if (Array.isArray(data.examples)) {
        data.examples = data.examples.filter(Boolean).map(x => ({
          fr: cleanText(x.fr),
          zh: cleanTranslation(x.zh)
        }));
      }
      return data;
    } catch (_) {
      return null;
    }
  }

  function writeCache(word, data) {
    try {
      localStorage.setItem(cacheKey(word), JSON.stringify({ time: Date.now(), data }));
    } catch (_) {
      // 缓存空间不足时不影响正常查词
    }
  }

  function invalidatePendingRequest() {
    state.requestId += 1;
    if (state.controller) {
      try { state.controller.abort(); } catch (_) {}
      state.controller = null;
    }
  }

  function setStatus(text, tone = '') {
    const el = $('#status');
    if (el) {
      el.textContent = text || '';
      el.dataset.tone = tone;
    }
  }

  function setSearchBusy(busy) {
    const row = $('.search-row');
    if (row) row.classList.toggle('searching', !!busy);
  }

  function getContentElement() {
    return $('#content') || $('#page');
  }

  function renderHtml(html) {
    const target = getContentElement();
    if (!target) return;
    target.innerHTML = html;
  }

  function renderEmpty(text) {
    renderHtml(`<div class="empty">${escapeHtml(text)}</div>`);
  }

  function speakButton(text) {
    return `<button type="button" class="speak-btn" data-speak="${escapeHtml(text)}" aria-label="朗读">` +
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4zm11.5 3a3.5 3.5 0 0 0-1.6-2.93v5.86A3.5 3.5 0 0 0 15.5 12zm0-8.07v2.06A6.5 6.5 0 0 1 20 12a6.5 6.5 0 0 1-4.5 6.01v2.06A8.5 8.5 0 0 0 22 12a8.5 8.5 0 0 0-6.5-8.07z"/></svg>' +
      '</button>';
  }

  function renderTextEntry(data) {
    const translations = unique((data?.translations || []).map(cleanTranslation));
    const defs = Array.isArray(data?.defs) ? data.defs : [];
    const examples = Array.isArray(data?.examples) ? data.examples : [];

    let html = '<article class="text-entry">';
    html += '<header class="entry-header">';
    html += '<div class="entry-word-line">';
    html += '<div>'; 
    html += `<div class="entry-word">${escapeHtml(data?.word || state.currentWord || '')}</div>`;
    if (data?.phonetic) html += `<div class="entry-phonetic">${escapeHtml(data.phonetic)}</div>`;
    html += '<div class="entry-source">Wiktionnaire · 法语文本词典</div>';
    html += '</div>';
    html += speakButton(data?.word || state.currentWord || '');
    html += '</div>';
    html += '</header>';

    if (defs.length) {
      html += '<section class="entry-section"><div class="section-title">释义<span>DEFINITIONS</span></div>';
      for (const def of defs) {
        html += `<div class="definition-item"><span class="pos">${escapeHtml(def?.pos || '词义')}</span><span>${escapeHtml(def?.text || '')}</span></div>`;
      }
      html += '</section>';
    }

    if (translations.length) {
      html += '<section class="entry-section"><div class="section-title">中文释义<span>CHINESE</span></div><div class="translation-grid">';
      translations.forEach((item, i) => {
        html += `<span class="translation-chip">${i + 1}. ${escapeHtml(item)}</span>`;
      });
      html += '</div></section>';
    }

    if (examples.length) {
      html += '<section class="entry-section"><div class="section-title">例句<span>EXAMPLES</span></div>';
      for (const ex of examples) {
        if (!ex?.fr) continue;
        html += '<div class="example-item"><div class="example-line">';
        html += `<div class="example-fr">${escapeHtml(ex.fr)}</div>`;
        html += speakButton(ex.fr).replace('class="speak-btn"', 'class="speak-btn speak-btn-small"');
        html += '</div>';
        if (ex.zh) html += `<div class="example-zh">${escapeHtml(ex.zh)}</div>`;
        html += '</div>';
      }
      html += '</section>';
    }

    html += '<div class="entry-foot">';
    if (data?.wikiUrl) {
      html += `<a href="${escapeHtml(data.wikiUrl)}" target="_blank" rel="noopener noreferrer">查看 Wiktionnaire 原词条 ↗</a>`;
    }
    html += '</div></article>';
    renderHtml(html);
  }

  function isMobileLayout() {
    return window.matchMedia('(max-width: 768px)').matches;
  }

  function getLaroussePrefix() {
    return isMobileLayout() ? LAROUSSE_MOBILE : LAROUSSE_DESKTOP;
  }

  function renderLarousse() {
    const target = getContentElement();
    if (!target) return;

    const page = Math.max(0, Math.min(state.pageIndex, Math.max(0, normalizedWords.length - 1)));
    state.pageIndex = page;
    const src = `${getLaroussePrefix()}${zeroPad(page + 1, 4)}.png`;
    target.innerHTML = `<div class="larousse-view"><img class="larousse-image" src="${src}" alt="Larousse page ${page + 1}" loading="eager"><div class="image-error" hidden>原典图片加载失败，请稍后重试。</div></div>`;

    const img = target.querySelector('.larousse-image');
    const errorBox = target.querySelector('.image-error');
    img?.addEventListener('error', () => {
      if (img) img.hidden = true;
      if (errorBox) errorBox.hidden = false;
    }, { once: true });

    const pageNum = $('#page_num');
    const pager = $('#pager');
    if (pageNum) pageNum.textContent = `${page + 1}`;
    pager?.classList.toggle('show', true);
  }

  function findLarousseIndex(word) {
    let i = 0;
    while (i < normalizedWords.length && (normalizedWords[i] === '$' || normalizedWords[i] <= cleanWord(word))) i += 1;
    if (i > 0) i -= 1;
    while (i >= 0 && normalizedWords[i] === '$') i -= 1;
    return Math.max(0, i);
  }

  function updateSourceButtons() {
    $$('.source-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.source === state.source);
      btn.setAttribute('aria-selected', btn.dataset.source === state.source ? 'true' : 'false');
    });

    const textBtn = $('#setText');
    const larousseBtn = $('#setLarousse');
    if (textBtn) textBtn.classList.toggle('active', state.source === 'text');
    if (larousseBtn) larousseBtn.classList.toggle('active', state.source === 'larousse');
  }

  async function loadText(word, requestId, signal) {
    const cached = readCache(word);
    if (cached) {
      if (requestId !== state.requestId || state.source !== 'text') return;
      renderTextEntry(cached);
      setStatus(`法汉文本 · ${cached.word}`, 'ok');
      return;
    }

    const wiki = await fetchWiki(word, signal);
    if (requestId !== state.requestId || state.source !== 'text') return;

    try {
      wiki.examples = await fetchTatoeba(word, signal);
    } catch (_) {
      wiki.examples = [];
    }

    writeCache(word, wiki);

    if (requestId !== state.requestId || state.source !== 'text') return;
    renderTextEntry(wiki);
    setStatus(`法汉文本 · ${wiki.word}`, 'ok');
  }

  async function search() {
    const input = $('#word');
    if (!input) return;

    const raw = lookupWord(input.value);
    if (!raw) {
      renderEmpty('请输入法语单词');
      return;
    }

    state.lastWord = raw;
    state.currentWord = raw;
    localStorage.setItem('dict.lastWord', raw);

    invalidatePendingRequest();
    stopSpeech();
    setSearchBusy(true);
    setStatus('正在查询…', 'loading');

    const requestId = state.requestId;
    const controller = new AbortController();
    state.controller = controller;

    try {
      if (state.source === 'larousse') {
        state.pageIndex = findLarousseIndex(raw);
        renderLarousse();
        setStatus(`Larousse 原典 · 第 ${state.pageIndex + 1} 页`, 'ok');
      } else {
        await loadText(raw, requestId, controller.signal);
      }
    } catch (err) {
      if (requestId !== state.requestId) return;
      if (err?.name === 'AbortError') return;
      renderEmpty(`法汉文本查询失败：${err?.message || '未知错误'}${state.source === 'text' ? '。可切换到 Larousse 原典查看。' : ''}`);
      setStatus(err?.message || '查询失败', 'warn');
    } finally {
      if (requestId === state.requestId) {
        state.controller = null;
        setSearchBusy(false);
      }
    }
  }

  function switchSource(source, performSearch = false) {
    if (!['text', 'larousse'].includes(source)) return;
    if (state.source === source && !performSearch) {
      updateSourceButtons();
      return;
    }

    invalidatePendingRequest();
    stopSpeech();
    state.source = source;
    localStorage.setItem('dict.source', source);
    updateSourceButtons();

    const pageNum = $('#page_num');
    const pager = $('#pager');
    if (pageNum) pageNum.style.display = source === 'larousse' ? 'inline-flex' : 'none';
    pager?.classList.toggle('show', source === 'larousse');

    const current = lookupWord($('#word')?.value || state.lastWord || '');
    if (performSearch && current) search();
  }

  /* =========================
     TTS - 统一法语入口
     ========================= */

  function setSpeakButtonState(target, active) {
    if (!target) return;
    target.classList.toggle('is-speaking', !!active);
    target.setAttribute('aria-label', active ? '停止朗读' : '朗读');
  }

  function setLocalTtsStatus(message, status = 'ready') {
    const el = $('#localTtsStatus');
    if (el) {
      el.textContent = message;
      el.dataset.state = status;
    }
  }

  function stopSpeech() {
    speechToken += 1;

    if (currentAudio) {
      try { currentAudio.pause(); } catch (_) {}
      try { currentAudio.currentTime = 0; } catch (_) {}
      currentAudio = null;
    }

    if (currentAudioUrl) {
      try { URL.revokeObjectURL(currentAudioUrl); } catch (_) {}
      currentAudioUrl = '';
    }

    if (window.speechSynthesis && typeof window.speechSynthesis.cancel === 'function') {
      try { window.speechSynthesis.cancel(); } catch (_) {}
    }

    if (speakingTarget) {
      setSpeakButtonState(speakingTarget, false);
      speakingTarget = null;
    }
  }

  function kokoroNativeAvailable() {
    return !!(
      window.KokoroNative &&
      typeof window.KokoroNative.synthesize === 'function'
    );
  }

  let webFrenchVoice = null;

  function findFrenchWebVoice() {
    if (!('speechSynthesis' in window) || !window.speechSynthesis) return null;
    const voices = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
    return voices.find(v => v && /^fr-FR$/i.test(v.lang))
      || voices.find(v => v && /^fr[-_]/i.test(v.lang))
      || null;
  }

  function refreshWebFrenchVoice() {
    webFrenchVoice = findFrenchWebVoice();
    return webFrenchVoice;
  }

  function speakWithBrowserFrench(text, target = null) {
    if (!('speechSynthesis' in window) || typeof window.SpeechSynthesisUtterance !== 'function') {
      throw new Error('当前环境没有可用的法语语音引擎');
    }

    const synth = window.speechSynthesis;
    const voice = webFrenchVoice || refreshWebFrenchVoice();
    if (!voice) {
      throw new Error('当前设备没有可用的法语语音，请先安装法语语音包');
    }

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'fr-FR';
    utterance.voice = voice;
    utterance.rate = 0.92;
    utterance.pitch = 1.0;

    const token = speechToken;
    setLocalTtsStatus(`设备法语语音 · ${voice.name || voice.lang} · 播放中`, 'playing');
    utterance.onend = () => {
      if (token === speechToken && speakingTarget === target) {
        setSpeakButtonState(target, false);
        speakingTarget = null;
        setLocalTtsStatus(`设备法语语音 · ${voice.name || voice.lang} · 已就绪`, 'ready');
      }
    };
    utterance.onerror = event => {
      if (token === speechToken && speakingTarget === target) {
        setSpeakButtonState(target, false);
        speakingTarget = null;
      }
      setLocalTtsStatus(`设备法语语音失败：${event?.error || '未知错误'}`, 'error');
    };
    synth.cancel();
    synth.speak(utterance);
  }

  async function synthesizeWithKokoro(text) {
    if (!kokoroNativeAvailable()) {
      throw new Error('当前网页未连接 Android KokoroNative；Web 版不会自动切换到其他 TTS。');
    }

    const result = await window.KokoroNative.synthesize(String(text), KOKORO_VOICE);
    if (!result) throw new Error('Kokoro 未返回音频');

    if (typeof result === 'string') return result;
    if (result.dataUrl) return result.dataUrl;
    if (result.base64) return `data:${result.mime || 'audio/wav'};base64,${result.base64}`;
    if (result.url) return result.url;

    throw new Error('Kokoro 返回格式无法识别');
  }

  async function speakFrench(text, target = null) {
    const value = cleanText(text);
    if (!value) return;

    stopSpeech();
    if (target) {
      speakingTarget = target;
      setSpeakButtonState(target, true);
    }

    if (!kokoroNativeAvailable()) {
      try {
        speakWithBrowserFrench(value, target);
        return;
      } catch (err) {
        if (speakingTarget === target) {
          setSpeakButtonState(target, false);
          speakingTarget = null;
        }
        setLocalTtsStatus(`法语朗读失败：${err?.message || '未知错误'}`, 'error');
        setStatus(`法语朗读失败：${err?.message || '未知错误'}`, 'warn');
        return;
      }
    }

    setLocalTtsStatus(`Kokoro · ${KOKORO_VOICE} · 合成中…`, 'loading');
    const token = speechToken;
    try {
      const dataUrl = await synthesizeWithKokoro(value);
      if (token !== speechToken) return;

      const audio = new Audio(dataUrl);
      currentAudio = audio;
      currentAudioUrl = dataUrl.startsWith('blob:') ? dataUrl : '';

      audio.addEventListener('ended', () => {
        if (speakingTarget === target) {
          setSpeakButtonState(target, false);
          speakingTarget = null;
        }
        currentAudio = null;
        setLocalTtsStatus(`Kokoro · ${KOKORO_VOICE} · 已就绪`, 'ready');
      }, { once: true });

      audio.addEventListener('error', () => {
        if (speakingTarget === target) {
          setSpeakButtonState(target, false);
          speakingTarget = null;
        }
        currentAudio = null;
        setLocalTtsStatus('Kokoro 音频播放失败', 'error');
      }, { once: true });

      await audio.play();
      setLocalTtsStatus(`Kokoro · ${KOKORO_VOICE} · 播放中`, 'playing');
    } catch (err) {
      if (speakingTarget === target) {
        setSpeakButtonState(target, false);
        speakingTarget = null;
      }
      setLocalTtsStatus(`Kokoro 失败：${err?.message || '未知错误'}`, 'error');
      setStatus(`法语朗读失败：${err?.message || '未知错误'}`, 'warn');
      console.error('[Kokoro TTS]', err);
    }
  }

  function refreshTtsStatus() {
    if (kokoroNativeAvailable()) {
      setLocalTtsStatus(`Kokoro · ${KOKORO_VOICE} · 已连接`, 'ready');
      return;
    }
    const voice = refreshWebFrenchVoice();
    if (voice) {
      setLocalTtsStatus(`设备法语语音 · ${voice.name || voice.lang} · 已就绪`, 'ready');
    } else {
      setLocalTtsStatus('本地法语语音未安装；Android App 请提供 KokoroNative', 'error');
    }
  }

  function bindOptionalSettings() {
    const settingsBtn = $('#settingsBtn');
    const overlay = $('#overlay');
    const closeSettings = $('#closeSettings');

    const openSettings = () => {
      if (overlay) { overlay.classList.add('show'); overlay.setAttribute('aria-hidden', 'false'); }
      document.body.classList.add('settings-open');
    };

    const close = () => {
      if (overlay) { overlay.classList.remove('show'); overlay.setAttribute('aria-hidden', 'true'); }
      document.body.classList.remove('settings-open');
    };

    settingsBtn?.addEventListener('click', openSettings);
    closeSettings?.addEventListener('click', () => {
      const wiki = $('#apiInput')?.value?.trim() || '';
      const tatoeba = $('#tatoebaInput')?.value?.trim() || '';

      state.wikiApi = /^https:\/\//i.test(wiki) ? wiki : DEFAULT_WIKI_API;
      state.tatoebaApi = /^https:\/\//i.test(tatoeba) ? tatoeba : DEFAULT_TATOEBA_API;
      localStorage.setItem('dict.wikiApi', state.wikiApi);
      localStorage.setItem('dict.tatoebaApi', state.tatoebaApi);
      localStorage.setItem('dict.tts', $('#ttsSelect')?.value || 'kokoro');
      close();
    });

    $('#resetApi')?.addEventListener('click', () => {
      if ($('#apiInput')) $('#apiInput').value = DEFAULT_WIKI_API;
      if ($('#tatoebaInput')) $('#tatoebaInput').value = DEFAULT_TATOEBA_API;
    });

    overlay?.addEventListener('click', event => {
      if (event.target === overlay) close();
    });

    $('#checkKokoro')?.addEventListener('click', () => {
      refreshTtsStatus();
      if (kokoroNativeAvailable()) {
        setStatus(`已连接 Kokoro · ${KOKORO_VOICE}`, 'ok');
        return;
      }
      const voice = refreshWebFrenchVoice();
      setStatus(voice ? `已找到设备法语语音 · ${voice.name || voice.lang}` : '未找到法语语音或 KokoroNative', voice ? 'ok' : 'warn');
    });
  }

  function bindEvents() {
    $('#btn')?.addEventListener('click', search);
    $('#word')?.addEventListener('keydown', event => {
      if (event.key === 'Enter') search();
    });

    const content = $('#content') || $('#page');
    content?.addEventListener('click', event => {
      const button = event.target.closest?.('[data-speak]');
      if (button) {
        event.preventDefault();
        speakFrench(button.getAttribute('data-speak') || '', button);
      }
    });

    $$('.source-btn').forEach(btn => {
      btn.addEventListener('click', () => switchSource(btn.dataset.source, true));
    });

    $('#setText')?.addEventListener('click', () => switchSource('text', true));
    $('#setLarousse')?.addEventListener('click', () => switchSource('larousse', true));

    $('#prev')?.addEventListener('click', () => {
      if (state.source !== 'larousse' || state.pageIndex <= 0) return;
      stopSpeech();
      state.pageIndex -= 1;
      renderLarousse();
      setStatus(`Larousse 原典 · 第 ${state.pageIndex + 1} 页`, 'ok');
    });

    $('#next')?.addEventListener('click', () => {
      if (state.source !== 'larousse' || state.pageIndex >= normalizedWords.length - 1) return;
      stopSpeech();
      state.pageIndex += 1;
      renderLarousse();
      setStatus(`Larousse 原典 · 第 ${state.pageIndex + 1} 页`, 'ok');
    });

    bindOptionalSettings();
  }

  function initSettingsValues() {
    if ($('#apiInput')) $('#apiInput').value = state.wikiApi;
    if ($('#tatoebaInput')) $('#tatoebaInput').value = state.tatoebaApi;
    const ttsSelect = $('#ttsSelect');
    if (ttsSelect) ttsSelect.value = localStorage.getItem('dict.tts') || 'kokoro';
  }

  function init() {
    updateSourceButtons();
    bindEvents();
    initSettingsValues();
    refreshTtsStatus();
    if (window.speechSynthesis && 'onvoiceschanged' in window.speechSynthesis) {
      window.speechSynthesis.addEventListener('voiceschanged', refreshTtsStatus, { once: true });
    }

    if (state.lastWord && $('#word')) {
      $('#word').value = state.lastWord;
    }

    const pageNum = $('#page_num');
    const pager = $('#pager');
    if (pageNum) pageNum.style.display = state.source === 'larousse' ? 'inline-flex' : 'none';
    pager?.classList.toggle('show', state.source === 'larousse');

    if (!state.lastWord) {
      renderEmpty('输入法语单词开始查询');
      return;
    }

    if (state.source === 'larousse') {
      state.pageIndex = findLarousseIndex(state.lastWord);
      renderLarousse();
      setStatus(`Larousse 原典 · 第 ${state.pageIndex + 1} 页`, 'ok');
    } else {
      search();
    }
  }

  window.LarousseApp = {
    search,
    switchSource,
    speakFrench,
    stopSpeech,
    refreshTtsStatus,
    state,
    build: APP_BUILD
  };

  window.addEventListener('error', event => {
    reportGlobalError(`脚本运行错误：${event?.message || '未知错误'}`);
  });
  window.addEventListener('unhandledrejection', event => {
    const reason = event?.reason?.message || String(event?.reason || '未知 Promise 错误');
    reportGlobalError(`异步运行错误：${reason}`);
  });

  document.addEventListener('DOMContentLoaded', () => {
    try { init(); }
    catch (err) { reportGlobalError(`初始化失败：${err?.message || '未知错误'}`); }
  }, { once: true });
  window.addEventListener('beforeunload', stopSpeech);
})();
