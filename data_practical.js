// data_practical.js - Podrobné popisy, kvízy a 2-větná shrnutí pro Praktická témata (50 otázek)

const PRACTICAL_DETAILS = {
  "pract-1": {
    summary: "Vyšetření červené krevní řady je základní laboratorní metodou sloužící k hodnocení počtu, velikosti a hemoglobinové výbavy erytrocytů. Umožňuje rychlou diferenciální diagnostiku anémií a polycytémií pomocí parametrů jako hemoglobin, hematokrit, MCV, MCH a RDW.",
    keyTerms: ["Hemoglobin", "Hematokrit", "Erytrocyty", "MCV (střední objem)", "MCH", "RDW"],
    richContent: {
      significance: "Kvantitativní a kvalitativní zhodnocení červených krvinek. Slouží jako základní screeningové vyšetření v hematologii z nesrážlivé krve (EDTA).",
      high: "Polycytemia vera (primární myeloproliferace), sekundární erytrocytóza (chronická hypoxie u CHOPN, pravolevé srdeční zkraty, nebo nadprodukce EPO u nádorů ledvin) a relativní polycytémie (dehydratace).",
      low: "Anémie různých etiopatogenických skupin (mikrocytární sideropenická z nedostatku železa, makrocytární megaloblastová z nedostatku B12/folátu, normocytární anémie chronických chorob či aplastická anémie z útlumu kostní dřeně).",
      method: "Automatické analyzátory na principu impedančního měření (objem buněk) a průtokové cytometrie (optický rozptyl). Hemoglobin je stanoven spektrofotometricky po lyzi buněk."
    },
    quiz: [
      {
        question: "Co vyjadřuje parametr RDW (Red Cell Distribution Width) ve vyšetření krevního obrazu?",
        options: [
          "Celkovou rychlost tvorby nových erytrocytů v kostní dřeni",
          "Míru variability velikosti erytrocytů (anisocytózu)",
          "Průměrný obsah hemoglobinu v jednom erytrocytu",
          "Dobu životnosti erytrocytů v oběhu"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Tvorbu erytrocytů odráží počet retikulocytů.",
          "Správně! RDW vyjadřuje distribuční šíři velikosti erytrocytů. Vysoké RDW ukazuje na anisocytózu (přítomnost různě velkých buněk), což je typický časný znak např. sideropenické anémie.",
          "Nesprávně. Obsah hemoglobinu vyjadřuje parametr MCH.",
          "Nesprávně. Životnost erytrocytů nelze z RDW vyčíst."
        ]
      }
    ]
  },
  "pract-2": {
    summary: "Vyšetření mozkomíšního moku se využívá k diagnostice neuroinfekcí, krvácení do subarachnoidálního prostoru a autoimunitních onemocnění CNS. Pomocí cytologického, biochemického a mikrobiologického rozboru likvoru lze spolehlivě odlišit bakteriální zánět od virového či tuberkulózního.",
    keyTerms: ["Likvor", "Lumbální punkce", "Pleocytóza", "Proteinrachie", "Laktát v likvoru", "Glukóza (poměr ku glykémii)"],
    richContent: {
      significance: "Analýza mozkomíšního moku odebraného lumbální punkcí (nejčastěji v prostoru L3/L4 nebo L4/L5) k diagnostice infekčních, autoimunitních a degenerativních patologií CNS.",
      high: "Zvýšená proteinrachie (zánět, poškození hematoencefalické bariéry), pleocytóza (polymorfonukleáry u bakteriální, lymfocyty u virové/TBC meningitidy) a vzestup laktátu (> 2.5 mmol/l u bakteriální infekce).",
      low: "Pokles glukorachie pod 40 % aktuální sérové glykémie (typické pro bakteriální a tuberkulózní meningitidy, protože patogeny glukózu spotřebovávají).",
      method: "Spektrofotometrické měření bílkovin, mikroskopická cytologie (Fuchs-Rosenthalova komůrka), kultivace a PCR pro průkaz patogenů."
    },
    quiz: [
      {
        question: "Jaký nález v mozkomíšním moku je typický pro purulentní (bakteriální) meningitidu?",
        options: [
          "Normální bílkovina, zvýšená glukóza a lymfocytární pleocytóza",
          "Výrazně zvýšená bílkovina (proteinrachie), extrémně snížená glukóza, zvýšený laktát a polymorfonukleární (neutrofilní) pleocytóza",
          "Zvýšená glukóza a čirý vzhled likvoru",
          "Nepřítomnost jakýchkoliv buněk"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Lymfocytární pleocytóza a normální glukóza jsou známkou virového (aseptického) zánětu.",
          "Správně! Bakterie spotřebovávají glukózu (hypoglykorachie) a metabolizují na laktát. Zánět vyvolá masivní prostup bílkovin a příliv neutrofilů, což likvor zkalí.",
          "Nesprávně. Glukóza je u bakteriálního zánětu snížená, nikoliv zvýšená.",
          "Nesprávně. Buněčnost je u meningitidy vždy zvýšená."
        ]
      }
    ]
  },
  "pract-3": {
    summary: "Vyšetření tekutin ze třetího prostoru je klíčové pro rozlišení transsudátu a exsudátu na základě proteinů, LDH a specifické váhy. Pomáhá odhalit příčinu hromadění tekutiny, jako je zánět, nádor, srdeční selhání nebo portální hypertenze.",
    keyTerms: ["Transsudát vs. Exsudát", "Rivaltova zkouška", "Bílkoviny v bodové tekutině", "LDH", "Punkce (paracentéza)", "Městnavé srdeční selhání"],
    richContent: {
      significance: "Diferenciální diagnostika nahromaděné tekutiny v pleurální, perikardiální či peritoneální dutině (ascites) k určení systémové (transsudát) nebo lokální (exsudát) příčiny.",
      high: "Exsudát (protein > 30 g/l, poměr k séru > 0.5, LDH > 200 U/l): záněty (pneumonie, tbc), nádorové metastázy, plicní infarkt.",
      low: "Transsudát (protein < 30 g/l, poměr k séru < 0.5, nízké LDH): levostranné srdeční selhání (venostáza), jaterní cirhóza (portální hypertenze, hypoalbuminémie) a nefrotický syndrom.",
      method: "Biochemická analýza bodové tekutiny a paralelní odběr krve pro porovnání poměrů (Lightova kritéria)."
    },
    quiz: [
      {
        question: "Který z následujících parametrů spolehlivě definuje exsudát?",
        options: [
          "Nízký obsah bílkovin pod 20 g/l a nízké LDH",
          "Vysoký obsah bílkovin (> 30 g/l), poměr bílkovin k séru > 0.5 a vysoké LDH",
          "Čirá tekutina bez přítomnosti buněk",
          "Nízká specifická váha pod 1012"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Toto charakterizuje transsudát.",
          "Správně! Exsudát vzniká zvýšenou propustností kapilár při zánětu nebo nádoru. Lightova kritéria (poměr proteinů > 0.5 a LDH > 0.6) jsou zlatým standardem rozlišení.",
          "Nesprávně. Exsudáty jsou často kalné a obsahují zánětlivé buňky.",
          "Nesprávně. Specifická váha exsudátu je vyšší (> 1018)."
        ]
      }
    ]
  },
  "pract-4": {
    summary: "Vyšetření krevního tlaku u sekundární hypertenze se zaměřuje na odhalení skrytých organických příčin vysokého tlaku. Zahrnuje screening ledvinných chorob, stenózy renální tepny a endokrinních adenomů produkujících aldosteron či katecholaminy.",
    keyTerms: ["Sekundární hypertenze", "Renovaskulární hypertenze", "Primární hyperaldosteronismus", "Feochromocytom", "Koarktace aorty", "Aldosteron-reninový poměr"],
    richContent: {
      significance: "Identifikace specifického, potenciálně léčitelného organického onemocnění, které způsobuje hypertenzi (např. stenóza renální tepny, Connův syndrom, feochromocytom).",
      high: "Vysoký aldosteron a nízký renin (Connův syndrom), vysoké metanefriny v moči (feochromocytom), tlakový rozdíl mezi HK a DK (koarktace aorty).",
      low: "Nízká kalémie v séru (indukovaná aldosteronem, který zvyšuje vylučování K+ ledvinami).",
      method: "24hodinový ambulantní monitoring krevního tlaku (AMTK), biochemický screening hormonů, duplexní sonografie ledvinných tepen."
    },
    quiz: [
      {
        question: "Jaký screeningový test je nejvhodnější při podezření na primární hyperaldosteronismus (Connův syndrom) jako příčinu hypertenze?",
        options: [
          "24hodinové monitorování krevního tlaku",
          "Stanovení poměru koncentrace aldosteronu k plasmatické reninové aktivitě (ARR)",
          "Magnetická rezonance mozku",
          "Vyšetření močového sedimentu na hematurii"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. AMTK potvrdí hypertenzi, ale neodhalí Connův syndrom.",
          "Správně! Nadprodukce aldosteronu při autonomním adenomu tlumí vylučování reninu. Zvýšený aldosteron-reninový poměr (ARR) je vysoce specifickým screeningovým testem.",
          "Nesprávně. Hypofýza aldosteron netvoří, MR mozku nepomůže.",
          "Nesprávně. Hematurie s aldosteronem nesouvisí."
        ]
      }
    ]
  },
  "pract-5": {
    summary: "Laboratorní markery zánětu slouží k detekci a monitorování zánětlivého procesu v organismu. Patří sem zejména CRP, sedimentace erytrocytů a leukocytóza, které pomáhají odlišit bakteriální etiologii od virové.",
    keyTerms: ["C-reaktivní protein (CRP)", "Sedimentace erytrocytů (FW)", "Leukocytóza", "Neutrofilie vs. Lymfocytóza", "Prokalcitonin", "Cytokiny (IL-6)"],
    richContent: {
      significance: "Průkaz přítomnosti zánětlivé reakce, rozlišení etiologie (bakteriální vs. virová) a sledování dynamiky zánětu při léčbě.",
      high: "CRP stoupá nad 50-100 mg/l u bakteriálního zánětu (více než u virového), prokalcitonin stoupá u systémové bakteriální infekce (sepse). FW stoupá u chronických zánětů a monoklonálních gamapatií.",
      low: "Pokles zánětlivých markerů spolehlivě odráží úspěšnou antimikrobiální či imunosupresivní terapii.",
      method: "Imunochemická analýza CRP z krevního séra. Sedimentace měřená výškou sloupce plazmy za 1 a 2 hodiny (Westergren)."
    },
    quiz: [
      {
        question: "Který marker vykazuje nejrychlejší dynamiku vzestupu a poklesu při bakteriální infekci a je tak vhodný pro monitorování úspěšnosti léčby?",
        options: [
          "Sedimentace erytrocytů (FW)",
          "C-reaktivní protein (CRP)",
          "Celkový hemoglobin",
          "Albumin v séru"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Sedimentace klesá velmi pomalu (dny až týdny) z důvodu dlouhého poločasu imunoglobulinů a fibrinogenu.",
          "Správně! CRP (produkovaný játry stimulací IL-6) stoupá již za 4-6 hodin od začátku zánětu a má krátký poločas (cca 19 hodin). Rychle reaguje na úspěšné zahájení antibiotické léčby.",
          "Nesprávně. Hemoglobin není zánětlivým markerem.",
          "Nesprávně. Albumin je negativní reaktant akutní fáze, při zánětu klesá a pomalu se obnovuje."
        ]
      }
    ]
  },
  "pract-6": {
    summary: "Vyšetření plazmatické koagulace slouží k screeningu koagulačních poruch a kontrole antikoagulační léčby. Pomocí testů Quick (PT) a APTT hodnotíme integritu vnějšího a vnitřního systému koagulační kaskády.",
    keyTerms: ["Quickův test (PT / INR)", "APTT", "Fibrinogen", "Trombinový čas (TT)", "Koagulační faktory", "Warfarin a Heparin"],
    richContent: {
      significance: "Funkční vyšetření koagulační kaskády, sledování pacientů léčených perorálními (Warfarin) či injekčními (Heparin) antikoagulancii a screening předoperačního krvácení.",
      high: "Prodloužení APTT (hemofilie A/B, přítomnost heparinu), prodloužení Quick/INR (deficit vit. K, léčba Warfarinem, těžké poškození jater).",
      low: "Pokles fibrinogenu pod 1.5 g/l (spotřebování při diseminované intravaskulární koagulaci - DIC, těžké jaterní selhání).",
      method: "Optické detektory měřící čas koagulace plazmy po přidání tkáňového tromboplastinu a kalcia (Quick) nebo kaolinu a cefalinu (APTT)."
    },
    quiz: [
      {
        question: "Který koagulační test se rutinně využívá k monitorování účinnosti léčby nefrakcionovaným heparinem (UFH)?",
        options: [
          "Quickův test (PT / INR)",
          "Aktivovaný parciální tromboplastinový čas (APTT)",
          "Počet krevních destiček",
          "Krvácivost podle Dukea"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Quick/INR se používá k monitorování perorální léčby Warfarinem.",
          "Správně! Heparin potencuje antitrombin III, který inaktivuje faktory XIIa, XIa, IXa a IIa (trombin) – tedy faktory vnitřní cesty. Prodloužení APTT je přímo úměrné koncentraci heparinu.",
          "Nesprávně. Destičky se monitorují kvůli riziku heparinem indukované trombocytopenie (HIT), ale ne pro kontrolu účinku heparinu.",
          "Nesprávně. Krvácivost hodnotí primární hemostázu, ne plazmatickou koagulaci."
        ]
      }
    ]
  },
  "pract-7": {
    summary: "Vyšetření acidobazické rovnováhy stanovuje pH krve, parciální tlaky CO2 a O2 a koncentraci hydrogenuhličitanů. Laktát slouží jako klíčový indikátor tkáňové hypoxie a anaerobního metabolismu při šoku.",
    keyTerms: ["pH krve", "pCO2", "Bikarbonáty (HCO3-)", "Base Excess (BE)", "Laktátová acidóza", "Aniontová mezera (Anion Gap)"],
    richContent: {
      significance: "Zhodnocení vnitřního prostředí, respiračních funkcí a metabolického stavu pacienta z kapilární nebo arteriální krve.",
      high: "Vysoký laktát (> 2.0 mmol/l) indikuje anaerobní metabolismus (sepse, šok, těžká hypoxie). Vysoké pCO2 (respirační acidóza u hypoventilace), vysoké HCO3- (metabolická alkalóza).",
      low: "Nízké pH (< 7.35) značí acidémii. Nízké HCO3- (metabolická acidóza, např. u ketoacidózy, laktátové acidózy). Nízké pCO2 (respirační alkalóza / kompenzační hyperventilace).",
      method: "Elektrochemický analyzátor krevních plynů (Astrup) měřící pH, pO2 a pCO2, ostatní parametry jsou dopočítány."
    },
    quiz: [
      {
        question: "Jak se patofyziologicky kompenzuje metabolická acidóza (např. při septickém šoku)?",
        options: [
          "Renální retencí oxidu uhličitého",
          "Hyperventilací k vydýchání oxidu uhličitého a poklesu pCO2",
          "Snížením srdeční frekvence",
          "Vylučováním bikarbonátu ledvinami"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Ledviny CO2 nezadržují.",
          "Správně! Respirační kompenzace metabolické acidózy nastává stimulací chemoreceptorů poklesem pH. Zvýšená ventilace vede k hypokapnii (pCO2 < 4.8 kPa), což posouvá pH zpět k normě.",
          "Nesprávně. Frekvence se při šoku naopak zvyšuje.",
          "Nesprávně. Vylučování bikarbonátu by acidózu dále zhoršilo."
        ]
      }
    ]
  },
  "pract-8": {
    summary: "EKG analýza srdeční osy, intervalů a hypertrofie umožňuje odhalit patologie převodu vzruchu a remodelace myokardu. Změny v trvání vln a komplexů indikují blokády, zatímco vysoké kmity svědčí o hypertrofii srdečních stěn.",
    keyTerms: ["Elektrická osa srdeční", "Interval PQ", "Komplex QRS", "Interval QT", "Hypertrofie levé komory (Sokolow-Lyon)", "Raménkové blokády (RBBB/LBBB)"],
    richContent: {
      significance: "Analýza šíření elektrického vzruchu myokardem. Pomáhá odhalit poruchy vedení (blokády), rytmu (arytmie) a strukturální změny (hypertrofie komor).",
      high: "Prodloužení PQ intervalu > 200 ms (AV blok I. stupně), rozšíření QRS > 120 ms (raménková blokáda RBBB/LBBB), vysoký Sokolow-Lyonův index (hypertrofie levé komory), prodloužené QT (riziko torsade de pointes).",
      low: "Zkrácení PQ intervalu < 120 ms (přítomnost přídatné dráhy - preexcitace WPW).",
      method: "Elektrokardiografie snímaná 12 svody (I, II, III, aVR, aVL, aVF, V1-V6) při standardní rychlosti posunu papíru 25 mm/s."
    },
    quiz: [
      {
        question: "Které EKG kritérium je typické pro hypertrofii levé komory?",
        options: [
          "Zkrácení intervalu PQ pod 120 ms",
          "Sokolow-Lyonův index: součet kmitu S ve svodu V1 a kmitu R ve svodu V5 (nebo V6) přesahuje 35 mm",
          "Přítomnost vlny delta na vzestupné části QRS",
          "Otočení elektrické osy srdeční extrémně doprava"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Krátké PQ svědčí pro preexcitaci (WPW).",
          "Správně! Zvětšená masa levé komory generuje silnější elektrické vektory směřující doleva a dozadu, což se na EKG projeví hlubokým S ve V1 a vysokým R ve V5/V6.",
          "Nesprávně. Delta vlna je typická pro WPW syndrom.",
          "Nesprávně. Hypertrofie levé komory otáčí osu doleva."
        ],
        ekgConfig: {
          rhythmType: "sinus",
          heartRate: 60,
          voltageScaling: 1.6,
          hasArtifacts: false
        }
      }
    ]
  },
  "pract-9": {
    summary: "Vyšetření výměny krevních plynů a plicní difuze hodnotí účinnost přestupu kyslíku a oxidu uhličitého přes alveolo-kapilární membránu. Pomáhá odhalit poruchy difúze u intersticiálních plicních procesů a plicní fibrózy.",
    keyTerms: ["Difuzní kapacita plic (DLCO)", "Parciální tlak kyslíku (paO2)", "Alveolo-arteriální gradient (A-aDO2)", "Alveolo-kapilární membrána", "Hypoxémie", "Hyperkapnie"],
    richContent: {
      significance: "Zhodnocení přenosu plynů z alveolů do kapilární krve. Klíčové pro diferenciální diagnostiku dušnosti (intersticiální plicní procesy, emfyzém, cévní plicní patologie).",
      high: "Vysoký alveolo-arteriální gradient (A-aDO2) ukazuje na poruchu V/Q poměru nebo zkrat (shunt).",
      low: "Pokles difuzní kapacity plic (DLCO) pod 80 % normy (plicní fibróza, sarkoidóza, plicní emfyzém - destrukce alveolů). Pokles paO2 (hypoxémie).",
      method: "Měření difuze oxidu uhelnatého (DLCO) technikou jednoho dechu (single breath) s nízkou koncentrací CO."
    },
    quiz: [
      {
        question: "U kterého z následujících onemocnění nalezneme výrazný pokles difuzní kapacity plic pro oxid uhelnatý (DLCO)?",
        options: [
          "Akutní astmatický záchvat",
          "Idiopatická plicní fibróza (z důvodu zesílení alveolo-kapilární membrány)",
          "Kyfoskolióza bez poškození plicního parenchymu",
          "Obezita"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. U astmatu je DLCO normální nebo lehce zvýšené.",
          "Správně! Plicní fibróza vede k ukládání kolagenu v intersticiu. Membrána se zesiluje a stává se hůře prostupnou pro plyny, což DLCO významně snižuje.",
          "Nesprávně. Kyfoskolióza je mimoplicní restrikce, alveolo-kapilární membrána je v pořádku, DLCO je normální.",
          "Nesprávně. Obezita sama o sobě DLCO nesnižuje."
        ]
      }
    ]
  },
  "pract-10": {
    summary: "Pulzní oxymetrie je neinvazivní spektrofotometrická metoda měření nasycení arteriálního hemoglobinu kyslíkem. Poskytuje okamžitou informaci o oxygenaci krve, ale může být zkreslena přítomností abnormálních hemoglobinů.",
    keyTerms: ["Saturace kyslíkem (SpO2)", "Absorpční spektrofotometrie", "Karboxyhemoglobin (COHb)", "Methemoglobin (MetHb)", "Perfuze tkáně", "Hypoxická hypoxie"],
    richContent: {
      significance: "Rychlé, neinvazivní monitorování okysličení arteriální krve (saturace SpO2) v reálném čase u lůžka pacienta.",
      high: "Fyziologické hodnoty (95-100 %). Falešně normální/vysoké hodnoty (100 %) se objevují u těžké otravy oxidem uhelnatým (karboxyhemoglobin).",
      low: "Pokles saturace pod 90 % (hypoxémie vyvolaná respiračním selháním, plicní embolií, těžkým astmatickým záchvatem nebo ARDS).",
      method: "Spektrofotometrická sonda připevněná na prst či ušní lalůček měřící absorpci červeného (660 nm) a infračerveného (940 nm) světla."
    },
    quiz: [
      {
        question: "Jak ovlivní těžká otrava oxidem uhelnatým (CO) měření saturace běžným pulzním oxymetrem?",
        options: [
          "Oxymetr ukáže extrémně nízkou saturaci pod 50 %",
          "Oxymetr ukáže falešně vysokou saturaci (kolem 95-100 %), protože nedokáže odlišit karboxyhemoglobin od oxyhemoglobinu",
          "Přístroj přestane měřit",
          "Zvýší se tepová frekvence na displeji bez ovlivnění saturace"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Přístroj nízkou saturaci neukáže.",
          "Správně! Běžné dvou-vlnové oxymetry měří absorpci při vlnových délkách 660 a 940 nm. Karboxyhemoglobin absorbuje světlo téměř stejně jako oxyhemoglobin, což vede k závažnému falešně pozitivnímu zkreslení.",
          "Nesprávně. Přístroj měří dál.",
          "Nesprávně. Tepová frekvence se měří na základě pulzací, ale klíčová chyba je v měřené saturaci."
        ]
      }
    ]
  },
  "pract-11": {
    summary: "Vyšetření plicní hypertenze a tlaku v zaklínění je klíčové pro rozlišení prekapilární a postkapilární hypertenze. Swan-Ganzův katetr měří tlaky v pravém srdci, plicnici a nepřímo v levé síni (PCWP).",
    keyTerms: ["Plicní hypertenze", "Swan-Ganzův katetr", "Tlak v zaklínění (PCWP)", "Pravostranná katetrizace", "Odpor plicního řečiště", "Cor pulmonale"],
    richContent: {
      significance: "Hemodynamické měření tlaku v plicní cirkulaci (pap) k určení příčiny plicní hypertenze a vyhodnocení tlaku v levé síni.",
      high: "Střední tlak v plicnici (mPAP) > 20 mmHg (definuje plicní hypertenzi). Tlak v zaklínění (PCWP) > 15 mmHg značí postkapilární plicní hypertenzi (např. městnavé levostranné srdeční selhání, mitrální stenóza).",
      low: "Normální nebo nízký PCWP (≤ 15 mmHg) při plicní hypertenzi ukazuje na prekapilární etiologii (např. plicní arteriální hypertenze, plicní embolie, CHOPN).",
      method: "Pravostranná srdeční katetrizace flexibilním Swan-Ganzovým katetrem zaváděným cestou velké žíly (v. jugularis, v. subclavia) přes pravé srdce do větve plicnice."
    },
    quiz: [
      {
        question: "Který parametr na EKG a hemodynamický nález odlišuje prekapilární plicní hypertenzi od postkapilární?",
        options: [
          "Tlak v zaklínění (PCWP) je u prekapilární hypertenze v normě (do 15 mmHg), zatímco u postkapilární je zvýšený (> 15 mmHg)",
          "U prekapilární hypertenze je tlak v zaklínění extrémně vysoký (> 30 mmHg)",
          "Vylučování sodíku močí je u prekapilární hypertenze desetinásobné",
          "Prekapilární hypertenzi charakterizuje přítomnost levostranného bloku"
        ],
        correct: 0,
        explanations: [
          "Správně! Prekapilární plicní hypertenze (např. u CHOPN či plicní embolie) má PCWP fyziologický (≤ 15 mmHg), protože levé srdce je zdravé. U postkapilární hypertenze je příčinou městnání z levého srdce, a proto PCWP stoupá.",
          "Nesprávně. U prekapilární hypertenze je PCWP normální.",
          "Nesprávně. Vylučování sodíku není hemodynamickým markerem plicní hypertenze.",
          "Nesprávně. Levostranný blok nesouvisí přímo s klasifikací plicní hypertenze."
        ]
      }
    ]
  },
  "pract-12": {
    summary: "Základní EKG rozbor křivky a topografie svodů určuje elektrickou aktivitu srdce v různých rovinách. Umožňuje přesnou lokalizaci ischemických změn a infarktu myokardu na základě specifických svodů.",
    keyTerms: ["12svodové EKG", "Přední stěna (V1-V4)", "Spodní stěna (II, III, aVF)", "Boční stěna (I, aVL, V5-V6)", "Pardeeho vlna", "STEMI vs. NSTEMI"],
    richContent: {
      significance: "Analýza elektrického pole srdce ve 12 svodech k lokalizaci patologických procesů (zejména ischemie myokardu).",
      high: "ST elevace (STEMI) nebo deprese (NSTEMI) ve specifických svodech: V1-V4 (přední stěna, uzávěr RIA), II, III, aVF (spodní stěna, uzávěr ACD), I, aVL, V5-V6 (laterální stěna, uzávěr RCx).",
      low: "Hluboké patologické Q (šířka > 0.04 s, hloubka > 25% R kmitu) značí proběhlou transmurální nekrózu (infarktovou jizvu).",
      method: "Elektrokardiografie snímající 3 bipolární končetinové svody (I, II, III), 3 unipolární končetinové (aVR, aVL, aVF) a 6 hrudních unipolárních svodů (V1-V6)."
    },
    quiz: [
      {
        question: "Uzávěr které koronární tepny typicky vede ke změnám (elevacím ST) ve svodech V1 až V4 na EKG?",
        options: [
          "Arteria coronaria dextra (ACD)",
          "Ramus circumflexus (RCx) arteriae coronariae sinistrae",
          "Ramus interventricularis anterior (RIA) arteriae coronariae sinistrae",
          "Arteria nodi sinuatrialis"
        ],
        correct: 2,
        explanations: [
          "Nesprávně. ACD zásobuje spodní stěnu (II, III, aVF).",
          "Nesprávně. RCx zásobuje laterální stěnu (I, aVL, V5-V6).",
          "Správně! RIA (LAD - Left Anterior Descending) zásobuje přední stěnu levé komory a mezikomorové septum, což na EKG reprezentují hrudní svody V1-V4.",
          "Nesprávně. Tato arterie zásobuje sinusový uzel, nezpůsobuje infarkt přední stěny."
        ],
        ekgConfig: {
          rhythmType: "stemi",
          heartRate: 95,
          voltageScaling: 1.0,
          hasArtifacts: true
        }
      }
    ]
  },
  "pract-13": {
    summary: "Laboratorní markery poruchy jaterních funkcí hodnotí metabolickou, syntetickou a exkreční kapacitu jater. Zahrnují stanovení albuminu, žlučových kyselin, amoniaku a hemokoagulačních faktorů (Quick/INR).",
    keyTerms: ["Hypoalbuminémie", "Quickův test / INR", "Amoniak v séru", "Syntetická funkce jater", "Jaterní cirhóza", "Hepatální encefalopatie"],
    richContent: {
      significance: "Posouzení syntetické, metabolické a detoxikační kapacity jaterního parenchymu u chronického či akutního poškození.",
      high: "Prodloužení Quickova času (INR stoupá nad 1.5 při deficitu syntézy koagulačních faktorů), zvýšený amoniak v krvi (selhání detoxikace močovinového cyklu, riziko encefalopatie).",
      low: "Hypoalbuminémie (pokles syntézy albuminu pod 35 g/l u jaterní cirhózy, způsobuje pokles onkotického tlaku a vznik edémů/ascitu).",
      method: "Spektrofotometrická a biochemická analýza krve nalačno."
    },
    quiz: [
      {
        question: "Který laboratorní nález přímo ukazuje na selhání syntetické funkce jater u pacienta s cirhózou?",
        options: [
          "Extrémní zvýšení enzymu ALT v séru",
          "Prodloužení Quickova času (vzestup INR) a pokles hladiny albuminu v séru",
          "Zvýšená clearance kreatininu",
          "Pokles hladiny amoniaku v krvi"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. ALT je marker poškození buněk (nekrózy), nikoliv syntetické kapacity.",
          "Správně! Játra syntetizují albumin a většinu koagulačních faktorů. Pokles albuminu a prodloužení koagulačního času (vzestup INR) jsou přímými známkami selhávání jaterní proteosyntézy.",
          "Nesprávně. Clearance kreatininu hodnotí funkci ledvin.",
          "Nesprávně. Amoniak při selhání jater stoupá, nikoli klesá."
        ]
      }
    ]
  },
  "pract-14": {
    summary: "Laboratorní markery ischemie myokardu prokazují přítomnost nekrózy kardiomyocytů při infarktu. Zlatým standardem jsou kardiospecifické troponiny I a T měřené vysoce citlivými metodami (hsTn).",
    keyTerms: ["Kardiospecifický troponin I/T", "hsTn (high-sensitivity)", "CK-MB mass", "Nekróza kardiomyocytů", "Akutní infarkt myokardu", "Myoglobin"],
    richContent: {
      significance: "Průkaz akutní nekrózy srdečního svalu u pacientů s podezřením na akutní koronární syndrom.",
      high: "Vysoce citlivý troponin (hsTnI / hsTnT) nad referenční limit (99. percentil) stoupající do 3 hodin od začátku bolesti. CK-MB mass stoupá do 4-6 hodin a je užitečný pro průkaz reinfarktu. Myoglobin je časný, ale nespecifický marker.",
      low: "Normální nebo stabilní hladina troponinu vylučuje akutní infarkt myokardu (svědčí pro nestabilní anginu pectoris bez nekrózy).",
      method: "Imunochemické metody (ECLIA) využívající vysoce specifické monoklonální protilátek proti srdečním izoformám troponinu."
    },
    quiz: [
      {
        question: "Který z následujících markerů vykazuje nejvyšší kardiospecifitu a citlivost pro průkaz akutního infarktu myokardu?",
        options: [
          "Celková aktivita laktátdehydrogenázy (LDH)",
          "Kardiospecifické troponiny (TnI / TnT) měřené metodou hs-Troponin",
          "Aspartátaminotransferáza (AST)",
          "Myoglobin"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. LDH stoupá pozdě a je přítomno v mnoha jiných tkáních (kosterní sval, erytrocyty).",
          "Správně! Troponiny I a T mají specifické srdeční izoformy. High-sensitivity (hs) metody detekují i minimální ložiskové poškození myokardu velmi rychle (do 2-3 hodin).",
          "Nesprávně. AST stoupá i u poškození jater a kosterního svalstva.",
          "Nesprávně. Myoglobin je sice rychlý, ale uvolňuje se i ze svalů při sebemenším traumatu (nízká specificita)."
        ]
      }
    ]
  },
  "pract-15": {
    summary: "Vyšetření parametrů bronchiální obstrukce hodnotí zúžení dýchacích cest při výdechu. Klíčovými spirometrickými parametry jsou FEV1, FVC a jejich vzájemný poměr (Tiffeneauův index).",
    keyTerms: ["FEV1 (úsilný výdech)", "FVC (vitální kapacita)", "Tiffeneauův index", "Bronchodilatační test", "Reverzibilita", "Air trapping"],
    richContent: {
      significance: "Diagnostika, stanovení závažnosti a sledování reverzibility bronchiální obstrukce (zúžení dýchacích cest, např. u astmatu a CHOPN).",
      high: "Zvýšení odporu dýchacích cest (R). Zvýšení reziduálního objemu (RV) z důvodu zadržování vzduchu (air trapping) v plicích.",
      low: "Pokles FEV1 a poměru FEV1/FVC (Tiffeneauova indexu) pod 70 % (definující znak obstrukce). Pokles PEF (špičkový průtok).",
      method: "Úsilná spirometrie s analýzou křivky průtok-objem a provedení bronchodilatačního testu (inhalace 400 ug salbutamolu)."
    },
    quiz: [
      {
        question: "Jak se změní Tiffeneauův index (FEV1/FVC) u pacienta s rozvinutým bronchiálním astmatem či CHOPN?",
        options: [
          "Stoupne nad 90 %",
          "Klesne pod 70 % (0.70)",
          "Zůstane nezměněn, protože se snižuje pouze reziduální objem",
          "Klesne na nulu"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Zvýšený index je známkou restrikce, ne obstrukce.",
          "Správně! Bronchiální obstrukce selektivně zpomaluje rychlost výdechu (klesá FEV1), což vede k poklesu poměru FEV1/FVC pod hranici 70 %.",
          "Nesprávně. Poměr se výrazně mění, protože FEV1 klesá mnohem více než FVC.",
          "Nesprávně. Na nulu index klesnout nemůže, to by znamenalo nulový výdech."
        ]
      }
    ]
  },
  "pract-16": {
    summary: "Laboratorní vyšetření moči a hematurie rozlišuje glomerulární poškození od onemocnění močových cest. Průkaz dysmorfních erytrocytů a proteinurie svědčí pro poškození glomerulární membrány.",
    keyTerms: ["Hematurie", "Nativní močový sediment", "Dysmorfní erytrocyty", "Erytrocytární válce", "Proteinurie", "Urolitiáza"],
    richContent: {
      significance: "Diferenciální diagnostika hematurie (přítomnosti krve v moči) k určení, zda krev pochází z ledvinných glomerulů (nefrologická) nebo vývodných cest (urologická).",
      high: "Glomerulární hematurie (přítomnost > 80 % dysmorfních erytrocytů / akantocytů, erytrocytárních válců a proteinurie > 1 g/den u glomerulonefritid).",
      low: "Extraglomerulární hematurie (přítomnost isomorfních erytrocytů s normální morfologií a minimální proteinurií u urolitiázy, infekcí močových cest nebo nádorů).",
      method: "Semikvantitativní chemická analýza testovacím proužkem a mikroskopie čerstvého močového sedimentu (fázový kontrast)."
    },
    quiz: [
      {
        question: "Který z následujících mikroskopických nálezů v moči jednoznačně svědčí pro glomerulární (renální) původ hematurie?",
        options: [
          "Přítomnost isomorfních erytrocytů a krystalů oxalátu vápenatého",
          "Dysmorfní erytrocyty (akantocyty) a erytrocytární válce v močovém sedimentu",
          "Přítomnost pouze bílých krvinek (leukocyturie)",
          "Nález dlaždicových epitelií"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Izomorfní erytrocyty svědčí pro extraglomerulární původ (např. krvácení z močovodu u urolitiázy).",
          "Správně! Dysmorfní erytrocyty (poškozené průchodem přes glomerulární membránu) a erytrocytární válce (odlitky tubulů tvořené Tamm-Horsfallovým proteinem a zachycenými krvinkami) jsou patognomické pro glomerulární poškození (glomerulonefritidu).",
          "Nesprávně. Leukocyturie je známkou zánětu/infekce, nikoliv glomerulární hematurie.",
          "Nesprávně. Dlaždicové epitelie jsou běžná kontaminace zevního genitálu."
        ]
      }
    ]
  },
  "pract-17": {
    summary: "Echokardiografie je neinvazivní ultrazvukové vyšetření srdce k posouzení anatomie a funkce. Umožňuje měření ejekční frakce (EF), tloušťky stěn komor a diagnostiku chlopenních vad.",
    keyTerms: ["Transtorakální (TTE)", "Ejekční frakce (EF)", "Systolická dysfunkce", "Hypertrofie komor", "Dopplerovské měření", "Chlopenní vady"],
    richContent: {
      significance: "Zhodnocení srdeční anatomie, kinetiky stěn, chlopenního aparátu a systolické i diastolické funkce komor.",
      high: "Tloušťka stěn (hypertrofie levé komory u arteriální hypertenze či aortální stenózy), dilatace srdečních oddílů (u kardiomyopatií nebo zkratů).",
      low: "Pokles ejekční frakce levé komory (EF < 50 % u systolické dysfunkce při ischemické chorobě srdeční nebo dilatované kardiomyopatii).",
      method: "Využití ultrazvukové sondy v B-módu (morfologie) a Dopplerova jevu (rychlost a směr proudění krve přes chlopně)."
    },
    quiz: [
      {
        question: "Jaký echokardiografický nález je klíčový pro diagnostiku systolického srdečního selhání levé komory?",
        options: [
          "Zvýšení ejekční frakce nad 75 %",
          "Snížení ejekční frakce levé komory (EF LK) pod 40-50 %",
          "Přítomnost tekutiny v pleurální dutině",
          "Zúžení lumina krčních tepen"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Zvýšená EF se u selhání nevyskytuje.",
          "Správně! Ejekční frakce vyjadřuje poměr tepového objemu k objemu komory na konci diastoly. Dle ESC Guidelines 2026 definujeme srdeční selhání se sníženou ejekční frakcí (HFrEF) při LVEF ≤ 50 % (kategorie HFmrEF byla zrušena).",
          "Nesprávně. Fluidotorax je sice komplikací selhání, ale nejedná se o echokardiografický parametr srdce.",
          "Nesprávně. Krční tepny nejsou předmětem srdeční echokardiografie."
        ]
      }
    ]
  },
  "pract-18": {
    summary: "Laboratorní markery akutního renálního poškození detekují náhlý pokles renálních funkcí. Vedle klasického sérového kreatininu a urey se prosazují časné strukturální markery jako NGAL či KIM-1.",
    keyTerms: ["Sérový kreatinin", "Urea v séru", "NGAL", "KIM-1", "Oligurie", "Clearance kreatininu"],
    richContent: {
      significance: "Časný průkaz náhlého zhoršení funkce ledvin (AKI) pro včasné zahájení terapie a prevenci rozvoje chronického selhání.",
      high: "Vzestup sérového kreatininu (podle kritérií KDIGO o > 26 umol/l během 48 hodin), urea v séru, vzestup draslíku (hyperkalémie). Časný tubulární marker NGAL stoupá v moči do 2 hodin od poškození.",
      low: "Oligurie (moč < 0.5 ml/kg/h po dobu více než 6 hodin) až anurie u těžkého poškození.",
      method: "Enzymatické či kolorimetrické měření kreatininu (Jaffé) a imunoanalýza pro specifické proteiny (NGAL, KIM-1)."
    },
    quiz: [
      {
        question: "Proč je NGAL (Neutrophil Gelatinase-Associated Lipocalin) považován za lepší marker časného AKI než běžný sérový kreatinin?",
        options: [
          "Kreatinin se uvolňuje pouze ze svalů při těžkém cvičení",
          "Kreatinin stoupá se zpožděním 24-48 hodin po poškození, zatímco NGAL stoupá v moči již do 2 hodin po tubulárním inzultu",
          "NGAL měří exkreční funkci glomerulů přímo",
          "NGAL klesá na nulu u zdravých lidí"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Kreatinin se uvolňuje ze svalů konstantně a odráží GFR, nikoliv pouze cvičení.",
          "Správně! Kreatinin je funkční marker a stoupá, až když je zničena velká část nefronů (se zpožděním). NGAL je strukturální biomarker poškození tubulů a stoupá okamžitě po ischemickém či toxickém inzultu.",
          "Nesprávně. NGAL je tubulární marker poškození, ne glomerulární filtrace.",
          "Nesprávně. NGAL má nízkou bazální hodnotu, ale na nulu neklesá."
        ]
      }
    ]
  },
  "pract-19": {
    summary: "Laboratorní markery diabetes mellitus prokazují chronickou hyperglykémii a hodnotí metabolickou kompenzaci. Diagnostika stojí na glykémii nalačno, orálním glukózovém tolerančním testu (oGTT) a glykovaném hemoglobinu.",
    keyTerms: ["Glykémie nalačno", "oGTT (toleranční test)", "Glykovaný hemoglobin (HbA1c)", "Inzulínová rezistence", "Glykosurie", "C-peptid"],
    richContent: {
      significance: "Diagnostika diabetes mellitus, monitorování dlouhodobé kompenzace a odlišení absolutního (DM1) a relativního (DM2) nedostatku inzulínu.",
      high: "Glykémie nalačno ≥ 7.0 mmol/l, glykovaný hemoglobin (HbA1c) > 48 mmol/mol (dlouhodobá kompenzace za 2-3 měsíce), glykosurie a ketonurie (ketoacidóza). C-peptid je vysoký u inzulínové rezistence (DM2).",
      low: "Hypoglykémie (< 3.9 mmol/l), nízký C-peptid (absolutní deficit inzulínu u DM1 nebo vyčerpání beta-buněk).",
      method: "Enzymatické stanovení glukózy z venózní plazmy. HbA1c stanovený vysokoúčinnou kapalinovou chromatografií (HPLC)."
    },
    quiz: [
      {
        question: "Jaký význam má stanovení glykovaného hemoglobinu (HbA1c) v péči o diabetika?",
        options: [
          "Ukazuje okamžitou hladinu glukózy v čase odběru krve",
          "Odráží průměrnou koncentraci glukózy v krvi za poslední 2 až 3 měsíce (odpovídá životnosti erytrocytu)",
          "Diagnostikuje přítomnost ketolátek v moči",
          "Měří množství vylučovaného inzulínu slinivkou"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Okamžitou hladinu ukazuje glykémie.",
          "Správně! Glukóza se neenzymaticky a nevratně váže na hemoglobin (glykace). Protože erytrocyty žijí cca 120 dní, hladina HbA1c dává retrospektivní přehled o kompenzaci diabetu za toto období.",
          "Nesprávně. Ketolátky se v krvi/moči stanovují chemicky.",
          "Nesprávně. Inzulínovou sekreci odráží stanovení C-peptidu."
        ]
      }
    ]
  },
  "pract-20": {
    summary: "EKG posouzení srdeční frekvence a rytmu hodnotí pravidelnost akce a případný vznik arytmií. Rychlost a pravidelnost se vypočítává z intervalů R-R na EKG křivce.",
    keyTerms: ["Srdeční frekvence", "Sinusový rytmus", "Interval R-R", "Fibrilace síní", "Tachykardie vs. Bradykardie", "Vlna P"],
    richContent: {
      significance: "Identifikace aktivity hlavního pacemakeru (sinusový rytmus) a odhalení tachyarytmií či bradyarytmií.",
      high: "Tachykardie (frekvence > 100/min). Nepravidelnost R-R intervalů bez přítomnosti vln P (typické pro fibrilaci síní s nepravidelným převodem na komory).",
      low: "Bradykardie (frekvence < 50-60/min u sinusové bradykardie, junkčního rytmu či AV blokád II. a III. stupně).",
      method: "Výpočet frekvence: při rychlosti posunu 25 mm/s vydělíme číslo 300 počtem velkých čtverců (5 mm) mezi dvěma kmity R."
    },
    quiz: [
      {
        question: "Jak se na EKG křivce diagnosticky projevuje fibrilace síní?",
        options: [
          "Pravidelnými QRS komplexy s velmi vysokou vlnou P",
          "Úplným vymizením vln P, přítomností fibrilačních vln (f) a zcela nepravidelnými intervaly R-R (absolutní arytmie komor)",
          "Rozšířením QRS komplexu na více než 200 ms",
          "Obrácením polarity všech kmitů"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. U fibrilace síní jsou vlny P nahrazeny chaotickou aktivitou.",
          "Správně! Síňová depolarizace je chaotická (chybí P vlna, vidíme jen drobné f vlnky). AV uzel propouští impulsy nepravidelně, což vyvolá nepravidelný rytmus komor (QRS jsou úzké, ale intervaly R-R jsou zcela chaotické).",
          "Nesprávně. Široký QRS svědčí pro raménkovou blokádu nebo komorový původ vzruchu.",
          "Nesprávně. Polarita kmitů závisí na elektrické ose, ne na fibrilaci síní."
        ],
        ekgConfig: {
          rhythmType: "afib",
          heartRate: 130,
          voltageScaling: 0.9,
          hasArtifacts: false
        }
      }
    ]
  },
  "pract-21": {
    summary: "Vyšetření krevních destiček hodnotí jejich počet a funkční způsobilost k zamezení krvácení. Umožňuje diagnostikovat poruchy primární hemostázy (trombocytopenie, trombocytopatie).",
    keyTerms: ["Trombocyty", "Trombocytopenie", "Trombocytóza", "Agregometrie", "Primární hemostáza", "Krvácivost"],
    richContent: {
      significance: "Hodnocení kvality a kvantity krevních destiček, které tvoří primární destičkovou zátku (bílý trombus) při poškození cévní stěny.",
      high: "Trombocytóza (> 450x10^9/l): reaktivní (zánět, pooperační stavy, deficit železa) nebo klonální u esenciální trombocytémie (riziko arteriální a venózní trombózy).",
      low: "Trombocytopenie (< 150x10^9/l): snížená produkce (útlum dřeně), zvýšený zánik (imunitní ITP) či zvýšená spotřeba (DIC, HUS). Hrozí spontánní krvácení pod 20x10^9/l.",
      method: "Automatický krevní obraz z EDTA krve. Funkční agregometrie destiček po přidání ADP, kolagenu či epinefrinu."
    },
    quiz: [
      {
        question: "U jaké hodnoty počtu krevních destiček se výrazně zvyšuje riziko závažného spontánního krvácení?",
        options: [
          "Pod 150 x 10^9/l",
          "Pod 20 x 10^9/l",
          "Nad 450 x 10^9/l",
          "Kolem 100 x 10^9/l"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Pod 150 je to lehká trombocytopenie, krvácení hrozí až při úrazech.",
          "Správně! Hranice 20 x 10^9/l (20 000/ul) je považována za kritickou zónu, kdy hrozí spontánní krvácení do sliznic, kůže a fatální krvácení do CNS.",
          "Nesprávně. Zvýšený počet nad 450 zvyšuje riziko trombózy, ne krvácení.",
          "Nesprávně. Kolem 100 je bezpečná hladina pro běžný život."
        ]
      }
    ]
  },
  "pract-22": {
    summary: "Laboratorní markery akutní pankreatitidy jsou klíčové pro průkaz enzymatické nekrózy slinivky. Diagnostika se opírá o stanovení amylázy v moči a specifičtější sérové lipázy.",
    keyTerms: ["Amyláza v séru / moči", "Lipáza v séru", "Autodigese pankreatu", "Nekrotizující pankreatitida", "Akutní břicho", "Kalcium"],
    richContent: {
      significance: "Průkaz akutního poškození a autolýzy exokrinního parenchymu pankreatu.",
      high: "Vzestup sérové amylázy a zejména lipázy na více než trojnásobek horního limitu normy. Zánětlivé markery (CRP, leukocytóza).",
      low: "Pokles vápníku v séru (hypokalcémie vyvolaná vychytáváním Ca2+ v ložiscích tukové nekrózy - zmýdelnatění), což je nepříznivý prognostický znak.",
      method: "Kinetická fotometrie stanovující aktivitu enzymů v séru a ranní moči."
    },
    quiz: [
      {
        question: "Proč je stanovení sérové lipázy lepším markerem akutní pankreatitidy než stanovení amylázy?",
        options: [
          "Lipáza stoupá pouze u mírných zánětů",
          "Lipáza je specifičtější pro pankreas (amylázu tvoří i slinné žlázy) a v séru zůstává zvýšená delší dobu (až 7-14 dní)",
          "Amyláza se v krvi nedá stanovit biochemicky",
          "Lipáza přímo ničí uremické toxiny"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Lipáza stoupá u všech závažných zánětů slinivky.",
          "Správně! Amyláza stoupá i u parotitidy (příušnice) a rychle mizí ledvinami. Lipáza je vysoce specifická pro slinivku břišní a její elevace přetrvává déle, což pomáhá při pozdním záchytu.",
          "Nesprávně. Amylázu stanovujeme běžně spektrofotometricky.",
          "Nesprávně. Lipáza je trávicí enzym a s uremickými toxiny nesouvisí."
        ]
      }
    ]
  },
  "pract-23": {
    summary: "Vyšetření jaterních enzymů odlišuje poškození hepatocytů od poruch odtoku žluči. Enzymy ALT a AST indikují buněčnou lýzu (cytolýzu), zatímco ALP a GGT značí cholestázu.",
    keyTerms: ["ALT (alaninaminotransferáza)", "AST", "ALP (alkalická fosfatáza)", "GGT", "Cytolytický syndrom", "Cholestatický syndrom"],
    richContent: {
      significance: "Diferenciální diagnostika jaterních chorob (hepatitidy, toxické léze, obstrukce žlučových cest).",
      high: "Vysoké ALT a AST (cytolytický syndrom u virové hepatitidy, toxické nekrózy např. paracetamolem či alkoholu). Vysoké ALP a GGT (cholestatický syndrom při obstrukci žlučovodů kamenem či nádorem).",
      low: "Nízké enzymové aktivity nemají přímou patologickou interpretaci.",
      method: "Kinetická fotometrická analýza aktivity enzymů ze séra za využití substrátových reakcí."
    },
    quiz: [
      {
        question: "Který jaterní enzym vykazuje nejvyšší specifitu pro poškození hepatocytů (hepatocelulární nekrózu)?",
        options: [
          "Alkalická fosfatáza (ALP)",
          "Alaninaminotransferáza (ALT)",
          "Gama-glutamyltransferáza (GGT)",
          "Laktátdehydrogenáza (LDH)"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. ALP stoupá při cholestáze nebo kostním obratu.",
          "Správně! ALT se nachází převážně v cytosolu hepatocytů, na rozdíl od AST, které má vysokou aktivitu i v myokardu a kosterním svalu. Výrazná elevace ALT specificky značí poškození jaterních buněk.",
          "Nesprávně. GGT je indukována např. alkoholem a je v mnoha orgánech.",
          "Nesprávně. LDH se nachází ve všech buňkách těla (nízká specificita)."
        ]
      }
    ]
  },
  "pract-24": {
    summary: "Vyšetření funkce nadledvinek stanovuje sekreci kortizolu, aldosteronu a katecholaminů. Využívá se k diagnostice hypo- i hyperfunkčních stavů kůry a dřeně nadledvin.",
    keyTerms: ["Kortizol", "Aldosteron", "Metanefriny v moči", "ACTH stimulace", "Supresní dexametazonový test", "Hypokalémie"],
    richContent: {
      significance: "Diagnostika endokrinních poruch spojených s nadprodukcí či nedostatkem hormonů nadledvin.",
      high: "Vysoký kortizol (Cushingův syndrom), vysoký aldosteron a nízký renin (primární hyperaldosteronismus), vysoké metanefriny v plazmě/moči (feochromocytom).",
      low: "Nízký kortizol a vysoké ACTH (Addisonova choroba - primární periferní deficit), nízký kortizol i ACTH (sekundární centrální deficit).",
      method: "Odběr krve na kortizol v 8:00 a 16:00 (hodnocení diurnálního rytmu). Dynamické testy (dexametazonový test, synacthenový test)."
    },
    quiz: [
      {
        question: "Jaký nález při synacthenovém (ACTH) stimulačním testu potvrdí Addisonovu chorobu (primární nedostatek nadledvin)?",
        options: [
          "Prudký vzestup kortizolu nad 500 nmol/l",
          "Plochá křivka – hladina kortizolu se po podání syntetického ACTH nezvýší, protože nadledvina je zničena",
          "Okamžitý pokles krevního tlaku na polovinu",
          "Vzestup hladiny inzulínu"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Vzestup kortizolu je normální reakcí zdravých nadledvin.",
          "Správně! U primární adrenální insuficience (Addisonovy choroby) je kůra nadledvin destruována (např. autoimunitně). Podání stimulátoru (ACTH) nevyvolá žádnou sekreci kortizolu (plochá křivka).",
          "Nesprávně. Test neovlivňuje bezprostředně krevní tlak takovým způsobem.",
          "Nesprávně. ACTH stimuluje kůru nadledvin, nikoli beta-buňky pankreatu."
        ]
      }
    ]
  },
  "pract-25": {
    summary: "Vyšetření hemostázy podává ucelený přehled o primárním i sekundárním srážení. Zahrnuje screening počtu destiček, koagulačních časů (Quick, APTT) a fibrinolyzační aktivity (D-dimery).",
    keyTerms: ["Hemostáza", "Destičky", "Koagulační časy", "Fibrinolýza", "D-dimery", "Tromboelastografie"],
    richContent: {
      significance: "Komplexní posouzení rovnováhy mezi prokoagulačními a antikoagulačními faktory v krvi u krvácivých a trombofilních stavů.",
      high: "Zvýšení D-dimerů (probíhající trombóza a fibrinolýza), zkrácení koagulačních časů (trombofilní stavy, časná fáze DIC).",
      low: "Prodloužení časů (PT, APTT), pokles destiček, pokles fibrinogenu (konzumpční koagulopatie - pokročilá fáze DIC).",
      method: "Koagulační testy, tromboelastografie (TEG/ROTEM - viskoelastické vlastnosti celého srážení)."
    },
    quiz: [
      {
        question: "Co indikuje výrazně zvýšená hladina D-dimerů v plazmě pacienta?",
        options: [
          "Blokádu primární hemostázy destiček",
          "Probíhající degradaci polymerizovaného fibrinu plazminem (důkaz, že v těle vznikla sraženina a dochází k jejímu rozpouštění)",
          "Absolutní nedostatek vitaminu K",
          "Nadprodukci fibrinogenu bez jeho štěpení"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. D-dimery nesouvisí přímo s primární hemostázou.",
          "Správně! D-dimery jsou specifické degradační produkty zesíťovaného fibrinu. Jejich přítomnost dokazuje, že se aktivovala koagulační kaskáda (vznikl fibrinový trombus) a zároveň probíhá fibrinolýza (plazmin trombus štěpí). Využívá se k vyloučení hluboké žilní trombózy a plicní embolie.",
          "Nesprávně. Deficit vit. K prodlužuje Quickův čas, nezvyšuje D-dimery.",
          "Nesprávně. Pokud by nedocházelo ke štěpení, D-dimery by nevznikly."
        ]
      }
    ]
  },
  "pract-26": {
    summary: "Vyšetření funkce glomerulů měří filtrační kapacitu ledvin stanovením glomerulární filtrace (GFR). K tomu se využívá clearance endogenního kreatininu nebo přesnější stanovení cystatinu C.",
    keyTerms: ["Glomerulární filtrace (GFR)", "Clearance kreatininu", "Cystatin C", "Rovnice CKD-EPI", "Uremické toxiny", "Hyperfiltrace"],
    richContent: {
      significance: "Stanovení rychlosti glomerulární filtrace (GFR) k hodnocení funkčního stavu ledvin a zařazení chronického poškození do stádií (G1-G5).",
      high: "Glomerulární hyperfiltrace (časná fáze diabetické nefropatie v důsledku hyperperfuze, těhotenství, časné stádium arteriální hypertenze).",
      low: "Pokles GFR pod 1.5 ml/s (akutní poškození ledvin - AKI, progresivní úbytek nefronů u chronických nefropatií - CKD, hypoperfuze ledvin při šoku či těžké dehydrataci).",
      method: "Clearance kreatininu z moči sbírané za 24 hodin ($C = U \\cdot V / P$), nebo odhad GFR ze sérového kreatininu a cystatinu C pomocí matematických rovnic (CKD-EPI)."
    },
    quiz: [
      {
        question: "Která z následujících metod poskytuje nejpřesnější odhad glomerulární filtrace (GFR) nezávisle na svalové hmotě pacienta?",
        options: [
          "Měření clearance kreatininu bez sběru moči",
          "Stanovení koncentrace cystatinu C v séru a výpočet eGFR",
          "Měření celkového vylučování urey močí",
          "Zvážení pacienta nalačno"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Kreatinin je produkt svalového metabolismu a jeho hladina závisí na svalové hmotě pacienta.",
          "Správně! Cystatin C je nízkomolekulární protein produkovaný konstantní rychlostí všemi jadernými buňkami těla. Jeho hladina v séru je nezávislá na svalové hmotě, stravě i pohlaví, což z něj činí ideální marker pro přesný odhad eGFR.",
          "Nesprávně. Urea je silně ovlivněna příjmem bílkovin a katabolismem, pro přesný odhad GFR se nepoužívá.",
          "Nesprávně. Hmotnost pacienta sama o sobě GFR neměří."
        ]
      }
    ]
  },
  "pract-27": {
    summary: "Laboratorní markery ikteru a cholestázy odlišují nekonjugovanou hyperbilirubinémii od obstrukčního městnání žluči. Stanovuje se bilirubin a enzymy ALP a GGT.",
    keyTerms: ["Konjugovaný bilirubin", "Nekonjugovaný bilirubin", "Cholestáza", "ALP a GGT", "Hemolytický ikterus", "Obstrukční ikterus"],
    richContent: {
      significance: "Diferenciální diagnostika žloutenek a průkaz poruchy tvorby či odtoku žluči.",
      high: "Nekonjugovaný bilirubin (prehepatální ikterus u hemolýzy). Konjugovaný bilirubin, ALP a GGT (posthepatální ikterus u mechanické obstrukce žlučovodů tumoru či litiázou, hepatocelulární poškození).",
      low: "Nízké hladiny bilirubinu nemají klinickou významnost.",
      method: "Fotometrické měření bilirubinu v séru chemickou reakcí s diazotovanou kyselinou sulfanilovou (Jendrassik-Grof)."
    },
    quiz: [
      {
        question: "Jaký laboratorní nález je charakteristický pro posthepatální (mechanický/obstrukční) ikterus?",
        options: [
          "Vysoký nekonjugovaný bilirubin, normální ALP a tmavá stolice",
          "Vysoký konjugovaný bilirubin v séru, bilirubinurie, acholická (světlá) stolice a výrazně zvýšené ALP a GGT",
          "Pokles bilirubinu pod detekovatelnou mez",
          "Zvýšení hemoglobinu v moči"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Nekonjugovaný bilirubin stoupá u hemolýzy, stolice je tmavá (pleiochromní).",
          "Správně! Překážka brání odtoku žluči do střeva. Konjugovaný bilirubin se hromadí v játrech, uniká do krve a protože je rozpustný ve vodě, odchází do moči (bilirubinurie). Stolice je světlá (acholická), protože chybí stercobilin. ALP a GGT stoupají z důvodu podráždění epitelu žlučovodů.",
          "Nesprávně. Bilirubin naopak stoupá.",
          "Nesprávně. Hemoglobinurie svědčí pro intravaskulární hemolýzu."
        ]
      }
    ]
  },
  "pract-28": {
    summary: "Vyšetření aktivity neuronů pomocí EEG slouží k diagnostice epileptických záchvatů a závažných encefalopatií. Zaznamenává bioelektrické napěťové změny mozkové kůry pomocí skalpových elektrod.",
    keyTerms: ["Elektroencefalografie", "Alfa / Beta / Theta / Delta rytmy", "Epileptiformní aktivita (hroty)", "Kóma a encefalopatie", "Brain death (smrt mozku)"],
    richContent: {
      significance: "Snímání bioelektrické aktivity neuronů mozkové kůry k lokalizaci záchvatové aktivity a hodnocení difúzního poškození mozku.",
      high: "Přítomnost patologických vln pomalých rytmů (theta, delta u dospělých v bdělém stavu značí encefalopatii či strukturální léze). Hroty a komplexy hrot-vlna (epileptiformní výboje).",
      low: "Útlum aktivity, amplituda klesá pod 2 uV. Izoelektrická linie (plochá EKG/EEG křivka - splnění kritérií pro smrt mozku).",
      method: "Elektroencefalografie snímající signál z pokožky hlavy (skalpu) standardním zapojením 21 elektrod (systém 10-20)."
    },
    quiz: [
      {
        question: "Co na EEG vyšetření potvrzuje diagnózu smrti mozku u pacienta v hlubokém kómatu?",
        options: [
          "Převaha alfa rytmu v týlních svodech",
          "Izoelektrická linie (plochá křivka bez bioelektrické aktivity mozkové kůry trvající i při stimulaci)",
          "Přítomnost mnohočetných hrotů a vln o frekvenci 3 Hz",
          "Zvýšení napětí signálu nad 150 uV"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Alfa rytmus je normální pro bdělého, odpočívajícího člověka se zavřenýma očima.",
          "Správně! Smrt mozku je definována jako ireverzibilní ztráta všech mozkových funkcí včetně kmene. Absence jakékoliv elektrické aktivity kůry (elektrocerebrální ticho / izoelektrická čára) je klíčovým průkazem.",
          "Nesprávně. Hroty a vlny značí epileptiformní aktivitu, což dokazuje živý mozek.",
          "Nesprávně. Zvýšené napětí neindikuje smrt mozku."
        ]
      }
    ]
  },
  "pract-29": {
    summary: "Spirometrie je základní funkční vyšetření plic měřící objemy a průtoky vydechovaného vzduchu. Pomáhá spolehlivě rozlišit obstrukční ventilační poruchu od restrikční.",
    keyTerms: ["Vitální kapacita (FVC)", "Úsilný výdech (FEV1)", "Tiffeneauův index (FEV1/FVC)", "Křivka průtok-objem", "Spirometr"],
    richContent: {
      significance: "Objektivní posouzení funkční zdatnosti plicního parenchymu a průchodnosti dýchacích cest.",
      high: "Vyšší hodnoty plicních objemů u trénovaných sportovců.",
      low: "Pokles FVC pod 80 % (restrikce), pokles FEV1 a indexu FEV1/FVC pod 70 % (obstrukce). Pokles PEF (bronchospasmus).",
      method: "Pacient provede maximální nádech a následně úsilný rychlý exspirium do spirometru."
    },
    quiz: [
      {
        question: "Který spirometrický manévr a parametr je klíčový pro hodnocení úsilného výdechu a průchodnosti bronchů?",
        options: [
          "Měření dechového objemu při klidném dýchání",
          "FEV1 (objem vydechnutý za první sekundu úsilného výdechu po maximálním nádechu)",
          "Měření funkční reziduální kapacity heliovou metodou",
          "Měření maximálního nádechového tlaku"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Klidné dýchání neodhalí latentní obstrukci.",
          "Správně! FEV1 (Forced Expiratory Volume in 1 second) je nejdůležitějším parametrem pro průkaz bronchiálního zúžení, protože ucpání cest brání rychlému vyfouknutí vzduchu.",
          "Nesprávně. Heliová metoda měří TLC, ne průchodnost bronchů.",
          "Nesprávně. Nádechový tlak hodnotí sílu svalů, ne obstrukci."
        ]
      }
    ]
  },
  "pract-30": {
    summary: "Předtransfúzní vyšetření zajišťuje imunologickou kompatibilitu mezi krví dárce a příjemce. Skládá se z ověření krevní skupiny, screeningu protilátek a provedení křížové zkoušky.",
    keyTerms: ["Křížová zkouška (crossmatch)", "Krevní skupina AB0 / Rh", "Aglutinace", "Hemolytická transfúzní reakce", "Příjemce vs. Dárce"],
    richContent: {
      significance: "Absolutní prevence rozvoje akutní imunitní hemolytické reakce (často fatální) po podání inkompatibilní krve.",
      high: "Pozitivní křížová zkouška (aglutinace / shlukování) znamená inkompatibilitu krví dárce a příjemce – krev se nesmí podat.",
      low: "Negativní reakce (aglutinace nenastane) – krev je kompatibilní a bezpečná k podání.",
      method: "Smíchání séra příjemce s erytrocyty dárce (křížová zkouška) a kontrola krevní skupiny AB0 a Rh u lůžka pacienta (Sanguitest)."
    },
    quiz: [
      {
        question: "Co je podstatou provedení 'křížové zkoušky' (crossmatch) před podáním krevní transfúze?",
        options: [
          "Smíchání erytrocytů příjemce se sérem dárce k ověření srážlivosti",
          "Smíchání séra příjemce s erytrocyty dárce k ověření, zda příjemce nemá v krvi hotové protilátky proti krvinkám dárce (riziko aglutinace)",
          "Pouhé chemické stanovení pH obou vzorků",
          "Měření počtu destiček v dárcovském vaku"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Transfúzní reakci vyvolávají protilátky v těle příjemce proti podávaným erytrocytům, ne naopak.",
          "Správně! Hlavní křížový pokus testuje přítomnost nepravidelných aloprotilátek v séru příjemce. Pokud tyto protilátky existují, navážou se na erytrocyty dárce, vyvolají aglutinaci a po transfúzi by došlo k masivní intravaskulární hemolýze.",
          "Nesprávně. pH krve transfúzní kompatibilitu neurčuje.",
          "Nesprávně. Destičky se u křížové zkoušky erytrocytů netestují."
        ]
      }
    ]
  },
  "pract-31": {
    summary: "Vyšetření iontogramu stanovuje koncentraci klíčových elektrolytů v séru. Odchylky v hladinách sodíku a draslíku mohou vážně narušit hydrataci a elektrickou stabilitu myokardu.",
    keyTerms: ["Hyponatrémie / Hypernatrémie", "Hypokalémie / Hyperkalémie", "Draslík (K+)", "Sodík (Na+)", "Srdeční arytmie", "Vnitřní prostředí"],
    richContent: {
      significance: "Sledování osmolarity, hydratace a membránových excitabilních potenciálů (srdce, nervy) stanovením hladiny sodíku, draslíku, chloridů a vápníku.",
      high: "Hyperkalémie > 5.2 mmol/l (renální selhání, metabolická acidóza - riziko zástavy v diastole), hypernatrémie > 145 mmol/l (dehydratace, hyperosmolarita), hyperkalcémie (riziko zkrácení QT).",
      low: "Hypokalémie < 3.5 mmol/l (diuretika, zvracení - riziko maligních arytmií, ploché T), hyponatrémie < 135 mmol/l (převodnění, edém mozku).",
      method: "Iontově selektivní elektrody (ISE) měřící elektrický potenciál iontů v krevním séru."
    },
    quiz: [
      {
        question: "Jaký patofyziologický účinek a EKG projev má závažná hyperkalémie (> 6.5 mmol/l)?",
        options: [
          "Zvyšuje klidový membránový potenciál (depolarizuje buňky) a na EKG se projeví vysokými hrotitými vlnami T a rozšířením komplexu QRS s rizikem fibrilace komor",
          "Snižuje klidový membránový potenciál (hyperpolarizuje) a na EKG vyvolá depresi ST a vznik vlny U",
          "Urychluje srdeční frekvenci na 200/min bez vlivu na tvar vln",
          "Vyvolá okamžitý spasmus krčních tepen"
        ],
        correct: 0,
        explanations: [
          "Správně! Draslík určuje klidový membránový potenciál ($E_k$). Při vysoké extracelulární koncentraci se potenciál stává pozitivnějším (buňky se depolarizují), což zpomaluje vedení a narušuje repolarizaci (vysoké T, široké QRS, ztráta P). Hrozí komorová fibrilace a asystolie.",
          "Nesprávně. Hyperpolarizaci a vlnu U vyvolává hypokalémie.",
          "Nesprávně. Hyperkalémie srdeční frekvenci spíše tlumí a prodlužuje vedení.",
          "Nesprávně. Hyperkalémie nepůsobí spasmus krčních tepen."
        ]
      }
    ]
  },
  "pract-32": {
    summary: "Kolonoskopie je endoskopická metoda k přímé vizualizaci tlustého střeva. Slouží k screeningu kolorektálního karcinomu a diagnostice nespecifických střevních zánětů.",
    keyTerms: ["Endoskopie", "Ulcerózní kolitida", "Crohnova choroba", "Polypóza", "Biopsie sliznice", "Screening karcinomu"],
    richContent: {
      significance: "Vizuální vyšetření tlustého střeva, možnost odběru histologických vzorků (biopsie) a terapeutických výkonů (polypektomie).",
      high: "Nález patologií: ulcerace, krvácení, polypy, zánětlivé změny (kontinuální u ulcerózní kolitidy, transmurální a segmentální u Crohnovy choroby).",
      low: "Normální makroskopický nález na sliznici tračníku a konečníku.",
      method: "Zavedení flexibilního kolonoskopu řitním otvorem za insuflace plynu (CO2) po vyčištění střeva (příprava laxativy)."
    },
    quiz: [
      {
        question: "Jaký kolonoskopický nález pomáhá rozlišit Crohnovu chorobu od ulcerózní kolitidy?",
        options: [
          "Crohnova choroba postihuje výhradně konečník",
          "Ulcerózní kolitida vykazuje segmentální a přeskočivé postižení celé stěny",
          "Crohnova choroba má segmentální (přeskočivé) postižení, postihuje celou šíři stěny a často terminální ileum, zatímco ulcerózní kolitida postihuje sliznici kontinuálně od konečníku",
          "Kolonoskopie nedokáže tyto záněty odlišit"
        ],
        correct: 2,
        explanations: [
          "Nesprávně. Konečník je téměř vždy postižen u ulcerózní kolitidy, u Crohnovy choroby bývá ušetřen.",
          "Nesprávně. Segmentální postižení je typické pro Crohnovu chorobu.",
          "Správně! Ulcerózní kolitida je povrchový zánět (sliznice a podsliznice) postupující kontinuálně od rekta proximálně. Crohnova choroba je transmurální zánět postihující jakoukoli část GIT, typicky s nepostiženými úseky sliznice (přeskočivé léze).",
          "Nesprávně. Kolonoskopie s biopsií je hlavní rozlišovací metodou."
        ]
      }
    ]
  },
  "pract-33": {
    summary: "Vyšetření funkce tubulů zkoumá schopnost ledvin koncentrovat a acidifikovat moč. Testy se využívají k diagnostice diabetes insipidus a renální tubulární acidózy.",
    keyTerms: ["Osmolarita moči", "Koncentrační test", "Renální tubulární acidóza", "Diabetes insipidus", "Aquaporiny", "Acidifikační test"],
    richContent: {
      significance: "Posouzení tubulární reabsorpce vody a iontů a sekrece vodíkových iontů (udržení acidobazické rovnováhy).",
      high: "Vysoká osmolarita moči (> 800-1000 mOsm/kg) po deprivaci vody (správná koncentrační schopnost zdravých tubulů).",
      low: "Nízká osmolarita moči (isostenurie ~ 300 mOsm/kg) při žíznění (renální tubulární poškození, chronická intersticiální nefritida, diabetes insipidus). Nízké pH moči po zátěži amoniakem svědčí o dobré acidifikační schopnosti.",
      method: "Koncentrační pokus žízněním (odpírání tekutin) nebo podáním analogu ADH (desmopresinový test). Acidifikační test s podáním NH4Cl."
    },
    quiz: [
      {
        question: "Jak se změní osmolarita moči u pacienta s poškozením ledvinných tubulů při koncentračním pokusu žízněním?",
        options: [
          "Stoupne nad 1200 mOsm/kg",
          "Zůstane nízká, fixovaná kolem osmolarity plazmy (isostenurie, cca 290-300 mOsm/kg), protože tubuly nedokážou zpětně vstřebat vodu",
          "Klesne na nulu",
          "Stoupne v důsledku sekrece inzulínu"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Vysoká osmolarita značí dobrou funkci tubulů.",
          "Správně! Při poškození tubulů (např. intersticiální nefritida, chronické selhání) ledviny ztrácejí schopnost vytvářet hyperosmolární dřeň a vstřebávat vodu přes aquaporiny. Moč se nedokáže zkoncentrovat a odchází se stejnou osmolaritou, jakou má plazma (isostenurie).",
          "Nesprávně. Osmolarita na nulu klesnout nemůže, moč vždy obsahuje rozpuštěné látky.",
          "Nesprávně. Inzulín s koncentrační schopností tubulů nesouvisí."
        ]
      }
    ]
  },
  "pract-34": {
    summary: "Koronarografie je invazivní kontrastní vyšetření věnčitých tepen. Představuje zlatý standard pro lokalizaci koronárních stenóz a provádění angioplastiky (PCI) u infarktu.",
    keyTerms: ["Koronární angiografie", "Stenóza tepny", "Kontrastní látka", "Perkutánní koronární intervence (PCI)", "Katetrizace srdce", "Angina pectoris"],
    richContent: {
      significance: "Přímé zobrazení věnčitých tepen k detekci a posouzení závažnosti aterosklerotických plátů a k případnému terapeutickému zprůchodnění (angioplastika, stent).",
      high: "Průkaz významného zúžení (stenóza nad 70 % průsvitu cévy je považována za hemodynamicky významnou, vyvolávající ischemii).",
      low: "Hladké koronární arterie bez zúžení (vyloučení koronární nemoci jako příčiny bolesti na hrudi).",
      method: "Invazivní zavedení katetru přes a. radialis (na ruce) nebo a. femoralis (v třísle) pod rentgenovou (skiaskopickou) kontrolou s aplikací jodové kontrastní látky přímo do ústí věnčitých tepen."
    },
    quiz: [
      {
        question: "Co je bezprostředním terapeutickým krokem, který lze provést během koronarografie při nálezu akutního uzávěru tepny u pacienta s infarktem (STEMI)?",
        options: [
          "Podání perorálního aspirinu a propuštění domů",
          "Perkutánní koronární intervence (PCI) – zprůchodnění tepny balónkem a zavedení stentu (angioplastika)",
          "Okamžitá amputace levé ruky",
          "Provedení magnetické rezonance srdce na sále"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Aspirin se podává předem a uzávěr sám neodstraní.",
          "Správně! Koronarografie je diagnostická, ale umožňuje okamžitou terapeutickou intervenci (PCI). Pomocí balónku se mechanicky rozruší okludující trombus (reperfúze) a vloží se kovová výztuž (stent) k udržení průchodnosti.",
          "Nesprávně. Amputace ruky nemá s ošetřením koronárních tepen nic společného.",
          "Nesprávně. MR srdce je dlouhé vyšetření a na sále se při infarktu neprovádí."
        ]
      }
    ]
  },
  "pract-35": {
    summary: "Vyšetření intrakraniálního tlaku a hlavových nervů posuzuje riziko herniace mozku a ložiskové léze. Zvýšený ICP ohrožuje kmenové funkce a vyžaduje monitorování.",
    keyTerms: ["Intrakraniální tlak (ICP)", "Cushingův reflex", "Hlavové nervy (n. III, VII)", "Anizokorie", "Herniace mozkového kmene", "Glasgow Coma Scale"],
    richContent: {
      significance: "Monitorování tlaku uvnitř lebky u závažných poškození mozku (kraniotrauma, edém) a zhodnocení integrity mozkového kmene testováním hlavových nervů.",
      high: "Vzestup ICP nad 20 mmHg (intrakraniální hypertenze, riziko vklínění kmene - projevuje se Cushingovou triádou: hypertenze, bradykardie, nepravidelné dýchání).",
      low: "Porucha funkce n. III (n. oculomotorius - projevuje se anizokorií / jednostranně rozšířenou zornicí nereagující na světlo při herniaci spánkového laloku).",
      method: "Zavedení intraventrikulárního či intraparenchymového čidla (tlakového senzoru) skrz trepanační otvor v lebce. Klinické vyšetření reflexů hlavových nervů."
    },
    quiz: [
      {
        question: "Co tvoří tzv. Cushingovu triádu (reflex), která se rozvíjí při nebezpečném vzestupu intrakraniálního tlaku (ICP)?",
        options: [
          "Hypotenze, tachykardie a zrychlené dýchání",
          "Systémová hypertenze, bradykardie a nepravidelné dýchání (bradypnoe)",
          "Horečka, ztuhlost šíje a zvracení",
          "Pokles glukózy, zčervenání kůže a anurie"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Hypotenze a tachykardie jsou známkou oběhového šoku, nikoli Cushingova reflexu.",
          "Správně! Stlačením mozkových cév vysokým ICP dojde k lokální ischemii v prodloužené míše. Tělo reaguje masivním zvýšením systémového krevního tlaku k udržení CPP. Baroreceptory následně reagují zpomalením tepu (bradykardie) a dochází k útlumu dechového centra.",
          "Nesprávně. Toto jsou známky meningeálního dráždění.",
          "Nesprávně. Tyto příznaky nepatří do Cushingovy triády nitrolební hypertenze."
        ]
      }
    ]
  },
  "pract-36": {
    summary: "Vyšetření funkce hypofýzy posuzuje tvorbu regulačních a exkrečních hormonů. Využívá bazální stanovení hormonů v séru a dynamické stimulační/supresní testy.",
    keyTerms: ["Adenohypofýza", "Neurohypofýza (ADH)", "ACTH / TSH / LH / FSH", "Růstový hormon (GH)", "Prolaktin", "Insulínová hypoglykémie"],
    richContent: {
      significance: "Diagnostika chorob hypothalamo-hypofyzární osy (tumory, hypofunkce, panhypopituitarismus).",
      high: "Vysoký prolaktin (prolaktinom), vysoký růstový hormon (akromegalie u dospělých, gigantismus u dětí), vysoké ACTH (Cushingova nemoc).",
      low: "Deficit ADH (centrální diabetes insipidus - polyurie), deficit všech hormonů (panhypopituitarismus, Sheehanův syndrom po těžkém poporodním krvácení).",
      method: "Měření bazálních koncentrací hormonů v séru, stimulační testy (inzulínový toleranční test pro růstový hormon a ACTH), supresní testy (podání glukózy u akromegalie)."
    },
    quiz: [
      {
        question: "Který syndrom je charakterizován kompletním selháním funkce předního laloku hypofýzy (panhypopituitarismem) v důsledku ischemické nekrózy při masivním poporodním krvácení?",
        options: [
          "Connův syndrom",
          "Sheehanův syndrom",
          "Cushingův syndrom",
          "Zollinger-Ellisonův syndrom"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Connův syndrom je hyperaldosteronismus.",
          "Správně! Během těhotenství se hypofýza fyziologicky zvětšuje (hypertrofie laktotrofních buněk), což ji činí extrémně citlivou na hypoperfuzi. Masivní poporodní krvácení a šok vyvolají ischemii a nekrózu hypofýzy (Sheehanův syndrom) se ztrátou všech jejích hormonů.",
          "Nesprávně. Cushingův syndrom je nadprodukce kortizolu.",
          "Nesprávně. Zollinger-Ellisonův syndrom je gastrin produkující tumor vyvolávající peptické vředy."
        ]
      }
    ]
  },
  "pract-37": {
    summary: "Posouzení stavu vědomí rozlišuje kvantitativní a kvalitativní poruchy. Glasgow Coma Scale (GCS) objektivně hodnotí hloubku bezvědomí na základě reakcí očí, řeči a motoriky.",
    keyTerms: ["Glasgow Coma Scale (GCS)", "Kvantitativní poruchy (somnolence, sopor, kóma)", "Kvalitativní poruchy (delirium, zmatenost)", "Motorická odpověď", "Otevírání očí"],
    richContent: {
      significance: "Rychlé, objektivní zhodnocení závažnosti postižení CNS a hloubky bezvědomí, klíčové pro triage a indikaci zajištění dýchacích cest.",
      high: "GCS 15 bodů (plně orientovaný pacient). Kvalitativní poruchy (delirium se zvýšenou aktivitou sympatiku, neklidem, halucinacemi).",
      low: "Pokles GCS pod 15. Hodnota GCS ≤ 8 bodů definuje těžké kóma a je absolutní indikací k intubaci a umělé plicní ventilaci (ztráta obranných reflexů dýchacích cest).",
      method: "Hodnocení tří reakcí: otevírání očí (1-4 body), slovní odpověď (1-5 bodů) a nejlepší motorická odpověď (1-6 bodů)."
    },
    quiz: [
      {
        question: "U jaké hodnoty skóre Glasgow Coma Scale (GCS) je nutné pacienta bezprostředně intubovat kvůli riziku aspirace ze ztráty obranných dechových reflexů?",
        options: [
          "GCS 14 bodů",
          "GCS 8 bodů a méně",
          "GCS 12 bodů",
          "Pouze při GCS 3 body (smrt mozku)"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. GCS 14 je téměř plné vědomí (např. lehká zmatenost).",
          "Správně! Pravidlo 'GCS osm – intubovat' je základním traumatologickým standardem. Při poklesu GCS na 8 a méně dochází k vyhasnutí kašlacího a polykacího reflexu, což bez zajištění dýchacích cest vede k udušení či aspirační pneumonii.",
          "Nesprávně. U GCS 12 je pacient v somnolenci/soporu, ale obvykle má reflexy zachované.",
          "Nesprávně. Čekat na GCS 3 by bylo pro pacienta fatální."
        ]
      }
    ]
  },
  "pract-38": {
    summary: "Vyšetření krevního tlaku u primární hypertenze potvrzuje trvalé zvýšení tlaku bez organické příčiny. Využívá se standardní měření v ordinaci a 24hodinové monitorování (AMTK).",
    keyTerms: ["Esenciální hypertenze", "AMTK", "Tlak v ordinaci vs. domácí měření", "Hypertenze bílého pláště", "Dipper vs. Non-dipper", "Oscilometrie"],
    richContent: {
      significance: "Diagnostika esenciální (primární) hypertenze (cca 90-95 % všech hypertenzí), posouzení kardiovaskulárního rizika a odlišení falešných stavů (bílý plášť).",
      high: "Tlak v ordinaci opakovaně ≥ 140/90 mmHg, nebo průměrný tlak při 24h AMTK ≥ 130/80 mmHg. Profil 'non-dipper' (chybí fyziologický pokles tlaku v noci o 10-20 %, vysoké riziko komplikací).",
      low: "Ortostatická hypotenze (pokles systoly o > 20 mmHg při postavení ze sedu/lehu, riziko synkopy).",
      method: "Auskultační metoda (rtuťový/bezrtuťový tonometr a stetoskop, poslech Korotkovových zvuků) nebo oscilometrická metoda (AMTK přístroje)."
    },
    quiz: [
      {
        question: "Který nález při 24hodinovém monitorování krevního tlaku (AMTK) představuje nejvyšší kardiovaskulární riziko z hlediska orgánového poškození?",
        options: [
          "Tzv. 'white-coat' efekt (zvýšený tlak pouze před lékařem)",
          "Profil 'non-dipper' – chybějící pokles krevního tlaku během spánku o fyziologických 10–20 %",
          "Občasný pokles systolického tlaku na 110 mmHg po jídle",
          "Mírná sinusová bradykardie v noci"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Efekt bílého pláště má nižší riziko a nevyžaduje okamžitou farmakoterapii.",
          "Správně! U pacientů typu 'non-dipper' chybí noční pokles tlaku. Cévy a srdce jsou vystaveny trvalému tlaku i v noci, což vede k rychlému rozvoji hypertrofie levé komory a cévním příhodám.",
          "Nesprávně. Postprandiální pokles je běžný fyziologický jev.",
          "Nesprávně. Noční bradykardie je normální projev zvýšeného tonu parasympatiku."
        ]
      }
    ]
  },
  "pract-39": {
    summary: "Proteiny akutní fáze jsou syntetizovány v játrech v odpovědi na zánětlivé cytokiny. Slouží jako citlivé ukazatele aktivity zánětu, tkáňové nekrózy nebo nádorového bujení.",
    keyTerms: ["Pozitivní proteiny (CRP, Fibrinogen)", "Negativní proteiny (Albumin)", "Interleukin-6", "Imunitní odpověď", "Sarkoidóza a amyloidóza"],
    richContent: {
      significance: "Sledování nespecifické humorální imunitní odpovědi organismu na infekci, trauma, nekrózu (infarkt) či autoimunitní onemocnění.",
      high: "Pozitivní reaktanty: CRP (rychlý vzestup), fibrinogen (zvyšuje viskozitu krve a sedimentaci), ferritin (zásobní železo, stoupá u zánětu), sérový amyloid A (SAA). Indikují probíhající zánět.",
      low: "Negativní reaktanty: albumin (klesá, protože játra přesouvají syntetickou kapacitu na zánětlivé proteiny), transferrin, prealbumin.",
      method: "Elektroforéza bílkovin séra, nefelometrie nebo turbidimetrie pro stanovení jednotlivých proteinů."
    },
    quiz: [
      {
        question: "Proč dochází k poklesu hladiny sérového albuminu (negativního reaktantu akutní fáze) u těžkých zánětů?",
        options: [
          "Albumin se vylučuje slinnými žlázami ve velkém množství",
          "Játra pod vlivem zánětlivých cytokinů (zejména IL-6) tlumí syntézu albuminu a upřednostňují tvorbu pozitivních proteinů akutní fáze (CRP, fibrinogen)",
          "Zánětlivé buňky albumin přímo požírají",
          "Albumin se přeměňuje na hemoglobin"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Albumin se slinami neztrácí.",
          "Správně! Během akutní fáze zánětu cytokiny reorientují proteosyntézu hepatocytů. Tvorba albuminu je potlačena, aby se uvolnily aminokyseliny pro tvorbu proteinů imunitní obrany.",
          "Nesprávně. Imunitní buňky albumin netráví.",
          "Nesprávně. Albumin a hemoglobin jsou odlišné proteiny, vzájemná přeměna není možná."
        ]
      }
    ]
  },
  "pract-40": {
    summary: "Zátěžová vyšetření kardiorespiračního systému hodnotí funkční rezervy srdce a plic. Spiroergometrie analyzuje dechové plyny a EKG při stoupající fyzické zátěži k průkazu latentních patologií.",
    keyTerms: ["Spiroergometrie", "VO2 max", "Anaerobní práh", "Zátěžové EKG", "Ischemický ST segment", "Ergometr"],
    richContent: {
      significance: "Komplexní posouzení funkční kapacity transportního systému pro kyslík při fyzické zátěži, klíčové pro průkaz latentní ischemie a posouzení příčiny námahové dušnosti.",
      high: "Vysoká maximální spotřeba kyslíku (VO2 max) u trénovaných jedinců. Vzestup krevního tlaku a tepu při zátěži (fyziologická hyperkinetická reakce).",
      low: "Nízké VO2 max, časný rozvoj anaerobního prahu (přechod na laktátový metabolismus), deprese ST segmentu na EKG (zátěží indukovaná ischemie myokardu).",
      method: "Stupňovaná fyzická zátěž na bicyklovém ergometru nebo běžícím pásu s kontinuálním snímáním EKG, krevního tlaku a analýzou vdechovaných a vydechovaných plynů obličejovou maskou."
    },
    quiz: [
      {
        question: "Co je hlavním EKG kritériem pro přerušení zátěžového testu (ergometrie) z důvodu rozvoje ischémie myokardu?",
        options: [
          "Vzestup srdeční frekvence nad 120/min",
          "Horizontální nebo descendentní deprese ST segmentu o více než 1.5–2 mm",
          "Vymizení všech vln T na EKG",
          "Mírné zvýšení systolického tlaku"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Vzestup frekvence je při cvičení normální a žádoucí.",
          "Správně! Deprese ST segmentu (horizontální či skloněná dolů) vyvolaná fyzickou zátěží svědčí pro subendokardiální ischemii v důsledku nepoměru mezi zvýšenou potřebou kyslíku (tachykardie) a omezenou dodávkou zúženou koronární tepnou. Je to jasná indikace k ukončení testu.",
          "Nesprávně. Vlny T mohou měnit tvar, ale deprese ST je hlavním specifickým ischemickým kritériem.",
          "Nesprávně. Systolický tlak má při zátěži stoupat, nebezpečný by byl jeho pokles."
        ]
      }
    ]
  },
  "pract-41": {
    summary: "Bronchoskopie je endoskopická metoda umožňující přímou vizualizaci tracheobronchiálního stromu. Slouží k odběru bioptických vzorků, laváži a odstraňování cizích těles z dýchacích cest.",
    keyTerms: ["Flexibilní bronchoskopie", "Bronchoalveolární laváž (BAL)", "Biopsie sliznice", "Cizí těleso", "Bronchiální karcinom", "Hemoptýza"],
    richContent: {
      significance: "Přímé optické vyšetření sliznice trachey a bronchů k diagnostice nádorů, infekcí (odběr sputa, BAL) a k terapeutickému odstranění překážek.",
      high: "Nález patologického ložiska (nádor, obstrukce, slizniční ulcerace), přítomnost krve v dýchacích cestách (hemoptýza), přítomnost cizího tělesa.",
      low: "Normální anatomický obraz bronchiálního stromu s růžovou, hladkou sliznicí.",
      method: "Zavedení flexibilního bronchoskopu nosem nebo ústy v lokální anestezii a mírné sedaci. Odběr bioptického vzorku kleštěmi nebo kartáčkem."
    },
    quiz: [
      {
        question: "Co je hlavním účelem provedení bronchoalveolární laváže (BAL) během bronchoskopie?",
        options: [
          "Mechanické roztažení zúžených bronchů tlakem vody",
          "Instilace fyziologického roztoku do plicního segmentu a jeho následné odsátí k získání buněk a patogenů z alveolárního prostoru k cytologickému a mikrobiologickému rozboru",
          "Vypláchnutí veškerého surfaktantu u zdravých lidí",
          "Měření difúzní kapacity plic"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. K roztažení bronchů se používají bronchodilatancia nebo stenty, ne výplach.",
          "Správně! BAL umožňuje získat tekutinu s buněčným a nebuněčným materiálem z nejhlubších částí plic (alveolů). Analýza pomáhá diagnostikovat např. pneumocystovou pneumonii, plicní fibrózy či sarkoidózu na základě zastoupení buněčných typů (lymfocyty, makrofágy).",
          "Nesprávně. Vypláchnutí surfaktantu by vyvolalo kolaps plic, to není účelem.",
          "Nesprávně. Spirometrie a difuze se provádějí neinvazivně, ne bronchoskopií."
        ]
      }
    ]
  },
  "pract-42": {
    summary: "Vyšetření fibrinolýzy hodnotí funkční stav systému odbourávání fibrinových sraženin. Zahrnuje stanovení D-dimerů, euglobulinové lýzy a hladiny plazminogenu k diagnostice hyperfibrinolýzy či vyloučení tromboembolických stavů.",
    keyTerms: ["Fibrinolýza", "D-dimer", "Plazminogen", "Euglobulinová lýza", "t-PA", "Plazmin"],
    richContent: {
      significance: "Posouzení schopnosti organismu rozpouštět krevní sraženiny a vyloučení akutní trombózy či plicní embolie.",
      high: "Zvýšená hladina D-dimerů (marker degradace stabilizovaného fibrinu) u hluboké žilní trombózy, plicní embolie, DIC, zánětů, těhotenství či malignit.",
      low: "Snížená aktivita fibrinolytických faktorů (např. deficit t-PA) přispívá k trombofilnímu stavu.",
      method: "Euglobulinová lýza (klasický test), stanovení D-dimerů latexovou aglutinací nebo ELISA, fotometrické stanovení plazminogenu."
    },
    quiz: [
      {
        question: "Která z následujících látek je hlavním enzymem přímo zodpovědným za štěpení fibrinu při fibrinolýze?",
        options: [
          "Trombin",
          "Plazmin (aktivovaný z plazminogenu pomocí t-PA)",
          "Faktor VIII",
          "Fibrinogen"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Trombin fibrin naopak tvoří z fibrinogenu.",
          "Správně! Plazmin je serinová proteáza, která selektivně štěpí fibrinová a fibrinogenová vlákna na degradační produkty (FDP), včetně D-dimerů.",
          "Nesprávně. Faktor VIII je kofaktor koagulační kaskády.",
          "Nesprávně. Fibrinogen je prekurzor fibrinu."
        ]
      }
    ]
  },
  "pract-43": {
    summary: "Vyšetření parametrů plicní restrikce potvrzuje snížení celkového plicního objemu. K diagnostice je nutné stanovení celkové plicní kapacity (TLC) a reziduálního objemu pomocí bodypletysmografie.",
    keyTerms: ["Plicní restrikce", "Celková plicní kapacita (TLC)", "Vitální kapacita (FVC)", "Bodypletysmografie", "Poddajnost plic (compliance)", "Tiffeneauův index"],
    richContent: {
      significance: "Průkaz a kvantifikace restrikční ventilační poruchy (redukce funkčního plicního parenchymu, např. u plicní fibrózy, nebo omezení pohybu hrudníku).",
      high: "Tiffeneauův index (FEV1/FVC) je normální nebo zvýšený (např. 85-90 %, protože plíce jsou sice malé, ale dýchací cesty jsou volné a elastický zpětný ráz plic je vysoký).",
      low: "Pokles celkové plicní kapacity (TLC < 80 % normy - nejdůležitější kritérium restrikce) a pokles vitální kapacity (FVC < 80 %). Pokles poddajnosti plic (compliance).",
      method: "Celotělová bodypletysmografie (měření tlakových změn v uzavřené kabině k určení reziduálního objemu a TLC) nebo heliová zřeďovací metoda."
    },
    quiz: [
      {
        question: "Který spirometrický a bodypletysmografický nález je nezbytný pro definitivní potvrzení restrikční ventilační poruchy plic?",
        options: [
          "Pokles Tiffeneauova indexu pod 70 %",
          "Pokles celkové plicní kapacity (TLC) pod 80 % náležité hodnoty při normálním nebo zvýšeném poměru FEV1/FVC",
          "Vzestup reziduálního objemu nad 150 %",
          "Zvýšení plicní poddajnosti (compliance)"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Pokles indexu pod 70 % definuje obstrukci.",
          "Správně! Samotný pokles FVC v běžné spirometrii může být způsoben i těžkou obstrukcí (air trapping). K definitivnímu potvrzení restrikce musíme změřit TLC (která zahrnuje i reziduální objem) a prokázat její snížení pod 80 % normy.",
          "Nesprávně. Reziduální objem stoupá u obstrukcí, u restrikce klesá spolu s celou TLC.",
          "Nesprávně. U plicních restrikcí (např. fibrózy) je plíce tuhá, poddajnost (compliance) tedy klesá."
        ]
      }
    ]
  },
  "pract-44": {
    summary: "Gastroskopie je optické endoskopické vyšetření jícnu, žaludku a dvanáctníku. Umožňuje přímou diagnostiku zánětů, peptických vředů a odběr vzorků na Helicobacter pylori.",
    keyTerms: ["Endoskopie", "Peptický vřed", "Refluxní esofagitida", "Helicobacter pylori (biopsie)", "Slizniční léze", "Krvácení z varixů"],
    richContent: {
      significance: "Optická inspekce sliznice horní části trávicí trubice k diagnostice zánětů, vředové choroby, tumorů a řešení krvácení (např. ligace jícnových varixů).",
      high: "Nález slizničních defektů (peptický vřed žaludku či duodena, eroze sliznice), přítomnost jícnových varixů, pozitivní rychlý ureázový test na Helicobacter pylori.",
      low: "Normální makroskopický obraz sliznice jícnu, žaludku (bez známek gastritidy) a duodena.",
      method: "Zavedení ohebného gastroskopu ústy (per os) do jícnu, žaludku a duodena po lokálním znecitlivění hltanu lidokainem u lačného pacienta."
    },
    quiz: [
      {
        question: "Jak se provádí přímý průkaz Helicobacter pylori ze sliznice žaludku během gastroskopického vyšetření?",
        options: [
          "Měřením pH žaludeční šťávy",
          "Odběrem bioptického vzorku sliznice (z antra) a provedením rychlého ureázového testu (CLO-test) nebo histologickým vyšetřením",
          "Pouhým vizuálním pozorováním bakterií optikou přístroje",
          "Měřením vylučování amylázy"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. pH žaludku neurčuje přítomnost bakterie specificky.",
          "Správně! Helicobacter pylori produkuje enzym ureázu. Bioptický vzorek sliznice se vloží do média s močovinou a indikátorem pH. Pokud je bakterie přítomna, ureáza rozštěpí močovinu na amoniak, pH stoupne a indikátor změní barvu (rychlý ureázový test).",
          "Nesprávně. Bakterie jsou mikroskopické a gastroskopem je nelze přímo vidět.",
          "Nesprávně. Amylázu produkuje slinivka a slinné žlázy, Helicobacter ne."
        ]
      }
    ]
  },
  "pract-45": {
    summary: "Základní vyšetření reprodukčního systému hodnotí plodnost a hormonální regulaci. U mužů analyzuje spermiogram, u žen sleduje hladiny estrogenů, progesteronu a gonadotropinů.",
    keyTerms: ["Spermiogram", "Oligospermie / Asthenospermie", "FSH a LH (gonadotropiny)", "Progesteron (ovulace)", "Prolaktin", "Estradiol"],
    richContent: {
      significance: "Diferenciální diagnostika neplodnosti (infertility) a poruch menstruačního cyklu.",
      high: "Vysoké FSH a LH u primárního hypogonadismu (selhání varlat/vaječníků - chybí negativní zpětná vazba pohlavních hormonů), vysoký prolaktin (tlumí sekreci GnRH a způsobuje amenoreu).",
      low: "Oligozoospermie (< 15 mil. spermií/ml), asthenozoospermie (špatná pohyblivost). Nízký progesteron v luteální fázi cyklu (známka anovulačního cyklu). Nízké FSH/LH u sekundárního hypogonadismu (porucha hypofýzy).",
      method: "Spermiogram (mikroskopické hodnocení objemu, koncentrace, motility a morfologie spermií po 2-5 dnech abstinence). Hormonální profil ze séra."
    },
    quiz: [
      {
        question: "Jaká je interpretace nálezu vysokých hladin gonadotropinů (FSH a LH) a současně velmi nízkých hladin pohlavních hormonů (testosteronu u muže, estradiolu u ženy)?",
        options: [
          "Jedná se o sekundární (centrální) poruchu v hypotalamu",
          "Jedná se o primární (periferní) selhání gonád (hypergonadotropní hypogonadismus), kdy chybí negativní zpětná vazba",
          "Jde o fyziologický stav v období puberty",
          "Nález ukazuje na nadprodukci prolaktinu"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. U centrální poruchy by byly FSH a LH nízké.",
          "Správně! Pokud jsou pohlavní žlázy poškozené (např. po chemoterapii, autoimunitně), netvoří pohlavní hormony. Hypofýza na tento nedostatek reaguje maximální sekrecí regulačních hormonů FSH a LH ve snaze žlázy stimulovat, ty však nereagují.",
          "Nesprávně. V pubertě naopak hormony stoupají společně.",
          "Nesprávně. Prolaktin sekreci gonadotropinů tlumí, byly by tedy nízké."
        ]
      }
    ]
  },
  "pract-46": {
    summary: "Laboratorní markery hemolýzy potvrzují předčasný rozpad červených krvinek. Typickými nálezy jsou pokles haptoglobinu, zvýšení nekonjugovaného bilirubinu, volného hemoglobinu a retikulocytóza.",
    keyTerms: ["Haptoglobin", "Nekonjugovaný bilirubin", "Laktátdehydrogenáza (LDH)", "Retikulocytóza", "Volný hemoglobin", "Hemolytická anémie"],
    richContent: {
      significance: "Průkaz a sledování zvýšené destrukce erytrocytů v oběhu (intravaskulární hemolýza) nebo ve slezině (extravaskulární hemolýza).",
      high: "Zvýšení nekonjugovaného bilirubinu v séru, vzestup LDH (uvolněné z erytrocytů), volný hemoglobin v plazmě a moči (hemoglobinurie u těžké intravaskulární hemolýzy). Výrazná retikulocytóza (kompenzační reakce kostní dřeně).",
      low: "Extrémní pokles až vymizení sérového haptoglobinu (haptoglobin je transportní protein, který se okamžitě váže na volný hemoglobin a tento komplex je rychle vychytán játry).",
      method: "Biochemické a imunochemické stanovení markerů v krvi a moči. Mikroskopické stanovení retikulocytů po barvení supravitálními barvivy."
    },
    quiz: [
      {
        question: "Proč dochází k dramatickému poklesu až vymizení volného haptoglobinu v séru u pacientů s probíhající hemolýzou?",
        options: [
          "Haptoglobin se přeměňuje na erytropoetin",
          "Haptoglobin je spotřebován vazbou na volný hemoglobin uvolněný z rozpadlých erytrocytů, a tento komplex je odstraňován z oběhu",
          "Slezina haptoglobin filtruje a ničí",
          "Zánět tlumí jeho produkci v kostech"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Haptoglobin se na EPO nemění.",
          "Správně! Haptoglobin funguje jako 'zametač' volného hemoglobinu v plazmě. Zabraňuje tomu, aby volný hemoglobin poškodil ledviny (vyvolal ATN). Vazba je velmi těsná a komplex hemoglobin-haptoglobin je během několika minut vychytán hepatocyty, což vede k vyčerpání volného haptoglobinu v séru.",
          "Nesprávně. Komplex odstraňují játra, nikoli slezina volný haptoglobin.",
          "Nesprávně. Haptoglobin se syntetizuje v játrech, ne v kostech."
        ]
      }
    ]
  },
  "pract-47": {
    summary: "Vyšetření bílé krevní řady hodnotí celkový počet leukocytů a jejich diferenciální rozpočet. Umožňuje diagnostikovat infekce, záněty a hematologické malignity (leukémie).",
    keyTerms: ["Leukocyty", "Neutrofily (posun doleva)", "Lymfocyty", "Leukocytóza vs. Leukopenie", "Blasty", "Diferenciální krevní obraz"],
    richContent: {
      significance: "Hodnocení stavu celkové celulární imunity, reakce na infekční agens, alergické reakce a screening nádorových onemocnění krvetvorby.",
      high: "Leukocytóza (> 10x10^9/l). Neutrofilie s posunem doleva (zvýšení mladých forem - tyčí u akutního bakteriálního zánětu), lymfocytóza (virové infekce), eosinofilie (alergie, parazitózy). Přítomnost blastů (akutní leukémie).",
      low: "Leukopenie (< 4x10^9/l) a neutropenie (útlum krvetvorby po chemoterapii, virové infekce - hrozí závažné infekce při poklesu pod 0.5x10^9/l).",
      method: "Automatické analyzátory (impedance, průtoková cytometrie) a mikroskopický nátěr periferní krve barvený dle Pappenheima (diferenciální rozpočet)."
    },
    quiz: [
      {
        question: "Co patofyziologicky vyjadřuje pojem 'posun doleva' v diferenciálním rozpočtu bílé krevní řady?",
        options: [
          "Zvýšení podílu lymfocytů na úkor neutrofilů",
          "Přítomnost nezralých forem granulocytů (zejména tyčí a metamyelocytů) v periferní krvi, což svědčí o vyplavení rezerv z kostní dřeně při zánětu",
          "Přesun bílých krvinek do levé hemisféry mozku",
          "Pokles celkového počtu leukocytů pod 2 x 10^9/l"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Lymfocytóza je typická pro virové záněty, nesouvisí s posunem doleva.",
          "Správně! Při závažném zánětu (bakteriální infekce) poptávka po neutrofilech převýší kapacitu zralých forem v oběhu. Kostní dřeň začne vyplavovat mladší formy – tyče, metamyelocyty (které jsou na vývojovém schématu zakresleny 'vlevo' od zralých segmentů).",
          "Nesprávně. Jde o humorný distrakční výrok.",
          "Nesprávně. Pokles počtu je leukopenie, nikoliv posun doleva."
        ]
      }
    ]
  },
  "pract-48": {
    summary: "Vyšetření funkce štítné žlázy a příštítných tělísek hodnotí endokrinní a vápníkovou homeostázu. Diagnostika se opírá o stanovení TSH, fT4, parathormonu a hladiny vápníku.",
    keyTerms: ["TSH (thyrotropin)", "Volný tyroxin (fT4)", "Parathormon (PTH)", "Kalcium a Fosfor", "Hypokalcémie vs. Hyperkalcémie", "Zpětná vazba"],
    richContent: {
      significance: "Posouzení sekrece tyroidálních hormonů a hormonů regulujících hladinu ionizovaného vápníku (kalcémie), který je zásadní pro svalové stahy a přenos vzruchů.",
      high: "Vysoké TSH (primární hypotyreóza - chybí zpětná vazba), vysoké fT4 (hypertyreóza, tyreotoxikóza), vysoký parathormon a hyperkalcémie (primární hyperparatyreóza).",
      low: "Nízké TSH (primární hypertyreóza), nízké fT4 (hypotyreóza), nízký parathormon a hypokalcémie (hypoparatyreóza, např. po operaci štítné žlázy).",
      method: "Chemiluminiscenční imunoanalýza ze séra krevního oběhu."
    },
    quiz: [
      {
        question: "Jak se změní hladiny TSH a volného tyroxinu (fT4) v krvi u pacienta s rozvinutou Graves-Basedowovou chorobou (primární autoimunitní hypertyreózou)?",
        options: [
          "TSH je zvýšené a fT4 je snížené",
          "TSH je extrémně potlačené (neměřitelně nízké) a fT4 je výrazně zvýšené",
          "Oba hormony jsou v normě",
          "TSH stoupá a fT4 se nemění"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Toto je profil primární hypotyreózy (např. Hashimotovy tyreoiditidy).",
          "Správně! Autoimunitní protilátky (TRAK) stimulují TSH receptory na štítné žláze, která produkuje obrovské množství fT4. Vysoká hladina fT4 působí silnou negativní zpětnou vazbou na hypofýzu, což vede k téměř úplnému zablokování sekrece TSH.",
          "Nesprávně. U rozvinuté hypertyreózy jsou hodnoty výrazně patologické.",
          "Nesprávně. Negativní zpětná vazba brání vzestupu TSH při vysokém fT4."
        ]
      }
    ]
  },
  "pract-49": {
    summary: "Laboratorní markery rhabdomyolýzy prokazují závažné poškození a rozpad buněk kosterního svalstva. Diagnostika stojí na extrémním zvýšení kreatinkinázy (CK) a myoglobinu v plazmě a moči.",
    keyTerms: ["Kreatinkináza (CK)", "Myoglobin", "Myoglobinurie", "Crush syndrom", "Akutní tubulární nekróza", "Hyperkalémie"],
    richContent: {
      significance: "Detekce rozpadu kosterního svalstva (rhabdomyolýzy), který uvolňuje toxické intracelulární složky ohrožující ledviny.",
      high: "Kreatinkináza (CK) stoupá nad 5-10 tisíc U/l (až na statisíce u těžkých forem), myoglobin v séru stoupá, myoglobinurie (tmavá moč barvy Coca-Coly), hyperkalémie a hyperfosfatémie (uvolnění iontů ze svalových buněk).",
      low: "Normální hladina CK v séru (vylučuje akutní svalovou destrukci).",
      method: "Enzymatické stanovení aktivity celkové kreatinkinázy (CK) a imunochemický průkaz myoglobinu."
    },
    quiz: [
      {
        question: "Jaký patofyziologický mechanismus spojuje těžkou rhabdomyolýzu s rozvojem akutního poškození ledvin (AKI)?",
        options: [
          "Přímé uvolnění inzulínu, který blokuje ledvinnou tepnu",
          "Uvolněný myoglobin vyvolává přímou toxicitu na buňky proximálního tubulu, reaguje s Tamm-Horsfallovým proteinem za vzniku obstrukčních válců a způsobuje intrarenální vazokonstrikci",
          "Myoglobin blokuje uretery v ledvinné pánvičce mechanicky",
          "Svalové buňky spotřebují veškerou vodu z krevního oběhu"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Inzulín s tímto procesem nesouvisí.",
          "Správně! Volný myoglobin filtrovaný do moči je v kyselém prostředí tubulů nefrotoxický (generuje kyslíkové radikály). Precipituje s proteiny a ucpává tubuly (obstrukce). Navíc dochází k vazokonstrikci a ischemii dřeně ledvin.",
          "Nesprávně. Ucpání se děje mikroskopicky v tubulech, ne v makroskopických močovodech (ureterech).",
          "Nesprávně. Přesun vody do poškozených svalů (svalový edém) sice způsobuje hypovolémii, ale hlavním patomechanismem poškození ledvin je přímá toxicita a tubulární obstrukce myoglobinem."
        ]
      }
    ]
  },
  "pract-50": {
    summary: "Srdeční katetrizace a měření tlaků v srdečních oddílech je invazivní metoda k hodnocení srdeční hemodynamiky. Umožňuje stanovení tlakových gradientů, minutového výdeje a přítomnosti zkratů.",
    keyTerms: ["Pravostranná katetrizace", "Tlak v pravé komoře", "Tlakový gradient", "Chlopenní vady", "Měření saturace kyslíku", "Srdeční výdej"],
    richContent: {
      significance: "Invazivní hemodynamické zhodnocení srdečních chlopní, nitrosrdečních tlaků, přítomnosti vrozených zkratových vad a výpočet srdečního výdeje (Fickův princip).",
      high: "Vysoký tlak v pravé síni a komoře (pravostranné selhání, plicní embolie), vysoký systolický tlak v levé komoře a tlakový gradient (aortální stenóza). Nárůst saturace kyslíku v pravé síni/komoře (levopravý zkrat - ASD/VSD).",
      low: "Nízký srdeční index (srdeční výdej přepočtený na plochu těla) u kardiogenního šoku.",
      method: "Zavedení katetru přes v. femoralis (pravé srdce) nebo retrográdně přes a. femoralis (levé srdce) pod rentgenovou kontrolou přímo do srdečních oddílů."
    },
    quiz: [
      {
        question: "Co indikuje zjištění neočekávaně zvýšené saturace kyslíku v krvi odebrané z pravé komory (ve srovnání s krví z pravé síně) během srdeční katetrizace?",
        options: [
          "Přítomnost chlopenní nedomykavosti mitrální chlopně",
          "Přítomnost levopravého zkratu na úrovni komor (defekt komorového septa - VSD), kdy se okysličená krev mísí do pravé komory",
          "Těžkou plicní embolii",
          "Selhání pravé komory z důvodu plicní hypertenze"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Mitrální regurgitace vrací krev do levé síně, neovlivní saturaci v pravé komoře.",
          "Správně! Za fyziologických okolností je krev v pravých srdečních oddílech odkysličená a saturace se v síni a komoře neliší. Pokud je v komorovém septu defekt (VSD), krev z vysokotlakého levého srdce (okysličená) proudí do pravé komory, což zvýší saturaci tamní směsi krve (tzv. step-up saturace).",
          "Nesprávně. Plicní embolie saturaci v pravém srdci nezvyšuje, spíše ji snižuje v celém oběhu.",
          "Nesprávně. Selhání pravé komory nesouvisí se zvýšením lokální saturace."
        ]
      }
    ]
  }
};

// Funkce pro doplnění detailů praktických otázek do COMPLETE_QUESTIONS
// --- WAVE 3P-A: PRACTICAL (pract-1 až pract-25) ---
Object.assign(PRACTICAL_DETAILS["pract-1"], {
  additionalInfo: `<h4>Orientační meze červené krevní řady</h4><ul><li><strong>Hb:</strong> muži 135–175 g/l, ženy 120–160 g/l.</li><li><strong>MCV:</strong> 80–100 fl (mikro- vs. normo- vs. makrocytární).</li><li><strong>RDW:</strong> 11,5–14,5 % (anizocytóza — časně stoupá u sideropenie!).</li></ul>`,
  quiz: [
    { question: "Co přesně vyjadřuje parametr RDW v krevním obraze?", options: ["Míru variability velikosti erytrocytů", "Průměrnou délku života erytrocytů", "Celkové množství železa v séru", "Rychlost tvorby destiček v dřeni"], correct: 0, explanations: ["Správně! Zvýšené RDW znamená anizocytózu (různě velké erytrocyty) a časně stoupá u deficitu železa.", "Nesprávně. Životnost erytrocytů (~120 dní) krevní obraz neměří.", "Nesprávně. Zásoby železa odráží feritin.", "Nesprávně. RDW se týká červené řady."] },
    { question: "Který parametr červené krevní řady rozlišuje mikrocytární a makrocytární anémii (zkratka)?", type: "type-in", correct: ["MCV"], explanation: "MCV (střední objem erytrocytu) má normu přibližně 80–100 fl." },
    { question: "Která hodnota pomůže odlišit sideropenickou anémii od talasémie (obě jsou mikrocytární)?", options: ["Normální hematokrit", "Zvýšené RDW u sideropenie", "Počet bílých krvinek", "Hladina sodíku v séru"], correct: 1, explanations: ["Nesprávně. Hematokrit je nízký u obou.", "Správně! U sideropenie je výrazná anizocytóza (↑ RDW), u talasémie bývají erytrocyty stejně malé (normální RDW).", "Nesprávně. Leukocyty nejsou rozhodující.", "Nesprávně. Iontogram nerozlišuje anémie."] }
  ]
});
Object.assign(PRACTICAL_DETAILS["pract-2"], {
  additionalInfo: `<h4>Základní profily mozkomíšního moku (likvoru)</h4><ul><li><strong>Purulentní (bakteriální):</strong> výrazná neutrofilní pleocytóza, ↑↑ bílkovina, ↓↓ glukóza, ↑ laktát.</li><li><strong>Aseptický (virový):</strong> mírná lymfocytární pleocytóza, normální nebo lehce ↑ bílkovina, normální glukóza.</li><li><strong>TBC / mykotická:</strong> lymfocyty, ↑ bílkovina, ↓ glukóza.</li></ul>`,
  quiz: [
    { question: "Který likvorový nález je typický pro akutní purulentní (bakteriální) meningitidu?", options: ["Normální buňky a zvýšená glukóza", "Neutrofily, vysoká bílkovina a nízká glukóza", "Lymfocyty a normální glukóza", "Pouze xantochromie bez buněk"], correct: 1, explanations: ["Nesprávně. Neodpovídá zánětu.", "Správně! Bakterie a granulocyty spotřebovávají glukózu (hypoglykorachie) a výrazně zvyšují bílkovinu i laktát.", "Nesprávně. To je typický obraz virové meningitidy.", "Nesprávně. Xantochromie svědčí pro starší subarachnoidální krvácení."] },
    { question: "Jak se nazývá nažloutlé zbarvení likvoru vzniklé rozpadem bilirubinu po subarachnoidálním krvácení?", type: "type-in", correct: ["xantochromie"], explanation: "Xantochromie pomáhá odlišit skutečné subarachnoidální krvácení od traumatické arteficiální lumbální punkce." },
    { question: "Co naznačuje třízkumavková zkouška, kdy je první zkumavka krvavá a třetí postupně čirá?", options: ["Masivní subarachnoidální krvácení", "Traumatická arteficiální punkce", "Purulentní meningitida", "Roztroušená skleróza"], correct: 1, explanations: ["Nesprávně. U SAK jsou stejně krvavé všechny zkumavky.", "Správně! Postupné vyčeření dokládá lokální poranění žilní pleteně jehlou.", "Nesprávně. Nejde o typický nález zkumavkové zkoušky.", "Nesprávně. RS se diagnostikuje přes oligoklonální pásy."] }
  ]
});
Object.assign(PRACTICAL_DETAILS["pract-3"], {
  additionalInfo: `<h4>Lightova kritéria (exsudát vs. transsudát)</h4><p>Exsudát splňuje alespoň 1 z 3: <strong>protein výpotek/sérum &gt; 0,5</strong>; <strong>LDH výpotek/sérum &gt; 0,6</strong>; nebo <strong>LDH výpotku &gt; 2/3 horní hranice normy</strong>. U ascitu se používá <strong>SAAG</strong> (albumin sérum − ascites ≥ 11 g/l → portální hypertenze).</p>`,
  quiz: [
    { question: "Který výsledek u pleurálního výpotku jednoznačně podporuje exsudát podle Lightových kritérií?", options: ["Poměr proteinů pod 0,3", "Poměr LDH nad 0,6", "Čirý vzhled a nízké buňky", "Albumin v séru pod 30 g/l"], correct: 1, explanations: ["Nesprávně. Nízký poměr proteinů svědčí pro transsudát.", "Správně! Zvýšená LDH dokládá buněčné poškození a zánětlivou či nádorovou propustnost.", "Nesprávně. Transsudát bývá čirý.", "Nesprávně. Hypoalbuminémie sama o sobě způsobuje transsudát."] },
    { question: "Jaká zkratka označuje gradient albuminu (sérum minus ascites) používaný k průkazu portální hypertenze?", type: "type-in", correct: ["SAAG"], explanation: "SAAG ≥ 11 g/l spolehlivě svědčí pro portální hypertenzi (cirhóza, srdeční selhání)." },
    { question: "Která z těchto příčin nejčastěji vede ke vzniku transsudátu v pleurální dutině?", options: [ "Bakteriální empyém", "Plícní absces", "Levostranné srdeční selhání", "Mezoteliom pleury" ], correct: 2, explanations: ["Nesprávně. Empyém tvoří exsudát.", "Nesprávně. Absces vyvolává exsudativní výpotek.", "Správně! Hydrostatický přetlak v kapilárách při srdečním selhání vytlačuje chudý na bílkoviny transsudát.", "Nesprávně. Nádor pleury vytváří exsudát."] }
  ]
});
Object.assign(PRACTICAL_DETAILS["pract-4"], {
  additionalInfo: `<h4>Kdy myslet na sekundární hypertenzi?</h4><p>Věk &lt; 35 let, náhlé zhoršení dříve stabilní hypertenze, <strong>rezistentní hypertenze</strong> (≥ 3 léky včetně diuretika), spontánní hypokalémie (Conn), záchvatovité bolesti hlavy + pocení (feochromocytom), asymetrie TK na končetinách (koarktace aorty).</p>`,
  quiz: [
    { question: "Který laboratorní test je základním screeningem pro primární hyperaldosteronismus u rezistentní hypertenze?", options: ["Poměr aldosteron/renin (ARR)", "Hladina D-dimerů v plazmě", "Bilirubin a ALT v séru", "C-peptid nalačno"], correct: 0, explanations: ["Správně! Vysoký poměr ARR (vysoký aldosteron při potlačeném reninu) odhalí autonomní sekreci.", "Nesprávně. D-dimery slouží k vyloučení trombózy.", "Nesprávně. Nevyšetřují sekundární hypertenzi.", "Nesprávně. C-peptid hodnotí sekreci inzulínu."] },
    { question: "Jaké třípísmenné vyšetření (24hodinová monitorace tlaku) vyloučí hypertenzi bílého pláště?", type: "type-in", correct: ["ABPM", "TK Holter"], explanation: "Ambulantní monitorování krevního tlaku (ABPM) hodnotí denní i noční profil (fyziologický noční pokles = dipping)." },
    { question: "Který nález při fyzikálním vyšetření ukazuje na koarktaci aorty jako příčinu sekundární hypertenze?", options: ["Vyšší TK na pažích než na nohou", "Vymizení peristaltiky", "Šelest pouze nad játry", "Symetrický otok obou víček"], correct: 0, explanations: ["Správně! Zúžení pod odstupem a. subclavia sin. způsobuje hypertenzi v horní polovině těla a slabé pulzy na femorálních tepnách.", "Nesprávně. Nemá souvislost s koarktací.", "Nesprávně. Nejde o znak koarktace.", "Nesprávně. Není typické pro koarktaci."] }
  ]
});
Object.assign(PRACTICAL_DETAILS["pract-5"], {
  additionalInfo: `<h4>Porovnání základních markerů zánětu</h4><ul><li><strong>CRP:</strong> stoupá za 6–12 h, vrchol 24–48 h (výrazněji u bakterií než virů).</li><li><strong>Prokalcitonin (PCT):</strong> specifičtější pro <strong>systémové bakteriální infekce a sepsi</strong> (dobrý k rozhodování o ATB).</li><li><strong>Sedimentace (FW):</strong> pomalá, nespecifická (ovlivněna anémií i fibrinogenem).</li></ul>`,
  quiz: [
    { question: "Který zánětlivý marker je nejspolehlivější pro odlišení těžké bakteriální sepse od virové infekce?", options: ["Sedimentace erytrocytů (FW)", "Prokalcitonin (PCT)", "Albumin v séru", "Amyláza v moči"], correct: 1, explanations: ["Nesprávně. FW je pomalá a velmi nespecifická.", "Správně! PCT výrazně stoupá při bakteriálních endotoxinech a cytokinech, u virových infekcí bývá tlumen interferonem-γ.", "Nesprávně. Albumin je negativní protein akutní fáze.", "Nesprávně. Amyláza hodnotí pankreas."] },
    { question: "Jaká třípísmenná zkratka označuje C-reaktivní protein syntetizovaný v játrech v reakci na IL-6?", type: "type-in", correct: ["CRP"], explanation: "CRP je nejčastěji používaným dynamickým markerem akutního zánětu a odpovědi na antibiotickou léčbu." },
    { question: "Co způsobuje zrychlení sedimentace erytrocytů (FW) bez nutnosti přítomnosti bakteriální infekce?", options: [ "Těžká polycytémie", "Zvýšená koncentrace fibrinogenu a anémie", "Hypogamaglobulinémie", "Dehydratace s vysokým hematokritem" ], correct: 1, explanations: ["Nesprávně. Polycytémie FW spíše zpomaluje.", "Správně! Fibrinogen a imunoglobuliny podporují penízkovatění erytrocytů (rouleaux), čímž zrychlují jejich klesání.", "Nesprávně. Nízké imunoglobuliny FW nezrychlují.", "Nesprávně. Vysoký hematokrit FW zpomaluje."] }
  ]
});
Object.assign(PRACTICAL_DETAILS["pract-6"], {
  additionalInfo: `<h4>Rychlá interpretace koagulačních testů</h4><ul><li><strong>↑ PT / INR, normální aPTT:</strong> warfarin, deficit vit. K, časné jaterní selhání, deficit f. VII.</li><li><strong>↑ aPTT, normální PT:</strong> nefrakcionovaný heparin, hemofilie A (VIII) / B (IX), lupus antikoagulans.</li><li><strong>↑ PT i ↑ aPTT:</strong> DIC, těžké jaterní selhání, vysoké dávky antikoagulancií.</li></ul>`,
  quiz: [
    { question: "Který test se rutinně používá k monitorování léčby nefrakcionovaným heparinem (UFH)?", options: ["Quickův test (INR)", "aPTT", "D-dimery", "Počet retikulocytů"], correct: 1, explanations: ["Nesprávně. INR slouží k monitorování warfarinu.", "Správně! Heparin přes antitrombin III výrazně prodlužuje aPTT (vnitřní cestu koagulace).", "Nesprávně. D-dimery hodnotí fibrinolýzu.", "Nesprávně. Retikulocyty hodnotí erytropoézu."] },
    { question: "Jaká třípísmenná zkratka označuje standardizovaný poměr používaný k monitorování warfarinu?", type: "type-in", correct: ["INR"], explanation: "INR (International Normalized Ratio) sjednocuje výsledky Quickova testu mezi laboratořemi (cíl u většiny indikací 2,0–3,0)." },
    { question: "Která situace prodlouží současně jak PT/INR, tak aPTT?", options: ["Izolovaný deficit faktoru VIII", "Těžká DIC nebo jaterní selhání", "Izolovaná trombocytopatie po ASA", "Mírná dehydratace"], correct: 1, explanations: ["Nesprávně. Hemofilie A prodlužuje pouze aPTT.", "Správně! Postižení mnoha faktorů společné i obou cest prodlužuje oba testy.", "Nesprávně. ASA ovlivňuje funkci destiček, ne PT/aPTT.", "Nesprávně. Nemá tento vliv."] }
  ]
});
Object.assign(PRACTICAL_DETAILS["pract-7"], {
  additionalInfo: `<h4>Základní orientace v Astrupově vyšetření (ABR)</h4><ul><li><strong>pH:</strong> 7,35–7,45 | <strong>PaCO₂:</strong> 4,8–5,9 kPa | <strong>HCO₃⁻:</strong> 22–26 mmol/l.</li><li><strong>Laktát (&gt; 2 mmol/l):</strong> marker tkáňové hypoperfuze a anaerobního metabolismu (šok, sepse, mezenteriální ischemie).</li></ul>`,
  quiz: [
    { question: "Jaký parametr v arteriální krvi nejlépe odráží tkáňovou hypoperfuzi a přechod na anaerobní glykolýzu u šoku?", options: ["Bilirubin", "Laktát", "Albumín", "Hemoglobin A₁c"], correct: 1, explanations: ["Nesprávně. Bilirubin souvisí s játry a hemolýzou.", "Správně! Hromadění laktátu při hypoxii a šoku je klíčovým prognostickým markerem i ukazatelem odpovědi na resuscitaci.", "Nesprávně. Albumin odráží onkotický tlak a syntézu v játrech.", "Nesprávně. HbA₁c sleduje dlouhodobou glykémii."] },
    { question: "Kterou poruchu ABR představuje nález pH 7,24, PaCO₂ 3,6 kPa a HCO₃⁻ 12 mmol/l (dvě slova)?", type: "type-in", correct: ["metabolická acidóza", "metabolickou acidózu"], explanation: "Nízké pH a primárně nízký HCO₃⁻ značí metabolickou acidózu; snížený PaCO₂ je částečnou respirační kompenzací." },
    { question: "Jaký vzorec vyjadřuje anion gap (AG) pro rozlišení příčin metabolické acidózy?", options: ["AG = Na⁺ − (Cl⁻ + HCO₃⁻)", "AG = K⁺ + Ca²⁺", "AG = Cl⁻ − Na⁺", "AG = pH × PaCO₂"], correct: 0, explanations: ["Správně! Zvýšený AG (> 12 mmol/l) svědčí pro přítomnost neměřených kyselin (laktát, ketolátky, uremie, toxiny).", "Nesprávně. Neodpovídá definici AG.", "Nesprávně. Znaménka jsou obráceně.", "Nesprávně. Neodpovídá definici AG."] }
  ]
});
Object.assign(PRACTICAL_DETAILS["pract-8"], {
  additionalInfo: `<h4>Základní intervaly EKG</h4><ul><li><strong>PQ (PR):</strong> 120–200 ms (3–5 malých čtverečků při 25 mm/s).</li><li><strong>QRS:</strong> &lt; 120 ms (úzký = supraventrikulární).</li><li><strong>QTc:</strong> muži &lt; 450–470 ms, ženy &lt; 460–480 ms.</li><li><strong>Sokolow-Lyonovo kritérium hypertrofie LK:</strong> S(V1) + R(V5 nebo V6) &gt; 35 mm.</li></ul>`,
  ekgDemos: [
    { rhythmId: "avblock1", caption: "Prodloužený PR interval (> 200 ms)", badge: "Intervaly EKG", note: "Učí nás rychle změřit PR (norma 120–200 ms). Konstantně delší PR značí AV blok I. stupně.", heartRate: 64 },
    { rhythmId: "lbbb", caption: "Rozšířený QRS komplex (> 120 ms)", badge: "Šířka QRS", note: "Při 25 mm/s má 1 malý čtvereček 40 ms — 3 čtverečky a více znamenají široký QRS (raménková blokáda nebo komorový původ).", heartRate: 76 }
  ],
  quiz: [
    { question: "Jaká je horní hranice normálního intervalu PQ (PR) u dospělého při standardním zápisu EKG?", options: ["120 ms", "200 ms", "320 ms", "450 ms"], correct: 1, explanations: ["Nesprávně. 120 ms je dolní hranice normálního PQ.", "Správně! PQ nad 200 ms (> 5 malých čtverečků při 25 mm/s) značí AV blokádu I. stupně.", "Nesprávně. To je už výrazně prodloužený PQ.", "Nesprávně. To je přibližná horní hranice QTc."] },
    { question: "Při kterém nálezu ve svodech V1 a V5/V6 je splněno klasické Sokolow-Lyonovo kritérium hypertrofie levé komory?", options: ["S(V1) + R(V5/V6) > 35 mm", "R(V1) + S(V6) > 10 mm", "Chybějící vlna P v aVR", "QT interval pod 280 ms"], correct: 0, explanations: ["Správně! Hypertrofická LK zesiluje vektory směřující doleva a dozadu (hluboké S ve V1 a vysoké R ve V5/V6).", "Nesprávně. To neodpovídá Sokolow-Lyonovu kritériu.", "Nesprávně. P je v aVR normálně negativní.", "Nesprávně. QT s hypertrofií takto nesouvisí."] },
    { question: "Jaký je název intervalu od začátku vlny Q po konec vlny T, jehož prodloužení zvyšuje riziko Torsades de Pointes (zkratka)?", type: "type-in", correct: ["QT", "QTc", "interval QT"], explanation: "QT interval odráží dobu depolarizace a repolarizace komor; korigujeme jej na tepovou frekvenci (QTc)." }
  ]
});
Object.assign(PRACTICAL_DETAILS["pract-9"], {
  additionalInfo: `<h4>Interpretace DLCO</h4><p>Norma DLCO je <strong>≥ 80 % náležité hodnoty</strong>. Klesá při zesílení membrány (<strong>plicní fibróza</strong>), zmenšení plochy (<strong>emfyzém</strong>) i postižení cév (plicní hypertenze).</p>`,
  quiz: [
    { question: "U kterého z těchto onemocnění očekáváme výrazný pokles difuzní kapacity plic (DLCO)?", options: ["Idiopatická plicní fibróza", "Mírná kyfoskolióza", "Astma v klidové remisi", "Čistá obezita"], correct: 0, explanations: ["Správně! Zesílená alveolo-kapilární membrána brání přestupu CO.", "Nesprávně. Jde o extrapulmonální restrikci se zdravým parenchymem.", "Nesprávně. U astmatu bývá DLCO normální.", "Nesprávně. Obezita samotná DLCO výrazně nesnižuje."] },
    { question: "Jaká zkratka označuje alveolo-arteriální kyslíkový gradient, který se zvětšuje u poruch difuze a V/Q nepoměru?", type: "type-in", correct: ["A-a", "A-aDO2", "AaDO2", "A-a gradient"], explanation: "Zvýšený A-a gradient odlišuje plicní příčinu hypoxémie od čisté extrapulmonální hypoventilace." },
    { question: "Proč je u plicního emfyzému DLCO snížené?", options: ["Ztrácí se difuzní plocha alveolů", "Zvyšuje se tloušťka žeber", "Klesá počet bílých krvinek", "Zastavuje se průtok v aortě"], correct: 0, explanations: ["Správně! Destrukce alveolárních sept dramaticky zmenšuje aktivní plochu pro výměnu plynů.", "Nesprávně. Žebra DLCO neovlivňují.", "Nesprávně. Leukocyty nemají vliv na DLCO.", "Nesprávně. Emfyzém postihuje plicní parenchym."] }
  ]
});
Object.assign(PRACTICAL_DETAILS["pract-10"], {
  additionalInfo: `<h4>Limity pulzní oxymetrie (SpO₂)</h4><p>Běžný dvouvlnový oxymetr (660 a 940 nm) <strong>nerozliší oxyhemoglobin od karboxyhemoglobinu (COHb)</strong> → u otravy CO ukazuje falešně 95–100 %. Chybovat může i u chladných prstů (šok), laku na nehty a methemoglobinémie (fixuje ~85 %).</p>`,
  quiz: [
    { question: "Co ukáže běžný pulzní oxymetr u pacienta s těžkou otravou oxidem uhelnatým (CO)?", options: ["Nulu ihned po přiložení", "Falešně normální až vysokou SpO₂", "Extrémně nízkou saturaci pod 40 %", "Chybové hlášení kvůli acidóze"], correct: 1, explanations: ["Nesprávně. Přístroj běžně měří dál.", "Správně! COHb absorbuje světlo velmi podobně jako oxyhemoglobin — vyžaduje ko-oxymetrii v Astrupovi.", "Nesprávně. Právě v tom spočívá nebezpečná falešná pozitivita.", "Nesprávně. Neodpovídá limitům oxymetrie."] },
    { question: "Jak se nazývá forma hemoglobinu s navázaným oxidem uhelnatým (zkratka nebo celý název)?", type: "type-in", correct: ["karboxyhemoglobin", "COHb"], explanation: "CO má asi 200–250× vyšší afinitu k hemoglobinu než O₂ a posouvá disociační křivku doleva." },
    { question: "Který fyzikální stav v prstě výrazně zhoršuje spolehlivost signálu pulzní oxymetrie?", options: ["Teplá dobře prokrvená ruka", "Těžká vazokonstrikce a šok", "Normální sinusový rytmus", "Vyšší hemoglobin v krvi"], correct: 1, explanations: ["Nesprávně. Dobrá perfuze signál zlepšuje.", "Správně! Slabá pulzace v chladné či vazokonstrikční periferii brání spolehlivému odečtu.", "Nesprávně. Sinusový rytmus nečiní problém.", "Nesprávně. Mírná polyglobulie měření nezastaví."] }
  ]
});
Object.assign(PRACTICAL_DETAILS["pract-11"], {
  additionalInfo: `<h4>Swan-Ganzův katetr – klíčové hodnoty</h4><p><strong>mPAP &gt; 20 mmHg</strong> = plicní hypertenze. Rozlišení: <strong>PCWP ≤ 15 mmHg</strong> (prekapilární: PAH, CHOPN, PE) vs. <strong>PCWP &gt; 15 mmHg</strong> (postkapilární: selhání LK, mitrální stenóza).</p>`,
  quiz: [
    { question: "Který parametr nepřímo odráží plnicí tlak levé síně při pravostranné katetrizaci?", options: ["Tlak v zaklínění (PCWP)", "Teplota v pravé síni", "Koncentrace draslíku", "Tlak v dolní duté žíle"], correct: 0, explanations: ["Správně! Nafouknutý balonek izoluje větev plicnice a měří tlak přenášený přes kapiláry z levé síně.", "Nesprávně. Teplota slouží k termodiluci výdeje.", "Nesprávně. Ionty neurčují plnicí tlak.", "Nesprávně. IVC odráží pravostranný preload."] },
    { question: "Jaká zkratka označuje tlak v zaklínění plicnice?", type: "type-in", correct: ["PCWP", "PAWP"], explanation: "PCWP / PAWP (pulmonary capillary/artery wedge pressure) je klíčový k odlišení prekapilární a postkapilární plicní hypertenze." },
    { question: "Hodnota PCWP > 15 mmHg při plicní hypertenzi typicky ukazuje na:", options: ["Postkapilární etiologii (levé srdce)", "Izolovanou plicní embolii", "Zdravou levou komoru", "Čistou hyperventilaci"], correct: 0, explanations: ["Správně! Přetlak pochází z levého srdce (např. srdeční selhání, mitrální vada).", "Nesprávně. Plicní embolie je prekapilární (PCWP normální).", "Nesprávně. Normální LS má PCWP ≤ 15 mmHg.", "Nesprávně. Hyperventilace nezvyšuje PCWP."] }
  ]
});
Object.assign(PRACTICAL_DETAILS["pract-12"], {
  additionalInfo: `<h4>Topografie infarktu na 12svodovém EKG</h4><ul><li><strong>V1–V4 (přední stěna):</strong> RIA (LAD).</li><li><strong>II, III, aVF (spodní stěna):</strong> ACD (RCA).</li><li><strong>I, aVL, V5–V6 (laterální stěna):</strong> RCx.</li></ul>`,
  ekgDemos: [
    { rhythmId: "stemi", caption: "Transmurální ischemie – elevace ST (STEMI)", badge: "Pardeeho vlna", note: "Elevace úseku ST v sousedních anatomicky příslušných svodech označuje akutní uzávěr odpovídající koronární tepny.", heartRate: 92 },
    { rhythmId: "ischemia", caption: "Subendokardiální ischemie – deprese ST", badge: "NSTEMI / AP", note: "Horizontální či descendentní deprese úseku ST naznačuje nepoměr nabídky a poptávky kyslíku.", heartRate: 98 }
  ],
  quiz: [
    { question: "Uzávěr které koronární tepny typicky způsobí elevace ST ve svodech V1 až V4?", ekgConfig: { rhythmType: "stemi", heartRate: 92, voltageScaling: 1.0, hasArtifacts: false }, options: ["Arteria coronaria dextra", "Ramus circumflexus", "Ramus interventricularis anterior", "Arteria nodi sinuatrialis"], correct: 2, explanations: ["Nesprávně. ACD zásobuje spodní stěnu (II, III, aVF).", "Nesprávně. RCx zásobuje laterální stěnu.", "Správně! RIA (LAD) zásobuje přední stěnu levé komory a septum.", "Nesprávně. Nezpůsobuje obraz předního STEMI."] },
    { question: "Kterou stěnu levé komory zobrazují končetinové svody II, III a aVF?", type: "type-in", correct: ["spodní", "spodní stěna", "diafragmatická", "spodní stěnu"], explanation: "Svody II, III a aVF snímají spodní (diafragmatickou) stěnu srdce, nejčastěji zásobenou pravou koronární tepnou (ACD)." },
    { question: "Co svědčí pro proběhlou transmurální nekrózu (starší jizvu po infarktu) na EKG?", options: ["Hluboké patologické Q vlny", "Mírná sinusová arytmie", "Krátký PR pod 120 ms", "Úzký QRS komplex"], correct: 0, explanations: ["Správně! Patologické Q (šířka > 40 ms, hloubka > 25 % R) představuje elektricky němou jizvu.", "Nesprávně. Jde o fyziologický nález.", "Nesprávně. Krátký PR svědčí pro preexcitaci.", "Nesprávně. Úzký QRS je normální."] }
  ]
});
Object.assign(PRACTICAL_DETAILS["pract-13"], {
  additionalInfo: `<h4>Triáda funkcí jater v laboratoři</h4><ul><li><strong>Cytolýza:</strong> ALT, AST.</li><li><strong>Cholestáza:</strong> ALP, GGT, konjugovaný bilirubin.</li><li><strong>Syntéza a detoxikace:</strong> albumin, Quick/INR, cholinesteráza, amoniak.</li></ul>`,
  quiz: [
    { question: "Která dvojice ukazatelů nejlépe odráží poruchu syntetické funkce jater?", options: ["ALT a AST", "INR (Quick) a albumin", "ALP a GGT", "Amyláza a lipáza"], correct: 1, explanations: ["Nesprávně. ALT a AST odrážejí nekrózu (cytolýzu).", "Správně! Játra syntetizují albumin a většinu koagulačních faktorů.", "Nesprávně. ALP a GGT jsou markery cholestázy.", "Nesprávně. Jde o pankreatické enzymy."] },
    { question: "Která dusíkatá látka v krvi stoupá při selhání detoxikační funkce jater a vyvolává encefalopatii?", type: "type-in", correct: ["amoniak", "NH3"], explanation: "Amoniak se při selhání močovinového cyklu hromadí v krvi a poškozuje astrocyty." },
    { question: "Proč je při akutním selhání jater citlivější vzestup INR než pokles albuminu?", options: ["Koagulační faktory mají mnohem kratší poločas", "Albumin se tvoří výhradně ve slezině", "INR měří pouze hladinu draslíku", "Albumin není odbouráván játry"], correct: 0, explanations: ["Správně! Např. faktor VII má poločas jen ~4–6 hodin, kdežto albumin přibližně 20 dní.", "Nesprávně. Albumin se tvoří v játrech.", "Nesprávně. Nejde o iontogram.", "Nesprávně. Rozhodující je rozdíl v biologickém poločasu."] }
  ]
});
Object.assign(PRACTICAL_DETAILS["pract-14"], {
  additionalInfo: `<h4>Kardiospecifické markery nekrózy</h4><p><strong>hs-troponin I / T</strong> má nejvyšší senzitivitu i specificitu pro poškození kardiomyocytů (stoupá do 1–3 h). Pro diagnózu akutního AIM se hodnotí jeho <strong>dynamika (vzestup/pokles)</strong> spolu s klinikou/EKG.</p>`,
  ekgDemos: [
    { rhythmId: "stemi", caption: "STEMI: troponin nenahrazuje EKG!", badge: "Čas je sval", note: "U jasných ST elevací se nečeká na výsledek troponinu — pacient směřuje okamžitě na primární PCI.", heartRate: 96 }
  ],
  quiz: [
    { question: "Který biomarker je zlatým standardem s nejvyšší kardiospecifitou pro průkaz infarktu myokardu?", options: ["Myoglobin", "Celková LDH", "hs-troponin I / T", "Aspartátaminotransferáza"], correct: 2, explanations: ["Nesprávně. Myoglobin je rychlý, ale nespecifický (i kosterní sval).", "Nesprávně. LDH je pozdní a nespecifická.", "Správně! Vysoce citlivé srdeční troponiny spolehlivě detekují i drobné poškození myokardu.", "Nesprávně. AST není kardiospecifická."] },
    { question: "Který starší srdeční marker má kratší trvání zvýšení a někdy se využívá k zachycení časného reinfarktu (zkratka)?", type: "type-in", correct: ["CK-MB", "CK-MB mass"], explanation: "CK-MB se normalizuje rychleji než troponin (do 2–3 dnů), takže jeho nový vzestup pomůže potvrdit reinfarkt." },
    { question: "Jaký význam má normální a stabilní hs-troponin u pacienta se stenokardiemi?", options: [ "Potvrzuje STEMI", "Vylučuje akutní nekrózu (spíše NAP)", "Zaručuje absenci aterosklerózy", "Prokazuje masivní plicní embolii" ], correct: 1, explanations: ["Nesprávně. STEMI je provázeno elevací troponinu.", "Správně! Bez dynamiky troponinu jde při ischemických obtížích o nestabilní anginu pectoris bez nekrózy.", "Nesprávně. I bez nekrózy může být významná stenóza.", "Nesprávně. PE často troponin lehce zvyšuje."] }
  ]
});
Object.assign(PRACTICAL_DETAILS["pract-15"], {
  additionalInfo: `<h4>Spirometrické prahy obstrukce</h4><p><strong>FEV₁/FVC &lt; 0,70</strong> definuje obstrukční ventilační poruchu. Pozitivní bronchodilatační test (reverzibilita pro astma): vzestup FEV₁ <strong>≥ 12 % a zároveň ≥ 200 ml</strong> po inhalaci salbutamolu.</p>`,
  quiz: [
    { question: "Pod jakou hodnotu klesá Tiffeneauův index (FEV₁/FVC) u obstrukční ventilační poruchy?", options: ["Pod 0,90", "Pod 0,70", "Pod 0,20", "Vždy zůstává 1,00"], correct: 1, explanations: ["Nesprávně. 0,80–0,85 je běžná norma.", "Správně! Poměr FEV₁/FVC pod 70 % definuje obstrukci dýchacích cest.", "Nesprávně. To by šlo jen o extrémně terminální stav.", "Nesprávně. Fyziologicky není 1,00."] },
    { question: "Jaká zkratka označuje objem vzduchu vydechnutý s maximálním úsilím za první sekundu?", type: "type-in", correct: ["FEV1", "FEV₁"], explanation: "FEV₁ (Forced Expiratory Volume in 1 second) je základním parametrem obstrukce i hodnocení její závažnosti." },
    { question: "Jaký je tvar výdechové větve křivky průtok–objem u bronchiální obstrukce?", options: ["Konkávně vykrojená", "Dokonale lineární", "Nápadně vypouklá ven", "Zcela svislá"], correct: 0, explanations: ["Správně! Vyklonění (konkávní tvar) ukazuje zpomalený průtok malými dýchacími cestami.", "Nesprávně. Není lineární.", "Nesprávně. Konvexní tvar není typický pro obstrukci.", "Nesprávně. Nejde o obstrukční obraz."] }
  ]
});
Object.assign(PRACTICAL_DETAILS["pract-16"], {
  additionalInfo: `<h4>Glomerulární vs. extraglomerulární hematurie</h4><p><strong>Glomerulární:</strong> dysmorfní erytrocyty (akantocyty), <strong>erytrocytární válce</strong>, proteinurie. <strong>Extraglomerulární:</strong> izomorfní erytrocyty, bez válců (kameny, zánět, nádor).</p>`,
  quiz: [
    { question: "Který nález v močovém sedimentu nejspolehlivěji svědčí pro glomerulární původ hematurie?", options: ["Dysmorfní erytrocyty a válce", "Izomorfní erytrocyty a krystaly", "Dlaždicové epitelie", "Kyselá reakce moči"], correct: 0, explanations: ["Správně! Deformace při průchodu GBM a odlitky v tubulech jsou typické pro glomerulonefritidu.", "Nesprávně. Svědčí pro urolitiázu či krvácení z dolních cest.", "Nesprávně. Jde o kontaminaci.", "Nesprávně. pH neurčuje původ krve."] },
    { question: "Jak se nazývají zdeformované erytrocyty s puchýřky typické pro glomerulární hematurii?", type: "type-in", correct: ["akantocyty", "dysmorfní erytrocyty"], explanation: "Přítomnost akantocytů (> 5 %) má vysokou specificitu pro glomerulární poškození." },
    { question: "Jaká bílkovina tvoří základní matrix močových válců v ledvinných tubulech?", options: ["Tamm-Horsfallův protein", "Troponin T", "Haptoglobin", "Fibrinogen"], correct: 0, explanations: ["Správně! Uromodulin (Tamm-Horsfallův protein) se vylučuje buňkami vzestupného raménka Henleovy kličky.", "Nesprávně. Jde o srdeční protein.", "Nesprávně. Váže volný hemoglobin.", "Nesprávně. Nejde o základní matrix válců."] }
  ]
});
Object.assign(PRACTICAL_DETAILS["pract-17"], {
  additionalInfo: `<h4>Echokardiografie – klíčové normy</h4><p><strong>EF LK</strong> ≥ 55 % normální (≤ 40 % redukovaná – HFrEF). <strong>Dopplerovské vyšetření</strong> měří gradienty přes chlopně (stenózy) i směr proudění (regurgitace, zkraty).</p>`,
  ekgDemos: [
    { rhythmId: "afib", caption: "Echokardiografie u AFib", badge: "TEE před kardioverzí", note: "Jícnové echo (TEE) vylučuje trombus v oušku levé síně před plánovanou kardioverzí fibrilace síní.", heartRate: 112 }
  ],
  quiz: [
    { question: "Jaká hodnota ejekční frakce levé komory (EF LK) definuje redukovanou ejekční frakci (HFrEF)?", options: ["EF ≤ 40 %", "EF 55–65 %", "EF > 75 %", "EF kolem 50 %"], correct: 0, explanations: ["Správně! Podle ESC je HFrEF definováno EF LK ≤ 40 % (41–49 % je HFmrEF, ≥ 50 % HFpEF).", "Nesprávně. To je normální systolická funkce.", "Nesprávně. To je hyperdynamická LK.", "Nesprávně. 50 % spadá již do HFpEF."] },
    { question: "Který typ ultrazvuku se používá k zobrazení chlopní a ouška levé síně bez rušení žebry a plícemi (zkratka)?", type: "type-in", correct: ["TEE", "jícnové echo", "jícnová echokardiografie"], explanation: "Transezofageální echokardiografie (TEE) má bezprostřední blízkost jícnu k levé síni a poskytuje vynikající rozlišení." },
    { question: "Který fyzikální princip umožňuje při echokardiografii měřit rychlost krevního toku přes zúženou chlopeň?", options: ["Dopplerův jev", "Osmotický tlak", "Radioaktivní rozpad", "Kapilární vzlínavost"], correct: 0, explanations: ["Správně! Posun frekvence odraženého ultrazvuku od pohybujících se erytrocytů určuje rychlost a směr toku.", "Nesprávně. Nemá souvislost s ultrazvukem.", "Nesprávně. Echo nepoužívá ionizující záření.", "Nesprávně. Není fyzikálním principem echa."] }
  ]
});
Object.assign(PRACTICAL_DETAILS["pract-18"], {
  additionalInfo: `<h4>Časné markery a staging AKI (KDIGO)</h4><p>Sérový <strong>kreatinin</strong> je ovlivněn svalovou hmotou a stoupá se zpožděním; <strong>cystatin C</strong> je citlivější a méně závislý na svalové hmotě. Diagnostika AKI: ↑ kreatinin ≥ 26,5 µmol/l za 48 h nebo ≥ 1,5× baseline do 7 dnů, nebo diuréza &lt; 0,5 ml/kg/h ≥ 6 h.</p>`,
  quiz: [
    { question: "Proč může sérový kreatinin u staršího kachektického pacienta podcenit závažnost poklesu funkce ledvin?", options: ["Kreatinin závisí na svalové hmotě", "Kachexie zvyšuje glomerulární filtraci", "Kreatinin se tvoří pouze v plicích", "Svaly ničí všechen cystatin C"], correct: 0, explanations: ["Správně! Menší svalová hmota znamená nižší produkci kreatininu, takže jeho hladina zůstává falešně nízká i při nízké GFR.", "Nesprávně. Nezvyšuje GFR.", "Nesprávně. Kreatinin pochází z kreatinu ve svalech.", "Nesprávně. Cystatin C tvoří všechny jaderné buňky."] },
    { question: "Jak se jmenuje nízkomolekulární protein produkovaný všemi jadernými buňkami, který slouží k přesnějšímu odhadu GFR než samotný kreatinin?", type: "type-in", correct: ["cystatin C", "cystatin"], explanation: "Cystatin C není tolik ovlivněn svalovou hmotou ani dietou." },
    { question: "Jaká hodina trvající oligurie (&lt; 0,5 ml/kg/h) již splňuje 1. stadium AKI podle KDIGO?", options: ["≥ 1 hodina", "≥ 6 hodin", "≥ 24 hodin", "≥ 72 hodin"], correct: 1, explanations: ["Nesprávně. 1 hodina nestačí.", "Správně! KDIGO stadium 1 = diuréza < 0,5 ml/kg/h po dobu 6–12 hodin.", "Nesprávně. 24 hodin už odpovídá závažnějšímu stadiu.", "Nesprávně. Jde o příliš dlouhou dobu."] }
  ]
});
Object.assign(PRACTICAL_DETAILS["pract-19"], {
  additionalInfo: `<h4>Diagnostická kritéria DM (současná praxe)</h4><ul><li>Glykémie nalačno <strong>≥ 7,0 mmol/l</strong>.</li><li><strong>HbA₁c ≥ 48 mmol/mol</strong> (odráží ~8–12 týdnů zpět).</li><li>oGTT za 120 min <strong>≥ 11,1 mmol/l</strong>.</li><li>Náhodná glykémie <strong>≥ 11,1 mmol/l</strong> + klasické příznaky.</li></ul>`,
  quiz: [
    { question: "Jaké přibližné období kompenzace diabetu odráží glykovaný hemoglobin (HbA₁c)?", options: ["Posledních 24 hodin", "Posledních 5 dnů", "Posledních 8–12 týdnů", "Poslední 2 roky"], correct: 2, explanations: ["Nesprávně. To odráží glykémie či CGM.", "Nesprávně. Krátký interval.", "Správně! Odpovídá průměrné životnosti erytrocytů (~120 dní, největší vliv mají poslední 2–3 měsíce).", "Nesprávně. Dva roky jsou příliš dlouho."] },
    { question: "Jaká hodnota glykémie ve 120. minutě oGTT stanovuje diagnózu diabetes mellitus?", options: ["≥ 5,6 mmol/l", "≥ 7,8 mmol/l", "≥ 11,1 mmol/l", "≥ 15,0 mmol/l"], correct: 2, explanations: ["Nesprávně. 5,6 mmol/l je hranice pro zvýšenou glykémii nalačno.", "Nesprávně. 7,8–11,0 mmol/l představuje porušenou glukózovou toleranci.", "Správně! ≥ 11,1 mmol/l ve 120. minutě oGTT definuje diabetes.", "Nesprávně. Práh je nižší."] },
    { question: "Jak se označuje zkratkou orální glukózový toleranční test se zátěží 75 g glukózy?", type: "type-in", correct: ["oGTT", "OGTT"], explanation: "oGTT se používá zejména při hraničních hodnotách glykémie nalačno a v těhotenství pro screening gestačního diabetu." }
  ]
});
Object.assign(PRACTICAL_DETAILS["pract-20"], {
  additionalInfo: `<h4>Základní postup hodnocení rytmu na EKG</h4><ol><li>Je pravidelný (stejné R–R intervaly)?</li><li>Jaká je frekvence? (300 / počet velkých čtverečků při 25 mm/s).</li><li>Je přítomna vlna P a má vztah 1:1 ke QRS?</li><li>Je QRS úzký (&lt; 120 ms) nebo široký?</li></ol>`,
  ekgDemos: [
    { rhythmId: "afib", caption: "Fibrilace síní – nepravidelný rytmus bez P", badge: "Arrhythmia absoluta", note: "Nejčastější příčina absolutně nepravidelného pulzu i EKG záznamu.", heartRate: 120 },
    { rhythmId: "sinus", caption: "Fyziologický sinusový rytmus", badge: "Referenční záznam", note: "Pravidelný rytmus 60–90/min, každému QRS předchází pozitivní vlna P ve II.", heartRate: 72 }
  ],
  quiz: [
    { question: "Kolik tepů za minutu odpovídá pravidelnému rytmu se vzdáleností přesně 3 velkých čtverečků mezi R kmity (při 25 mm/s)?", ekgConfig: { rhythmType: "flutter", heartRate: 100, voltageScaling: 1.0, hasArtifacts: false }, options: ["60 / min", "75 / min", "100 / min", "150 / min"], correct: 2, explanations: ["Nesprávně. 60/min odpovídá 5 velkým čtverečkům.", "Nesprávně. 75/min odpovídá 4 velkým čtverečkům.", "Správně! 300 / 3 = 100 tepů za minutu.", "Nesprávně. 150/min odpovídá 2 velkým čtverečkům."] },
    { question: "Který typ rytmu vidíme na monitoru s chybějícími vlnami P a zcela nepravidelnými R–R intervaly?", ekgConfig: { rhythmType: "afib", heartRate: 122, voltageScaling: 1.0, hasArtifacts: false }, options: ["Sinusový rytmus", "Fibrilace síní", "AV blokáda I. stupně", "Setrvalá komorová tachykardie"], correct: 1, explanations: ["Nesprávně. Sinusový rytmus má pravidelné vlny P.", "Správně! Chaotická síňová aktivita ruší vlnu P a vede k nepravidelným R–R intervalům.", "Nesprávně. AV blok I. st. má pravidelné P vlny.", "Nesprávně. VT má široké pravidelné QRS."] },
    { question: "Z kterého fyziologického uzlu vychází normální sinusový rytmus (zkratka)?", type: "type-in", correct: ["SA uzel", "SA", "sinoatriální uzel", "sinusový uzel"], explanation: "Sinoatriální (SA) uzel je primárním pacemakerem srdce s vlastní frekvencí přibližně 60–90/min." }
  ]
});
Object.assign(PRACTICAL_DETAILS["pract-21"], {
  additionalInfo: `<h4>Krevní destičky – klíčové prahy a chyby</h4><p>Norma <strong>150–450 × 10⁹/l</strong>. Vždy vyloučit <strong>pseudotrombocytopenii</strong> (shlukování destiček v EDTA zkumavce → přeměřit v citrátu!). Riziko spontánního krvácení prudce stoupá pod 10–20 × 10⁹/l.</p>`,
  quiz: [
    { question: "Co je prvním krokem při nečekaném nálezu těžké trombocytopenie u jinak zdravého pacienta bez krvácení?", options: ["Okamžitá transfuze 10 dávek destiček", "Vyloučení pseudotrombocytopenie v citrátu", "Urgentní splenektomie", "Nasazení vysokých dávek warfarinu"], correct: 1, explanations: ["Nesprávně. Bez vyloučení artefaktu by šlo o zbytečnou transfuzi.", "Správně! Shlukování destiček vyvolané protilátkami v přítomnosti EDTA uměle snižuje počet v analyzátoru.", "Nesprávně. Není indikovaná bez potvrzené diagnózy.", "Nesprávně. Warfarin by jen zvýšil riziko krvácení."] },
    { question: "Která zkratka označuje antikoagulační látku v běžné odběrové zkumavce na krevní obraz, která může vyvolat pseudotrombocytopenii?", type: "type-in", correct: ["EDTA"], explanation: "EDTA (fialový uzávěr) vyvolává u malé části lidí aglutinaci destiček in vitro." },
    { question: "Pod jakou hodnotou trombocytů nejvýrazněji roste riziko spontánního závažného krvácení?", options: ["Pod 200 × 10⁹/l", "Pod 140 × 10⁹/l", "Pod 80 × 10⁹/l", "Pod 10–20 × 10⁹/l"], correct: 3, explanations: ["Nesprávně. 200 je zcela normální hodnota.", "Nesprávně. 140 je jen velmi mírná trombocytopenie.", "Nesprávně. U 80 spontánní krvácení typicky nehrozí.", "Správně! Teprve pod 10–20 × 10⁹/l vzniká vysoké riziko spontánních petechií až intrakraniálního krvácení."] }
  ]
});
Object.assign(PRACTICAL_DETAILS["pract-22"], {
  additionalInfo: `<h4>Diagnostika akutní pankreatitidy (2 ze 3 kritérií)</h4><p>1. Typická pásová bolest v epigastriu. 2. <strong>Lipáza (nebo amyláza) &gt; 3× horní hranice normy</strong>. 3. Typický zobrazovací nález (UZ/CT/MR). <strong>Lipáza je specifičtější</strong> a zůstává zvýšená déle než amyláza.</p>`,
  quiz: [
    { question: "Který enzym je pro diagnózu akutní pankreatitidy specifičtější než amyláza?", options: ["Sérová lipáza", "Alkalická fosfatáza", "Kreatinkináza", "Transamináza ALT"], correct: 0, explanations: ["Správně! Lipáza pochází převážně z pankreatu a zůstává zvýšená déle než amyláza (kterou tvoří i slinné žlázy).", "Nesprávně. ALP je marker cholestázy a kosti.", "Nesprávně. CK hodnotí svaly.", "Nesprávně. ALT je marker hepatocytů."] },
    { question: "Kolikanásobek horní hranice normy musí přesáhnout lipáza nebo amyláza pro splnění laboratorního kritéria akutní pankreatitidy?", type: "type-in", correct: ["3", "3x", "trojnásobek", "3×"], explanation: "Mírné zvýšení do 3× normy je nespecifické (může nastat u renální insuficience, ileu či poruch žlučníku)." },
    { question: "Který nepankreatický orgán také významně produkuje amylázu?", options: ["Slinné žlázy", "Myokard", "Štítná žláza", "Kůra nadledvin"], correct: 0, explanations: ["Správně! Slinná amyláza (např. u parotitidy) může falešně zvýšit celkovou sérovou amylázu.", "Nesprávně. Myokard amylázu neprodukuje.", "Nesprávně. Není zdrojem amylázy.", "Nesprávně. Netvoří amylázu."] }
  ]
});
Object.assign(PRACTICAL_DETAILS["pract-23"], {
  additionalInfo: `<h4>Základní interpretace jaterních testů</h4><ul><li><strong>ALT:</strong> cytosol hepatocytů (specifičtější pro játra).</li><li><strong>AST:</strong> cytosol i mitochondrie (játra, ale i sval a srdce). Poměr <strong>AST/ALT &gt; 2</strong> typicky ukazuje na <strong>alkoholovou hepatopatii</strong>.</li><li><strong>GGT + ALP:</strong> cholestáza (izolovaná ↑ ALP → kostní původ!).</li></ul>`,
  quiz: [
    { question: "Na jakou etiologii jaterního poškození upozorňuje poměr AST/ALT > 2 (De Ritisův index)?", options: ["Alkoholovou hepatopatii", "Čistou obstrukci žlučovodů", "Izolovanou benigní steatózu", "Akutní virovou hepatitidu A"], correct: 0, explanations: ["Správně! Alkohol poškozuje mitochondrie a snižuje dostupnost vitaminu B₆ (nutného pro ALT), čímž zvyšuje poměr AST/ALT.", "Nesprávně. U obstrukce dominují ALP, GGT a bilirubin.", "Nesprávně. U prosté NAFLD bývá AST/ALT < 1.", "Nesprávně. U akutní virové hepatitidy typicky výrazně převažuje ALT."] },
    { question: "Který jaterní enzym pomáhá potvrdit, že zvýšená alkalická fosfatáza (ALP) pochází ze žlučových cest a nikoli z kosti (zkratka)?", type: "type-in", correct: ["GGT", "GMT"], explanation: "Současná elevace GGT i ALP potvrzuje hepatobiliární (cholestatický) původ." },
    { question: "Která z těchto aminotransferáz je specifičtější pro poškození jaterního parenchymu?", options: ["ALT", "AST", "LDH", "CK"], correct: 0, explanations: ["Správně! ALT se nachází téměř výlučně v hepatocytech, zatímco AST je hojná i ve svalech a myokardu.", "Nesprávně. AST je méně specifická.", "Nesprávně. LDH je všudypřítomná.", "Nesprávně. CK je svalový enzym."] }
  ]
});
Object.assign(PRACTICAL_DETAILS["pract-24"], {
  additionalInfo: `<h4>Základní dynamické testy nadledvin</h4><ul><li><strong>Podezření na hyperkortizolismus (Cushing):</strong> noční dexametazonový supresní test (1 mg), volný kortizol ve 24h moči, noční slinný kortizol.</li><li><strong>Podezření na insuficienci (Addison):</strong> ranní kortizol + ACTH + <strong>Synacthenový (ACTH) stimulační test</strong>.</li></ul>`,
  quiz: [
    { question: "Jaká je normální fyziologická odpověď ranního kortizolu po podání 1 mg dexametazonu večer?", options: ["Kortizol prudce stoupne", "Kortizol se výrazně potlačí", "Hladina zůstane beze změny", "Vymizí veškerý aldosteron"], correct: 1, explanations: ["Nesprávně. Vzestup nenastává.", "Správně! Dexametazon zpětnovazebně tlumí hypofýzu (ACTH); nepotlačený kortizol svědčí pro Cushingův syndrom.", "Nesprávně. Chybějící suprese je patologický nález.", "Nesprávně. Dexametazon primárně testuje glukokortikoidní osu."] },
    { question: "Který syntetický analog ACTH se používá v krátkém stimulačním testu při podezření na Addisonovu chorobu?", type: "type-in", correct: ["Synacthen", "cosyntropin", "tetrakosaktid"], explanation: "Při primární adrenální insuficienci kůra nadledvin po podání Synacthenu nedokáže adekvátně zvýšit kortizol." },
    { question: "Jaké biologické optimum vykazuje fyziologická sekrece kortizolu během dne?", options: ["Nejvyšší je ráno po probuzení", "Nejvyšší je o půlnoci ve spánku", "Je zcela konstantní po celých 24 hodin", "Stoupá pouze po jídle"], correct: 0, explanations: ["Správně! Cirkadiánní rytmus má vrchol brzy ráno a minimum kolem půlnoci.", "Nesprávně. O půlnoci je hladina fyziologicky nejnižší.", "Nesprávně. Kortizol má výraznou cirkadiánní variabilitu.", "Nesprávně. Hlavní řízení je cirkadiánní a stresové."] }
  ]
});
Object.assign(PRACTICAL_DETAILS["pract-25"], {
  additionalInfo: `<h4>Orientační vyšetření hemostázy</h4><ul><li><strong>Primární:</strong> počet destiček, PFA-100, vWF.</li><li><strong>Sekundární:</strong> aPTT, PT/INR, fibrinogen, trombinový čas.</li><li><strong>Terciární:</strong> D-dimery, FDP.</li></ul>`,
  quiz: [
    { question: "Který skríningový test nejlépe zhodnotí vnější a společnou cestu plazmatické koagulace?", options: ["Protrombinový čas (PT / Quick)", "Doba krvácivosti", "Počet retikulocytů", "Osmolalita moči"], correct: 0, explanations: ["Správně! PT hodnotí faktory VII, X, V, II a I.", "Nesprávně. Doba krvácivosti odráží primární hemostázu.", "Nesprávně. Retikulocyty hodnotí červenou řadu.", "Nesprávně. Osmolalita hodnotí ledviny."] },
    { question: "Která zkratka označuje vyšetření štěpných produktů fibrinu pro vyloučení akutní žilní trombózy a plicní embolie?", type: "type-in", correct: ["D-dimery", "D-dimer", "D dimery"], explanation: "D-dimery jsou citlivým markerem aktivace koagulace i následné fibrinolýzy." },
    { question: "Která krevní bílkovina se v závěrečné fázi koagulační kaskády přeměňuje působením trombinu na nerozpustnou síť?", options: ["Albumin", "Fibrinogen", "Haptoglobin", "Transferin"], correct: 1, explanations: ["Nesprávně. Albumin udržuje onkotický tlak.", "Správně! Trombin štěpí fibrinogen (faktor I) na fibrinové monomery, které následně zesíťuje faktor XIII.", "Nesprávně. Haptoglobin váže volný hemoglobin.", "Nesprávně. Transferin váže železo."] }
  ]
});

// --- WAVE 3P-B: PRACTICAL (pract-26 až pract-50) ---
Object.assign(PRACTICAL_DETAILS["pract-26"], {
  additionalInfo: `<h4>Odhad GFR a hodnocení albuminurie</h4><p><strong>CKD-EPI</strong> odhaduje eGFR ze sérového kreatininu (a/nebo cystatinu C). <strong>ACR</strong> (poměr albumin/kreatinin z ranní moči) detekuje časné glomerulární poškození (např. diabetickou nefropatii: 30–300 mg/g = středně zvýšená).</p>`,
  quiz: [
    { question: "Která rovnice se dnes celosvětově preferuje pro odhad glomerulární filtrace (eGFR) u dospělých?", options: ["CKD-EPI", "Starlingova rovnice", "Lightova rovnice", "Henderson-Hasselbalchova"], correct: 0, explanations: ["Správně! CKD-EPI je přesnější než starší MDRD zejména u vyšších hodnot GFR (> 60 ml/min/1,73 m²).", "Nesprávně. Ta popisuje přesun tekutin přes kapiláry.", "Nesprávně. Lightova kritéria odlišují exsudát od transsudátu.", "Nesprávně. Ta popisuje acidobazickou rovnováhu."] },
    { question: "Která třípísmenná zkratka označuje rychlost glomerulární filtrace?", type: "type-in", correct: ["GFR", "eGFR"], explanation: "Glomerulární filtrace je hlavním parametrem funkční rezervy ledvin a základem stagingu CKD (G1–G5)." },
    { question: "Co naznačuje časná perzistující mikroalbuminurie (ACR 30–300 mg/g) u pacienta s diabetem?", options: ["Počínající diabetickou nefropatii", "Akutní urolitiázu pánvičky", "Úplné uzdravení glomerulů", "Izolovanou infekci prostaty"], correct: 0, explanations: ["Správně! Poškození filtrační bariéry propouští nejprve malá množství albuminu do moči.", "Nesprávně. Litiáza nevede primárně k albuminurii.", "Nesprávně. Jde naopak o časný znak poškození.", "Nesprávně. Neodpovídá mikroalbuminurii."] }
  ]
});
Object.assign(PRACTICAL_DETAILS["pract-27"], {
  additionalInfo: `<h4>Diferenciace ikteru (bilirubin)</h4><ul><li><strong>Prehepatální (hemolýza):</strong> převládá <strong>nekonjugovaný (nepřímý)</strong> bilirubin, tmavá stolice, normální moč.</li><li><strong>Hepatální:</strong> smíšený bilirubin, výrazně ↑ ALT/AST.</li><li><strong>Posthepatální (obstrukce/cholestáza):</strong> převládá <strong>konjugovaný (přímý)</strong> bilirubin, ↑ ALP/GGT, tmavá moč, <strong>acholická (světlá) stolice</strong>.</li></ul>`,
  quiz: [
    { question: "Jaký typ bilirubinu a barva stolice jsou typické pro obstrukční (posthepatální) ikterus?", options: ["Nekonjugovaný bilirubin a černá stolice", "Konjugovaný bilirubin a světlá stolice", "Nulový bilirubin a tmavá stolice", "Pouze urobilinogen bez bilirubinu"], correct: 1, explanations: ["Nesprávně. Černá stolice je meléna (krvácení), nekonjugovaný bilirubin patří k hemolýze.", "Správně! Konjugovaný bilirubin se nedostane do střeva (acholická stolice) a přechází do moči (tmavá moč).", "Nesprávně. Bilirubin je výrazně zvýšený.", "Nesprávně. U obstrukce urobilinogen v moči naopak chybí."] },
    { question: "Jak se odborně nazývá světlá až jílovitá stolice při úplné obstrukci žlučových cest?", type: "type-in", correct: ["acholická", "acholická stolice"], explanation: "Bez průtoku žluči do duodena se netvoří sterkobilin, který jinak dává stolici typické hnědé zbarvení." },
    { question: "Proč u nekonjugované hyperbilirubinémie (např. hemolýza) nebarví bilirubin moč do tmava?", options: ["Nekonjugovaný bilirubin je vázán na albumin", "Ledviny ho mění na čistou glukózu", "Veškerý bilirubin se vyloučí plícemi", "Chybí mu chemická vazba na železo"], correct: 0, explanations: ["Správně! Velký komplex s albuminem neprojde glomerulární membránou (acholurický ikterus).", "Nesprávně. Taková přeměna neexistuje.", "Nesprávně. Plícemi se nevylučuje.", "Nesprávně. Bilirubin neobsahuje železo."] }
  ]
});
Object.assign(PRACTICAL_DETAILS["pract-28"], {
  additionalInfo: `<h4>Základní EEG rytmy</h4><ul><li><strong>Alfa (8–13 Hz):</strong> klidná bdělost se zavřenýma očima (okcipitálně).</li><li><strong>Beta (&gt; 13 Hz):</strong> aktivní soustředění, bdělost.</li><li><strong>Theta (4–7 Hz) a Delta (&lt; 4 Hz):</strong> fyziologicky hlubší spánek; v bdělosti u dospělého mohou značit ložiskovou či metabolickou lézi.</li></ul>`,
  quiz: [
    { question: "Který EEG rytmus typicky převládá v okcipitálních oblastech u bdělého dospělého se zavřenýma očima v klidu?", options: ["Rytmus alfa (8–13 Hz)", "Rytmus delta (< 4 Hz)", "Rytmus gama (> 30 Hz)", "Rovná izoelektrická linie"], correct: 0, explanations: ["Správně! Při otevření očí nebo duševní činnosti se alfa rytmus rychle blokuje na rychlejší beta aktivitu.", "Nesprávně. Delta dominuje v hlubokém spánku nebo u těžké encefalopatie.", "Nesprávně. Gama je velmi rychlá aktivita při intenzivním zpracování.", "Nesprávně. Izoelektrická linie odpovídá mozkové smrti nebo hluboké anestezii."] },
    { question: "Jaká zkratka označuje neinvazivní záznam elektrické aktivity mozkové kůry z povrchu hlavy?", type: "type-in", correct: ["EEG"], explanation: "EEG (elektroencefalografie) je nenahraditelným vyšetřením u epilepsie, poruch vědomí a některých encefalopatií." },
    { question: "Který grafický vzorec na EEG je nejtypičtějším znakem epilepsie typu absence (petit mal)?", options: ["Generalizovaný komplex hrot–vlna 3 Hz", "Úplná absence elektrických vln", "Pomalé vlny pouze nad temporální kostí", "Izolovaný nárůst beta aktivity"], correct: 0, explanations: ["Správně! Typický rytmický nález 3/s generalizovaných hrot-vlna komplexů je patognomický pro dětské absence.", "Nesprávně. Absenci provází vysoká synchronizovaná aktivita.", "Nesprávně. To je spíše fokální nález.", "Nesprávně. Beta aktivita není specifická pro absence."] }
  ]
});
Object.assign(PRACTICAL_DETAILS["pract-29"], {
  additionalInfo: `<h4>Kdy stačí spirometrie a kdy je třeba bodypletysmografie?</h4><p>Běžná spirometrie změří VC, FVC, FEV₁ a VT, ale <strong>neměří reziduální objem (RV) ani celkovou kapacitu plic (TLC)</strong> — k těm je nutná bodypletysmografie nebo diluční metoda.</p>`,
  quiz: [
    { question: "Který plicní objem NELZE přímo změřit jednoduchou klasickou spirometrií?", options: ["Vitální kapacitu (VC)", "Dechový objem (VT)", "Reziduální objem (RV)", "FEV₁"], correct: 2, explanations: ["Nesprávně. VC spirometrie měří snadno.", "Nesprávně. VT je základní měřený objem.", "Správně! Vzduch zůstávající v plicích po maximálním výdechu (RV, FRC, TLC) vyžaduje bodypletysmografii.", "Nesprávně. FEV₁ je hlavním parametrem úsilné spirometrie."] },
    { question: "Jak se označuje zkratkou nejvyšší průtok vzduchu dosažený na začátku úsilného výdechu?", type: "type-in", correct: ["PEF", "PEFR"], explanation: "PEF (Peak Expiratory Flow) slouží i k jednoduchému domácímu monitorování variability obstrukce u astmatu." },
    { question: "Jaká je hlavní podmínka pro kvalitní a hodnotitelné spirometrické vyšetření?", options: ["Aktivní spolupráce pacienta", "Vyšetření v celkové anestezii", "Odběr arteriální krve současně", "Hladovění po dobu 24 hodin"], correct: 0, explanations: ["Správně! Úsilná spirometrie je silně závislá na motivaci a správném manévru pacienta.", "Nesprávně. Vyšetřuje se při plném vědomí.", "Nesprávně. Není potřeba.", "Nesprávně. Hladovění není podmínkou."] }
  ]
});
Object.assign(PRACTICAL_DETAILS["pract-30"], {
  additionalInfo: `<h4>Předtransfuzní vyšetření – zásady bezpečnosti</h4><p>Určení krevní skupiny AB0 + RhD, <strong>screening nepravidelných protilátek</strong> a <strong>křížová zkouška (kompatibilita)</strong> séra příjemce s erytrocyty dárce. Bezprostředně u lůžka se navíc provádí <strong>bed-side test</strong> AB0!</p>`,
  quiz: [
    { question: "Co přesně se testuje během křížové zkoušky před podáním erytrocytární transfuze?", options: ["Reakce séra příjemce s erytrocyty dárce", "Reakce trombocytů příjemce s plazmou", "Koncentrace železa v transfuzním vaku", "Přítomnost bakterií v krvi příjemce"], correct: 0, explanations: ["Správně! Ověřuje se, zda příjemce nemá protilátky, které by okamžitě hemolyzovaly darované krvinky.", "Nesprávně. Nejde o destičkový test.", "Nesprávně. Nemá vztah ke křížové zkoušce.", "Nesprávně. To řeší mikrobiologická kultivace."] },
    { question: "Jak se anglicky/běžně nazývá rychlá kontrola krevní skupiny AB0 provedená přímo u lůžka pacienta těsně před transfuzí?", type: "type-in", correct: ["bed-side", "bedside", "bed-side test"], explanation: "Bed-side test je poslední bezpečnostní pojistkou zabraňující záměně pacienta nebo krevního vaku." },
    { question: "Která inkompatibilita vyvolává nejzávažnější okamžitou intravaskulární hemolytickou reakci?", options: ["Inkompatibilita v systému AB0", "Rozdíl v krevním cukru", "Odlišná hladina cholesterolu", "Inkompatibilita v albuminu"], correct: 0, explanations: ["Správně! Přirozené IgM protilátky v systému AB0 okamžitě aktivují komplement a masivně lyzují erytrocyty.", "Nesprávně. Není předtransfuzním problémem.", "Nesprávně. Nemá vztah k hemolýze.", "Nesprávně. Albumin není antigenem krevních skupin."] }
  ]
});
Object.assign(PRACTICAL_DETAILS["pract-31"], {
  additionalInfo: `<h4>Referenční meze základního iontogramu</h4><ul><li><strong>Na⁺:</strong> 135–145 mmol/l (osmolalita, objem ECT, CNS příznaky).</li><li><strong>K⁺:</strong> 3,5–5,0 mmol/l (akutní riziko <strong>srdečních arytmií</strong> při odchylkách!).</li><li><strong>Ca²⁺ celkový:</strong> 2,15–2,60 mmol/l (korigovat na albumin!).</li></ul>`,
  ekgDemos: [
    { rhythmId: "hyperkalemia", caption: "Těžká hyperkalémie (K⁺ > 6,5 mmol/l)", badge: "Hrotnaté vlny T", note: "Vysoké symetrické špičaté vlny T → vymizení P → široký QRS → sinusoidní vlna. Urgentní stabilizace membrány Ca²⁺ glukonátem!", heartRate: 56 },
    { rhythmId: "hypokalemia", caption: "Závažná hypokalémie (K⁺ < 2,5 mmol/l)", badge: "Ploché T + vlna U", note: "Oploštění až inverze vlny T, prominentní vlna U a prodloužení QT → riziko komorových arytmií a TdP.", heartRate: 82 }
  ],
  quiz: [
    { question: "Jaká změna na zobrazeném EKG je nejčasnějším klasickým signálem závažné hyperkalémie?", ekgConfig: { rhythmType: "hyperkalemia", heartRate: 56, voltageScaling: 1.0, hasArtifacts: false }, options: ["Výrazná vlna U a oploštělé T", "Vysoké symetrické špičaté vlny T", "Zkrácené PR pod 100 ms", "Hluboké Q vlny ve V5–V6"], correct: 1, explanations: ["Nesprávně. To je charakteristika hypokalémie.", "Správně! Rychlejší repolarizace vytváří vysoké hrotnaté vlny T; následně se rozšiřuje QRS.", "Nesprávně. Hyperkalémie PR naopak prodlužuje.", "Nesprávně. To značí prodělaný infarkt."] },
    { question: "Který iont je hlavním nitrobuněčným kationtem a jeho prudké uvolnění při hemolýze vzorku způsobí falešnou hyperkalémii?", type: "type-in", correct: ["draslík", "K+", "kalium"], explanation: "In vitro hemolýza při odběru je nejčastější příčinou falešné (pseudo)hyperkalémie." },
    { question: "Co znamená typický nález oploštělé vlny T s výraznou vlnou U na EKG?", ekgConfig: { rhythmType: "hypokalemia", heartRate: 80, voltageScaling: 1.0, hasArtifacts: false }, options: ["Těžká hyperkalémie", "Závažná hypokalémie", "Výrazná hyperkalcémie", "Akutní hypernatrémie"], correct: 1, explanations: ["Nesprávně. Hyperkalémie dělá špičaté T.", "Správně! Hypokalémie výrazně mění repolarizaci a zvyšuje riziko arytmií včetně Torsades de Pointes.", "Nesprávně. Hyperkalcémie zkracuje QT.", "Nesprávně. Natrium nedělá typickou vlnu U."] }
  ]
});
Object.assign(PRACTICAL_DETAILS["pract-32"], {
  additionalInfo: `<h4>Kolonoskopie – klíčová indikace a přínos</h4><p>Zlatý standard pro diagnostiku <strong>IBD, divertikulózy, polypů a kolorektálního karcinomu</strong> včetně možnosti okamžité biopsie a polypektomie (prevence přechodu adenomu v karcinom).</p>`,
  quiz: [
    { question: "Jaký zásadní preventivní význam má kolonoskopie při screeningu kolorektálního karcinomu?", options: ["Umožňuje přímé odstranění adenomových polypů", "Zvyšuje hladinu železa v séru", "Nahrazuje kompletní krevní obraz", "Měří tlak v portálním řečišti"], correct: 0, explanations: ["Správně! Polypektomie přeruší sekvenci adenom → karcinom a výrazně snižuje mortalitu.", "Nesprávně. Nejde o substituci železa.", "Nesprávně. Neřeší krevní obraz.", "Nesprávně. To je měření HVPG."] },
    { question: "Jaká zkratka označuje vyšetření okultního krvácení do stolice používané ve screeningu nádorů tlustého střeva?", type: "type-in", correct: ["TOKS", "FIT", "FOBT"], explanation: "Pozitivní TOKS/FIT je indikací k provedení diagnostické kolonoskopie." },
    { question: "Který příznak je alarmujícím důvodem k časné kolonoskopii u dospělého pacienta?", options: ["Mírná jednodenní únava po sportu", "Nejasná sideropenická anémie a enteroragie", "Přechodný kašel po nachlazení", "Občasná bolest hlavy po práci"], correct: 1, explanations: ["Nesprávně. Není GI alarmující příznak.", "Správně! Nevysvětlená ztráta krve z dolního GIT musí vždy vyloučit kolorektální nádor.", "Nesprávně. Nejde o indikaci kolonoskopie.", "Nesprávně. Nemá vztah ke kolonu."] }
  ]
});
Object.assign(PRACTICAL_DETAILS["pract-33"], {
  additionalInfo: `<h4>Hodnocení tubulárních funkcí</h4><p><strong>Osmolalita moči</strong> a <strong>specifická hmotnost</strong> odrážejí koncentrační schopnost ledvin (klesá u TIN, CKD, DI). <strong>Frakční exkrece sodíku (FENa)</strong> rozlišuje prerenální AKI (&lt; 1 %) od ATN (&gt; 2 %).</p>`,
  quiz: [
    { question: "Jaká hodnota frakční exkrece sodíku (FENa) svědčí pro zachovanou funkci tubulů u prerenální azotémie?", options: ["Pod 1 %", "Nad 5 %", "Přesně 20 %", "Nad 10 %"], correct: 0, explanations: ["Správně! Intaktní tubuly při hypoperfuzi aktivně vstřebávají sodík i vodu.", "Nesprávně. Vysoké FENa svědčí pro poškozené tubuly (ATN).", "Nesprávně. Extrémně vysoká hodnota neodpovídá prerenální AKI.", "Nesprávně. Neodpovídá prerenální AKI."] },
    { question: "Jak se označuje stav, kdy ledviny ztratí koncentrační i zřeďovací schopnost a produkují moč o fixní osmolalitě blízké plazmě (~300 mOsm/kg)?", type: "type-in", correct: ["izostenurie"], explanation: "Izostenurie je typickým znakem pokročilého chronického poškození ledvin a tubulů." },
    { question: "Proč je při léčbě kličkovými diuretiky (furosemid) hodnota FENa hůře použitelná?", options: ["Diuretikum zvyšuje odpad sodíku i u zdravých tubulů", "Furosemid úplně zastavuje tvorbu močoviny", "Zabarvuje moč do tmavě černa", "Snižuje průsvit obou močovodů"], correct: 0, explanations: ["Správně! Furosemid uměle zvyšuje FENa nad 1 %, takže se místo něj raději používá frakční exkrece urey (FEUrea).", "Nesprávně. Nepravdivé.", "Nesprávně. Nezpůsobuje černou moč.", "Nesprávně. Nezužuje močovody."] }
  ]
});
Object.assign(PRACTICAL_DETAILS["pract-34"], {
  additionalInfo: `<h4>Koronarografie (SKG) a primární PCI</h4><p>Invazivní kontrastní zobrazení věnčitých tepen (přes <em>a. radialis</em> nebo <em>a. femoralis</em>). U <strong>akutního STEMI</strong> je metodou volby okamžitá <strong>primární PCI</strong> (roztažení stenózy + stent) s co nejkratším časovým prodlením.</p>`,
  ekgDemos: [
    { rhythmId: "stemi", caption: "Indikace k urgentní koronarografii (STEMI)", badge: "Primární PCI", note: "Nově vzniklé ST elevace v sousedních svodech znamenají pravděpodobný úplný uzávěr koronární tepny a vyžadují emergentní katetrizaci.", heartRate: 94 }
  ],
  quiz: [
    { question: "Který akutní nález na EKG je absolutní indikací k okamžité (emergentní) koronarografii a primární PCI?", ekgConfig: { rhythmType: "stemi", heartRate: 94, voltageScaling: 1.0, hasArtifacts: false }, options: ["Přetrvávající elevace ST (STEMI)", "Mírná sinusová arytmie", "Izolovaná vlna P s delším PR", "Normalizace tepu v klidu"], correct: 0, explanations: ["Správně! Reperfuze uzavřené tepny co nejdříve zachraňuje ohrožený myokard.", "Nesprávně. Jde o běžný benigní jev.", "Nesprávně. AV blok I. st. není indikací urgentní PCI.", "Nesprávně. Není akutní indikací."] },
    { question: "Která tepna na zápěstí je dnes preferovaným cévním přístupem pro koronarografii díky nižšímu riziku krvácení?", type: "type-in", correct: ["a. radialis", "radialis", "radiální tepna", "arteria radialis"], explanation: "Radiální přístup má výrazně nižší výskyt lokálních krvácivých komplikací oproti femorálnímu přístupu." },
    { question: "Jaké specifické renální riziko je spojeno s podáním jodové kontrastní látky během koronarografie?", options: ["Kontrastem indukovaná nefropatie (AKI)", "Akutní hyperparatyreóza", "Okamžitá hypokalcémie", "Rozsáhlý nefrotický syndrom"], correct: 0, explanations: ["Správně! Zvláště u pacientů s preexistujícím CKD a dehydratací může kontrast vyvolat akutní tubulární poškození.", "Nesprávně. Nejde o komplikaci kontrastu.", "Nesprávně. Není typickým rizikem.", "Nesprávně. Kontrast nevyvolává nefrotický syndrom."] }
  ]
});
Object.assign(PRACTICAL_DETAILS["pract-35"], {
  additionalInfo: `<h4>Známky zvýšeného intrakraniálního tlaku (ICP)</h4><p>Ranní bolest hlavy, projektilové zvracení, <strong>městnavá papila</strong> na očním pozadí, paréza <strong>n. VI (abducens)</strong> (dlouhý intrakraniální průběh), poruchy vědomí a později Cushingova triáda.</p>`,
  quiz: [
    { question: "Který hlavový nerv je díky svému dlouhému intrakraniálnímu průběhu nejčastěji „falešně lokalizačně“ postižen při nitrolební hypertenzi?", options: ["n. olfactorius (I.)", "n. abducens (VI.)", "n. glossopharyngeus (IX.)", "n. hypoglossus (XII.)"], correct: 1, explanations: ["Nesprávně. Není typickým ukazatelem ICP.", "Správně! Natažení a komprese n. VI způsobí poruchu abdukce oka a horizontální diplopii.", "Nesprávně. Není typicky postižen jako první.", "Nesprávně. Nejde o typický nález."] },
    { question: "Jaký charakteristický nález na očním pozadí potvrzuje chronicky zvýšený intrakraniální tlak (dvě slova)?", type: "type-in", correct: ["městnavá papila", "edém papily", "mestnava papila"], explanation: "Zvýšený tlak likvoru v pochvě zrakového nervu omezuje venózní odtok a způsobuje neostrý, vyvýšený terč zrakového nervu." },
    { question: "Co znamená náhlá jednostranná široká (mydriatická) nereagující zornice u pacienta v kómatu po úrazu hlavy?", options: ["Útlak n. oculomotorius při herniaci", "Fyziologický hluboký spánek", "Zánět středního ucha", "Mírnou hypoglykémii"], correct: 0, explanations: ["Správně! Unkální (transtentoriální) herniace stlačuje parasympatická vlákna n. III — jde o neurochirurgickou urgenci!", "Nesprávně. Spánek nezpůsobuje jednostrannou mydriázu.", "Nesprávně. Neodpovídá zánětu ucha.", "Nesprávně. Nejde o typický znak hypoglykémie."] }
  ]
});
Object.assign(PRACTICAL_DETAILS["pract-36"], {
  additionalInfo: `<h4>Vyšetření os adenohypofýzy</h4><p>Bazální odběry (nejlépe ráno): <strong>TSH + fT4</strong>, <strong>ACTH + kortizol</strong>, <strong>LH + FSH + estradiol/testosteron</strong>, <strong>prolaktin</strong>, <strong>IGF-1</strong> (lepší než jednorázové GH díky pulsatilitě!).</p>`,
  quiz: [
    { question: "Proč je při podezření na akromegalii vhodnější screeningem hladina IGF-1 než jednorázový odběr růstového hormonu (GH)?", options: ["GH se uvolňuje pulsatilně a rychle kolísá", "IGF-1 se tvoří pouze v hypofýze", "GH nelze laboratorně změřit", "IGF-1 klesá při každém nádoru"], correct: 0, explanations: ["Správně! IGF-1 tvořený v játrech má stabilní denní hladinu a dobře integruje celkovou produkci GH.", "Nesprávně. IGF-1 vzniká převážně v játrech.", "Nesprávně. GH měřit lze, ale v dynamických testech (oGTT).", "Nesprávně. U akromegalie IGF-1 výrazně stoupá."] },
    { question: "Který hormon předního laloku hypofýzy je nejčastěji nadprodukován funkčními adenomy hypofýzy?", type: "type-in", correct: ["prolaktin", "PRL"], explanation: "Prolaktinom je nejčastějším hormonálně aktivním adenomem hypofýzy (amenorea, galaktorea, pokles libida)." },
    { question: "Jaký zobrazovací test je metodou volby pro detekci drobných mikroadenomů hypofýzy?", options: ["MRI mozku cílená na turecké sedlo", "Prostý RTG hrudníku", "Ultrazvuk štítné žlázy", "Kolonoskopie s biopsií"], correct: 0, explanations: ["Správně! Magnetická rezonance s kontrastem má nejlepší rozlišení pro hypofýzu, stopku i chiazma.", "Nesprávně. RTG hrudníku hypofýzu nezobrazí.", "Nesprávně. UZ štítné žlázy nesouvisí s hypofýzou.", "Nesprávně. Nejde o vyšetření CNS."] }
  ]
});
Object.assign(PRACTICAL_DETAILS["pract-37"], {
  additionalInfo: `<h4>Glasgow Coma Scale (GCS) – max. 15, min. 3 body</h4><p><strong>Oči (E: 1–4) + Verbální (V: 1–5) + Motorická (M: 1–6)</strong>. Hranice <strong>GCS ≤ 8</strong> znamená těžkou poruchu vědomí (kóma) a zpravidla indikaci k zajištění dýchacích cest (intubaci).</p>`,
  quiz: [
    { question: "Od jaké hodnoty Glasgow Coma Scale (GCS) považujeme poruchu vědomí za těžkou (kóma) se zvážením intubace?", options: ["GCS ≤ 14", "GCS ≤ 12", "GCS ≤ 8", "GCS ≤ 3"], correct: 2, explanations: ["Nesprávně. GCS 13–14 je lehká porucha.", "Nesprávně. GCS 9–12 je středně těžká porucha.", "Správně! „GCS 8, intubate“ — vysoké riziko ztráty obranných reflexů a aspirace.", "Nesprávně. 3 body jsou nejhlubší možný stav bez reakce."] },
    { question: "Jaká třípísmenná zkratka označuje nejrozšířenější kvantitativní škálu vědomí podle otevírání očí, slovní a motorické odpovědi?", type: "type-in", correct: ["GCS"], explanation: "Glasgow Coma Scale má rozmezí 3 až 15 bodů a umožňuje rychle sledovat dynamiku stavu pacienta." },
    { question: "Co spadá mezi kvalitativní (nikoli kvantitativní) poruchy vědomí?", options: ["Somnolence a sopor", "Delirium a amentní stav", "Hluboké kóma", "Snížení skóre pod 8"], correct: 1, explanations: ["Nesprávně. Somnolence a sopor jsou kvantitativní poruchy bdělosti.", "Správně! Kvalitativní poruchy narušují obsah vědomí, orientaci a chování (např. delirium).", "Nesprávně. Kóma je kvantitativní porucha.", "Nesprávně. GCS hodnotí kvantitu vědomí."] }
  ]
});
Object.assign(PRACTICAL_DETAILS["pract-38"], {
  additionalInfo: `<h4>Diagnostika primární hypertenze (ESC 2024)</h4><p>Vždy správná velikost manžety, 5 min klidu, průměr opakovaných měření, nejlépe doplnit <strong>ABPM nebo domácí měření (HBPM)</strong>. Základní odběry hledají poškození cílových orgánů (EKG, kreatinin/eGFR, ACR, ionty, lipidy, glykémie).</p>`,
  quiz: [
    { question: "Co způsobí použití příliš úzké manžety při měření krevního tlaku na silné paži?", options: ["Falešně nízké hodnoty TK", "Falešně vysoké hodnoty TK", "Žádnou změnu naměřených hodnot", "Náhlé vymizení tepu"], correct: 1, explanations: ["Nesprávně. Příliš široká manžeta dává falešně nízké hodnoty.", "Správně! K uzavření tepny úzkou manžetou je potřeba větší tlak než skutečný arteriální tlak.", "Nesprávně. Šířka manžety měření zásadně zkresluje.", "Nesprávně. K zániku pulzu nedochází."] },
    { question: "Jak se označuje stav, kdy je tlak zvýšený v ordinaci lékaře, ale při domácím měření či ABPM je normální?", type: "type-in", correct: ["bílého pláště", "hypertenze bílého pláště"], explanation: "Hypertenze bílého pláště vzniká situační aktivací sympatiku při vyšetření; pro její odlišení slouží HBPM/ABPM." },
    { question: "Který močový test patří do základního vyšetření časného orgánového poškození ledvin u hypertonika?", options: ["Poměr albumin/kreatinin (ACR)", "Průkaz bilirubinu proužkem", "Stanovení kyseliny močové v moči", "Test na amyloid"], correct: 0, explanations: ["Správně! Zvýšená albuminurie (ACR) je citlivým ukazatelem hypertenzního poškození glomerulů a celkového KV rizika.", "Nesprávně. Bilirubin vyšetřuje játra.", "Nesprávně. Není základním markerem HMOD.", "Nesprávně. Není rutinním testem u hypertenze."] }
  ]
});
Object.assign(PRACTICAL_DETAILS["pract-39"], {
  additionalInfo: `<h4>Pozitivní vs. negativní proteiny akutní fáze</h4><ul><li><strong>Pozitivní (stoupají při zánětu):</strong> CRP, SAA, prokalcitonin, fibrinogen, feritin, haptoglobin, hepcidin.</li><li><strong>Negativní (klesají při zánětu):</strong> <strong>albumin, prealbumin, transferin</strong>.</li></ul>`,
  quiz: [
    { question: "Který z uvedených proteinů je negativním reaktantem akutní fáze (při těžkém zánětu jeho hladina klesá)?", options: ["Albumin", "CRP", "Fibrinogen", "Feritin"], correct: 0, explanations: ["Správně! Játra při akutní fázi upřednostňují syntézu zánětlivých proteinů na úkor albuminu, prealbuminu a transferinu.", "Nesprávně. CRP je prototypický pozitivní protein.", "Nesprávně. Fibrinogen při zánětu stoupá.", "Nesprávně. Feritin při zánětu výrazně stoupá."] },
    { question: "Který prozánětlivý cytokin je hlavním signálem stimulujícím játra k syntéze CRP (zkratka)?", type: "type-in", correct: ["IL-6", "IL6", "interleukin 6", "interleukin-6"], explanation: "Interleukin-6 (IL-6) produkovaný makrofágy spouští jaterní produkci většiny pozitivních proteinů akutní fáze." },
    { question: "Proč může být feritin falešně normální nebo vysoký i u pacienta s nedostatkem železa při současném zánětu?", options: ["Feritin je zároveň pozitivním proteinem akutní fáze", "Zánět zvyšuje vstřebávání železa ve střevě", "Bakterie produkují lidský feritin", "Játra u zánětu zastavují odbourávání feritinu"], correct: 0, explanations: ["Správně! Při zánětu stoupá feritin nezávisle na zásobách železa a může maskovat sideropenii.", "Nesprávně. Zánět (hepcidin) vstřebávání železa naopak blokuje.", "Nesprávně. Feritin je vlastní lidský protein.", "Nesprávně. Klíčová je zvýšená syntéza."] }
  ]
});
Object.assign(PRACTICAL_DETAILS["pract-40"], {
  additionalInfo: `<h4>Zátěžová vyšetření (ergometrie, spiroergometrie)</h4><p>Vyšetření odhaluje skrytou <strong>koronární ischemii</strong> (horizontální či descendentní <strong>deprese ST ≥ 1 mm</strong> při zátěži), poruchy rytmu nebo omezení funkční kapacity (<strong>VO₂max</strong>).</p>`,
  ekgDemos: [
    { rhythmId: "ischemia", caption: "Pozitivní zátěžové EKG (deprese ST)", badge: "Subendokardiální ischemie", note: "Při zvýšené poptávce myokardu po O₂ se za stenózou objeví typická horizontální nebo descendentní deprese ST.", heartRate: 140 }
  ],
  quiz: [
    { question: "Který nález na EKG při bicyklové ergometrii svědčí pro zátěží navozenou ischemii myokardu?", ekgConfig: { rhythmType: "ischemia", heartRate: 138, voltageScaling: 1.0, hasArtifacts: false }, options: ["Horizontální či descendentní deprese ST", "Fyziologický vzestup tepové frekvence", "Mírné zkrácení PR při námaze", "Rychlý pokles TK na začátku zátěže"], correct: 0, explanations: ["Správně! Deprese ST ≥ 1 mm trvající 60–80 ms za bodem J jsou klasickým ischemickým kritériem.", "Nesprávně. Vzestup tepu je normální odpovědí.", "Nesprávně. Zkrácení PR vlivem sympatiku je fyziologické.", "Nesprávně. Pokles TK je varovným znakem selhávání, ne normální ischemickou vlnou."] },
    { question: "Jaká zkratka označuje maximální spotřebu kyslíku měřenou při spiroergometrii?", type: "type-in", correct: ["VO2max", "VO2 max", "VO₂max"], explanation: "VO₂max vyjadřuje globální kardiorespirační zdatnost a má velký prognostický význam u srdečního selhání." },
    { question: "Kdy je zátěžová ergometrie jednoznačně kontraindikována?", options: ["Stabilní hypertenze na léčbě", "Akutní infarkt myokardu a nestabilní AP", "Kontrola zdatnosti u sportovce", "Vyloučení mírné námahové dušnosti"], correct: 1, explanations: ["Nesprávně. Kontrolovaná hypertenze není absolutní kontraindikací.", "Správně! Při akutním koronárním syndromu by zátěž mohla vést k rozšíření nekrózy a maligní arytmii.", "Nesprávně. Jde o běžnou indikaci.", "Nesprávně. Patří k indikacím zátěžového testu."] }
  ]
});
Object.assign(PRACTICAL_DETAILS["pract-41"], {
  additionalInfo: `<h4>Diagnostická bronchoskopie a BAL</h4><p>Flexibilní bronchoskopie umožňuje přímý pohled do průdušek, biopsii nádorů, zástavu krvácení a <strong>bronchoalveolární laváž (BAL)</strong> — výplach periferních dýchacích cest pro cytologii a mikrobiologii (např. intersticiální plicní procesy, oportunní infekce).</p>`,
  quiz: [
    { question: "Který odběr během bronchoskopie je klíčový pro diagnostiku atypických pneumonií a intersticiálních plicních procesů?", options: ["Bronchoalveolární laváž (BAL)", "Lumbální punkce", "Biopsie jater", "Aspirace kostní dřeně"], correct: 0, explanations: ["Správně! BAL získá buňky a mikroby z alveolárního prostoru pro cytologii, imunofenotypizaci a kultivaci/PCR.", "Nesprávně. Není součástí bronchoskopie.", "Nesprávně. Nevyšetřuje alveoly.", "Nesprávně. Nesouvisí s bronchoskopií."] },
    { question: "Jaká třípísmenná zkratka označuje bronchoalveolární laváž?", type: "type-in", correct: ["BAL"], explanation: "Poměr CD4+/CD8+ lymfocytů v BAL pomáhá například v diferenciální diagnostice sarkoidózy (zvýšený poměr)." },
    { question: "Která z těchto možností patří mezi typické indikace terapeutické bronchoskopie?", options: ["Extrakce vdechnutého cizího tělesa", "Měření krevního tlaku", "Diagnostika zánětu slepého střeva", "Odstranění žlučových kamenů"], correct: 0, explanations: ["Správně! Bronchoskop umožňuje odsát hlenové zátky, vyjmout cizí těleso nebo ošetřit zdroj krvácení.", "Nesprávně. Neodpovídá bronchoskopii.", "Nesprávně. Jde o břišní chirurgii.", "Nesprávně. To řeší ERCP."] }
  ]
});
Object.assign(PRACTICAL_DETAILS["pract-42"], {
  additionalInfo: `<h4>Fibrinolýza a D-dimery</h4><p>D-dimery vznikají štěpením <strong>zesíťovaného fibrinu</strong> plazminem. Mají <strong>vysokou senzitivitu (negativní prediktivní hodnotu)</strong>, ale nízkou specificitu (stoupají po operaci, v těhotenství, u nádorů, sepse i u starších osob).</p>`,
  quiz: [
    { question: "Proč jsou D-dimery ideálním testem k vyloučení, nikoli k potvrzení plicní embolie?", options: ["Mají vysokou senzitivitu, ale nízkou specificitu", "Mají nulovou senzitivitu u všech pacientů", "Stoupají pouze u zdravých sportovců", "Negativní výsledek potvrzuje trombózu"], correct: 0, explanations: ["Správně! Negativní D-dimery spolehlivě vyloučí akutní trombózu při nízké pravděpodobnosti; pozitivita může mít mnoho jiných příčin.", "Nesprávně. Naopak mají velmi vysokou senzitivitu.", "Nesprávně. Nepravdivé.", "Nesprávně. Negativita trombózu vylučuje."] },
    { question: "Který enzym rozpouští krevní sraženinu (fibrin) a uvolňuje D-dimery?", type: "type-in", correct: ["plazmin", "plasmin"], explanation: "Plazmin vzniká z plazminogenu působením tkáňového aktivátoru plazminogenu (tPA)." },
    { question: "Který stav běžně zvyšuje hladinu D-dimerů bez přítomnosti hluboké žilní trombózy?", options: ["Těhotenství a nedávná operace", "Zcela zdravé mladé dítě v klidu", "Mírná krátkozrakost", "Nedostatek vitaminu C"], correct: 0, explanations: ["Správně! Fyziologická aktivace koagulace v těhotenství, po traumatu či při zánětu běžně D-dimery zvyšuje.", "Nesprávně. Nemá zvýšené D-dimery.", "Nesprávně. Nemá vliv.", "Nesprávně. Nemá vliv."] }
  ]
});
Object.assign(PRACTICAL_DETAILS["pract-43"], {
  additionalInfo: `<h4>Parametry plicní restrikce</h4><p><strong>TLC &lt; 80 % náležité hodnoty</strong> (měřeno bodypletysmografií), snížené FVC a VC, <strong>normální nebo zvýšený poměr FEV₁/FVC</strong>. Intrapulmonální restrikce navíc snižuje <strong>DLCO</strong>.</p>`,
  quiz: [
    { question: "Který nález spolehlivě potvrzuje diagnózu restrikční ventilační poruchy?", options: ["Snížená celková kapacita plic (TLC)", "Tiffeneauův index pod 0,60", "Výrazně zvýšený reziduální objem", "Konkávní výdechová křivka"], correct: 0, explanations: ["Správně! Zlatým standardem definice restrikce je pokles TLC pod 80 % náležité hodnoty.", "Nesprávně. To je znak obstrukce.", "Nesprávně. Vysoké RV značí air trapping u obstrukce.", "Nesprávně. Konkávní křivka je znakem obstrukce."] },
    { question: "Jaká třípísmenná zkratka označuje celkovou kapacitu plic?", type: "type-in", correct: ["TLC"], explanation: "TLC (Total Lung Capacity) je součtem všech plicních objemů včetně reziduálního objemu." },
    { question: "Jak se u čisté restrikční poruchy chová poměr FEV₁/FVC?", options: ["Klesá hluboko pod 0,50", "Zůstává normální nebo stoupá", "Vždy je nulový", "Střídá se každých 5 sekund"], correct: 1, explanations: ["Nesprávně. Pokles pod 0,70 definuje obstrukci.", "Správně! FVC i FEV₁ klesají přibližně proporcionálně, takže jejich poměr neklesá.", "Nesprávně. Není nulový.", "Nesprávně. Nepravdivé."] }
  ]
});
Object.assign(PRACTICAL_DETAILS["pract-44"], {
  additionalInfo: `<h4>Gastroskopie (EGD)</h4><p>Klíčové vyšetření jícnu, žaludku a duodena (např. GERD/Barrettův jícen, vředy, <strong>horní krvácení do GIT</strong>, odběr biopsií na <em>H. pylori</em> či celiakii). Umožňuje okamžitou endoskopickou hemostázu a ligaci varixů.</p>`,
  quiz: [
    { question: "Který akutní stav je naléhavou indikací k diagnostické i terapeutické gastroskopii?", options: ["Krvácení z horního GIT (hemateméza)", "Mírná jednodenní bolest kolena", "Zácpa po změně stravy", "Běžná rýma bez horečky"], correct: 0, explanations: ["Správně! Gastroskopie identifikuje zdroj (vřed, varixy) a umožňuje okamžité stavění krvácení.", "Nesprávně. Nejde o GI indikaci.", "Nesprávně. Není akutní indikací EGD.", "Nesprávně. Nemá vztah k EGD."] },
    { question: "Který jednoduchý bioptický test se při gastroskopii často provádí k rychlému průkazu bakterie Helicobacter pylori?", type: "type-in", correct: ["ureázový", "ureázový test", "RUT"], explanation: "Rychlý ureázový test (RUT) využívá schopnost H. pylori štěpit močovinu a měnit pH indikátoru." },
    { question: "Z které části tenkého střeva se odebírají biopsie při podezření na celiakii?", options: ["Z sestupného duodena", "Z rekta", "Z terminálního ilea", "Z jícnu"], correct: 0, explanations: ["Správně! Biopsie duodena potvrdí atrofii klků a intraepiteliální lymfocytózu typickou pro celiakii.", "Nesprávně. Celiakie nepostihuje typicky rektum.", "Nesprávně. Terminální ileum se bioptuje hlavně u Crohna.", "Nesprávně. Jícen není místem celiakálních změn."] }
  ]
});
Object.assign(PRACTICAL_DETAILS["pract-45"], {
  additionalInfo: `<h4>Základní vyšetření reprodukční osy</h4><p>Odběr <strong>LH, FSH, estradiolu/testosteronu a prolaktinu</strong> (u žen respektovat fázi cyklu — nejčastěji 2.–5. den!). Vysoké FSH/LH při nízkých pohlavních hormonech = <strong>hypergonadotropní (primární) hypogonadismus</strong>.</p>`,
  quiz: [
    { question: "Co znamená kombinace velmi vysokého FSH/LH a nízké hladiny estradiolu nebo testosteronu?", options: ["Primární (hypergonadotropní) hypogonadismus", "Adenom hypofýzy produkující prolaktin", "Těhotenství v prvním trimestru", "Zdravou fyziologickou osu"], correct: 0, explanations: ["Správně! Při selhání gonád chybí zpětná vazba, takže hypofýza uvolňuje nadbytek gonadotropinů.", "Nesprávně. Prolaktinom spíše tlumí LH i FSH.", "Nesprávně. Nejde o typický nález gravidity.", "Nesprávně. Jde o poruchu osy."] },
    { question: "Jak se nazývá zvýšená hladina hormonu prolaktinu vedoucí k poruchám cyklu a sekreci mléka mimo kojení?", type: "type-in", correct: ["hyperprolaktinémie", "hyperprolaktinemie"], explanation: "Hyperprolaktinémie tlumí pulsatilní uvolňování GnRH a vyvolává sekundární hypogonadismus." },
    { question: "Který parametr spermiogramu hodnotí pohybovou schopnost spermií?", options: ["Motilita", "Trombocyty", "Hematokrit", "Amyláza"], correct: 0, explanations: ["Správně! Základní spermiogram hodnotí objem, koncentraci, motilitu (pohyb) a morfologii spermií.", "Nesprávně. Nejsou součástí spermiogramu.", "Nesprávně. Hodnotí krev.", "Nesprávně. Pankreatický enzym."] }
  ]
});
Object.assign(PRACTICAL_DETAILS["pract-46"], {
  additionalInfo: `<h4>Klasický laboratorní panel hemolýzy</h4><p><strong>↑ retikulocyty, ↑ nekonjugovaný bilirubin, ↑ LDH, ↓ haptoglobin</strong>. K průkazu autoimunitní etiologie se doplňuje <strong>přímý Coombsův test (DAT)</strong>.</p>`,
  quiz: [
    { question: "Který marker v séru při rozpadu červených krvinek typicky KLESÁ?", options: ["Haptoglobin", "Nekonjugovaný bilirubin", "Laktátdehydrogenáza (LDH)", "Počet retikulocytů"], correct: 0, explanations: ["Správně! Haptoglobin váže volný hemoglobin a je rychle spotřebován.", "Nesprávně. Bilirubin při hemolýze stoupá.", "Nesprávně. LDH se uvolňuje z erytrocytů a stoupá.", "Nesprávně. Retikulocyty kompenzačně stoupají."] },
    { question: "Jaká zkratka označuje enzym uvolňovaný z rozpadajících se erytrocytů, který je spolehlivým nespecifickým markerem hemolýzy?", type: "type-in", correct: ["LDH"], explanation: "Laktátdehydrogenáza (LDH) prudce stoupá jak u intravaskulární, tak u výrazné extravaskulární hemolýzy." },
    { question: "Který test potvrdí autoimunitní původ hemolytické anémie (protilátky na erytrocytech)?", options: ["Přímý Coombsův test (DAT)", "Quickův test (INR)", "Glykémie nalačno", "Potní test"], correct: 0, explanations: ["Správně! Přímý antiglobulinový test detekuje IgG nebo složku C3d navázanou na membráně erytrocytů.", "Nesprávně. Hodnotí koagulaci.", "Nesprávně. Hodnotí metabolismus glukózy.", "Nesprávně. Vyšetřuje cystickou fibrózu."] }
  ]
});
Object.assign(PRACTICAL_DETAILS["pract-47"], {
  additionalInfo: `<h4>Bílá krevní řada – diferenciál</h4><ul><li><strong>Neutrofilie + posun doleva:</strong> akutní bakteriální infekce, stres, kortikoidy.</li><li><strong>Lymfocytóza:</strong> virové infekce (EBV – atypické lymfocyty), CLL.</li><li><strong>Eozinofilie:</strong> alergie, parazitózy, některé lékové reakce.</li></ul>`,
  quiz: [
    { question: "Co vyjadřuje pojem „posun doleva“ v diferenciálním rozpočtu bílých krvinek?", options: ["Vyplavení nezralých forem neutrofilů (tyček)", "Vymizení všech lymfocytů z krve", "Náhlý pokles destiček pod 10", "Přítomnost zvýšených eozinofilů"], correct: 0, explanations: ["Správně! Při silné bakteriální infekci kostní dřeň rychle uvolňuje mladší stadia neutrofilů (tyčky, metamyelocyty).", "Nesprávně. To je lymfopenie.", "Nesprávně. To je trombocytopenie.", "Nesprávně. To je eozinofilie."] },
    { question: "Jaký typ bílých krvinek typicky stoupá u alergických onemocnění a parazitárních infekcí?", type: "type-in", correct: ["eozinofily", "eozinofil"], explanation: "Eozinofily se účastní IgE-zprostředkované obrany proti parazitům a alergického zánětu." },
    { question: "Jaký stav označuje pokles absolutního počtu neutrofilů pod 0,5 × 10⁹/l?", options: ["Agranulocytóza (těžká neutropenie)", "Leukemoidní reakce", "Polycytémie", "Trombocytóza"], correct: 0, explanations: ["Správně! Pod 0,5 × 10⁹/l vzniká extrémní riziko život ohrožujících bakteriálních a mykotických infekcí.", "Nesprávně. To je naopak extrémně vysoký počet leukocytů.", "Nesprávně. Týká se erytrocytů.", "Nesprávně. Týká se destiček."] }
  ]
});
Object.assign(PRACTICAL_DETAILS["pract-48"], {
  additionalInfo: `<h4>Základní algoritmus vyšetření štítné žlázy a příštítných tělísek</h4><p>Prvním screeningovým krokem je <strong>TSH</strong> (když je abnormální, hodnotí se <strong>fT4</strong>). Autoimunita: anti-TPO (Hashimoto), TRAK (Graves). Příštítná tělíska: současný odběr <strong>PTH + Ca²⁺ (lépe ionizovaného) + fosfátů</strong>.</p>`,
  quiz: [
    { question: "Který parametr je nejcitlivějším samostatným screeningovým testem funkce štítné žlázy?", options: ["TSH", "Albumin", "Kalcitonin", "Inzulín"], correct: 0, explanations: ["Správně! Díky logaritmicko-lineární zpětné vazbě se TSH mění výrazněji než samotný fT4.", "Nesprávně. Nemá vztah ke štítné žláze.", "Nesprávně. Kalcitonin je tumor marker medulárního karcinomu.", "Nesprávně. Nemá vztah ke štítné žláze."] },
    { question: "Které protilátky jsou charakteristickým spouštěčem Graves-Basedowovy hypertyreózy (zkratka)?", type: "type-in", correct: ["TRAK", "TSHR-Ab"], explanation: "Stimulační protilátky proti TSH receptoru (TRAK) udržují štítnou žlázu v trvalé hyperfunkci." },
    { question: "Jaký současný odběr je nezbytný pro správnou interpretaci hladiny parathormonu (PTH)?", options: ["Sérový vápník (Ca²⁺) a fosfáty", "Bilirubin a ALT", "Troponin a D-dimery", "Ferritin a železo"], correct: 0, explanations: ["Správně! Normální/vyšší PTH při hyperkalcémii svědčí pro primární hyperparatyreózu.", "Nesprávně. Nevyšetřují příštítná tělíska.", "Nesprávně. Jsou to kardiální markery.", "Nesprávně. Hodnotí železo."] }
  ]
});
Object.assign(PRACTICAL_DETAILS["pract-49"], {
  additionalInfo: `<h4>Laboratorní markery rhabdomyolýzy</h4><p>Masivní vzestup <strong>kreatinkinázy (CK)</strong>, <strong>myoglobinu</strong> (sérum i moč — pozitivní testovací proužek na krev bez erytrocytů!), <strong>hyperkalémie</strong>, hyperfosfatémie a riziko <strong>AKI</strong>.</p>`,
  ekgDemos: [
    { rhythmId: "hyperkalemia", caption: "Monitoring EKG při rhabdomyolýze", badge: "Riziko hyperkalémie", note: "Po masivním zhmoždění nebo dlouhém ležení uvolňuje sval K⁺ do oběhu; vždy monitorujte EKG!", heartRate: 62 }
  ],
  quiz: [
    { question: "Jaký charakteristický rozpor v vyšetření moči upozorní na myoglobinurii při rhabdomyolýze?", options: ["Pozitivní papírek na krev, ale bez erytrocytů v sedimentu", "Negativní papírek při masivní makroskopické hematurii", "Přítomnost velkého množství glukózy bez diabetu", "Vysoký počet dlaždicových epitelií"], correct: 0, explanations: ["Správně! Testovací proužek detekuje hem obsažený jak v hemoglobinu, tak v myoglobinu — mikroskopie ale erytrocyty nenajde.", "Nesprávně. To nenastává.", "Nesprávně. To je glykosurie.", "Nesprávně. Jde o kontaminaci."] },
    { question: "Který svalový enzym má v praxi největší význam pro potvrzení a sledování rhabdomyolýzy (zkratka)?", type: "type-in", correct: ["CK", "kreatinkináza"], explanation: "CK typicky stoupá nad pětinásobek horní hranice normy až do desítek tisíc U/l." },
    { question: "Kterou změnu na EKG může vyvolat uvolnění draslíku z nekrotických svalů?", ekgConfig: { rhythmType: "hyperkalemia", heartRate: 60, voltageScaling: 1.0, hasArtifacts: false }, options: ["Špičaté vlny T a rozšíření QRS", "Výraznou vlnu U s plochým T", "Zkrácení PQ pod 100 ms", "Pravidelné pilovité vlny F"], correct: 0, explanations: ["Správně! Hyperkalémie z rozpadu svalů vytváří hrotnaté vlny T a riziko smrtelných arytmií.", "Nesprávně. To je hypokalémie.", "Nesprávně. Hyperkalémie PR prodlužuje.", "Nesprávně. To je flutter síní."] }
  ]
});
Object.assign(PRACTICAL_DETAILS["pract-50"], {
  additionalInfo: `<h4>Orientační normální tlaky v srdečních oddílech</h4><ul><li><strong>Pravá síň (RA / CVP):</strong> 2–8 mmHg.</li><li><strong>Pravá komora (RV):</strong> ~25 / 5 mmHg.</li><li><strong>Plicnice (PA):</strong> ~25 / 10 mmHg (střední mPAP ≤ 20 mmHg).</li><li><strong>Tlak v zaklínění (PCWP ≈ LA):</strong> 6–12 mmHg.</li><li><strong>Levá komora (LV):</strong> ~120 / 8 mmHg | <strong>Aorta:</strong> ~120 / 80 mmHg.</li></ul>`,
  ekgDemos: [
    { rhythmId: "rbbb", caption: "EKG monitorace během pravostranné katetrizace", badge: "Kontakt se septem", note: "Mechanické podráždění pravé strany septa katetrem může přechodně vyvolat extrasystoly nebo RBBB.", heartRate: 78 }
  ],
  quiz: [
    { question: "Jaký tlak v levé komoře a aortě během systoly svědčí pro hemodynamicky významnou aortální stenózu?", options: ["Významně vyšší systolický tlak v LK než v aortě", "Stejný tlak v pravé síni a v aortě", "Nižší tlak v levé komoře než v aortě", "Nulový tlak v levé komoře"], correct: 0, explanations: ["Správně! Zúžená chlopeň vytváří výrazný tlakový gradient mezi levou komorou a aortou během systoly.", "Nesprávně. V pravé síni je nízký tlak (~5 mmHg).", "Nesprávně. Krev proudí ve směru tlakového spádu.", "Nesprávně. Nulový tlak je neslučitelný se životem."] },
    { question: "Jaká zkratka označuje tlak v pravé síni neboli centrální žilní tlak (norma přibližně 2–8 mmHg)?", type: "type-in", correct: ["CVP", "CŽT", "RA"], explanation: "CVP (Central Venous Pressure) odráží žilní návrat a preload pravé komory." },
    { question: "Jaké je přibližné fyziologické rozmezí tlaku v zaklínění plicnice (PCWP)?", options: ["6–12 mmHg", "30–40 mmHg", "80–100 mmHg", "110–130 mmHg"], correct: 0, explanations: ["Správně! PCWP přibližně odpovídá tlaku v levé síni (nad 15 mmHg již ukazuje na postkapilární hypertenzi).", "Nesprávně. 30–40 mmHg už znamená těžkou levostrannou kongesci.", "Nesprávně. To odpovídá spíše diastolickému arteriálnímu tlaku.", "Nesprávně. To je systolický tlak v aortě."] }
  ]
});

function mergePracticalDetails() {
  const completeList = window.COMPLETE_QUESTIONS || [];
  
  completeList.forEach(q => {
    if (q.category === "Praktická") {
      const rich = PRACTICAL_DETAILS[q.id];
      if (rich) {
        q.keyTerms = rich.keyTerms;
        
        // Sestavíme bohatý text výkladu s dvou-větným tučným shrnutím na konci
        q.detailContent = `
          <div class="medical-detail">
            <section>
              <h3>1. Klinický význam vyšetření</h3>
              <p>${rich.richContent.significance}</p>
            </section>
            
            <section>
              <h3>2. Patofyziologická interpretace výsledků</h3>
              <p>Diferenciální diagnostika a klinická interpretace odchylek:</p>
              <ul>
                <li><strong>Zvýšení hodnot / Patologický nález:</strong> ${rich.richContent.high}</li>
                <li><strong>Snížení hodnot / Fyziologický pokles / Deficit:</strong> ${rich.richContent.low}</li>
              </ul>
            </section>

            <section>
              <h3>3. Metodologické principy a limity</h3>
              <p>${rich.richContent.method}</p>
            </section>

            <section class="summary-box-practical">
              <h4>Klíčové shrnutí tématu</h4>
              <p><strong>${rich.summary}</strong></p>
            </section>
          </div>
        `;
        
        q.additionalInfo = rich.additionalInfo || "";
        q.ekgDemos = Array.isArray(rich.ekgDemos) ? rich.ekgDemos : [];
        q.quiz = rich.quiz;
      }
    }
  });
}

mergePracticalDetails();
window.PRACTICAL_DETAILS = PRACTICAL_DETAILS;
