// data_special1.js
// Obsahuje bohaté texty a kvízy pro "Speciální patofyziologii I."

const SPECIAL_1_DETAILS = {
  "spec-1-1": {
    detailContent: `
      <div class="medical-detail">
        <section>
          <h3>1. Úvod a patofyziologický základ zástavy</h3>
          <p><strong>Srdeční zástava (sudden cardiac arrest - SCA)</strong> představuje akutní stav charakterizovaný náhlým ustáním čerpací funkce srdečních komor, což vede k okamžitému kolapsu systémové perfuze. Patofyziologickým důsledkem je anoxie tkání, přičemž nejcitlivějším orgánem je mozek – po 10 sekundách anoxie dochází k synkopě, po 4–5 minutách bez oběhu dochází k ireverzibilnímu poškození neuronů mozkové kůry (konec resuscitability ad integrum).</p>
        </section>
        
        <section>
          <h3>2. Etiopatogeneze maligních arytmií</h3>
          <ul>
            <li><strong>Fibrilace komor (VF):</strong> Chaotická, nesynchronizovaná elektrická aktivita komor s frekvencí 300–500/min. Mechanicky komory pouze fibrilují (chvějí se) bez efektivního tepového objemu. Vzniká na podkladě mikro-reentry okruhů (tzv. rotorů) v elektricky heterogenním myokardu (ischemie, jizva, elektrolytová dysbalance).</li>
            <li><strong>Setrvalá komorová tachykardie bez hmatného pulsu (pVT):</strong> Rychlý, organizovaný komorový rytmus (frekvence > 100/min, obvykle > 180/min) vycházející z ektopického ložiska pod bifurkací Hisova svazku. Způsobuje zástavu, protože zkrácená diastola znemožňuje plnění komor. Mechanismus je nejčastěji makro-reentry kolem infarktové jizvy.</li>
            <li><strong>Asystolie:</strong> Kompletní elektrické i mechanické ticho v komorách (izoelektrická linie). Je to obvykle terminální stádium neléčené VF nebo důsledek kritické deplece ATP v myokardu, těžké acidózy, hypoxie nebo extrémního tonu vagu.</li>
            <li><strong>Bezpulsová elektrická aktivita (PEA / Elektromechanická disociace):</strong> Stav, kdy je na EKG registrován elektrický rytmus (včetně sinusového), ale chybí mechanická kontrakce a minutový výdej. Vzniká při selhání spřažení excitace a kontrakce (např. deplece intracelulárního vápníku) nebo mechanické obstrukci plnění (tenzní pneumotorax, srdeční tamponáda, masivní plicní embolie).</li>
          </ul>
        </section>

        <section class="diagram-section">
          <h3>Patofyziologické schéma anoxie a buněčné smrti při zástavě</h3>
          <pre class="ascii-diagram">
           [Náhlá zástava perfuze (MAP = 0 mmHg)]
                             │
                             ▼
         [Ztráta aerobního metabolismu (anaerobóza)]
                             │
                             ▼
     [Deplece buněčného ATP & Hromadění laktátu (acidóza)]
                             │
        ┌────────────────────┴────────────────────┐
        ▼                                         ▼
[Selhání Na+/K+-ATPázy]                  [Selhání Ca2+-ATPázy]
 ├─► Intracelulární edém (vtékání Na+)    └─► Akumulace Ca2+ v cytosolu
 └─► Depolarizace membrány                     ├─► Aktivace fosfolipáz
                                               ├─► Destrukce mitochondrií
                                               └─► APOPTÓZA / NEKRÓZA
          </pre>
        </section>

        <section>
          <h3>3. Diagnostické a klinické konsekvence</h3>
          <p>Okamžitá klinická manifestace zahrnuje ztrátu vědomí, vymizení pulsu na krkavicích (a. carotis), lapavé dýchání (gasping) a následnou apnoi. Mydriáza se rozvíjí do 60–90 sekund od zástavy. Léčba vyžaduje neodkladnou kardiopulmonální resuscitaci (KPR) a u VF/pVT okamžitou elektrickou defibrilaci pro zrušení reentry okruhů.</p>
        </section>
      
        <section class="clinical-pearl">
          <h3>Klinická perla</h3>
          <p>U bezpulsové elektrické aktivity (PEA) vždy aktivně pátrejte po reverzibilních příčinách (4H: hypoxie, hypovolémie, hypokalémie/hyperkalémie, hypotermie; a 4T: tenzní PNO, tamponáda srdeční, trombóza koronární/plicní, toxiny).</p>
        </section>
      </div>
    `,
    quiz: [
      {
        question: "Který z následujících elektrofyziologických mechanismů je klíčový pro přechod setrvalé komorové tachykardie do fibrilace komor?",
        options: [
          "Nadměrná depolarizace vyvolaná aktivací parasympatiku",
          "Vznik mnohočetných, prostorově a časově nestabilních reentry okruhů (rotorů) v důsledku disperze refrakterní fáze",
          "Uvolnění acetylcholinu, které stabilizuje komorové vedení",
          "Úplný blok sodíkových kanálů na všech buňkách"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Parasympatikus (vagus) komory inervuje minimálně a jeho vliv je spíše protektivní proti VF.",
          "Správně! Když ektopický vzruch narazí na zónu s heterogenní refrakterní fází (časté v ischemickém myokardu), začne se vzruch šířit chaoticky a drolit se do mnoha mikroskopických reentry okruhů – rotorů.",
          "Nesprávně. Acetylcholin je mediátor parasympatiku a tlumí síňovou aktivitu, na komory má minimální přímý vliv.",
          "Nesprávně. Zablokování sodíkových kanálů by vedlo k asystolii, nikoli k fibrilaci komor."
        ]
      },
      {
        question: "Jaký patofyziologický stav přímo vyvolá asystolii komor?",
        options: [
          "Blokáda L-typu kalciových kanálů acetylcholinem v komorovém myokardu",
          "Těžké vyčerpání zásob ATP v kardiomyocytech doprovázené intracelulární acidózou",
          "Mírná respirační alkalóza",
          "Snížení hladiny extracelulárního fosforu"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Acetylcholin neblokuje Ca-kanály komor přímo tak, aby vyvolal okamžitou asystolii.",
          "Správně! Bez ATP nedokážou iontové pumpy (zejména Na+/K+-ATPáza a SERCA) udržovat membránový potenciál. Myokard ztrácí schopnost generovat a vést akční potenciály, což vede k izoelektrické linii (asystolii).",
          "Nesprávně. Respirační alkalóza spíše zvyšuje dráždivost, asystolii nevyvolává.",
          "Nesprávně. Hypofosfatémie má vliv na kontraktilitu, ale asystolii přímo nezpůsobuje."
        ]
      },
      {
        question: "Co charakterizuje bezpulsovou elektrickou aktivitu (PEA) v patofyziologii šoku?",
        options: [
          "Přítomnost komorové fibrilace s velmi nízkou amplitudou vln",
          "Koordinovaná elektrická aktivita (např. sinusový rytmus) bez mechanické kontrakce a hmatného pulsu z důvodu např. závažné hypovolémie či tamponády",
          "Vymizení EKG křivky při zachování normálního krevního tlaku",
          "Selektivní ochrnutí hladkého svalstva cév bez ovlivnění myokardu"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. VF s nízkou amplitudou je stále komorová fibrilace (jemnovlnná VF).",
          "Správně! U PEA generuje sinusový uzel či ektopické ložisko impulsy, které se šíří myokardem (EKG vykazuje aktivitu), ale srdce se nemůže plnit (hypovolémie, tamponáda, embolie) nebo chybí intracelulární Ca2+ pro kontrakci.",
          "Nesprávně. Bez EKG křivky (izoelektrická linie) jde o asystolii, tlak v té chvíli nelze naměřit.",
          "Nesprávně. PEA postihuje čerpací funkci srdce, nikoli jen hladké svalstvo."
        ]
      }
    ]
  },

  "spec-1-2": {
    detailContent: `
      <div class="medical-detail">
        <section>
          <h3>1. Patofyziologická definice a kritéria</h3>
          <p><strong>Anémie</strong> je definována poklesem koncentrace hemoglobinu pod 135 g/l u mužů a 120 g/l u netěhotných žen. Důsledkem je pokles kyslíkové kapacity krve a rozvoj tkáňové hypoxie, která stimuluje kompenzační systémy.</p>
        </section>
        <section>
          <h3>2. Etiopatogeneze a klasifikace</h3>
          <ul>
            <li><strong>Podle etiopatogeneze:</strong>
              <ul>
                <li><em>Poruchy tvorby:</em> Sideropenická (deficit železa), Megaloblastová (deficit B12/folátu – porucha syntézy DNA), Anémie chronických chorob (blokáda železa hepcidinem).</li>
                <li><em>Zvýšená destrukce (hemolýza):</em> Hereditární sférocytóza (porucha cytoskeletu), Srpkovitá anémie (abnormální HbS), Autoimunitní (AIHA).</li>
                <li><em>Ztráty:</em> Akutní a chronická posthemoragická anémie.</li>
              </ul>
            </li>
            <li><strong>Podle morfologie (MCV):</strong> Mikrocytární (MCV < 80 fl), Normocytární (MCV 80-100 fl), Makrocytární (MCV > 100 fl).</li>
          </ul>
        </section>
        <section>
          <h3>3. Kompenzační mechanismy hypoxie</h3>
          <p>Tělo reaguje na hypoxii aktivací transkripčního faktoru <strong>HIF-1</strong>. Dochází k produkci <strong>erytropoetinu</strong> v ledvinách a aktivaci sympatiku. Zvýšením srdeční frekvence a kontraktility roste srdeční výdej. V erytrocytech stoupá koncentrace <strong>2,3-bifosfoglycerátu (2,3-BPG)</strong>, což posouvá disociační křivku hemoglobinu doprava a usnadňuje uvolňování kyslíku do tkání.</p>
        </section>
      
        <section class="clinical-pearl">
          <h3>Klinická perla</h3>
          <p>Anémie chronických chorob je způsobena zánětlivým cytokinem IL-6, který stimuluje syntézu hepcidinu v játrech. Hepcidin blokuje ferroportin, což vede k 'uzamčení' železa v makrofázích.</p>
        </section>
      </div>
    `,
    quiz: [
      {
        question: "Jaký vliv má zvýšení koncentrace 2,3-bifosfoglycerátu (2,3-BPG) v erytrocytech u anemického pacienta?",
        options: [
          "Zvyšuje afinitu hemoglobinu ke kyslíku",
          "Posouvá disociační křivku Hb doprava, což usnadňuje uvolňování kyslíku v tkáních",
          "Způsobuje rozpad hemoglobinu na volný globin a hem",
          "Blokuje vazbu oxidu uhelnatého na hemoglobin"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Zvýšení afinity by hypoxii tkání zhoršilo (posun doleva).",
          "Správně! Stabilizací deoxy-konformace hemoglobinu dochází k posunu křivky doprava, což umožňuje snadnější odevzdání kyslíku v kapilárním řečišti při nižším parciálním tlaku kyslíku.",
          "Nesprávně. 2,3-BPG je metabolický meziprodukt glykolýzy, nerozkládá hemoglobin.",
          "Nesprávně. Nemá vliv na vazbu CO."
        ]
      }
    ]
  },

  "spec-1-3": {
    detailContent: `
      <div class="medical-detail">
        <section>
          <h3>1. Patofyziologická diferenciace ventilačních poruch</h3>
          <p>Ventilační poruchy plic dělíme podle funkčního vyšetření (spirometrie) na **obstrukční** a **restrikční**. Obstrukční porucha postihuje proudění vzduchu (exspiraci), restrikční porucha postihuje celkový objem plicního parenchymu.</p>
        </section>
        <section>
          <h3>2. Obstrukční porucha dýchacích cest</h3>
          <p>Je charakterizována zvýšeným odporem vůči proudění vzduchu (odpor dýchacích cest R). Zúžení dýchacích cest je způsobeno spasmem hladké svaloviny (astma), edémem sliznice, hypersekrecí hlenu nebo ztrátou radiální trakce alveolů u plicního emfyzému. Typickým znakem je **pokles FEV1** a **Tiffeneauova indexu (FEV1/FVC < 70 %)**.</p>
        </section>
        <section>
          <h3>3. Restrikční porucha plic</h3>
          <p>Dochází k poklesu celkové plicní kapacity (TLC) a úsilné vitální kapacity (FVC < 80 % normy) v důsledku redukce funkčního plicního parenchymu (plicní fibróza, atelektáza, resekce) nebo omezení mechaniky dýchání (skolióza, obezita, myasthenia gravis). Poddajnost plic (compliance) klesá. Tiffeneauův index zůstává fyziologický nebo stoupá.</p>
        </section>
      
        <section class="clinical-pearl">
          <h3>Klinická perla</h3>
          <p>U čisté restrikční poruchy (např. plicní fibrózy) je Tiffeneauův index (FEV1/FVC) normální nebo zvýšený, protože elasticita plic sice klesá, ale dýchací cesty nejsou zúženy.</p>
        </section>
      </div>
    `,
    quiz: [
      {
        question: "Proč je u čisté restrikční poruchy Tiffeneauův index (FEV1/FVC) normální nebo dokonce zvýšený?",
        options: [
          "Protože dýchací cesty jsou mechanicky rozšířené a vzduch proudí rychleji",
          "Pokles postihuje jak FVC, tak FEV1 ve stejném poměru, protože proudění vzduchu v dýchacích cestách není omezeno",
          "Vzniká nadbytek plicního surfaktantu",
          "Svaly hrudníku se stahují silněji"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Dýchací cesty nejsou patologicky rozšířené.",
          "Správně! U restrikce jsou plíce menší, ale dýchací cesty jsou volné. Pacient sice vydechne celkově méně vzduchu (nízké FVC), ale vydechne ho rychle (FEV1 klesá úměrně FVC, poměr FEV1/FVC je normální).",
          "Nesprávně. U restrikcí (zejména fibróz) surfaktantu spíše ubývá.",
          "Nesprávně. Svalová kontrakce není příčinou normálního poměru."
        ]
      }
    ]
  },

  "spec-1-4": {
    detailContent: `
      <div class="medical-detail">
        <section>
          <h3>1. Patofyziologie portálního tlaku</h3>
          <p>Tlak v portálním řečišti stoupá nad 10–12 mmHg (fyziologicky 5–10 mmHg). Krev z orgánů břišní dutiny nemůže volně protékat vrátnicovou žílou přes játra do dolní duté žíly, což vyvolá tvorbu **portosystémových kolaterál** a městnání krve.</p>
        </section>
        <section>
          <h3>2. Etiopatologické rozdělení překážky</h3>
          <ul>
            <li><strong>Prehepatální:</strong> Trombóza vena portae, komprese nádorem. Játra jsou histologicky v normě.</li>
            <li><strong>Intrahepatální (sinusoidální):</strong> Jaterní cirhóza – uzly a vazivo stlačují sinusoidy, klesá produkce oxidu dusnatého (NO) intrahepatálně, což vede k vazokonstrikci.</li>
            <li><strong>Posthepatální:</strong> Budd-Chiariho syndrom (trombóza jaterních žil), pravostranné srdeční selhání (městnání z dolní duté žíly).</li>
          </ul>
        </section>
        <section>
          <h3>3. Hlavní klinické následky</h3>
          <ol>
            <li><strong>Jícnové varixy:</strong> Kolaterální oběh přes v. gastrica sinistra do v. azygos. Stěna varixů je křehká, hrozí fatální krvácení.</li>
            <li><strong>Ascites:</strong> Hromadění tekutiny v peritoneální dutině. Podílí se portální hypertenze, hypoalbuminémie (pokles onkotického tlaku) a aktivace RAAS (renální retence Na+ a vody v důsledku splanchnické vazodilatace a relativní hypovolémie).</li>
            <li><strong>Splenomegalie a hypersplenismus:</strong> Zvětšení sleziny z městnání krve, což vede k nadměrnému vychytávání a destrukci erytrocytů, leukocytů a destiček.</li>
          </ol>
        </section>
      
        <section class="clinical-pearl">
          <h3>Klinická perla</h3>
          <p>Nebezpečné jícnové varixy vznikají v důsledku kolaterálního oběhu mezi vena portae a vena cava superior přes vena gastrica sinistra a žíly jícnu (vena azygos).</p>
        </section>
      </div>
    `,
    quiz: [
      {
        question: "Jaký patofyziologický jev přímo vysvětluje rozvoj retence sodíku a vody ledvinami u pacienta s portální hypertenzí a ascitem?",
        options: [
          "Primární zánět ledvinových glomerulů",
          "Splanchnická vazodilatace vyvolaná lokálním uvolněním oxidu dusnatého (NO), což vede k poklesu efektivního arteriálního objemu a aktivaci systému RAAS",
          "Snížení hladiny antidiuretického hormonu (ADH)",
          "Zvýšený onkotický tlak v ledvinných kapilárách"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Ledviny jsou funkčně v pořádku, poškození je sekundární.",
          "Správně! Portální hypertenze vyvolá masivní splanchnickou vazodilataci. Tělo to vnímá jako pokles tlaku (relativní hypovolémii) a aktivuje RAAS, což způsobí retenci Na+ a vody ledvinami, které se následně filtrují do břicha jako ascites.",
          "Nesprávně. Hladina ADH je u ascitu naopak zvýšena.",
          "Nesprávně. Onkotický tlak klesá kvůli hypoalbuminémii."
        ]
      }
    ]
  },

  "spec-1-5": {
    richContent: {
      clinicalPearl: "Trombocytopenie se typicky projevuje petechiemi a krvácením do sliznic (primární hemostáza), na rozdíl od koagulopatií, které vedou k hematomům a krvácení do kloubů (sekundární hemostáza).",

      definition: "Trombocytopenie (pokles počtu trombocytů pod 150x10^9/l) a trombocytopatie (kvalitativní dysfunkce destiček při normálním počtu). Způsobují poruchy primární hemostázy a sklon k petechiálnímu krvácení.",
      etiology: [
        "Trombocytopenie z poruchy tvorby: aplastická anémie, infiltrace dřeně nádorem (myeloftíza), deficit B12/folátu.",
        "Trombocytopenie ze zvýšené destrukce: autoimunitní (ITP), poléková, konzumpce při DIC, sekvestrace ve zvětšené slezině.",
        "Trombocytopatie vrozené: Bernard-Soulierův syndrom (deficit GP Ib/IX/V), Glanzmannova trombastenie (deficit GP IIb/IIIa).",
        "Trombocytopatie získané: inhibice kyselinou acetylsalicylovou (ireverzibilní blokáda COX-1), uremické toxiny při chronickém selhání ledvin."
      ],
      pathogenesis: [
        "Nedostatek nebo dysfunkce destiček znemožňuje jejich adhezi k subendotelovému kolagenu (vazba přes von Willebrandův faktor).",
        "Chybí aktivace, degranulace (uvolnění ADP, TxA2) a následná agregace destiček přes fibrinogenový můstek GP IIb/IIIa.",
        "Nevytvoří se primární destičková zátka (bílý trombus), což prodlužuje krvácivost, přestože plazmatické koagulační časy (Quick, APTT) mohou být v normě."
      ],
      clinicalManifestation: [
        "Petechie a purpura (drobné tečkovité krvácení do kůže a sliznic spouštěné hydrostatickým tlakem).",
        "Slizniční krvácení: epistaxe, gingivoragie, menoragie (silné menstruační krvácení).",
        "Zvýšené riziko fatálního krvácení do CNS při poklesu trombocytů pod 10-20x10^9/l."
      ],
      diagnostics: [
        "Počet destiček v krevním obrazu (odhalí trombocytopenii).",
        "Vyšetření doby krvácivosti (prodloužená u obou stavů) a funkční agregometrie destiček (odhalí konkrétní trombocytopatii).",
        "Nátěr periferní krve k vyloučení pseudotrombocytopenie (shlukování destiček v přítomnosti EDTA)."
      ]
    },
    quiz: [
      {
        question: "Která z následujících patologií je podstatou Bernard-Soulierova syndromu?",
        options: [
          "Defekt nebo absence membránového glykoproteinu GP IIb/IIIa znemožňující agregaci destiček přes fibrinogen",
          "Defekt nebo absence glykoproteinového receptoru GP Ib/IX/V, který slouží pro adhezi destiček k subendotelovému kolagenu přes vWF",
          "Absolutní nedostatek megakaryocytů v kostní dřeni",
          "Autozomálně dominantní nadprodukce destiček"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Defekt GP IIb/IIIa je podstatou Glanzmannovy trombastenie.",
          "Správně! Bernard-Soulierův syndrom je vrozená trombocytopatie charakterizovaná defektem receptoru pro von Willebrandův faktor (vWF), což znemožňuje základní krok primární hemostázy – adhezi destiček k poškozené cévní stěně.",
          "Nesprávně. Jde o kvalitativní poruchu stávajících destiček, nikoliv o destrukci megakaryocytů.",
          "Nesprávně. Bernard-Soulierův syndrom je provázen spíše mírnou trombocytopenií."
        ]
      }
    ]
  },

  "spec-1-6": {
    richContent: {
      clinicalPearl: "Při podezření na ortostatickou hypotenzi měřte krevní tlak po 1. a 3. minutě stání; pokles systolického tlaku o ≥ 20 mmHg nebo diastolického o ≥ 10 mmHg diagnózu potvrzuje.",

      definition: "Systémová arteriální hypotenze je definována poklesem krevního tlaku pod 90 mmHg systoly a 60 mmHg diastoly. Způsobuje snížení perfuzního tlaku ve tkáních a rozvoj orgánové hypoperfuze.",
      etiology: [
        "Ortostatická hypotenze: porucha baroreflexu (autonomní neuropatie u diabetu, Parkinsonova choroba, starší věk).",
        "Absolutní hypovolémie: akutní krvácení, dehydratace (zvracení, průjmy, nadměrná diuréza), popáleniny.",
        "Snížený srdeční výdej: kardiogenní šok, těžká bradykardie, srdeční tamponáda, chlopenní stenózy.",
        "Farmakologické vlivy: předávkování antihypertenzivy (diuretika, beta-blokátory, nitráty)."
      ],
      pathogenesis: [
        "Pokles krevního objemu nebo minutového výdeje vede k poklesu středního arteriálního tlaku (MAP = CO x SVR).",
        "Selhání kompenzační vazokonstrikce v periferním řečišti (např. při dysautonomii) při postavení (ortostáza).",
        "Snížení perfuze mozku pod kritickou mez vyvolá ischemii dechového a vazomotorického centra."
      ],
      clinicalManifestation: [
        "Závratě, mžitky před očima, pocení, slabost a synkopa (náhlá, krátkodobá ztráta vědomí) při postavení.",
        "Tkáňová hypoperfuze: studená, opocená kůže, oligurie (snížená filtrace v ledvinách při poklesu perfuzního tlaku).",
        "Tachykardie jako kompenzační reakce baroreceptorů na nízký tlak (pokud není tlumena léky)."
      ],
      diagnostics: [
        "Opakované měření krevního tlaku tonometrem v leže, vsedě a po postavení (ortostatický test).",
        "24hodinové monitorování tlaku (AMTK) k zachycení skrytých hypotenzních epizod.",
        "Tilt-table test (test na nakloněné rovině) pro průkaz vazovagální a ortostatické synkopy."
      ]
    },
    quiz: [
      {
        question: "Jak definujeme ortostatickou hypotenzi při klinickém testu (postavení pacienta)?",
        options: [
          "Vzestup krevního tlaku o více než 10 mmHg",
          "Pokles systolického tlaku o nejméně 20 mmHg a/nebo diastolického o nejméně 10 mmHg do 3 minut po postavení",
          "Zvýšení tepové frekvence na dvojnásobek bez změny tlaku",
          "Okamžitý rozvoj bezvědomí bez změny naměřeného tlaku"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Při postavení tlak u ortostatické hypotenze klesá.",
          "Správně! Diagnostickým kritériem ortostatické hypotenze je pokles systolického tlaku o ≥ 20 mmHg nebo diastolického o ≥ 10 mmHg, který nastává v důsledku gravitací vyvolaného městnání krve v dolních končetinách a selhání baroreflexu.",
          "Nesprávně. Tep stoupat může (kompenzačně), ale kritériem je pokles tlaku.",
          "Nesprávně. Synkopa nastat může, ale definice stojí na exaktním poklesu tlaku."
        ]
      }
    ]
  },

  "spec-1-7": {
    richContent: {
      clinicalPearl: "U fibrilace síní je zásadní antikoagulační terapie (skóre CHA2DS2-VASc), protože turbulence krve v oušku levé síně výrazně zvyšuje riziko tvorby trombů a embolizace do mozku.",

      definition: "Tachyarytmie jsou poruchy srdečního rytmu s frekvencí nad 100/min. Dělí se na supraventrikulární (SVT - nad Hisovým svazkem) a ventrikulární (VT - komorové, ohrožující život).",
      etiology: [
        "Ischemie myokardu: akutní infarkt myokardu a jizvy (hlavní spouštěč komorových tachykardií).",
        "Strukturální onemocnění srdce: kardiomyopatie, chlopenní vady, myokarditida.",
        "Vrozené preexcitační syndromy: přítomnost přídatné dráhy obcházející AV uzel (Wolff-Parkinson-White - WPW syndrom).",
        "Extrakardiální vlivy: hypertyreóza, elektrolytové rozvraty (hypokalémie), sympatomimetika (kofein, kokain, alkohol)."
      ],
      pathogenesis: [
        "Mechanismus *Reentry* (kroužení vzruchu): vyžaduje přítomnost dvou drah s rozdílnou rychlostí vedení a refrakterní fází (např. u fibrilace síní, AVNRT, WPW).",
        "Abnormální automaticita: ektopické ložisko generuje impulsy rychleji než sinusový uzel.",
        "Spouštěná aktivita: vznik časných nebo pozdních následných depolarizací (např. prodloužený interval QT)."
      ],
      clinicalManifestation: [
        "Palpitace (pocit bušení srdce), dušnost, bolest na hrudi, závratě.",
        "Synkopa a kardiogenní šok při extrémně vysoké frekvenci, kdy zkrácená diastola znemožňuje plnění komor a klesá srdeční výdej.",
        "Fibrilace komor a náhlá srdeční smrt (u maligních komorových arytmií)."
      ],
      diagnostics: [
        "12svodové EKG (SVT mají úzké QRS komplexy, komorové VT mají široké QRS).",
        "24hodinový EKG Holter k záchytu paroxysmálních (záchvatovitých) arytmií.",
        "Elektrofyziologické vyšetření (EFV) k přesné lokalizaci reentry okruhu."
      ]
    },
    quiz: [
      {
        question: "Jaký EKG nález je charakteristický pro syndrom Wolff-Parkinson-White (WPW)?",
        options: [
          "Prodloužení intervalu PQ nad 220 ms",
          "Zkrácení intervalu PQ pod 120 ms, přítomnost vlny delta na vzestupné části komplexu QRS a rozšíření QRS",
          "Otočení elektrické osy srdeční extrémně doprava",
          "Deprese ST segmentu ve všech hrudních svodech"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Prodloužené PQ je známkou AV bloku.",
          "Správně! U WPW syndromu existuje přídatná dráha (Kentův svazek), která vede vzruch ze síní na komory rychleji než AV uzel. To zkrátí PQ a vyvolá předčasnou depolarizaci části komory (vlna delta na začátku QRS).",
          "Nesprávně. Osa závisí na hypertrofii či blocích, ne přímo na preexcitaci.",
          "Nesprávně. Deprese ST značí ischemii, ne preexcitaci."
        ]
      }
    ]
  },

  "spec-1-8": {
    richContent: {
      clinicalPearl: "Chronické pravostranné selhání (cor pulmonale) vzniká nejčastěji retrográdním přenosem tlaku při levostranném srdečním selhání, nikoli izolovaným plicním onemocněním.",
      definition: "Pravostranné srdeční selhání je charakterizováno neschopností pravé komory přečerpat krev z venózního systému do plicního řečiště, což vede k městnání krve ve velkém oběhu.",
      etiology: [
        "Levostranné srdeční selhání (nejčastější příčina - retrográdní přenos tlaku přes plicní cirkulaci).",
        "Chronické plicní nemoci (CHOPN, těžká plicní fibróza) vedoucí k rozvoji *Cor pulmonale*.",
        "Akutní plicní embolie (masivní uzávěr plicnice způsobí akutní přetížení a selhání pravé komory).",
        "Chlopenní vady pravého srdce: trikuspidální regurgitace, pulmonální stenóza."
      ],
      pathogenesis: [
        "Zvýšení afterloadu pravé komory (např. při plicní hypertenzi) nebo pokles kontraktility (infarkt PK) vede k dilataci PK a zvýšení plnicích tlaků v pravé síni.",
        "Zvýšený tlak v pravé síni se retrográdně přenáší do horní a dolní duté žíly, což zvyšuje hydrostatický tlak v žilním a kapilárním řečišti velkého oběhu.",
        "Transudace tekutiny z cévního řečiště do intersticia vlivem zvýšeného hydrostatického tlaku vede k rozvoji otoků a ascitu.",
        "Chronické městnání v játrech (nutmeg liver / muškátová játra) vede k atrofii hepatocytů kolem centrální žíly a může vyústit v městnavou cirhózu (kardiální cirhóza)."
      ],
      clinicalManifestation: [
        "Zvýšená náplň krčních žil (jugulární žilní distenze) a pozitivní hepatojugulární reflux.",
        "Symetrické otoky dolních končetin (perimaleolární otoky, u ležících v oblasti sakra) – jsou těstovité, studené a závislé na poloze.",
        "Městnání v břišních orgánech: bolestivá hepatomegalie (napětí pouzdra jater), dyspeptické potíže při městnání v GIT, ascites.",
        "Nykturie – v noci při poloze vleže dochází k resorpci otoků a zvýšení perfuze ledvin, což zvyšuje diurézu."
      ],
      diagnostics: [
        "Echokardiografie (hodnocení tlaku v plicnici - sPAP, dilatace a funkce pravé komory - TAPSE).",
        "Rentgen hrudníku (zvětšení pravého srdce bez plicního městnání, pokud je izolované).",
        "Laboratorní stanovení natriuretických peptidů (NT-proBNP / BNP) jako markerů roztažení stěny komor."
      ]
    },
    quiz: [
      {
        question: "Co je nejčastější příčinou chronického pravostranného srdečního selhání v klinické praxi?",
        options: [
          "Těžká chronická bronchitida",
          "Levostranné srdeční selhání",
          "Defekt síňového septa",
          "Trombóza dolní duté žíly"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. CHOPN vyvolá cor pulmonale, ale není globálně nejčastější příčinou.",
          "Správně! Městnání krve v levé síni při levostranném selhání se přenáší retrográdně do plicních žil a kapilár. Vzniklá postkapilární plicní hypertenze zvyšuje zátěž pro pravou komoru, která postupně selhává.",
          "Nesprávně. Zkraty mohou vést k selhání, ale jsou méně časté.",
          "Nesprávně. Trombóza dolní duté žíly nezatěžuje komoru přímo tlakem."
        ]
      },
      {
        question: "Co je to hepatojugulární reflux a jak se klinicky vyšetřuje?",
        options: [
          "Tlak na játra u pacienta vleže způsobí pokles tlaku v jugulárních žilách v důsledku aktivace baroreflexu.",
          "Tlak na oblast jater po dobu 10-30 sekund vyvolá viditelné zvýšení náplně krčních žil u pacientů s městnáním v pravém srdci, protože pravá komora nedokáže přečerpat zvýšený venózní návrat.",
          "Jde o zpětný tok žluči do žaludku při portální hypertenzi vyvolávající zvracení.",
          "Vyšetření sluchu u pacienta s hepatomegalií."
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Tlak na játra venózní návrat zvyšuje, což u selhávajícího pravého srdce náplň žil zvýší, nikoli sníží.",
          "Správně! Hepatojugulární reflux je pozitivní tehdy, když kompresí břicha (jater) zvýšíme venózní návrat a pravé srdce, které je přetížené, nestíhá krev odčerpávat, což vede k trvalému (> 15 s) zvýšení náplně krčních žil o více než 3 cm.",
          "Nesprávně. Tento pojem popisuje žilní městnání a plnění, nesouvisí se žlučí.",
          "Nesprávně. Jde o palpační a inspekční vyšetření krčních žil, nikoli sluchu."
        ]
      }
    ]
  },

  "spec-1-8": {
    richContent: {
      clinicalPearl: "V moderní 5. univerzální definici infarktu myokardu (ESC) striktně rozlišujeme Typ 1 IM (primární atherotrombóza a prasknutí plátu) a Typ 2 IM (ischemická neproporcionalita nabídky a poptávky po kyslíku, např. při těžké anémii či rychlé tachyarytmii bez akutní léze koronární tepny).",
      definition: "Akutní infarkt myokardu (AIM) je ložisková nekróza kardiomyocytů způsobená náhlou neproporcionalitou mezi dodávkou a spotřebou kyslíku v myokardu, nejčastěji v důsledku uzávěru nebo kritického zúžení koronární tepny.",
      etiology: [
        "Ateroskleróza koronárních tepen (rupatura nebo eroze aterosklerotického plátu s nasedající trombózou).",
        "Koronární spazmy (Prinzmetalova angina pectoris).",
        "Embolizace do koronárního řečiště (např. z infekční endokarditidy nebo levé síně při AFib).",
        "Spontánní disekce koronární tepny (SCAD) nebo koronární vaskulitida."
      ],
      pathogenesis: [
        "Ischemická kaskáda: během několika sekund od zástavy průtoku klesá ATP, selhávají iontové pumpy ($Na^+/K^+$-ATPáza, $Ca^{2+}$-ATPáza), kardiomyocyty přecházejí na anaerobní glykolýzu s hromaděním laktaátu a acidózou.",
        "Reverzibilní vs. Ireverzibilní poškození: ischemie trvající do 20 minut vede k reverzibilnímu omráčení (stunned myocardium). Po 20 minutách nastává ireverzibilní nekróza kardiomyocytů postupující od subendokardu k subepikardu (vlnovitý frontální postup nekrózy).",
        "Reperfuzní poškození: po obnovení průtoku dochází k masivní tvorbě reaktivních forem kyslíku (ROS), přetížení vápníkem a otevření porů přechodné permeability v mitochondriích (mPTP), což vyvolá další apoptózu a nekrózu."
      ],
      clinicalManifestation: [
        "Typická stenokardie (tlaková, svíravá bolest za hrudní kostí propagující se do levé ruky, čelisti nebo záda) trvající > 20 minut, nereagující na nitroglycerin.",
        "Vegetativní doprovod: opocení, úzkost, strach ze smrti (angor animi), nauzea a zvracení (zejména u infarktu spodní stěny).",
        "Kardiogenní šok a akutní selhání při nekróze > 40 % hmoty levé komory."
      ],
      diagnostics: [
        "EKG (elevace ST úseku u STEMI, depresí ST či T-vlnové změny u NSTEMI).",
        "Kardiální biomarkery: dynamický vzestup a/nebo pokles vysoko-senzitivního troponinu I nebo T (hs-cTn) nad 99. percentil horní referenční meze URL.",
        "Koronarografie (vyšetření volby pro identifikaci uzávěru a provedení PCI)."
      ]
    },
    quiz: [
      {
        question: "Jaký je zásadní patofyziologický rozdíl mezi infarktem myokardu Typu 1 a Typu 2 dle 5. univerzální definice infarktu myokardu?",
        options: [
          "Typ 1 je způsoben akutní aterotrombózou (rupturou/erozí plátu), zatímco Typ 2 vzniká ischemickou neproporcionalitou dodávky/spotřeby O2 bez akutní ruptury plátu (např. anémie, šok, tachyarytmie)",
          "Typ 1 postihuje výhradně pravou komoru, Typ 2 levou komoru",
          "Typ 2 nevylučuje do krve troponin",
          "Typ 1 je vyvolán virovou infekcí myokardu"
        ],
        correct: 0,
        explanations: [
          "Správně! Typ 1 IM je primárně koronární příhoda s trombem na plátu. Typ 2 IM vzniká sekundárně při zvýšených nárocích (tachyarytmie) nebo snížené nabídce O2 (těžká anémie, hypoxemie, hypotenze) na podkladě stávajícího zúžení či i bez něj.",
          "Nesprávně. Anatomická lokalizace neodlišuje typ 1 a 2.",
          "Nesprávně. Obě formy vedou k nekróze kardiomyocytů a uvolnění troponinu nad 99. percentil.",
          "Nesprávně. Virová infekce vyvolává myokarditidu."
        ]
      }
    ]
  },

  "spec-1-9": {
    richContent: {
      clinicalPearl: "Dle nejnovějších guidelines ESC 2026 definujeme srdeční selhání se sníženou ejekční frakcí (HFrEF) při LVEF ≤ 50 % a se zachovanou ejekční frakcí (HFpEF) při LVEF ≥ 50 % (kategorie HFmrEF byla zrušena). Základní farmakoterapie (FMT) stojí na 4 pilířích (SGLT2i a MRA jsou indikována pro VŠECHNY pacienty nezávisle na LVEF).",

      definition: "Srdeční selhání je klinický syndrom charakterizovaný neschopností srdce zajistit dostatečný minutový výdej pro metabolické potřeby tkání, nebo jen za cenu patologického zvýšení plnicích tlaků komor. Terminologicky se dřívější pojem 'akutní srdeční selhání' nahrazuje termínem dekompenzované srdeční selhání (DHF).",
      etiology: [
        "Ischemická choroba srdeční (ICHS) a prodělaný infarkt myokardu (ztráta funkčního parenchymu).",
        "Arteriální hypertenze (dlouhodobé zvýšení afterloadu vyvolá hypertrofii a následné selhání).",
        "Kardiomyopatie (dilatovaná, hypertrofická, restrikční, amyloidoza myokardu).",
        "Chlopenní vady (stenóza aorty, regurgitace mitrální chlopně)."
      ],
      pathogenesis: [
        "Systolická dysfunkce: pokles kontraktility (ejekční frakce LVEF ≤ 50 % u HFrEF), srdce se nedokáže dostatečně vyprázdnit.",
        "Diastolická dysfunkce: porucha relaxace a plnění komor (LVEF ≥ 50 % u HFpEF), kdy tuhost komory vyvolává zvýšení plnicích tlaků a městnání v plicním/systémovém oběhu.",
        "Neurohumorální aktivace: pokles perfuzního tlaku stimuluje sympatikus a RAAS, což vyvolá vazokonstrikci a retenci Na+/vody k udržení MAP, ale dlouhodobě podporuje patologickou remodelaci.",
        "Remodelace myokardu: Chronické tlakové či objemové přetížení vyvolá hypertrofii kardiomyocytů a fibrotizaci intersticia, což mění geometrii levé komory a zhoršuje její funkci.",
        "Úloha natriuretických peptidů (ANP, NT-proBNP/BNP): Jsou vylučovány kardiomyocyty při zvětšení nástěnného napětí. Působí natriuresticky a vasodilatačně k potlačení RAAS; slouží jako klíčový diagnostický biomarker pro vyloučení selhání."
      ],
      clinicalManifestation: [
        "Dušnost (dyspnoe) – námahová, klidová až ortopnoe (dušnost vleže nutící pacienta se posadit).",
        "Únava, snížená tolerance fyzické zátěže (z důvodu nízkého srdečního výdeje).",
        "Otoky dolních končetin, hepatomegalie, ascites (při pravostranné komponentě)."
      ],
      diagnostics: [
        "Echokardiografie (klíčové vyšetření pro stanovení EF a odlišení systolické/diastolické dysfunkce).",
        "Stanovení NT-proBNP / BNP v séru (vysoká negativní předpovědní hodnota – vyloučení selhání).",
        "EKG a RTG hrudníku (kardiomegalie, městnání v plicním řečišti - Kerleyovy linie)."
      ]
    },
    quiz: [
      {
        question: "Jak se patofyziologicky a dle nových guidelines ESC 2026 liší srdeční selhání se zachovanou ejekční frakcí (HFpEF) od selhání se sníženou ejekční frakcí (HFrEF)?",
        options: [
          "U HFpEF je poškozena systolická kontrakce komory, zatímco u HFrEF je poškozeno plnění",
          "U HFpEF (LVEF ≥ 50 %) je poškozena relaxace a plnění tuhé komory při zachované kontraktilitě, zatímco u HFrEF (LVEF ≤ 50 %) selhává systolické vyprazdňování komory (kategorie HFmrEF byla zrušena)",
          "HFpEF se vyskytuje výhradně u dětí",
          "U HFrEF nedochází k aktivaci systému RAAS"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Tvrzení je obráceně.",
          "Správně! Dle ESC Guidelines 2026 definuje HFrEF systolické selhání s LVEF ≤ 50 %, zatímco HFpEF charakterizuje diastolická dysfunkce s LVEF ≥ 50 %. SGLT2 inhibitory a MRA tvoří základní pilíře léčby obou fenotypů.",
          "Nesprávně. Obě formy jsou typické pro dospělé a seniory.",
          "Nesprávně. U obou forem dochází k aktivaci RAAS a sympatiku v odpovědi na patologii."
        ]
      },
      {
        question: "Jaký vliv má dlouhodobá aktivace osy renin-angiotenzin-aldosteron (RAAS) na myokard u srdečního selhání?",
        options: [
          "Působí čistě protektivně tím, že snižuje afterload a tlumí hypertrofii komory.",
          "Podporuje patologickou remodelaci myokardu (hypertrofii kardiomyocytů a proliferaci vaziva), zvyšuje preload (retencí sodíku a vody) a afterload (vazokonstrikcí Angiotenzinem II), což dále zatěžuje selhávající srdce.",
          "Zvyšuje glomerulární filtraci a odstraňuje otoky bez vedlejších účinků.",
          "Inhibuje sympatický nervový systém a zpomaluje srdeční frekvenci."
        ],
        correct: 1,
        explanations: [
          "Nesprávně. RAAS naopak zvyšuje afterload a podporuje nepříznivou remodelaci/fibrotizaci.",
          "Správně! Osa RAAS je sice zpočátku užitečný kompenzační mechanismus udržující perfuzní tlak, ale dlouhodobě působí vysoce škodlivě. Angiotenzin II a aldosteron přímo stimulují hypertrofii komory, fibrotizaci a apoptózu kardiomyocytů. Zvýšení objemu tekutin (preload) a cévního odporu (afterload) tvoří bludný kruh.",
          "Nesprávně. Angiotenzin II sice udržuje filtraci za cenu konstrikce vas efferens, ale z dlouhodobého hlediska vede k retenci sodíku a vody, což otoky naopak zhoršuje.",
          "Nesprávně. RAAS sympatikus spíše stimuluje, nikoli inhibuje."
        ]
      }
    ]
  },

  "spec-1-10": {
    detailContent: `
      <div class="medical-detail">
        <section>
          <h3>1. Patofyziologický podklad ATN</h3>
          <p><strong>Akutní tubulární nekróza (ATN)</strong> je charakterizována poškozením a nekrózou/apoptózou tubulárního epitelu, zejména v proximálním tubulu a tlustém raménku Henleovy kličky. Tyto buňky mají vysokou metabolickou aktivitu a nízkou toleranci k hypoxii. ATN je nejčastější příčinou intrinzického akutního poškození ledvin (AKI).</p>
        </section>
        <section>
          <h3>2. Etiopatogeneze</h3>
          <ul>
            <li><strong>Ischemická ATN:</strong> Vzniká při těžké hypoperfuzi (šok, sepse, těžká dehydratace). Dochází k selhání dodávky kyslíku, depleci ATP, poškození Na+/K+-ATPázy a rozpadu buněčného cytoskeletu.</li>
            <li><strong>Toxická ATN:</strong>
              <ul>
                <li><em>Exogenní nefrotoxiny:</em> Aminoglykosidy, radiokontrastní látky, cisplatina, etylenglykol (oxalátové krystaly).</li>
                <li><em>Endogenní proteiny:</em> **Myoglobin** (při rhabdomyolýze) – vyvolává přímé toxické poškození tubulů kyslíkovými radikály a ucpává lumen tubulů. **Hemoglobin** (při intravaskulární hemolýze).</li>
              </ul>
            </li>
          </ul>
        </section>
        <section class="diagram-section">
          <h3>Fáze a patomechanismus ATN</h3>
          <pre class="ascii-diagram">
[Ischemie / Nefrotoxin] ──► [Deplece ATP v tubulárních buňkách]
                             │
                             ▼
     [Odloupení buněk do lumen tubulů & Ztráta polarity]
                             │
        ┌────────────────────┴────────────────────┐
        ▼                                         ▼
[Tubulární obstrukce (válce)]            [Prosakování moči (Backleak)]
 ├─► Vzestup intratubulárního tlaku       └─► Únik ultrafiltrátu do intersticia
 └─► Pokles glomerulární filtrace (GFR)        └─► Edém ledviny a další ischémie
          </pre>
        </section>
        <section>
          <h3>3. Klinické fáze a následky</h3>
          <ol>
            <li><strong>Iniciální fáze:</strong> Poškození buněk. GFR začíná klesat.</li>
            <li><strong>Udržovací (oligo-anurická) fáze:</strong> Trvá 1–2 týdny. Projevuje se oligurií (&lt; 400 ml/den), retencí vody (edémy, hypertenze), hyperkalémií (riziko srdeční zástavy) a metabolickou acidózou. V moči nacházíme cylindry (válce) z odumřelých buněk a proteinů (cylinderurie).</li>
            <li><strong>Fáze rekonvalescence (polyurická):</strong> Tubulární buňky regenerují, ale chybí jim funkční transportéry (nezralý epitel). Nedokážou koncentrovat moč a reabsorbovat vodu a ionty, což vede k **masivní polyurii** (i &gt; 4 litry/den) a hrozí dehydratace, hypokalémie a hyponatrémie.</li>
          </ol>
        </section>
      
        <section class="clinical-pearl">
          <h3>Klinická perla</h3>
          <p>Akutní tubulární nekróza se vyznačuje oligurickou fází s rizikem hyperkalémie a převodnění, a následnou polyurickou fází, kdy regenerující nezralé buňky neumí koncentrovat moč a hrozí dehydratace a hypokalémie.</p>
        </section>
      </div>
    `,
    quiz: [
      {
        question: "Který z následujících procesů je primární příčinou poklesu GFR v udržovací fázi ATN?",
        options: [
          "Zvýšený hydrostatický tlak v Bowmanově pouzdru v důsledku tubulární obstrukce odloupeným epitelem",
          "Prudký pokles krevního tlaku v ledvinné tepně pod 40 mmHg",
          "Kompletní sklerotizace všech glomerulárních kapilár",
          "Snížení tlaku v ledvinné pánvičce z důvodu spasmu ureterů"
        ],
        correct: 0,
        explanations: [
          "Správně! Odloupané odumřelé buňky a detrit ucpou lumen tubulů. Tekutina se hromadí před překážkou, což zvýší hydrostatický tlak v Bowmanově pouzdru. Tento tlak působí proti filtračnímu tlaku v kapilárách a filtrace se zastaví.",
          "Nesprávně. Krevní tlak v této fázi může být již normalizován, přesto GFR zůstává nízká.",
          "Nesprávně. Glomeruly jsou u ATN vynechané, jedná se o tubulární postižení.",
          "Nesprávně. Tlak v pánvičce nestoupá kvůli spasmu ureterů."
        ]
      }
    ]
  },

  "spec-1-11": {
    richContent: {
      clinicalPearl: "Vznik reentry okruhu vyžaduje přítomnost anatomického či funkčního okruhu, jednosměrného bloku v jedné z drah a dostatečně pomalého vedení v dráze druhé.",

      definition: "Srdeční arytmie jsou poruchy tvorby a/nebo vedení srdečního vzruchu, které narušují pravidelnost a frekvenci srdeční akce.",
      etiology: [
        "Ischemie a nekróza myokardu (hlavní vyvolávající faktor arytmií).",
        "Strukturální remodelace srdce (fibróza, dilatace síní u chlopenních vad).",
        "Elektrolytový rozvrat (zejména draslíku a hořčíku).",
        "Genetické mutace iontových kanálů (syndrom dlouhého QT, Brugada syndrom)."
      ],
      pathogenesis: [
        "Poruchy tvorby vzruchu: změna normální automaticity SA uzlu, vznik ektopického pacemakeru, spouštěná aktivita (následné depolarizace).",
        "Poruchy vedení vzruchu: jednosměrný blok vedení umožňující vznik krouživého vzruchu (reentry okruh).",
        "Kombinované poruchy: např. parasystolie."
      ],
      clinicalManifestation: [
        "Bez příznaků (náhodný nález na EKG).",
        "Palpitace, synkopy, závratě, hypotenze.",
        "Náhlá srdeční smrt při maligních arytmiích (fibrilace komor)."
      ],
      diagnostics: [
        "12svodové EKG, dlouhodobý EKG monitoring (Holter, implantabilní záznamník).",
        "Zátěžové EKG k detekci arytmií vázaných na námahu.",
        "Elektrofyziologické vyšetření k mapování arytmie."
      ]
    },
    quiz: [
      {
        question: "Která z následujících podmínek je nezbytná pro vznik a udržení reentry (krouživého vzruchu) v srdeční tkáni?",
        options: [
          "Přítomnost pouze jedné anatomické dráhy s extrémně rychlým vedením",
          "Přítomnost dvou funkčně odlišných drah s jednosměrným blokem vedení v jedné z nich a rozdílnou rychlostí vedení a refrakterní fází",
          "Úplná absence draslíku v buňkách",
          "Vysoký tón nervus vagus"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Kroužení vyžaduje okruh (tedy alespoň dvě dráhy).",
          "Správně! Reentry vyžaduje uzavřený okruh ze dvou drah. Vzruch musí v jedné dráze narazit na blok (jednosměrný blok), projít druhou dráhou pomaleji, a vrátit se první dráhou zpět v okamžiku, kdy už odezněla její refrakterní fáze.",
          "Nesprávně. Absence draslíku by znemožnila jakoukoliv elektrickou aktivitu.",
          "Nesprávně. Vagus tlumí vedení v AV uzlu, ale sám o sobě není nutnou podmínkou pro reentry v komorách."
        ]
      }
    ]
  },

  "spec-1-12": {
    richContent: {
      clinicalPearl: "U sekundární hypertenze z důvodu Connova syndromu (hyperaldosteronismus) nacházíme v laboratoři typickou kombinaci arteriální hypertenze, hypokalémie a metabolické alkalózy.",

      definition: "Sekundární hypertenze je arteriální hypertenze s identifikovatelnou organickou příčinou. Představuje cca 5-10 % všech případů hypertenze.",
      etiology: [
        "Renální příčiny: chronická parenchymová onemocnění ledvin (glomerulonefritidy, polycystóza).",
        "Renovaskulární příčiny: stenóza renální arterie (ateroskleróza u starších, fibromuskulární dysplazie u mladých žen).",
        "Endokrinní příčiny: primární hyperaldosteronismus (Connův syndrom), feochromocytom, Cushingův syndrom.",
        "Mechanické příčiny: koarktace aorty (vrozené zúžení aorty)."
      ],
      pathogenesis: [
        "Aktivace systému RAAS: u renovaskulární hypertenze zúžená tepna simuluje hypoperfuzi ledviny, což vyvolá masivní sekreci reninu, angiotenzinu II (vazokonstrikce) a aldosteronu (retence sodíku/vody).",
        "Nadprodukce katecholaminů (feochromocytom) vyvolá těžkou stimulaci alfa-1 (vazokonstrikce) a beta-1 (srdeční výdej) receptorů.",
        "Zvýšení odporu v horní polovině těla (koarktace aorty)."
      ],
      clinicalManifestation: [
        "Hypertenze rezistentní na trojkombinaci léčiv.",
        "Paroxysmální (záchvatovité) vzestupy tlaku doprovázené bušením srdce, pocením a bolestí hlavy (feochromocytom).",
        "Hypokalémie s hypertenzí (Connův syndrom)."
      ],
      diagnostics: [
        "Stanovení aldosteron-reninového poměru (ARR).",
        "Duplexní USG ledvinných tepen, CT/MR angiografie k průkazu stenózy.",
        "Měření volných metanefrinů v plazmě nebo sbírané moči."
      ]
    },
    quiz: [
      {
        question: "Jaký patofyziologický mechanismus je zodpovědný za renovaskulární hypertenzi při stenóze ledvinné tepny?",
        options: [
          "Zvýšená filtrace sodíku ledvinami",
          "Hypoperfuze ledviny aktivuje sekreci reninu z juxtaglomerulárních buněk, což přes angiotenzin II a aldosteron zvýší tlak krve",
          "Přímé stlačení aorty zvětšenou ledvinou",
          "Nadprodukce thyroidálních hormonů"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Filtrace sodíku je naopak snížena.",
          "Správně! Zúžená tepna snižuje tlak v aferentní arteriole. Juxtaglomerulární aparát to interpretuje jako systémovou hypotenzi a začne produkovat renin. Výsledná kaskáda (vazokonstrikce angiotenzinem a retence sodíku aldosteronem) zvýší krevní tlak.",
          "Nesprávně. Ledvina aortu nestlačuje.",
          "Nesprávně. Renovaskulární hypertenze s tyroidální osou nesouvisí."
        ]
      }
    ]
  },

  "spec-1-13": {
    richContent: {
      clinicalPearl: "U plicních restrikcí (fibróz) se výrazně snižuje plicní poddajnost (compliance) a difuzní kapacita pro oxid uhelnatý (DLCO) v důsledku zesílení alveolo-kapilární membrány.",
      definition: "Restrikční plicní nemoci jsou charakterizovány snížením celkové plicní kapacity (TLC) v důsledku omezení expanze plicního parenchymu.",
      etiology: [
        "Intropulmonální příčiny (plicní fibrózy): idiopatická plicní fibróza (IPF), nespecifická intersticiální pneumonie (NSIP), pneumokoniózy (křemík - silikóza, azbest - azbestóza, uhelný prach - antrakóza), sarkoidóza, polékové poškození (amiodaron, bleomycin, methotrexát).",
        "Extrapulmonální příčiny (deformity hrudní stěny a páteře): těžká kyfoskolióza, ankylozující spondylitida (Bechtěrevova nemoc), obezita (Pickwickův syndrom / syndrom obezity-hypoventilace).",
        "Neuromuskulární poruchy: myasthenia gravis, amyotrofická laterální skleróza (ALS), paréza bránice, Guillain-Barré syndrom."
      ],
      pathogenesis: [
        "U plicních fibróz dochází k opakovanému mikroskopickému poškození alveolárního epitelu a aberantní reparaci, což vede k aktivaci fibroblastů a myofibroblastů. Ty masivně ukládají kolagen a extracelulární matrix v alveolárních stěnách, což zvyšuje tuhost plic a snižuje poddajnost (compliance) plic (k dosažení stejného objemu plic je zapotřebí vyvinout mnohem větší inspirační úsilí).",
        "Zesílení alveolo-kapilární membrány a zánik kapilárního řečiště výrazně naruje difúzi plynů (pokles DLCO) a zvětšuje alveolo-arteriální gradient pro kyslík (A-aDO2), což vede k hypoxémii nejprve při námaze a poté i v klidu (hyperkapnie se rozvíjí až v terminálním stadiu kvůli vysoké difuzní schopnosti CO2).",
        "U extrapulmonálních příčin je plicní parenchym intaktní, avšak mechanické bariéry (tuhost hrudníku, slabost svalů) brání adekvátní expanzi plic, což vede k alveolární hypoventilaci, retenci CO2 (hyperkapnii) a hypoxémii."
      ],
      clinicalManifestation: [
        "Námahová dušnost (dyspnoe) – má restrikční charakter (rychlé a mělké dýchání - tachypnoe), která postupně přechází v klidovou dušnost.",
        "Suchý, dráždivý, neproduktivní kašel způsobený mechanickým drážděním receptorů v remodelovaném intersticiu.",
        "Paličkovité prsty (digiti hippocratici) a nehty tvaru hodinového sklíčka jako projev chronické hypoxie a lokálního uvolňování růstových faktorů (PDGF, VEGF).",
        "Poslechově: na konci inspiria je nad plicními bázemi slyšitelný charakteristický jemný krepitus (přirovnávaný k rozepínání suchého zipu - Velcro crackles)."
      ],
      diagnostics: [
        "Spirometrie a bodypletysmografie: typický nález restrikční ventilační poruchy – snížení celkové plicní kapacity (TLC < 80 % náležité hodnoty) a vitální kapacity (VC), zatímco Tiffeneauův index (FEV1/FVC) je normální nebo zvýšený (nad 70-80 %).",
        "Vysokorozlišovací výpočetní tomografie (HRCT): typický obraz 'voštinové plíce' (honeycombing) s retikulárními změnami a trakčními bronchiektaziemi v pokročilých stadiích.",
        "Měření plicní difuzní kapacity pro oxid uhelnatý (DLCO): prokazuje snížení přenosu plynů přes alveolo-kapilární membránu (typické pro intrapulmonální formy, u extrapulmonálních forem je DLCO obvykle v mezích normy při přepočtu na alveolární objem).",
        "Vyšetření krevních plynů (Astrup): prokazuje parciální respirační insuficienci (hypoxémii s normo- či hypokapnií v důsledku hyperventilace) nebo globální respirační insuficienci (hypoxémie a hyperkapnie u extrapulmonální restrikce či terminálního stadia fibrózy)."
      ]
    },
    quiz: [
      {
        question: "U které z následujících patologií dochází k rozvoji restrikční ventilační poruchy plic s výrazným snížením plicní compliance (poddajnosti)?",
        options: [
          "Astma bronchiale",
          "Idiopatická plicní fibróza",
          "Plicní emfyzém",
          "Chronická bronchitida"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Astma vyvolává obstrukci, compliance je v normě.",
          "Správně! Idiopatická plicní fibróza vede k fibrotizaci plicního intersticia. Plíce ztrácejí schopnost se rozpínat (tuhnou), což vyjádříme jako pokles compliance (poddajnosti) a rozvoj restrikce.",
          "Nesprávně. U emfyzému se elasticita ničí, compliance je naopak zvýšená (plíce jsou příliš poddajné, chybí zpětný ráz).",
          "Nesprávně. Bronchitida je čistě obstrukční onemocnění dýchacích cest."
        ]
      },
      {
        question: "Jak se liší hodnota Tiffeneauova indexu (FEV1/FVC) u čistě restrikční ventilační poruchy ve srovnání s obstrukční poruchou?",
        options: [
          "U restrikce je výrazně snížený (pod 70 %), u obstrukce je normální nebo zvýšený.",
          "U restrikce je normální nebo dokonce zvýšený (nad 75-80 %), protože dochází k proporcionálnímu poklesu FEV1 i FVC, zatímco u obstrukce klesá primárně FEV1, což index výrazně snižuje.",
          "U obou typů poruch klesá index na nulu.",
          "U restrikce nelze tento index vůbec změřit."
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Toto tvrzení platí pro obstrukční poruchu (např. CHOPN, astma).",
          "Správně! FEV1/FVC (Tiffeneauův index) vyjadřuje, jaký podíl vitální kapacity dokáže pacient vydechnout za první sekundu. U obstrukce je zúžené dýchací cesty zpomalují (pokles FEV1 je větší než pokles FVC, takže index klesá). U restrikce jsou plíce tuhé a malé (rychlý výdech je zachován, klesají FVC i FEV1 úměrně), proto zůstává index v normě nebo stoupá nad normu (např. > 85 %).",
          "Nesprávně. Index neklesá na nulu u žádné přežitelné patologie.",
          "Nesprávně. Spirometrie s měřením FEV1 a FVC je standardní metodou vyšetření obou poruch."
        ]
      }
    ]
  },

  "spec-1-14": {
    richContent: {
      clinicalPearl: "Esenciální hypertenze je často spojena s inzulínovou rezistencí a obezitou, které zvyšují tonus sympatického nervového systému a stimulují retenci sodíku v tubulech ledvin.",

      definition: "Primární (esenciální) hypertenze je chronické zvýšení krevního tlaku bez zřejmé jediné organické příčiny. Představuje cca 90-95 % všech hypertenzí.",
      etiology: [
        "Genetická predispozice (polygenní dědičnost).",
        "Obezita a inzulínová rezistence (zvyšují tonus sympatiku).",
        "Nadměrný příjem sodíku stravou a nízký příjem draslíku.",
        "Chronický psychický stres, nedostatek fyzické aktivity, kouření a alkohol."
      ],
      pathogenesis: [
        "Nepoměr mezi srdečním výdejem a systémovou cévní rezistencí (MAP = CO x SVR). U mladých dominuje vysoký CO (hyperkinetická cirkulace), u starších vysoký SVR (vazokonstrikce, tuhost arteriální stěny).",
        "Dysfunkce endotelu: pokles produkce vazodilatačního oxidu dusnatého (NO) a vzestup endotelinu-1 (vazokonstriktor).",
        "Strukturální remodelace cév (hypertrofie medie) fixuje vysoký odpor."
      ],
      clinicalManifestation: [
        "Dlouho asymptomatická ('tichý zabiják').",
        "Bolesti hlavy (zejména v záhlaví ráno), únava, závratě, bušení srdce.",
        "Komplikace: hypertrofie levé komory (kardiální), urychlení aterosklerózy (cévní), nefroskleróza (renální), retinopatie (oční)."
      ],
      diagnostics: [
        "Opakované naměření tlaku v ordinaci ≥ 140/90 mmHg u sedícího pacienta.",
        "24hodinové ambulantní monitorování tlaku (AMTK) – zlatý standard k vyloučení hypertenze bílého pláště.",
        "Vyšetření mikroalbuminurie v moči a očního pozadí k průkazu orgánového poškození."
      ]
    },
    quiz: [
      {
        question: "Jaká změna v cévním řečišti je hlavním patofyziologickým rysem fixované primární hypertenze u starších pacientů?",
        options: [
          "Zvýšená elasticita velkých tepen",
          "Zvýšený celkový periferní odpor (SVR) v důsledku strukturální remodelace a tuhosti stěny arteriol",
          "Prudký pokles minutového srdečního výdeje na polovinu",
          "Generalizovaná vazodilatace"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Arteriální stěna věkem a tlakem tuhne, elasticita klesá.",
          "Správně! Chronické působení vysokého tlaku a neurohumorální stimulace vede k hypertrofii hladkého svalstva arteriol (remodelace) a ukládání kolagenu. Cévy ztrácejí schopnost dilatace a periferní odpor (SVR) trvale stoupá.",
          "Nesprávně. Minutový srdeční výdej je u starších hypertoniků spíše normální nebo mírně snížený, ne extrémně nízký.",
          "Nesprávně. Dochází k vazokonstrikci, nikoliv vazodilataci."
        ]
      }
    ]
  },

  "spec-1-15": {
    richContent: {
      clinicalPearl: "GvHD (reakce štěpu proti hostiteli) vzniká, když imunokompetentní T-lymfocyty dárce napadnou HLA antigeny imunokompromitovaného příjemce, nejčastěji v kůži, játrech a GIT.",

      definition: "Transfúzní reakce jsou komplikace spojené s podáním cizí krve nebo krevních derivátů. Imunologická kompatibilita a správná transplantace kmenových buněk jsou klíčové pro prevenci rejekcí.",
      etiology: [
        "Akutní hemolytická transfúzní reakce: inkompatibilita v systému AB0 (selhání lidského faktoru).",
        "Febrilní nehemolytická reakce: protilátky příjemce proti leukocytům dárce.",
        "TRALI (transfusion-related acute lung injury): protilátky v plazmě dárce proti HLA antigenům příjemce vyvolají zánět v plicích.",
        "Reakce štěpu proti hostiteli (GvHD): imunokompetentní T-lymfocyty dárce (ve štěpu) napadají tkáně příjemce (hostitele) po transplantaci kostní dřeně."
      ],
      pathogenesis: [
        "U akutní hemolýzy: protilátky (IgM) příjemce okamžitě aktivují komplement na dárcovských erytrocytech. Dochází k intravaskulární destrukci buněk, uvolnění hemoglobinu a rozvoji anafylaktického šoku a akutního selhání ledvin (tubulární toxicita).",
        "U GvHD: T-lymfocyty dárce rozpoznají HLA antigeny imunosuprimovaného příjemce jako cizí a zahájí cytotoxický útok na kůži, játra a střevo.",
        "HvG (hostitel proti štěpu): imunitní systém příjemce odmítá a ničí transplantovaný štěp."
      ],
      clinicalManifestation: [
        "U akutní hemolýzy: horečka, zimnice, bolest v zádech a na hrudi, dušnost, hypotenze, tmavá moč.",
        "U TRALI: náhlá dušnost, hypoxémie a nekardiogenní plicní edém do 6 hodin od transfúze.",
        "U GvHD: makulopapulózní exantém (erytém dlaní a plosek), profúzní průjmy a ikterus (poškození žlučovodů)."
      ],
      diagnostics: [
        "Coombsův test (přímý antiglobulinový test k průkazu protilátek navázaných na erytrocytech).",
        "Volný hemoglobin v plazmě a moči, pokles haptoglobinu (průkaz hemolýzy).",
        "Biopsie kůže nebo střeva k potvrzení histologických znaků GvHD."
      ]
    },
    quiz: [
      {
        question: "Jaký imunologický mechanismus je podstatou reakce štěpu proti hostiteli (GvHD) po transplantaci kostní dřeně?",
        options: [
          "B-lymfocyty příjemce tvoří protilátky proti dárcovským destičkám",
          "Imunokompetentní T-lymfocyty obsažené v dárcovském štěpu napadají tkáně příjemce, který je imunitně oslaben a nedokáže se bránit",
          "Makrofágy hostitele požírají transplantované kmenové buňky",
          "Aktivace komplementu proti dárcovským erytrocytům"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. GvHD je buněčná imunitní reakce vedená buňkami štěpu, ne protilátkami příjemce.",
          "Správně! U GvHD (Graft-versus-Host Disease) jsou T-lymfocyty dárce přeneseny do těla příjemce. Protože příjemce byl před transplantací imunitně utlumen (ozářením/chemoterapií), jeho tělo nedokáže dárcovské buňky zničit. Dárcovské T-buňky pak napadají HLA-inkompatibilní buňky hostitele.",
          "Nesprávně. Hostitelovy buňky jsou utlumené, štěp nenapadají (to by byla reakce HvG).",
          "Nesprávně. Aktivace komplementu je typická pro akutní transfúzní hemolýzu."
        ]
      }
    ]
  },

  "spec-1-16": {
    detailContent: `
      <div class="medical-detail">
        <section>
          <h3>1. Patofyziologie V/Q poměru</h3>
          <p>Pro správnou výměnu plynů v plicích je nutné, aby byly alveoly ventilovány a zároveň perfundovány krví z plicních kapilár. Globální fyziologický **poměr V/Q se pohybuje kolem 0,8**. Nerovnováha (mismatch) tohoto poměru v plicních segmentech je nejčastější příčinou arteriální hypoxémie.</p>
        </section>
        <section>
          <h3>2. Patologické extrémy V/Q</h3>
          <ul>
            <li><strong>V/Q = 0 ── Pravolevý plicní zkrat (Shunt):</strong>
              <ul>
                <li><strong>Patofyziologie:</strong> Alveoly jsou prokrvené, ale nejsou ventilované. Krev protéká plícemi, aniž by se okysličila, a mísí se s okysličenou krví z jiných částí plic.</li>
                <li><strong>Klíčový projev:</strong> Hypoxémie je **refrakterní na inhalaci 100% kyslíku** (oxygenoterapii), protože kyslík se do neventilovaných alveolů nedostane.</li>
                <li><strong>Etiologie:</strong> Atelektáza, plicní edém, pneumonie, aspirace.</li>
              </ul>
            </li>
            <li><strong>V/Q = nekonečno ── Mrtvý prostor (Dead space):</strong>
              <ul>
                <li><strong>Patofyziologie:</strong> Alveoly jsou ventilované, ale chybí v nich perfúze. Vzduch se zúčastňuje ventilace, ale nemůže předat kyslík ani odvést CO2.</li>
                <li><strong>Etiologie:</strong> <strong>Plicní embolie</strong> (obstrukce plicní arterie), kardiogenní šok, destrukce kapilár u plicního emfyzému.</li>
              </ul>
            </li>
          </ul>
        </section>
        <section class="diagram-section">
          <h3>Eulerův-Liljestrandův reflex (Kompenzace hypoxie)</h3>
          <p>Při lokální hypoxii v neventilovaných alveolech dochází k **hypoxické plicní vazokonstrikci** (Eulerův-Liljestrandův reflex). Plicní arterioly se stáhnou, aby odklonily krev do dobře ventilovaných částí plic a minimalizovaly zkrat. Pokud je však hypoxie globální (např. ve vysokých výškách), stahují se všechny kapiláry, což vede k **plicní hypertenzi** a pravostrannému srdečnímu selhání (cor pulmonale).</p>
        </section>
      
        <section class="clinical-pearl">
          <h3>Klinická perla</h3>
          <p>Při pravolevém zkratu (shunt, např. zaplavení alveolů u pneumonie) je hypoxémie refrakterní na inhalaci 100% kyslíku, protože krev protéká zcela neventilovanými úseky plic.</p>
        </section>
      </div>
    `,
    quiz: [
      {
        question: "Proč se hypoxémie způsobená pravolevým plicním zkratem (shuntem) nezlepší při inhalaci 100% kyslíku?",
        options: [
          "Hemoglobin je chemicky blokován oxidem uhelnatým",
          "Inhalovaný kyslík se fyzicky nedostane do alveolů, kterými protéká neokysličená krev zkratu",
          "Kyslík vyvolá okamžitou bronchokonstrikci",
          "Dochází k okamžitému rozpadu erytrocytů v neventilovaných zónách"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Oxid uhelnatý nesouvisí s plicním zkratem.",
          "Správně! Krev protéká zónami, kde alveoly nejsou ventilovány (např. jsou zaplavené exsudátem). Inhalace kyslíku zvýší parciální tlak kyslíku pouze v dobře ventilovaných alveolech, ale krev protékající zkratem zůstane neokysličená.",
          "Nesprávně. Kyslík naopak působí spíše bronchodilatačně.",
          "Nesprávně. K rozpadu erytrocytů u shuntu nedochází."
        ]
      }
    ]
  },

  "spec-1-17": {
    richContent: {
      clinicalPearl: "Otok u lymfedému je typicky bledý, tuhý a nebolestivý a na rozdíl od žilního otoku u něj nelze řasit kůži na druhém prstci nohy (tzv. Stemmerovo znamení).",

      definition: "Poruchy venózního řečiště (zejména hluboká žilní trombóza - HŽT) a lymfatického systému (lymfedém) narušují odtok tekutiny z tkání, což vede k rozvoji specifických otoků.",
      etiology: [
        "HŽT (Virchowova triáda): stagnační proudění (imobilizace, sádra), hyperkoagulační stav (leiden, antikoncepce, malignita), poškození endotelu (trauma, operace).",
        "Lymfedém primární: vrozená hypoplazie lymfatických cév.",
        "Lymfedém sekundární: odstranění lymfatických uzlin (disekce u nádoru prsu), ozáření, parazitární infekce (filarióza).",
        "Chronická žilní insuficience: chlopenní nedomykavost žil dolních končetin."
      ],
      pathogenesis: [
        "U žilní trombózy: překážka toku zvyšuje hydrostatický tlak v kapilárách za překážkou, což tlačí vodu do tkáně (otok). Hrozí uvolnění trombu a plicní embolie.",
        "U chronické insuficience: vysoký žilní tlak vyvolává extravazaci erytrocytů – rozpad na hemosiderin (hnědé zbarvení kůže) a trofické změny (bércový vřed).",
        "U lymfedému: obstrukce lymfatik brání odtoku protein-rich lymfy. Hromadění proteinů v intersticiu zvyšuje onkotický tlak tkáně, což fixuje otok a stimuluje fibrotizaci."
      ],
      clinicalManifestation: [
        "U HŽT: jednostranný bolestivý otok končetiny, zarudnutí, zvýšená teplota kůže, bolestivost v lýtku při dorzální flexi nohy (Homansovo znamení).",
        "U lymfedému: bledý, chladný, nebolestivý otok (zpočátku těstovitý, později tuhý - elefantíza), typicky postihující prsty na noze (Stemmerovo znamení - nelze řasit kůži na 2. prstu).",
        "Hyperpigmentace a ulcerace kolem vnitřního kotníku u chronické žilní insuficience."
      ],
      diagnostics: [
        "Duplexní ultrasonografie žil dolních končetin (průkaz chybějící kompresibility a toku u HŽT).",
        "Laboratorní vyšetření D-dimerů (vysoká citlivost pro HŽT, negativní nález ji vylučuje).",
        "Lymfoscintigrafie k hodnocení průchodnosti lymfatických cest."
      ]
    },
    quiz: [
      {
        question: "Která složka Virchowovy triády je nejvýznamnějším spouštěčem vzniku hluboké žilní trombózy u imobilizovaných pacientů po chirurgickém výkonu?",
        options: [
          "Mírná arteriální hypertenze",
          "Stáza (zpomalení) toku krve v žilním řečišti dolních končetin v kombinaci s pooperačním hyperkoagulačním stavem",
          "Pokles tlaku v pravé síni",
          "Nadměrná filtrace lymfy"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Arteriální tlak žilní trombózu neovlivňuje.",
          "Správně! Imobilizace na lůžku odstraňuje funkci svalové pumpy lýtkových svalů, což vede k městnání krve (stáza). Operační trauma navíc aktivuje srážení krve (uvolnění tkáňového faktoru), což splňuje klíčové body Virchowovy triády.",
          "Nesprávně. Pokles tlaku v pravé síni by žilní návrat spíše urychlil.",
          "Nesprávně. Lymfa s trombózou v žilách nesouvisí."
        ]
      }
    ]
  },

  "spec-1-18": {
    richContent: {
      clinicalPearl: "Kyslík difunduje přes alveolo-kapilární membránu 20krát pomaleji než oxid uhličitý, proto se poruchy difúze projevují hypoxémií při normální nebo snížené hladině paCO2 (hypokapnii).",
      definition: "Poruchy plicní difúze jsou charakterizovány zhoršeným přestupem plynů (zejména kyslíku) přes alveolo-kapilární membránu z důvodu jejího zesílení nebo zmenšení celkové plochy.",
      etiology: [
        "Zesílení (ztluštění) alveolo-kapilární membrány (intersticiální plicní procesy): idiopatická plicní fibróza (IPF), nespecifická intersticiální pneumonie (NSIP), sarkoidóza, plicní edém (přítomnost tekutiny v intersticiu u levostranného srdečního selhání), azbestóza, silikóza.",
        "Redukce celkové plochy alveolo-kapilární membrány: plicní emfyzém (destrukce interalveolárních sept a tvorba bul), chirurgické odstranění plicního tkáně (pneumonektomie, lobektomie), těžká destrukce plic záněty (tBC, nekrotizující pneumonie).",
        "Plicní vaskulární a perfuzní poruchy: chronická tromboembolická plicní hypertenze (CTEPH), plicní embolie (ztráta perfuze kapilár), primární plicní arteriální hypertenze (PAH) s remodelací a obliterací cév."
      ],
      pathogenesis: [
        "Pasivní transport plynů: Kyslík i oxid uhličitý procházejí přes alveolo-kapilární membránu výhradně pasivní difúzí podle koncentračního gradientu. Rychlost difúze (V_gas) popisuje Fickův zákon: V_gas = (A * D * delta_P) / T, kde A je plocha membrány, D difuzní koeficient plynu, delta_P rozdíl parciálních tlaků a T tloušťka membrány.",
        "Rozdílné vlastnosti plynů: Kyslík (O2) má mnohem menší rozpustnost (solubilitu) ve vodě/tkáních než oxid uhličitý (CO2). Difuzní koeficient (D) pro CO2 je přibližně 20krát vyšší než pro O2. Při zvětšení tloušťky membrány (T) nebo úbytku plochy (A) je proto jako první a nejvýznamněji postižena difúze O2, což vede k arteriální hypoxémii.",
        "Kontaktní čas erytrocytu: V klidu protéká erytrocyt plicní kapilárou přibližně 0,75 sekundy. K úplnému vyrovnání parciálních tlaků kyslíku mezi alveolem a krví stačí za normálních okolností pouze 0,25 sekundy (difuzní rezerva). Při poškození membrány se tato doba prodlužuje. Pokud je pacient v klidu, difúze se i přes zpoždění stihne dokončit. Při fyzické zátěži však stoupá srdeční výdej a krev protéká kapilárou mnohem rychleji (čas klesá až k 0,25 s). V této situaci se tlaky nestihnou vyrovnat a dochází k dramatickému poklesu parciálního tlaku kyslíku v odtékající krvi a k těžké námahové hypoxémii.",
        "Udržení paCO2: Protože CO2 difunduje velmi snadno, jeho vylučování není ztluštěním membrány v časných a středních stadiích narušeno. Rozvíjející se hypoxémie navíc dráždí periferní chemoreceptory, což vede k hyperventilaci. Pacient zvýšeným dýcháním vylučuje CO2 ještě efektivněji, což vede k normokapnii nebo častěji k hypokapnii (poklesu paCO2 pod fyziologické rozmezí)."
      ],
      clinicalManifestation: [
        "Námahová dušnost (dyspnoe) – pacient si stěžuje na nedostatek vzduchu při minimální námaze, což je přímý důsledek zkrácení kontaktního času erytrocytu.",
        "Tachypnoe a hyperventilace – zrychlené a mělké dýchání, vyvolané drážděním periferních chemoreceptorů hypoxií.",
        "Suchý kašel – způsobený mechanickou stimulací receptorů tahu v ztluštělém intersticiu plic.",
        "Centrální cyanóza (modravé zbarvení sliznic, jazyka a rtů) – objevuje se při poklesu saturace hemoglobinu pod 85 %."
      ],
      diagnostics: [
        "Měření difuzní kapacity plic (DLCO - Diffusing Capacity of the Lung for Carbon Monoxide): Pacient vdechne definovanou nízkou koncentraci oxidu uhelnatého (CO), který má extrémně vysokou afinitu k hemoglobinu. Pokles množství CO ve vydechnutém vzduchu odráží rychlost přenosu přes membránu. Pokles DLCO pod 80 % je citlivým ukazatelem poruchy difúze.",
        "Vyšetření krevních plynů (Astrup): prokazuje hypoxémii (pokles paO2), doprovázenou normokapnii nebo hypokapnii (snížení paCO2). Dále je patrné zvýšení alveolo-arteriálního gradientu kyslíku (A-aDO2), což ukazuje na neefektivní přenos z alveolů do kapilár.",
        "Spirometrie a bodypletysmografie: pomáhá odlišit, zda je porucha difúze doprovázena restrikcí (intersticiální procesy - pokles TLC) nebo obstrukcí s destrukcí (emfyzém při CHOPN)."
      ]
    },
    quiz: [
      {
        question: "Proč se u pacientů s poruchou plicní difúze rozvíjí hypoxémie (nízké paO2), ale hladina paCO2 v krvi zůstává normální nebo je dokonce snížená?",
        options: [
          "Kyslík je aktivně pumpován přes membránu, zatímco CO2 uniká pouze pasivně",
          "Oxid uhličitý (CO2) difunduje přes alveolo-kapilární membránu přibližně 20krát snadněji než kyslík, takže jeho přestup není mírným zesílením membrány omezen a hyperventilace ho navíc vydýchá",
          "Hemoglobin odmítá vázat oxid uhličitý",
          "Plíce při fibróze CO2 vůbec netvoří"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Oba plyny procházejí čistě pasivní difúzí podle koncentračního spádu.",
          "Správně! Vzhledem k vysoké rozpustnosti CO2 ve vodě je jeho difúze extrémně rychlá. Mírné ztluštění membrány transport CO2 nezpomalí. Hypoxie navíc stimuluje dechové centrum k hyperventilaci, což vede k zvýšenému vydýchávání CO2 a poklesu paCO2 (hypokapnii).",
          "Nesprávně. Hemoglobin CO2 váže (karbaminohemoglobin), ale to neurčuje rozdílnou difúzi.",
          "Nesprávně. CO2 je produktem metabolismu tkání a do plic je přinášen krví konstantně."
        ]
      },
      {
        question: "Jak ovlivňuje fyzická zátěž (cvičení) parciální tlak kyslíku v krvi (paO2) u pacienta s poruchou plicní difúze?",
        options: [
          "Fyzická zátěž nemá na paO2 žádný vliv, protože se zvýší spotřeba kyslíku ve svalech, ne v plicích.",
          "Zátěž výrazně snižuje paO2 (zhoršuje hypoxémii), protože zkracuje dobu pobytu erytrocytu v plicní kapiláře (kontaktní čas) na hodnoty, kdy se parciální tlaky O2 nestihnou přes poškozenou membránu vyrovnat.",
          "Zátěž paO2 zvyšuje, protože zrychlený tlukot srdce mechanicky protlačuje kyslík přes membránu.",
          "Zátěž vede k okamžitému vzestupu paCO2 a acidóze bez vlivu na kyslík."
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Zátěž vykazuje u těchto pacientů zásadní vliv.",
          "Správně! V klidu protéká erytrocyt kapilárou 0,75 s a difúze kyslíku se stihne vyrovnat i přes poškozenou membránu. Při zátěži stoupá srdeční výdej, průtok krve plicním řečištěm se urychlí a kontaktní čas klesá k 0,25 s. U ztluštělé membrány tato krátká doba k difúzi kyslíku nestačí, což vede k hlubokému poklesu paO2 a těžké námahové hypoxémii.",
          "Nesprávně. Vyšší průtok krve naopak zkracuje čas na difúzi a tlak kyslíku klesá.",
          "Nesprávně. CO2 obvykle zůstává normální nebo klesá kvůli hyperventilaci vyvolané hypoxií."
        ]
      }
    ]
  },

  "spec-1-19": {
    richContent: {
      clinicalPearl: "Plicní hypertenze (mPAP > 20 mmHg) vede k chronickému tlakovému přetížení pravé komory, což vyvolá její hypertrofii a následnou dilataci s rizikem dekompenzace.",

      definition: "Poruchy plicní cirkulace a plicní hypertenze (PH) představují stavy zvýšeného krevního tlaku v plicním cévním řečišti (střední tlak v plicnici mPAP > 20 mmHg), které zatěžují pravou komoru.",
      etiology: [
        "Skupina 1 (plicní arteriální hypertenze): idiopatická, poléková, remodelace plicních arterií.",
        "Skupina 2 (při levostranném srdečním selhání): nejčastější, pasivní městnání krve před levým srdcem.",
        "Skupina 3 (při plicních nemocech/hypoxii): CHOPN, intersticiální procesy, Eulerův-Liljestrandův reflex.",
        "Skupina 4 (chronická tromboembolická plicní hypertenze - CTEPH): po opakovaných plicních emboliích."
      ],
      pathogenesis: [
        "Vazokonstrikce, proliferace intimy a hypertrofie medie plicních cév vedou k fixní redukci průřezu plicního řečiště.",
        "Zvýšení plicní cévní rezistence (PVR) nutí pravou komoru generovat vyšší tlak.",
        "Rozvíjí se hypertrofie a následná dilatace pravé komory (cor pulmonale), což končí jejím selháním."
      ],
      clinicalManifestation: [
        "Progresivní námahová dušnost (způsobená fixním srdečním výdejem, který nelze při zátěži zvýšit).",
        "Únava, tlak na hrudi, námahová synkopa (důsledek poklesu systémového tlaku při neschopnosti pravého srdce přečerpat krev).",
        "Příznaky pravostranného selhání (otoky, hepatomegalie, ascites, zvýšená náplň krčních žil)."
      ],
      diagnostics: [
        "Echokardiografie (odhad tlaku v plicnici z rychlosti trikuspidální regurgitace).",
        "Pravostranná srdeční katetrizace (zlatý standard pro exaktní měření tlaků a rozlišení pre/postkapilární PH).",
        "Ventilačně-perfuzní sken plic k vyloučení CTEPH (skupina 4)."
      ]
    },
    quiz: [
      {
        question: "Jaký je hlavní patofyziologický mechanismus vzniku plicní hypertenze (skupina 3) u pacientů s těžkou CHOPN?",
        options: [
          "Přímé stlačení plicní tepny zvětšenou levou síní",
          "Hypoxická plicní vazokonstrikce (Eulerův-Liljestrandův reflex) vyvolaná chronickou alveolární hypoxií, doprovázená redukcí kapilárního řečiště při emfyzému",
          "Nadprodukce antidiuretického hormonu ledvinami",
          "Vrozený defect trikuspidální chlopně"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Levá síň plicnici u CHOPN nestlačuje.",
          "Správně! Chronická hypoxie v alveolech vyvolá generalizovaný Eulerův-Liljestrandův reflex – stáhnutí plicních arteriol v celé plíci. Společně s destrukcí plicních kapilár při emfyzému to dramaticky zvýší odpor plicního řečiště a vyvolá plicní hypertenzi.",
          "Nesprávně. ADH tlak v plicnici přímo nereguluje.",
          "Nesprávně. Trikuspidální regurgitace je důsledkem plicní hypertenze a dilatace komory, nikoliv primární příčinou u CHOPN."
        ]
      }
    ]
  },

  "spec-1-20": {
    richContent: {
      clinicalPearl: "Pro rozlišení TMA (TTP/HUS) od DIC je klíčové, že u TMA jsou běžné koagulační časy (Quick/INR, APTT) i hladina fibrinogenu zcela v normě, přestože je přítomna těžká trombocytopenie.",

      definition: "Trombotické mikroangiopatie (TMA) jsou skupina život ohrožujících stavů charakterizovaných triádou: mikroangiopatická hemolytická anémie (MAHA), konzumpční trombocytopenie a orgánové poškození mikrotromby.",
      etiology: [
        "Trombotická trombocytopenická purpura (TTP): deficit metaloproteázy **ADAMTS13** (vrozený nebo autoimunitní protilátkami).",
        "Typický hemolyticko-uremický syndrom (HUS): infekce bakterií produkující Shiga-toxin (STEC - např. *E. coli* O157:H7).",
        "Atypický HUS (aHUS): genetická porucha regulace alternativní cesty komplementu (faktor H, I, MCP)."
      ],
      pathogenesis: [
        "Při deficitu ADAMTS13 nedochází ke štěpení ultradlouhých multimerů von Willebrandova faktoru (UL-vWF).",
        "Ultradlouhé multimery vWF spontánně vážou a aktivují destičky v mikrocirkulaci, což vede ke vzniku destičkových mikrotrombů.",
        "Mikrotromby mechanicky ucpávají cévy a trhají protékající erytrocyty (vznikají **schistocyty**). Konzumpcí destiček v trombách vzniká trombocytopenie."
      ],
      clinicalManifestation: [
        "Těžká anémie a ikterus (z hemolýzy) doprovázená krvácivými projevy (petechie z trombocytopenie).",
        "Neurologické symptomy: bolesti hlavy, zmatenost, křeče, přechodné parézy (typické pro TTP z mikrotrombů v mozku).",
        "Akutní selhání ledvin (oligurie, uremie) – dominantní u HUS a aHUS."
      ],
      diagnostics: [
        "Nátěr periferní krve: nález **schistocytů** (fragmentů erytrocytů) > 1-2 %.",
        "Trombocytopenie a normální běžné koagulační časy (Quick, APTT jsou v normě, na rozdíl od DIC).",
        "Stanovení aktivity ADAMTS13 (pod 10 % potvrzuje TTP) a průkaz Shiga-toxinu ve stolici."
      ]
    },
    quiz: [
      {
        question: "Nález kterých buněk v krevním nátěru je klíčový pro diagnostiku trombotické mikroangiopatie (TTP/HUS)?",
        options: [
          "Megaloblasty",
          "Schistocyty (fragmentované erytrocyty vzniklé mechanickým potrháním o fibrinová/destičková síta)",
          "Sférocyty",
          "Target cells (terčovité erytrocyty)"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Megaloblasty značí deficit B12.",
          "Správně! Průchod erytrocytů zúženým lumen arteriol s destičkovými mikrotromby vede k jejich mechanickému poškození a roztržení. Vzniklé fragmenty se nazývají schistocyty (či keratocyty) a jejich průkaz je podmínkou dg. TMA.",
          "Nesprávně. Sférocyty jsou u hereditární sférocytózy nebo autoimunitní hemolýzy.",
          "Nesprávně. Terčovité buňky se vyskytují u thalasemie nebo jaterních chorob."
        ]
      }
    ]
  },

  "spec-1-21": {
    richContent: {
      clinicalPearl: "Primární polycytémie (polycythemia vera) je charakterizována mutací JAK2 (V617F), která způsobuje nezávislost erytropoézy na erytropoetinu, jehož hladina je v séru snížená.",

      definition: "Polycytémie (erytrocytóza) je stav zvýšené koncentrace erytrocytů, hemoglobinu a hematokritu v krvi. Způsobuje výrazné zvýšení viskozity krve a rozvoj hyperviskózního syndromu.",
      etiology: [
        "Primární polycytémie (polycytemia vera): klonální myeloproliferativní novotvar spojený s mutací genu **JAK2 (V617F)**.",
        "Sekundární polycytémie (vysoké EPO): chronická hypoxie (CHOPN, vysokohorské výšky), tumory produkující EPO (hypernefrom ledviny, hepatom).",
        "Relativní polycytémie (hemokoncentrace): dehydratace (ztráta plazmy při popáleninách, zvracení, průjmech)."
      ],
      pathogenesis: [
        "Mutace JAK2 vyvolá trvalou aktivaci receptoru pro erytropoetin nezávisle na přítomnosti samotného EPO.",
        "Nekontrolovaná erytropoéza vede k extrémnímu zmnožení erytrocytů a vzestupu hematokritu (> 50-60 %).",
        "Zvýšený hematokrit zvyšuje viskozitu krve exponenciálně. Krevní proud se zpomaluje, roste odpor v mikrocirkulaci a hrozí trombózy."
      ],
      clinicalManifestation: [
        "Hyperviskózní syndrom: bolesti hlavy, závratě, poruchy vidění, tinnitus.",
        "Pruritus (svědění kůže) po teplé koupeli (vyvolané uvolněním histaminu z doprovodně zmnožených bazofilů).",
        "Pletorický vzhled (rudé zbarvení obličeje a spojivek), splenomegalie."
      ],
      diagnostics: [
        "Krevní obraz (extrémní vzestup Hb, Ht a erytrocytů).",
        "Průkaz mutace JAK2 z periferní krve (pozitivní u > 95 % pacientů s polycytemia vera).",
        "Stanovení hladiny EPO v séru (nízké u primární polycytémie, vysoké u sekundární)."
      ]
    },
    quiz: [
      {
        question: "Která genetická mutace je přítomna u naprosté většiny pacientů s primární polycytémií (polycytemia vera)?",
        options: [
          "Fúze genů BCR-ABL1",
          "Bodová mutace V617F v genu JAK2 (tyrosinkináza)",
          "Mutace genu pro erytropoetin",
          "Ztráta chromozomu 7"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. BCR-ABL1 je typická pro chronickou myeloidní leukémii (CML).",
          "Správně! Somatická bodová mutace JAK2 V617F způsobuje konstitutivní (stálou) aktivaci tyrosinkinázy přidružené k EPO receptoru. Buňky červené řady proliferují samy bez nutnosti stimulace erytropoetinem.",
          "Nesprávně. Samotný gen pro EPO mutován nebývá, jeho hladina je u PV suprimována.",
          "Nesprávně. Delece chromozomu 7 se vyskytuje u MDS, nikoliv typicky u PV."
        ]
      }
    ]
  },

  "spec-1-22": {
    richContent: {
      clinicalPearl: "Tenzní pneumothorax je život ohrožující stav, kdy ventilový mechanismus umožňuje vstup vzduchu do pleurální dutiny, ale brání jeho úniku, což vede k útlaku mediastina a PEA.",

      definition: "Pneumothorax (PNO) je přítomnost vzduchu v pleurální dutině vedoucí k parciálnímu nebo úplnému kolapsu plíce. Fluidothorax je přítomnost tekutiny v pleurálním prostoru.",
      etiology: [
        "Spontánní primární PNO: ruptura subpleurálních bul (často u mladých, vysokých, štíhlých mužů, kuřáků).",
        "Spontánní sekundární PNO: komplikace stávajícího plicního onemocnění (CHOPN - ruptura buly, tbc).",
        "Traumatický a iatrogenní PNO: zlomeniny žeber, bodná poranění, kanylace v. subclavia, biopsie plic.",
        "Tenzní (ventilový) PNO: vzduch vniká při nádechu do pleurální dutiny, ale při výdechu nemůže uniknout."
      ],
      pathogenesis: [
        "Vniknutím vzduchu do pleurálního prostoru se zruší fyziologický záporný nitrohrudní tlak.",
        "Plíce kolabuje vlastní elasticitou směrem k hilu, čímž ztrácí schopnost ventilace.",
        "U tenzního PNO: hromadící se vzduch stlačuje mediastinum a dolní dutou žílu na zdravou stranu, což dramaticky snižuje žilní návrat a vede k okamžitému oběhovému kolapsu (PEA)."
      ],
      clinicalManifestation: [
        "Náhle vzniklá, ostrá, jednostranná bolest na hrudi propagující se do ramene.",
        "Dušnost doprovázená suchým kašlem a tachykardií.",
        "Asymetrie hrudníku, hypoventilační poslechový nález (vymizelé dýchání na postižené straně) a hypersonorní poklep (bubínkový poklep)."
      ],
      diagnostics: [
        "Rentgen hrudníku ve vestoje (průkaz linie kolabované plíce bez plicní kresby na postižené straně).",
        "Ultrasonografie plic (chybění 'sliding' fenoménu plíce na postižené straně).",
        "Počítačová tomografie (CT) – nejcitlivější metoda pro detekci malých PNO."
      ]
    },
    quiz: [
      {
        question: "Proč je tenzní (ventilový) pneumothorax bezprostředně život ohrožujícím stavem vyžadujícím okamžitou punkci?",
        options: [
          "Způsobuje rychlý rozpad hemoglobinu",
          "Hromadící se vzduch v pleurální dutině stlačuje mediastinální orgány a velké žíly, což zablokuje žilní návrat k srdci a vyvolá fatální šok",
          "Bakterie ve vzduchu infikují srdce",
          "Způsobuje okamžitou zástavu ledvin"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Hemolýzu PNO nevyvolává.",
          "Správně! Ventilový mechanismus propouští vzduch dovnitř, ale ne ven. Nitrolební tlak na postižené straně stoupá, přetlačuje mediastinum na zdravou stranu, zalomí duté žíly a stlačí zdravou plíci. Srdce nemá krev k přečerpání, což vede k šoku a zástavě.",
          "Nesprávně. Infekce (empyém) může vzniknout později, ale bezprostřední ohrožení je hemodynamické.",
          "Nesprávně. Selhání ledvin je sekundární důsledek šoku, ne primární příčina úmrtí u tenzního PNO."
        ]
      }
    ]
  },

  "spec-1-23": {
    richContent: {
      clinicalPearl: "U pneumonie dochází k tvorbě zánětlivého exsudátu v alveolech, což vede k lokálnímu pravolevému zkratu (shunt) a hypoxémii z důvodu perfúze neventilované tkáně.",
      definition: "Pneumonie je akutní zánětlivé onemocnění plicního parenchymu (alveolů a intersticia) infekční etiologie, které narušuje výměnu plynů.",
      etiology: [
        "Komunitní bakterie: *Streptococcus pneumoniae* (pneumokok – nejčastější původce lobární pneumonie), *Haemophilus influenzae*, *Moraxella catarrhalis*, *Staphylococcus aureus*.",
        "Atypické bakterie (intracelulární patogeny): *Mycoplasma pneumoniae* (častá u mladých lidí), *Chlamydia pneumoniae*, *Legionella pneumophila* (zdroj v klimatizacích/teplé vodě, těžký průběh s multiorgánovým postižením).",
        "Nosokomiální patogeny (nemocniční): *Pseudomonas aeruginosa*, *Klebsiella pneumoniae*, kmeny *Staphylococcus aureus* rezistentní na methicilin (MRSA).",
        "Virové pneumonie: virus chřipky (influenza), respirační syncytiální virus (RSV), SARS-CoV-2, adenoviry. Virová infekce často poškozuje řasinkový epitel a disponuje k sekundární bakteriální superinfekci.",
        "Aspirační pneumonie: vzniká aspirací žaludečního obsahu nebo ústní mikroflóry u pacientů s poruchou vědomí či polykání (často anaerobní flóra)."
      ],
      pathogenesis: [
        "Přelom v obraně: Patogeny proniknou do dolních dýchacích cest inhalací kapének nebo mikroaspirací ze sekrétů orofaryngu. Pokud překonají lokální obranu (hlen, řasinkový epitel, alveolární makrofágy, IgA protilátky), usídlí se v alveolech a začnou se množit.",
        "Fáze zánětlivé reakce (klasická lobární pneumonie): 1. Fáze kongesce (1.-2. den): Cévní dilatace a plnění alveolů tekutinou s bakteriemi. 2. Fáze červené hepatizace (3.-4. den): Alveoly jsou vyplněny erytrocyty, neutrofily a fibrinem (plíce připomíná játra). 3. Fáze šedé hepatizace (5.-7. den): Erytrocyty se rozpadají, v alveolech přetrvává fibrin a neutrofily. 4. Fáze rezoluce (od 8. dne): Enzymatický rozpad fibrinu a vyhojení.",
        "Ventilačně-perfuzní nepoměr: Alveoly vyplněné exsudátem jsou zcela neventilované (V = 0), ale kapilární perfuze (Q) kolem nich zůstává zachována. Vzniká funkční pravolevý plicní zkrat (shunt), kdy neokysličená krev z plicní tepny protéká nevzdušným lalokem a míjí alveolární plyn. Tato krev se pak smíchá s okysličenou krví ze zdravých částí plic (venózní příměs), což vede k těžké hypoxémii, která špatně reaguje na inhalaci čistého kyslíku.",
        "Atypické pneumonie: Zánět postihuje primárně intersticium (alveolární septa), alveoly zůstávají volné. Nedochází k masivní tvorbě exsudátu v alveolech, proto bývá chudý poslechový nález (tzv. diskrepance mezi klinickým a RTG nálezem)."
      ],
      clinicalManifestation: [
        "Typická (bakteriální) pneumonie: Náhlý začátek, vysoká horečka s třesavkou a zimnicí, schvácenost.",
        "Kašel: Zpočátku suchý, během 1-2 dnů produktivní s vykašláváním hustého, hnisavého nebo rezavého sputa.",
        "Pleurální bolest: Ostrá, bodavá bolest na hrudi lokalizovaná nad ložiskem zánětu, která se zhoršuje při hlubokém nádechu, kašli či pohybu.",
        "Dušnost a tachypnoe (zrychlené dýchání > 20/min), zatahování pomocných dýchacích svalů.",
        "Atypická pneumonie: Pozvolný začátek, dominují celkové příznaky (bolesti hlavy, kloubů, svalů, únava), suchý dráždivý kašel, subfebrilie a minimální dušnost."
      ],
      diagnostics: [
        "Fyzikální vyšetření: Poslechově vlhké přízvučné chrůpky nad zánětlivým ložiskem, trubicové dýchání (při konsolidaci plíce). Poklepově zkrácení poklepu nad postiženým lalokem, zvýšené fremitus pectoralis (prsní chvění).",
        "Rentgen hrudníku: Lobární pneumonie se projevuje jako homogenní zastínění jednoho laloku či segmentu s bronchogramem (kontrast vzdušných bronchů v konsolidované tkáni). Bronchopneumonie vykazuje nehomogenní ložiska postihující více laloků.",
        "Laboratoř: Výrazná leukocytóza s posunem doleva (bakteriální infekce), vysoké CRP a prokalcitonin.",
        "Mikrobiologické vyšetření sputa a hemokultur před zahájením ATB léčby."
      ]
    },
    quiz: [
      {
        question: "Jaký patofyziologický nález na plicích vysvětluje vznik hypoxémie u pacienta s rozsáhlou lobární pneumonií?",
        options: [
          "Plicní hyperventilace s alkalózou",
          "Pravolevý plicní zkrat (shunt) v postiženém laloku, kde jsou alveoly zaplaveny zánětlivým exsudátem a nejsou ventilovány, ale protéká jimi krev",
          "Zvýšení difuzní kapacity plic",
          "Spasmus velkých bronchů reverzibilní po salbutamolu"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Hyperventilace je kompenzační mechanismus, ne příčina hypoxie.",
          "Správně! Exsudát vyplní alveoly a zabrání přístupu vzduchu. Krev protékající kapilárami kolem těchto alveolů se neokysličí (zkrat) a mísí se s okysličenou krví ze zdravých částí plic, což vyvolá hypoxémii.",
          "Nesprávně. Difuzní kapacita plic u pneumonie klesá.",
          "Nesprávně. Bronchospasmus is typický pro astma, pneumonie je zánět parenchymu."
        ]
      },
      {
        question: "Co je to bronchogram (aerobronchogram) viditelný na RTG snímku hrudníku u lobární pneumonie?",
        options: [
          "Jde o zobrazení cizího tělesa v dýchacích cestách.",
          "Jde o fenomén, kdy jsou v oblasti bezvzdušného, konsolidovaného plicního laloku (zaplaveného exsudátem) viditelné tmavé větve průdušek, které zůstaly naplněné vzduchem.",
          "Kontrastní vyšetření průdušek pomocí vdechnutého jódu.",
          "Obraz zúžených dýchacích cest u astmatického záchvatu."
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Bronchogram je nepřímým znakem konsolidace parenchymu, nikoli cizího tělesa.",
          "Správně! Když zánětlivý exsudát zaplaví alveoly laloku, tato tkáň na RTG ztmavne (respektive zbělá - stínování). Průdušky (bronchy) však často zůstávají průchodné a naplněné vzduchem. Vzduch v nich tvoří tmavé větvené linie na bílém pozadí konsolidované plíce. Tento nález potvrzuje, že proces postihuje plicní parenchym a dýchací cesty jsou volné.",
          "Nesprávně. Aerobronchogram je přirozený kontrastní nález na prostém RTG snímku, nepoužívá se při něm jód.",
          "Nesprávně. U astmatu k zahuštění parenchymu a vzniku bronchogramu nedochází."
        ]
      }
    ]
  },

  "spec-1-24": {
    richContent: {
      clinicalPearl: "Rozlišení kardiogenního (vysoký hydrostatický tlak) a nekardiogenního (poškození membrány - např. ARDS) plicního edému je klíčové pro správné zacílení terapie (diuretika vs. protektivní ventilace).",

      definition: "Plicní edém je stav nadměrného hromadění tekutiny v plicním intersticiu a alveolech, který vážně narušuje difúzi plynů. Dělí se na kardiogenní a nekardiogenní.",
      etiology: [
        "Kardiogenní (hydrostatický): levostranné srdeční selhání (akutní infarkt, hypertenzní krize, chlopenní vady).",
        "Nekardiogenní (permeabilitní): poškození alveolo-kapilární membrány při ARDS, vdechnutí toxických plynů, těžká sepse.",
        "Renální selhání: hyperhydratace při anurii.",
        "Neurogenní: těžké trauma mozku."
      ],
      pathogenesis: [
        "U kardiogenního edému: selhání levé komory zvýší tlak v levé síni a retrográdně v plicních žilách a kapilárách. Pokud hydrostatický tlak v kapilárách překročí onkotický tlak plazmy (~25 mmHg), tekutina filtruje do intersticia a následně zaplaví alveoly.",
        "U nekardiogenního edému: zánět poškodí těsná spojení endotelu a epitelu, tekutina bohatá na proteiny uniká do plic i při normálním tlaku v levém srdci.",
        "Tekutina v alveolech inaktivuje surfaktant (kolaps alveolů) a tvoří bariéru pro difúzi kyslíku."
      ],
      clinicalManifestation: [
        "Těžká, rychle progredující dušnost (ortopnoe) a pocit dušení.",
        "Kašel s vykašláváním růžového, pěnivého sputa (způsobeného příměsí erytrocytů a surfaktantu).",
        "Poslechově oboustranné vlhké nesouznělé chrůpky (bublání tekutiny v dýchacích cestách), cyanóza, studený pot."
      ],
      diagnostics: [
        "Rentgen hrudníku (obraz motýlích křídel – symetrické městnání od hilů, Kerleyovy linie).",
        "Echokardiografie (odliší kardiogenní příčinu – dilatace levé komory, dysfunkce).",
        "Krevní plyny (těžká hypoxémie, zpočátku hypokapnie z hyperventilace, později hyperkapnie a acidóza)."
      ]
    },
    quiz: [
      {
        question: "Co je bezprostředním patofyziologickým mechanismem vzniku kardiogenního plicního edému?",
        options: [
          "Pokles hydrostatického tlaku v plicních kapilárách pod 5 mmHg",
          "Vzestup hydrostatického tlaku v plicních kapilárách nad onkotický tlak plazmy (cca 25 mmHg) v důsledku městnání krve před selhávajícím levým srdcem",
          "Přímé toxické poškození pneumocytů vdechovaným plynem",
          "Zvýšená propustnost kapilár při zánětu"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Pokles tlaku by filtraci tekutiny zabránil.",
          "Správně! Levostranné srdeční selhání vyvolá retrográdní městnání. Tlak v plicních kapilárách stoupne. Jakmile překoná onkotický tlak plazmy (který tekutinu drží v cévách), dochází k masivní transsudaci tekutiny do plic.",
          "Nesprávně. Toxické poškození je mechanismus nekardiogenního edému.",
          "Nesprávně. Zvýšená propustnost (permeabilita) charakterizuje nekardiogenní edém (např. u ARDS)."
        ]
      }
    ]
  },

  "spec-1-25": {
    richContent: {
      clinicalPearl: "Po splenektomii jsou pacienti doživotně ohroženi syndromem OPSI (overwhelming post-splenectomy infection) vyvolaným opouzdřenými bakteriemi (pneumokok, meningokok, hemofil).",

      definition: "Patofyziologie sleziny zahrnuje stavy splenomegalie (zvětšení sleziny), hypersplenismu (patologické zvýšení odbourávání krevních elementů) a následky splenektomie (odstranění sleziny).",
      etiology: [
        "Splenomegalie z městnání: portální hypertenze při jaterní cirhóze, trombóza v. lienalis.",
        "Splenomegalie infekční: infekční mononukleóza (EBV), subakutní bakteriální endokarditida, malárie.",
        "Splenomegalie hematologická: myeloproliferativní choroby (myelofibróza), hemolytické anémie (sférocytóza).",
        "Indikace k splenektomii: trauma (ruptura sleziny), těžká ITP rezistentní na léčbu."
      ],
      pathogenesis: [
        "Hypersplenismus: zvětšená slezina zadržuje a předčasně destruuje erytrocyty, leukocyty a destičky. Vede to k rozvoji pancytopenie (anémie, granulocytopenie, trombocytopenie).",
        "Slezina je klíčový sekundární lymfatický orgán filtrující opouzdřené bakterie.",
        "Splenektomie vyvolá ztrátu schopnosti tvořit specifické protilátky (IgM) a odstraňovat opsonizované bakterie, což ohrožuje pacienta OPSI syndromem (Overwhelming Post-Splenectomy Infection)."
      ],
      clinicalManifestation: [
        "Pocit plnosti a tlaku v levém podžebří.",
        "Projevy pancytopenie: únava (anémie), náchylnost k infekcím (leukopenie), krvácivé projevy (trombocytopenie).",
        "OPSI syndrom po splenektomii: bleskově probíhající sepse vyvolaná opouzdřenými kmeny (*Streptococcus pneumoniae*, *Neisseria meningitidis*, *Haemophilus influenzae*)."
      ],
      diagnostics: [
        "Sonografie břicha k přesnému změření velikosti sleziny (norma do 12x5 cm).",
        "Krevní obraz (pancytopenie s retikulocytózou u hypersplenismu).",
        "Nátěr periferní krve po splenektomii: nález **Howell-Jollyových tělísek** (zbytků jádra v erytrocytech, které normálně slezina odstraňuje)."
      ]
    },
    quiz: [
      {
        question: "Které bakteriální kmeny představují největší riziko bleskové sepse (OPSI syndromu) pro pacienta po splenektomii?",
        options: [
          "Gramnegativní střevní bakterie (E. coli)",
          "Opouzdřené bakterie: Streptococcus pneumoniae, Neisseria meningitidis a Haemophilus influenzae",
          "Anaerobní bakterie rodu Clostridium",
          "Mykobakterie"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. E. coli nepředstavuje hlavní kmen pro OPSI.",
          "Správně! Slezina je klíčová pro clearance opsonizovaných opouzdřených mikroorganismů z krve. Po splenektomii chybí rychlá fagocytóza těchto kmenů, což může vést k hyperakutní sepsi. Pacienti musí být předem očkováni.",
          "Nesprávně. Clostridie vyvolávají plynatou sněť či kolitidu, ne OPSI.",
          "Nesprávně. Mykobakterie jsou odstraňovány buněčnou imunitou v plicích, ne slezinou."
        ]
      }
    ]
  },

  "spec-1-26": {
    richContent: {
      clinicalPearl: "U obstrukčních plicních nemocí dochází k omezení průtoku vzduchu (exspiračnímu limitu), což vede k zachycení vzduchu v plicích (air trapping) a následné plicní hyperinflaci.",

      definition: "Obstrukční plicní nemoci jsou charakterizovány omezením proudění vzduchu v dýchacích cestách (zvýšeným bronchiálním odporem) během výdechu.",
      etiology: [
        "Vdechování škodlivých částic: tabákový kouř (hlavní příčina CHOPN), znečištěné ovzduší, průmyslový prach.",
        "Alergeny: pyly, roztoči, srst zvířat (hlavní spouštěče alergického astmatu).",
        "Genetické faktory: deficit alfa-1-antitrypsinu (předčasný emfyzém plic u nekuřáků).",
        "Hyperreaktivita dýchacích cest na chlad, infekce, fyzickou námahu."
      ],
      pathogenesis: [
        "Zúžení lumina dýchacích cest je způsobeno bronchospasmem (kontrakce hladké svaloviny), slizničním edémem, hypersekrecí vazkého hlenu a fibrózou stěny.",
        "U plicního emfyzému: destrukce elastické tkáně plic sníží radiální trakci bronchiolů, které při výdechu předčasně kolabují (vzduchová past).",
        "Nárůst reziduálního objemu (RV) a hyperinflace plic posouvá dechovou polohu do nádechové polohy (těžší práce dýchacích svalů)."
      ],
      clinicalManifestation: [
        "Exspirační dušnost (ztížený a prodloužený výdech) doprovázená pískoty a vrzoty (wheezing).",
        "Chronický kašel (produktivní u chronické bronchitidy, suchý a záchvatovitý u astmatu).",
        "Soudkovitý hrudník (u emfyzému z důvodu trvalého roztažení plic)."
      ],
      diagnostics: [
        "Spiromerie (pokles indexu FEV1/FVC pod 70 % je zlatým standardem diagnostiky).",
        "Bronchodilatační test (reverzibilita u astmatu vs. fixovaná obstrukce u CHOPN).",
        "Bodypletysmografie (průkaz zvýšeného RV a funkční reziduální kapacity FRC)."
      ]
    },
    quiz: [
      {
        question: "Který spirometrický nález je základním diagnostickým kritériem pro obstrukční plicní onemocnění?",
        options: [
          "Pokles celkové plicní kapacity (TLC) pod 80 %",
          "Pokles Tiffeneauova indexu (poměru FEV1/FVC) pod 70 % (0.70)",
          "Zvýšení difúzní kapacity plic nad 120 %",
          "Zrychlení výdechové rychlosti"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Pokles TLC je známkou restrikce.",
          "Správně! Obstrukce se projevuje zpomalením toku vzduchu při úsilném výdechu, což vede k poklesu FEV1. Poměr FEV1 k úsilné vitální kapacitě (FVC) klesá pod limit 70 % a definuje obstrukci.",
          "Nesprávně. Difúzní kapacita u obstrukčních chorob (emfyzém) klesá, nestoupá.",
          "Nesprávně. Výdechová rychlost se zpomaluje, nezrychluje."
        ]
      }
    ]
  },

  "spec-1-27": {
    richContent: {
      clinicalPearl: "Akutní obstrukce horních dýchacích cest se typicky projevuje inspiračním stridorem a zatahováním pomocných dýchacích svalů, což vyžaduje okamžité zajištění dýchacích cest.",

      definition: "Obstrukce horních dýchacích cest (OHDC) představuje mechanické zúžení nebo uzávěr dýchacích cest nad úrovní hlavních bronchů, které bezprostředně ohrožuje život pacienta udušením.",
      etiology: [
        "Aspirace cizího tělesa (nejčastěji u dětí a starších osob – jídlo, hračky).",
        "Akutní záněty: laryngitida (pseudokrup u dětí), akutní epiglotitida (vyvolaná *Haemophilus influenzae* b).",
        "Anafylaktická reakce: edém hrtanu a hlasivek (angioedém po bodnutí hmyzem, lécích).",
        "Trauma krku a obličeje, inhalace horkých plynů (popálení dýchacích cest)."
      ],
      pathogenesis: [
        "Zúžení lumina nad hlasivkami vyvolá turbulenci proudícího vzduchu.",
        "Vzniká vysoký odpor, který vyžaduje enormní inspirační úsilí.",
        "Rozvíjí se **inspirační stridor** (drsný šelest slyšitelný při nádechu). Zvýšený podtlak v hrudníku vede k zatahování jugulární jamky a mezižeberních prostor."
      ],
      clinicalManifestation: [
        "Inspirační dušnost doprovázená hlasitým pískavým nádechem (inspirační stridor).",
        "Zatahování pomocných dýchacích svalů (jugulum, mezižebří, nadklíčky).",
        "Neklid, úzkost, cyanóza obličeje a rtů přecházející do apnoe a bezvědomí při úplném uzávěru."
      ],
      diagnostics: [
        "Klinický obraz (náhlý začátek dušnosti s inspiračním stridorem je jasnou indikací k terapii).",
        "Laryngoskopie (vizualizace edému epiglotidy či hlasivek).",
        "Spirometrie (křivka průtok-objem vykazuje oploštění inspirační části u fixní obstrukce horních cest)."
      ]
    },
    quiz: [
      {
        question: "Který poslechový fenomén je typický pro obstrukci horních dýchacích cest (např. při aspiraci cizího tělesa či edému hrtanu)?",
        options: [
          "Exspirační pískoty (wheezing) při výdechu",
          "Inspirační stridor (hrubý pískavý šelest při nádechu) a zatahování jugula",
          "Vlhké nesouznělé chrůpky na plicních bázích",
          "Amforické dýchání"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Exspirační pískoty značí obstrukci dolních cest (astma).",
          "Správně! Zúžení horních cest (hrtan, trachea) brání proudění vzduchu dovnitř. Při nádechu vzniká nad překážkou turbulence, která se projevuje slyšitelným stridorem. Silný podtlak v hrudníku vtahuje měkké tkáně krku (jugulární jamku).",
          "Nesprávně. Vlhké chrůpky svědčí pro přítomnost tekutiny v alveolech (plicní edém).",
          "Nesprávně. Amforické dýchání je typické nad velkou plicní dutinou (tbc kaverna)."
        ]
      }
    ]
  },

  "spec-1-28": {
    detailContent: `
      <div class="medical-detail">
        <section>
          <h3>1. Glomerulární filtrační bariéra</h3>
          <p>Filtrační bariéra se skládá z fenestrovaného endotelu, glomerulární bazální membrány (GBM) a podocytů s jejich pedicely. GBM nese negativní náboj, který odpuzuje negativně nabité proteiny (např. albumin). Poškození této bariéry vyvolá nefrotický nebo nefritický syndrom.</p>
        </section>
        <section>
          <h3>2. Nefrotický syndrom (Podocytopatie)</h3>
          <ul>
            <li><strong>Patofyziologie:</strong> Nezánětlivé poškození podocytů (fúze pedicelů) nebo ztráta elektrického náboje GBM. Propustnost pro bílkoviny dramaticky stoupá.</li>
            <li><strong>Klinická kritéria:</strong>
              <ul>
                <li><strong>Masivní proteinurie:</strong> &gt; 3.5 g/24h.</li>
                <li><strong>Hypoalbuminémie:</strong> &lt; 30 g/l v séru.</li>
                <li><strong>Těžké edémy:</strong> Způsobené poklesem onkotického tlaku plazmy a únikem vody do intersticia, doprovázené retencí sodíku a vody (aktivace RAAS).</li>
                <li><strong>Hyperlipidémie:</strong> Játra reagují na pokles onkotického tlaku zvýšenou syntézou proteinů i lipoproteinů.</li>
              </ul>
            </li>
            <li><strong>Komplikace:</strong> Hyperkoagulační stav (ztráta antitrombinu III močí) a imunodeficit (ztráta IgG).</li>
          </ul>
        </section>
        <section>
          <h3>3. Nefritický syndrom (Glomerulonefritida)</h3>
          <ul>
            <li><strong>Patofyziologie:</strong> Zánět glomerulů (imunokomplexový), infiltrace neutrofily a makrofágy. Dochází k rupturám glomerulárních kapilár a proliferaci mezangia. Filtrační bariéra je poškozena mechanicky, klesá GFR.</li>
            <li><strong>Klinické projevy:</strong>
              <ul>
                <li><strong>Hematurie:</strong> Makroskopická (moč barvy Coca-Coly/čaje). V sedimentu nacházíme dysmorfní erytrocyty a erytrocytární válce.</li>
                <li><strong>Arteriální hypertenze:</strong> Výrazná, z důvodu retence sodíku a vody při poklesu GFR a hypersekrece reninu.</li>
                <li><strong>Oligurie až anurie:</strong> Pokles tvorby moči pod 500 ml/den.</li>
                <li><strong>Mírná proteinurie:</strong> &lt; 3 g/den.</li>
              </ul>
            </li>
          </ul>
        </section>
      
        <section class="clinical-pearl">
          <h3>Klinická perla</h3>
          <p>Nefrotický syndrom je charakterizován masivní proteinurií (>3.5g/den) a hypoalbuminémií vedoucí k otokům, zatímco nefritický se projevuje hematurií, hypertenzí a oligurií.</p>
        </section>
      </div>
    `,
    quiz: [
      {
        question: "Proč jsou pacienti s nefrotickým syndromem ve vysokém riziku vzniku tromboembolických komplikací?",
        options: [
          "Dochází k nadměrné produkci destiček ve slezině",
          "Dochází k masivní ztrátě antitrombinu III močí spolu se zvýšenou syntézou prokoagulačních faktorů v játrech",
          "Vápník se uvolňuje z kostí a sráží krev v cévách",
          "Krevní oběh se zpomaluje v důsledku vazodilatace"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Slezina produkci destiček u nefrotického syndromu nezvyšuje.",
          "Správně! Nefrotická proteinurie postihuje i proteiny střední velikosti. Ztráta antitrombinu III (váha 58 kDa) vede k posunu hemokoagulační rovnováhy směrem k hyperkoagulaci.",
          "Nesprávně. Vápník sice hraje roli v koagulaci, ale jeho mobilizace z kostí nesouvisí s trombózami u nefrotického syndromu.",
          "Nesprávně. Vazodilatace zde nenastává, naopak dochází k vazokonstrikci a retenci tekutin."
        ]
      }
    ]
  },

  "spec-1-29": {
    richContent: {
      clinicalPearl: "Při poklesu absolutního počtu neutrofilů pod 0.5 x 10^9/l (těžká neutropenie) je pacient v extrémním riziku rozvoje febrilní neutropenie a život ohrožující sepse.",

      definition: "Leukopenie je pokles počtu bílých krvinek pod 4x10^9/l. Nejvýznamnější formou je neutropenie (pokles granulocytů), která dramaticky snižuje obranyschopnost těla.",
      etiology: [
        "Polékový útlum (myelotoxicita): chemoterapie (cytostatika), imunosupresiva, metamizol (riziko agranulocytózy).",
        "Infiltrace a destrukce kostní dřeně: leukémie, myelofibróza, myeloftíza (metastázy nádorů).",
        "Autoimunitní destrukce: systémový lupus erythematodes (SLE), syndrom Evansové.",
        "Virové infekce: HIV, EBV, těžká sepse (vyčerpání rezerv dřeně)."
      ],
      pathogenesis: [
        "Snížená produkce v kostní dřeni z důvodu destrukce kmenových buněk nebo nedostatku růstových faktorů (G-CSF).",
        "Zvýšená destrukce v oběhu (imunitně) nebo zvýšená sekvestrace ve zvětšené slezině (hypersplenismus).",
        "Nedostatek neutrofilních granulocytů znemožňuje primární fagocytózu bakterií a plísní, což vede k rozvoji oportunních infekcí."
      ],
      clinicalManifestation: [
        "Horečka neznámého původu bez zřejmého ložiska (neutropenická horečka).",
        "Angína s ulceracemi a nekrózami v dutině ústní (agranulocytární angína).",
        "Rychlý rozvoj sepse z banálních infekcí (slizniční bariéra nefunguje)."
      ],
      diagnostics: [
        "Krevní obraz (detekce leukopenie a absolutního počtu neutrofilů - ANC).",
        "Vyšetření kostní dřeně (trepanobiopsie a aspirace) k posouzení celulárnosti a přítomnosti blastů.",
        "Hemokultury a mikrobiologické stěry při vzniku horečky."
      ]
    },
    quiz: [
      {
        question: "Co definuje stav tzv. agranulocytózy, který představuje urgentní stav v hematologii?",
        options: [
          "Pokles počtu lymfocytů pod 1.0 x 10^9/l",
          "Pokles absolutního počtu neutrofilních granulocytů (ANC) pod 0.5 x 10^9/l (často z důvodu toxicity léků)",
          "Vymizení všech červených krvinek z oběhu",
          "Nadbytek eosinofilů"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Lymfocytopenie je závažná (např. u AIDS), ale agranulocytóza se týká granulocytů.",
          "Správně! Agranulocytóza je extrémní forma neutropenie. Při poklesu pod 0.5 x 10^9/l (500 buněk/ul) ztrácí tělo schopnost bránit se bakteriální flóře. Pacient je ohrožen bleskovou sepsí a musí být izolován v reverzní izolaci.",
          "Nesprávně. Červené krvinky při agranulocytóze postiženy být nemusí.",
          "Nesprávně. Eosinofilie je opakem útlumu granulocytů."
        ]
      }
    ]
  },

  "spec-1-30": {
    richContent: {
      clinicalPearl: "Akutní levostranné srdeční selhání se projevuje plicním městnáním (dušnost, ortopnoe, poslechově vlhké fenomény) v důsledku retrográdního hromadění krve před levou síní.",
      definition: "Levostranné srdeční selhání je charakterizováno neschopností levé komory přečerpat krev z plicního oběhu do aorty, což vede k plicnímu městnání a systémové hypoperfuzi.",
      etiology: [
        "Ischemická choroba srdeční: akutní infarkt myokardu levé komory, chronická ischemická kardiomyopatie.",
        "Arteriální hypertenze: hypertenzní krize výrazně zvýší afterload levé komory.",
        "Chlopenní vady: aortální stenóza/regurgitace, mitrální regurgitace.",
        "Kardiomyopatie (zejména dilatovaná kardiomyopatie)."
      ],
      pathogenesis: [
        "Selhání systoly (pokles kontraktility) nebo diastoly (tuhost komory) levé komory.",
        "Stoupá koncový diastolický tlak v levé komoře (LVEDP) a retrográdně v levé síni a plicních žilách.",
        "Vzestup hydrostatického tlaku v plicních kapilárách nad onkotický tlak plazmy (obvykle nad 25-30 mmHg) vyvolá transsudaci tekutiny nejprve do plicního intersticia (intersticiální edém) a posléze do alveolů (alveolární edém).",
        "Městnání v plicích vede k aktivaci J-receptorů (juxtakapilárních receptorů) v plicním intersticiu zvýšeným tlakem, což dráždí k rychlému a mělkému dýchání.",
        "Klesá plicní poddajnost (compliance) a zvyšuje se odpor dýchacích cest (peribronchiální edém – asthma cardiale)."
      ],
      clinicalManifestation: [
        "Dušnost (dyspnoe) – námahová, klidová, záchvatovitá noční dušnost (asthma cardiale) a ortopnoe (nutnost sedět vzpřímeně).",
        "Při rozvoji plicního edému: vykašlávání růžového, pěnícího sputa (způsobené přítomností erytrocytů a surfaktantu v alveolární tekutině), poslechově oboustranné vlhké nevzdušné chrůpky (nejprve od bází plic, postupně stoupající nahoru).",
        "Příznaky nízkého srdečního výdeje (dopředné selhání): svalová slabost, chladná, bledá a opocená kůže (vazokonstrikce zprostředkovaná sympatikem k udržení tlaku pro mozek a srdce), oligurie (snížená perfuze ledvin), zmatenost až kardiogenní šok."
      ],
      diagnostics: [
        "Echokardiografie (klíč k hodnocení ejekční frakce levé komory a chlopní).",
        "Rentgen hrudníku (průkaz kardiomegalie, městnání v plicním oběhu, pleurální výpotek).",
        "Stanovení BNP / NT-proBNP v séru (markery napětí stěny levé komory)."
      ]
    },
    quiz: [
      {
        question: "Proč pacienti s levostranným srdečním selháním trpí tzv. ortopnoí (dušností vleže, která se zmírní posazením)?",
        options: [
          "Vleže dochází k ochrnutí bránice",
          "Vleže dochází k přesunu krve z dolních končetin a břicha do hrudníku (zvýšení preloadu), což přetíží levé srdce a zhorší plicní městnání",
          "Vleže klesá frekvence SA uzlu na polovinu",
          "Vleže se plíce plní vzduchem s nízkým obsahem kyslíku"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Bránice vleže normálně funguje.",
          "Správně! Horizontální poloha odstraňuje vliv gravitace na žilní krev. Krev z dolní poloviny těla se vrací do hrudníku. Selhávající levá komora nedokáže tento zvýšený přítok (preload) přečerpat, tlak v plicních kapilárách stoupne a tekutina prosakuje do alveolů. Posazením se krev gravitací opět přesune dolů.",
          "Nesprávně. Frekvence se vleže spíše mírně zpomaluje, ale ne na polovinu a není to příčina dušnosti.",
          "Nesprávně. Složení vzduchu v místnosti nezávisí na poloze těla."
        ]
      },
      {
        question: "Co je to 'asthma cardiale' a jaký je jeho patofyziologický mechanismus?",
        options: [
          "Jde o alergickou reakci průdušek na kardiální léky, která způsobuje bronchospasmus.",
          "Jde o záchvatovitou dušnost vyvolanou městnáním krve v plicích, kde peribronchiální edém stlačuje bronchy a stimuluje vagové reflexy, což vede k bronchokonstrikci a pískotům podobným astmatu.",
          "Astma způsobené vdechnutím prachu v kardiologických ordinacích.",
          "Přechodný stav hyperventilace při fyzické námaze zdravého jedince."
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Asthma cardiale nesouvisí s alergií na léky.",
          "Správně! Asthma cardiale je klinický syndrom doprovázející levostranné srdeční selhání. Městnání tekutiny v plicním intersticiu vede k otoku kolem průdušek (peribronchiální edém). Ten zužuje jejich lumen a dráždí receptory, což reflexně vyvolává bronchospasmus, kašel a poslechové pískoty, které mohou napodobit bronchiální astma.",
          "Nesprávně. Jde o kardiální, nikoliv environmentální příčinu.",
          "Nesprávně. Jde o patologický stav spojený s levostranným srdečním selháním, nikoli o normální reakci."
        ]
      }
    ]
  },

  "spec-1-31": {
    richContent: {
      clinicalPearl: "Reaktivní leukocytóza (např. posun doleva s vyplavením tyčí při bakteriální infekci) se od leukémie odliší vyšetřením alkalické fosfatázy v neutrofilech (u leukémie bývá nízká).",

      definition: "Leukocytóza je zvýšení počtu bílých krvinek nad 10x10^9/l. Může být reaktivní (nenádorová, např. při infekci) nebo neoplastická (leukémie a lymfomy). Myelopatie označují poruchy kostní dřeně.",
      etiology: [
        "Reaktivní leukocytóza: akutní bakteriální infekce (neutrofilie), virové infekce (lymfocytóza), popáleniny, stres.",
        "Leukemie akutní (AML, ALL) a chronické (CML, CLL) – klonální neoplastické proliferace.",
        "Lymfomy: Hodgkinův a nehodgkinovy lymfomy.",
        "Myelopatie: myelofibróza (náhrada dřeně vazivem), myeloftíza (vytlačení dřeně metastázami), myeloproliferace."
      ],
      pathogenesis: [
        "U reaktivní leukocytózy: zánětlivé cytokiny (G-CSF) stimulují dřeň k rychlému vyplavení rezerv granulocytů do oběhu (posun doleva).",
        "U akutní leukémie: genetický zvrat v kmenové buňce zablokuje diferenciaci (zrání). Dochází k akumulaci nezralých **blastů** v kostní dřeni, které utlačují normální krvetvorbu (vzniká anémie a trombocytopenie).",
        "U CML: mutace genu BCR-ABL1 (Filadelfský chromozom) vyvolá trvalou aktivaci tyrosinkinázy a nadprodukci granulocytů všech stádií zrání."
      ],
      clinicalManifestation: [
        "U leukémií: uremický syndrom, krvácivé projevy (trombocytopenie), anémie (bledost, únava), splenomegalie, lymfadenopatie.",
        "Horečky a noční pocení (vliv cytokinů u lymfomů).",
        "Leukostáza u extrémně vysoké leukocytózy (> 100x10^9/l) – ucpávání mikrocirkulace v mozku a plicích (dušnost, zmatenost)."
      ],
      diagnostics: [
        "Krevní obraz a diferenciální rozpočet (průkaz leukocytózy, blastů u akutních forem).",
        "Aspirace a trepanobiopsie kostní dřeně (cytologické, histologické a průtokové cytometrické vyhodnocení).",
        "Genetické vyšetření na přítomnost Filadelfského chromozomu t(9;22) u CML."
      ]
    },
    quiz: [
      {
        question: "Co je hlavní patofyziologickou příčinou rozvoje anémie a trombocytopenie u pacientů s akutní leukémií?",
        options: [
          "Přímý rozpad červených krvinek v játrech",
          "Mechanický útlak a vytlačení normální krvetvorby v kostní dřeni masivní proliferací nezralých blastů (myeloftíza)",
          "Ztráty krve močí z důvodu nefrotoxicity leukemických buněk",
          "Deficit železa vyvolaný leukemickými buňkami"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. K hemolýze v játrech primárně nedochází.",
          "Správně! Nekontrolovaná akumulace leukemických blastů v kostní dřeni obsadí veškerý prostor (niky kmenových buněk). Normální prekurzory červené řady a megakaryocytů nemají prostor pro zrání a zanikají, což vede k pancytopenii.",
          "Nesprávně. Krvácení se objevuje jako následek trombocytopenie, nikoliv jako příčina útlumu.",
          "Nesprávně. Železo je v těle přítomno, ale dřeň ho nedokáže využít kvůli destrukci prekurzorů."
        ]
      }
    ]
  },

  "spec-1-32": {
    richContent: {
      clinicalPearl: "Akutní koronární syndrom vzniká rupturou vulnerabilního aterosklerotického plátu s nasedající trombózou, což vede k náhlé ischemii a případné nekróze myokardu.",
      definition: "Ischemická choroba srdeční (ICHS) je onemocnění myokardu vyvolané nepoměrem mezi dodávkou kyslíku (věnčitými tepnami) a jeho spotřebou. Dělí se na stabilní formy a akutní koronární syndromy.",
      etiology: [
        "Ateroskleróza věnčitých tepen (hlavní příčina - fixní stenóza nebo ruptura plátu).",
        "Spasmus koronární arterie (Prinzmetalova angina pectoris) způsobený hyperreaktivitou hladké svaloviny cév.",
        "Nekoronární příčiny: těžká hypertrofie levé komory (např. při aortální stenóze), těžká anémie, hypoxémie.",
        "Ovlivnitelné rizikové faktory: dyslipidémie (vysoké LDL, nízké HDL), arteriální hypertenze, diabetes mellitus, kouření, sedavý životní styl.",
        "Neovlivnitelné rizikové faktory: věk, mužské pohlaví, pozitivní rodinná anamnéza."
      ],
      pathogenesis: [
        "Stabilní AP: fixní aterosklerotický plát zužuje lumen tepny o více než 70 % (kritická stenóza). V klidu perfuze stačí, při zátěži (tachykardie, zvýšený TK) roste spotřeba kyslíku, kterou zúžená céva nedokáže pokrýt – vzniká přechodná subendokardiální ischemie (bolest na hrudi z hromadění adenosinu a laktátu dráždících nociceptory).",
        "Akutní koronární syndrom (AKS): ruptura či eroze nestabilního plátu (s tenkou vazivovou čepičkou a velkým lipidovým jádrem) odhalí subendotelový kolagen a tkáňový faktor. To spustí okamžitou adhezi, aktivaci a agregaci destiček a koagulační kaskádu, což vede k tvorbě trombu.",
        "Kompletní uzávěr tepny červeným trombem vede k transmurální nekróze (STEMI) se selháváním myokardu, rizikem arytmií a ruptury srdce. Neúplný uzávěr bílým trombem vede k subendokardiální nekróze (NSTEMI) nebo nestabilní angině pectoris (AP)."
      ],
      clinicalManifestation: [
        "Anginózní bolest: tlaková, pálivá, svíravá bolest za hrudní kostí (stenokardie) s typickou propagací do levé horní končetiny (zejména ulnární strana), krku, dolní čelisti, zad (mezi lopatky) nebo epigastria.",
        "U stabilní AP: bolest vzniká při definované fyzické či psychické zátěži, trvá do 5 minut a rychle mizí v klidu nebo po sublingválním nitroglycerinu.",
        "U AKS: bolest vzniká typicky v klidu, trvá > 20 minut, nereaguje na nitroglycerin a je často provázena vegetativním doprovodem (studený pot, nauzea, zvracení), dušností, úzkostí (angor animi) a rizikem náhlé smrti."
      ],
      diagnostics: [
        "EKG (ST elevace u STEMI, deprese ST/inverze T u NSTEMI/stabilní AP).",
        "Kardiální markery: troponiny (vysoké u STEMI/NSTEMI, normální u stabilní a nestabilní AP).",
        "Echokardiografie: prokazuje poruchy segmentální kinetiky myokardu (hypokineze až akineze v oblasti postižené ischemií).",
        "Selektivní koronarografie (zlatý standard k lokalizaci uzávěru/zúžení a provedení PCI)."
      ]
    },
    quiz: [
      {
        question: "Jak se patofyziologicky a diagnosticky liší nestabilní angina pectoris (NAP) od infarktu myokardu bez elevací ST (NSTEMI)?",
        options: [
          "U NAP je přítomen kompletní uzávěr věnčité tepny",
          "U NSTEMI dochází k nekróze kardiomyocytů a stoupají troponiny v séru, zatímco u NAP jde o ischemii bez nekrózy a troponiny jsou negativní",
          "U NAP jsou přítomny elevace ST na EKG",
          "NSTEMI se léčí výhradně antibiotiky"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Kompletní uzávěr je u STEMI.",
          "Správně! Obě jednotky (NAP i NSTEMI) vznikají na podkladě neúplného uzávěru tepny a mají podobný EKG obraz (deprese ST/inverze T). Klíčovým rozdílem je přítomnost nekrózy buněk – u NSTEMI buňky odumírají a uvolňují troponin, u NAP je ischemie reverzibilní a troponiny zůstávají v normě.",
          "Nesprávně. Elevace ST definují STEMI.",
          "Nesprávně. Infarkt je ischemická nekróza, antibiotika v léčbě nehrají roli."
        ]
      },
      {
        question: "Co je to Prinzmetalova (variantní) angina pectoris a čím je způsobena?",
        options: [
          "Jde o zánětlivé postižení osrdečníku vyvolané viry.",
          "Jde o ischemii myokardu způsobenou přechodným spasmem (stahem) koronární tepny, často bez fixní aterosklerotické stenózy, doprovázenou přechodnými elevacemi ST úseku na EKG.",
          "Forma ICHS, která se projevuje pouze při běhu na dlouhé tratě.",
          "Stav způsobený úplným a trvalým uzávěrem levé věnčité tepny trombem."
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Zánět osrdečníku je perikarditida, nikoli Prinzmetalova AP.",
          "Správně! Prinzmetalova (variantní) angina pectoris je charakterizována spasmem koronární tepny, který vede k tranzitorní transmurální ischemii. Ta se na EKG projevuje elevacemi ST úseku, které po odeznění spasmu vymizí. Často se vyskytuje v klidu (typicky k ránu) a může být vyvolána např. chladem či kouřením.",
          "Nesprávně. Tato forma vzniká typicky v klidu a nezávisí na fyzické námaze.",
          "Nesprávně. Jde o reverzibilní spasmus, nikoli o fixní a permanentní trombózu."
        ]
      }
    ]
  },

  "spec-1-33": {
    richContent: {
      clinicalPearl: "U cystické fibrózy vede mutace CFTR k produkci extrémně vazkého hlenu, což způsobuje chronickou obstrukci a infekce dýchacích cest i exokrinní insuficienci pankreatu.",

      definition: "Intersticiální plicní nemoci (IPN) jsou skupina různorodých chorob postihujících alveolární stěny a perialveolární intersticium. Cystická fibróza je autozomálně recesivní onemocnění charakterizované viskózním exkretem.",
      etiology: [
        "IPN - známé příčiny: expozice prachům (křemík - silikóza, azbest - azbestóza, uhelný prach), léky (amiodaron).",
        "IPN - neznámé příčiny: idiopatická plicní fibróza (IPF), sarkoidóza (granulomatózní zánět).",
        "Cystická fibróza (CF): mutace genu **CFTR** (nejčastěji delta-F508) na 7. chromozomu."
      ],
      pathogenesis: [
        "U IPN: chronické alveolární poškození vede k aktivaci fibroblastů, ukládání kolagenu a destrukci plicní architektury, což vyústí v restrikční ventilační poruchu a poruchu difúze.",
        "U Cystické fibrózy: defektní CFTR protein funguje jako chloridový kanál. Nefunkčnost kanálu znemožňuje transport chloridových iontů z buněk.",
        "Voda následuje ionty zpět do buněk, což vede k dehydrataci hlenu na sliznicích. Vzniká extrémně **vazký, lepivý hlen**, který ucpává bronchy, vývody pankreatu a žlučové cesty."
      ],
      clinicalManifestation: [
        "U IPN: suchý dráždivý kašel, progresivní námahová dušnost, krepitus (zvuk 'suchého zipu' při poslechu plic).",
        "U Cystické fibrózy plicní: opakované těžké bronchopneumonie, bronchiektázie, kolonizace pseudomonádami, dušnost.",
        "U Cystické fibrózy mimoplicní: exokrinní insuficience pankreatu (steatorhea - mastná stolice, malnutrice, diabetes), vysoká koncentrace soli v potu."
      ],
      diagnostics: [
        "U IPN: HRCT plic (obraz voštiny), spirometrie (restrikce), plicní biopsie.",
        "U Cystické fibrózy: **potní test** (stanovení chloridů v potu pilokarpinovou iontoforézou - pozitivní při Cl > 60 mmol/l).",
        "Genetické vyšetření mutací genu CFTR."
      ]
    },
    quiz: [
      {
        question: "Jaký je primární patofyziologický defekt u pacientů s cystickou fibrózou?",
        options: [
          "Absolutní nedostatek plicního surfaktantu",
          "Mutace genu CFTR vedoucí k poruše chloridového kanálu, což způsobuje tvorbu extrémně viskózního hlenu na sliznicích",
          "Nadprodukce alfa-1-antitrypsinu",
          "Chronický spasmus bronchiálního svalstva vyvolaný IgE"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Surfaktant je u CF normální.",
          "Správně! CFTR (Cystic Fibrosis Transmembrane Conductance Regulator) reguluje transport chloru. Jeho mutace vede k dehydrataci sekretů. Hlen v dýchacích cestách a pankreatu je hustý, ucpává lumen a vytváří prostředí pro chronickou infekci.",
          "Nesprávně. U CF alfa-1-antitrypsin zvýšený není (jeho nedostatek způsobuje emfyzém).",
          "Nesprávně. Spasmus a IgE jsou znaky astmatu, nikoliv primárního defektu u CF."
        ]
      }
    ]
  },

  "spec-1-34": {
    detailContent: `
      <div class="medical-detail">
        <section>
          <h3>1. Definice a stádia chronického onemocnění ledvin (CKD)</h3>
          <p><strong>Chronické onemocnění ledvin (CKD)</strong> je definováno jako poškození ledvin nebo pokles GFR pod 1 ml/s (60 ml/min/1.73 m²) trvající déle než 3 měsíce. Klasifikuje se podle GFR (stádia G1–G5) a albuminurie (stádia A1–A3). Konečným stádiem (G5) je uremické selhání ledvin vyžadující náhradu funkce (dialýza/transplantace).</p>
        </section>
        <section>
          <h3>2. Etiopatogeneze</h3>
          <ul>
            <li><strong>Diabetická nefropatie (35-40 %):</strong> Hyperglykémie vede k neenzymatické glykaci proteinů (AGEs), hyperfiltraci, hypertrofii glomerulů a expanzi mezangia (Kimmelstiel-Wilsonovy uzly), což končí sklerotizací.</li>
            <li><strong>Hypertenzní nefroskleróza (25 %):</strong> Chronický vysoký tlak vyvolává arterioloskrózu aferentních arteriol, zužuje jejich lumen, vyvolává ischemii glomerulů a glomerulosklerózu.</li>
            <li><strong>Glomerulonefritidy:</strong> IgA nefropatie, membránová GN, lupusová nefritida.</li>
            <li><strong>Polycystická choroba ledvin (ADPKD):</strong> Cysty utlačují a destruují okolní jaterní a ledvinný parenchym.</li>
          </ul>
        </section>
        <section class="diagram-section">
          <h3>Patofyziologické následky poklesu GFR (Uremický syndrom)</h3>
          <pre class="ascii-diagram">
           [Progresivní úbytek funkčních nefronů]
                             │
                             ▼
                 [Pokles celkové GFR]
                             │
        ┌────────────────────┼────────────────────┐
        ▼                    ▼                    ▼
[Retence uremických toxinů] [Porucha elektrolytů] [Deficit hormonů]
 ├─► Močovina ──► Encefalopatie  ├─► Hyperkalémie     ├─► Erytropoetin (anémie)
 ├─► Kreatinin                   ├─► Retence fosfátů  └─► Kalcitriol (vit. D)
 └─► Perikarditida               └─► Acidóza (retence H+)   └─► Osteodystrofie
          </pre>
        </section>
        <section>
          <h3>3. Klíčové patofyziologické patomechanismy a symptomy</h3>
          <ul>
            <li><strong>Renální osteodystrofie a Sekundární hyperparatyreóza:</strong> Pokles GFR vede k retenci fosfátů. Fosfáty se vážou s vápníkem, což vyvolá hypokalcémii. Ledviny navíc nedokážou transformovat vitamín D na aktivní **kalcitriol**. Hypokalcémie a hyperfosfatémie stimulují příštítná tělíska k sekreci **parathormonu (PTH)**. PTH odbourává kosti (osteoklastická resorpce).</li>
            <li><strong>Uremická anémie:</strong> Snížená produkce **erytropoetinu** peritubulárními buňkami ledvin vyvolá normocytární normochromní anémii.</li>
            <li><strong>Metabolická acidóza:</strong> Ledviny ztrácejí schopnost vylučovat vodíkové ionty a reabsorbovat hydrogenuhličitany. Rozvíjí se metabolická acidóza s normální nebo zvýšenou aniontovou mezerou (retence sulfátů, fosfátů). Pacient kompenzuje hlubokým, zrychleným dýcháním (Kussmaulovo dýchání).</li>
          </ul>
        </section>
      
        <section class="clinical-pearl">
          <h3>Klinická perla</h3>
          <p>U pacientů s chronickým selháním ledvin je anémie způsobena primárně nedostatkem erytropoetinu, který za fyziologických okolností tvoří peritubulární buňky ledvinné kůry.</p>
        </section>
      </div>
    `,
    quiz: [
      {
        question: "Jak se patofyziologicky rozvíjí sekundární hyperparatyreóza u pacientů s CKD?",
        options: [
          "Zvýšené vylučování parathormonu ledvinami stimuluje štítnou žlázu k sekreci kalcitoninu",
          "Retence fosfátů a snížená syntéza kalcitriolu v ledvinách vedou k hypokalcémii, která stimuluje příštítná tělíska k nadprodukci parathormonu",
          "Ukládání močoviny v příštítných tělískách vyvolá jejich nádorové bujení",
          "Nadbytek erytropoetinu blokuje receptory pro vápník"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Parathormon není vylučován ledvinami a nestimuluje štítnou žlázu.",
          "Správně! Pokles GFR vyvolá retenci fosfátů a snížená hydroxylace kalcitriolu vede k nízkému vstřebávání vápníku ze střeva. Výsledná hypokalcémie a hyperfosfatémie jsou silným stimulem pro sekreci parathormonu.",
          "Nesprávně. Močovina nezpůsobuje nádorové bujení příštítných tělísek.",
          "Nesprávně. U CKD je naopak nedostatek erytropoetinu a ten s vápníkem nesouvisí."
        ]
      }
    ]
  },

  "spec-1-35": {
    richContent: {
      clinicalPearl: "Dlouhodobá hypoxémie u chronického respiračního selhání stimuluje erytropoézu (sekundární polycytémie) a vyvolává hypoxickou plicní vazokonstrikci s rozvojem cor pulmonale.",

      definition: "Chronické respirační selhání (CRF) je dlouhodobý stav, kdy plíce nejsou schopny zajistit adekvátní výměnu plynů v klidu nebo při běžné zátěži. Dělí se na hypoxemické (typ I) a globální (typ II).",
      etiology: [
        "Chronická obstrukční plicní nemoc (CHOPN - nejčastější příčina rozvoje typu II).",
        "Pokročilé intersticiální plicní procesy (plicní fibrózy - vedou k typu I).",
        "Těžké deformity hrudníku (kyfoskolióza) a obezita (syndrom hypoventilace).",
        "Neuromuskulární onemocnění (ALS, dystrofie)."
      ],
      pathogenesis: [
        "Typ I (hypoxemické): porucha ventilačně-perfuzního poměru a difúze vede k hypoxémii ($paO_2 < 8\\text{ kPa}$). Hladina $paCO_2$ je normální nebo nízká z důvodu kompenzační hyperventilace.",
        "Typ II (globální / hyperkapnické): selhání dechové pumpy a unavenost svalů znemožňuje adekvátní alveolární ventilaci. Dochází k retenci $CO_2$ ($paCO_2 > 6.7\\text{ kPa}$) doprovázené hypoxií.",
        "Kompenzace: ledviny zadržují hydrogenuhličitany ($HCO_3^-$) k udržení normálního pH (kompenzovaná respirační acidóza)."
      ],
      clinicalManifestation: [
        "Námahová až klidová dušnost, tachypnoe.",
        "Symptomy hyperkapnie: bolesti hlavy (vazodilatace cév v mozku), teplá kůže, opocení, třes rukou (asterixis), spavost až kóma (CO2 narkóza).",
        "Polycytémie vyvolaná chronickou hypoxií (nadprodukce EPO ledvinami)."
      ],
      diagnostics: [
        "Analýza krevních plynů (Astrup) z arteriální nebo arterializované kapilární krve.",
        "Spirometrie a bodypletysmografie k určení základní plicní patologie.",
        "Echokardiografie k průkazu pravostranného přetížení (plicní hypertenze, cor pulmonale)."
      ]
    },
    quiz: [
      {
        question: "Jak se patofyziologicky definuje globální (typ II) respirační selhání z hlediska krevních plynů?",
        options: [
          "paO2 je v normě a paCO2 je extrémně nízké",
          "Přítomnost hypoxémie (paO2 < 8.0 kPa / 60 mmHg) současně s hyperkapnií (paCO2 > 6.7 kPa / 50 mmHg) v důsledku alveolární hypoventilace",
          "Normální plyny a zvýšené pH plazmy",
          "Vzestup kyslíku na dvojnásobek"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Nízké paCO2 a normální paO2 není respirační selhání.",
          "Správně! Globální (typ II) selhání znamená, že plíce selhávají v obou funkcích – nedokážou krev okysličit (hypoxémie) ani odvést oxid uhličitý (hyperkapnie). Je to důsledek hypoventilace (selhání ventilace).",
          "Nesprávně. Plyny u selhání jsou výrazně patologické.",
          "Nesprávně. Kyslík u respiračního selhání klesá, nestoupá."
        ]
      }
    ]
  },

  "spec-1-36": {
    detailContent: `
      <div class="medical-detail">
        <section>
          <h3>1. Chronická obstrukční plicní nemoc (CHOPN)</h3>
          <p><strong>CHOPN</strong> je zánětlivé onemocnění vyvolané dlouhodobou inhalací škodlivin (kouření, prach). Zánět je charakterizován přítomností neutrofilů, makrofágů a CD8+ lymfocytů:</p>
          <ul>
            <li><strong>Chronická bronchitida:</strong> Postihuje dýchací cesty. Dochází k hypertrofii hlenových žláz, hypersekreci hlenu, edému sliznice a remodelaci stěny bronchů.</li>
            <li><strong>Emfyzém plic:</strong> Destrukce elastických vláken a alveolárních sept vlivem nerovnováhy proteáz a antiproteáz (např. elastázy uvolněné z neutrofilů a nedostatečné aktivity alfa-1-antitrypsinu). Ztráta elasticity a radiální trakce alveolů vede k **exspiračnímu kolapsu malých dýchacích cest** – vzduch se hromadí v plicích (air trapping, hyperinflace, 'soudkovitý hrudník').</li>
          </ul>
        </section>
        
        <section>
          <h3>2. Astma Bronchiale</h3>
          <p><strong>Astma bronchiale</strong> je chronické zánětlivé onemocnění charakterizované **bronchiální hyperreaktivitou** a **reverzibilním bronchospasmem**:</p>
          <ul>
            <li>Zánět je obvykle alergický, mediovaný Th2-lymfocyty, **eosinofily**, mastocyty a produkcí IgE.</li>
            <li>Akutní bronchospasmus je vyvolán kontrakcí hladké svaloviny působením histaminu a leukotrienů z degranulovaných mastocytů.</li>
            <li>Obstrukce dýchacích cest je **reverzibilní** (spontánně nebo po bronchodilatanciích).</li>
          </ul>
        </section>
        <section>
          <h3>Diferenciální diagnostika</h3>
          <table>
            <thead>
              <tr>
                <th>Parametr</th>
                <th>Astma Bronchiale</th>
                <th>CHOPN</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Věk začátku</strong></td>
                <td>Často v dětství / mládí</td>
                <td>Obvykle > 40 let</td>
              </tr>
              <tr>
                <td><strong>Kouření v anamnéze</strong></td>
                <td>Nesouvisí přímo</td>
                <td>Téměř vždy (silní kuřáci)</td>
              </tr>
              <tr>
                <td><strong>Buňky zánětu</strong></td>
                <td>Eosinofily, žírné buňky, CD4+</td>
                <td>Neutrofily, makrofágy, CD8+</td>
              </tr>
              <tr>
                <td><strong>Reverzibilita obstrukce</strong></td>
                <td>Plně reverzibilní (po beta-2 mimetikách)</td>
                <td>Ireverzibilní nebo jen částečně reverzibilní</td>
              </tr>
              <tr>
                <td><strong>Plicní poddajnost (compliance)</strong></td>
                <td>Normální</td>
                <td>Výrazně zvýšená (destrukce elastických vláken)</td>
              </tr>
            </tbody>
          </table>
        </section>
      
        <section class="clinical-pearl">
          <h3>Klinická perla</h3>
          <p>Zatímco bronchiální obstrukce u astmatu je v čase vysoce variabilní a reverzibilní po podání bronchodilatancia, u CHOPN je obstrukce fixovaná a progresivní.</p>
        </section>
      </div>
    `,
    quiz: [
      {
        question: "Jaký patofyziologický proces vysvětluje vznik emfyzému u pacientů s CHOPN?",
        options: [
          "Spasmus hladké svaloviny bronchiolů vyvolaný IgE protilátkami",
          "Nadprodukce hlenu, která mechanicky trhá plicní sklípky",
          "Zvýšená aktivita proteáz (např. elastázy) uvolňovaných z neutrofilů, která převyšuje antiproteázovou kapacitu a ničí elastická septa alveolů",
          "Ukládání vápníku do stěn plicních kapilár"
        ],
        correct: 2,
        explanations: [
          "Nesprávně. IgE spasmus je mechanismus astmatu, nikoli emfyzému.",
          "Nesprávně. Hlen způsobuje obstrukci, ale netrhá alveoly chemickou destrukcí.",
          "Správně! Chronický zánět u CHOPN přitahuje neutrofily, které uvolňují proteolytické enzymy (elastázu). Ty rozkládají elastin v plicním intersticiu a alveolárních stěnách, což vede k destrukci plicní architektury a vzniku emfyzému.",
          "Nesprávně. Kalcifikace kapilár není patofyziologickým rysem emfyzému."
        ]
      }
    ]
  },

  "spec-1-37": {
    richContent: {
      clinicalPearl: "Deficit koagulačních faktorů u hemofilie A (faktor VIII) nebo B (faktor IX) vede k prodloužení APTT, zatímco protrombinový čas (Quick/INR) zůstává zcela normální.",

      definition: "Hypokoagulační stavy jsou poruchy charakterizované sníženou schopností srážení krve, což vede k abnormálnímu krvácení z důvodu deficitu koagulačních faktorů.",
      etiology: [
        "Vrozené deficity: hemofilie A (deficit f. VIII), hemofilie B (deficit f. IX), von Willebrandova choroba (deficit vWF - nejčastější).",
        "Získané stavy: deficit vitamínu K (novorozenci, malabsorpce, léčba Warfarinem - blokáda faktorů II, VII, IX, X).",
        "Těžká jaterní cirhóza (játra nesyntetizují koagulační faktory).",
        "Konzumpční koagulopatie: pokročilá fáze diseminované intravaskulární koagulace (DIC)."
      ],
      pathogenesis: [
        "Absence nebo funkční nedostatek faktoru v koagulační kaskádě znemožňuje stabilní tvorbu fibrinu.",
        "U hemofilie A/B: porucha vnitřní cesty aktivace koagulace, což výrazně **prodlužuje APTT**, zatímco Quickův čas (vnější cesta) je v normě.",
        "U deficitu vit. K a jaterních chorob: dochází k poruše karboxylace glutamových kyselin faktorů II, VII, IX, X (PIVKA proteiny), což **prodlužuje Quickův čas (INR)**."
      ],
      clinicalManifestation: [
        "Krvácení do velkých kloubů (kolena, lokty) – typické pro hemofilie (hemartros), vedoucí k chronické artropatii.",
        "Rozsáhlé hematomy ve svalech a podkoží po minimálním traumatu.",
        "Prodloužené krvácení po chirurgických výkonech či extrakci zubu."
      ],
      diagnostics: [
        "Koagulační screening: APTT (prodloužené u hemofilie, vWF), Quick/INR (prodloužený u deficitu vit. K, jaterních chorob).",
        "Exaktní stanovení aktivity jednotlivých koagulačních faktorů (f. VIII, IX).",
        "Kvantitativní a kvalitativní vyšetření von Willebrandova faktoru."
      ]
    },
    quiz: [
      {
        question: "Který koagulační test bude patologický (prodloužený) u pacienta s hemofilií A, a který bude v normě?",
        options: [
          "Quickův čas bude prodloužený a APTT v normě",
          "APTT bude prodloužené a Quickův čas (PT) bude v normě",
          "Oba testy budou extrémně prodloužené",
          "Oba testy budou normální a klesnou destičky"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Hemofilie nepostihuje vnější cestu, Quick je tedy normální.",
          "Správně! Hemofilie A je deficit faktoru VIII, který je součástí vnitřní cesty aktivace koagulace. Tuto cestu specificky testuje APTT (bude prodloužené). Vnější cesta (testovaná Quickem) vyžaduje faktor VII, který je u hemofilie normální, proto je Quick v normě.",
          "Nesprávně. Společné prodloužení je typické např. pro těžké jaterní selhání nebo předávkování antikoagulancii.",
          "Nesprávně. Koagulační časy jsou u hemofilie patologické (APTT), počet destiček je normální."
        ]
      }
    ]
  },

  "spec-1-38": {
    richContent: {
      clinicalPearl: "Leidenská mutace (rezistence k aktivovanému proteinu C) je nejčastější vrozenou trombofilií; protein C nedokáže inaktivovat mutovaný faktor Va, což zvyšuje srážlivost.",

      definition: "Hyperkoagulační stavy (trombofilie) jsou vrozené nebo získané poruchy hemokoagulace predisponující pacienta k rozvoji trombóz (zejména hluboké žilní trombózy a plicní embolie).",
      etiology: [
        "Vrozené trombofilie (mutace): **Leidenská mutace faktoru V** (nejčastější), mutace genu pro protrombin (G20210A).",
        "Vrozené deficity přirozených antikoagulancií: deficit proteinu C, proteinu S, antitrombinu III.",
        "Získané stavy: **Antifosfolipidový syndrom** (autoimunitní), maligní nádory (uvolňují tkáňový faktor - Trousseauův syndrom).",
        "Rizikové faktory: orální antikoncepce (estrogeny zvyšují faktory), těhotenství, imobilizace."
      ],
      pathogenesis: [
        "U Leidenské mutace: faktor V je rezistentní k štěpení aktivovaným proteinem C (APC rezistence). Faktor V tak trvale stimuluje koagulaci.",
        "U deficitu antitrombinu III: chybí hlavní inhibitor trombinu (f. IIa) a faktoru Xa, což vyvolá hyperkoagulaci a rezistenci na léčbu heparinem.",
        "Tvorba fibrinových sraženin v žilním řečišti s nízkým smykovým třením."
      ],
      clinicalManifestation: [
        "Opakované ataky hluboké žilní trombózy dolních končetin v mladém věku bez zřejmého provokujícího momentu.",
        "Recidivující plicní embolie.",
        "Trombózy v atypických lokalizacích (v. portae, v. mesenterica, žíly mozku) a opakované spontánní potraty (u antifosfolipidového syndromu)."
      ],
      diagnostics: [
        "Genetické PCR vyšetření na přítomnost Leidenské mutace a mutace protrombinu.",
        "Funkční stanovení aktivity proteinu C, proteinu S a antitrombinu III.",
        "Průkaz antifosfolipidových protilátek (lupus antikoagulans, anticardiolipin)."
      ]
    },
    quiz: [
      {
        question: "Co je patofyziologickou podstatou Leidenské mutace faktoru V?",
        options: [
          "Úplná absence faktoru V v plazmě",
          "Bodová mutace ve faktoru V, která ho činí rezistentním vůči inaktivaci aktivovaným proteinem C (APC rezistence), což vede k jeho prodloužené prokoagulační aktivitě",
          "Neschopnost faktoru V vázat vápník",
          "Zvýšená citlivost na Warfarin"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Absence by vedla k hypokoagulaci (krvácení).",
          "Správně! Aktivovaný protein C (APC) za fyziologických okolností štěpí a inaktivuje faktor Va, čímž tlumí koagulaci. U Leidenské mutace je místo štěpení změněno, APC ho nedokáže rozložit a faktor V trvale podporuje tvorbu trombinu.",
          "Nesprávně. Vazba vápníku je zachována.",
          "Nesprávně. Mutace neovlivňuje metabolismus Warfarinu."
        ]
      }
    ]
  },

  "spec-1-39": {
    richContent: {
      clinicalPearl: "U hypertrofické kardiomyopatie dochází k asymetrické hypertrofii septa, což může způsobit obstrukci výtokového traktu levé komory (HOCM) a je příčinou náhlé smrti mladých sportovců.",

      definition: "Srdeční vady jsou strukturální anomálie chlopní či přepážek (vrozené/získané). Kardiomyopatie jsou primární onemocnění myokardu spojená s mechanickou nebo elektrickou dysfunkcí.",
      etiology: [
        "Získané vady chlopní: degenerativní kalcifikace (aortální stenóza u seniorů), porevmatická horečka, infekční endokarditida.",
        "Vrozené vady: defekt síňového/komorového septa (ASD/VSD), koarktace aorty.",
        "Kardiomyopatie (KMP): dilatovaná (alkohol, myokarditida, genetika), hypertrofická (mutace sarkomer - příčina náhlé smrti sportovců), restrikční (amyloidóza)."
      ],
      pathogenesis: [
        "Aortální stenóza: brání výtoku z levé komory (afterload), komora reaguje **koncentrickou hypertrofií** (ztluštění stěny bez zvětšení lumina) k překonání tlaku.",
        "Mitrální regurgitace: krev uniká zpět do síně (preload), vyvolá **excentrickou hypertrofii** (dilataci a zbytnění komory).",
        "Levopravé zkraty (VSD): krev proudí z levé do pravé komory, přetěžuje plicní oběh objemem. Časem roste plicní odpor, zkrat se obrátí na pravolevý (Eisenmengerův syndrom - rozvoj cyanózy)."
      ],
      clinicalManifestation: [
        "Dušnost, únava, poslechově patologické srdeční šelesty (např. systolický šelest s propagací do karotid u aortální stenózy).",
        "Synkopa při námaze (typická pro aortální stenózu a hypertrofickou KMP z důvodu fixovaného srdečního výdeje).",
        "Cyanóza, paličkovité prsty (u Eisenmengerova syndromu)."
      ],
      diagnostics: [
        "Echokardiografie (klíčová metoda k vizualizaci chlopní, měření tlakových gradientů, tloušťky stěn a funkce).",
        "EKG (průkaz hypertrofie levé/pravé komory, hluboké kmity Q).",
        "Srdeční katetrizace k exaktnímu hemodynamickému měření."
      ]
    },
    quiz: [
      {
        question: "Jak reaguje levá komora patofyziologicky na chronické tlakové přetížení při těžké aortální stenóze?",
        options: [
          "Tenčením své stěny a masivní dilatací (excentrická hypertrofie)",
          "Ztluštěním stěny bez zvětšení vnitřního objemu (koncentrická hypertrofie) k překonání vysokého afterloadu",
          "Kompletní atrofií kardiomyocytů",
          "Zvýšením plicního tlaku bez změn na komoře"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Dilatace a ztenčení je reakcí na objemové přetížení (regurgitace).",
          "Správně! Laplaceův zákon určuje, že ke snížení napětí stěny při vysokém tlaku musí komora ztloustnout. Koncentrická hypertrofie (přidávání sarkomer paralelně) zvyšuje sílu stahu, ale dlouhodobě snižuje poddajnost komory a vede k diastolickému selhání.",
          "Nesprávně. Dochází k hypertrofii (zvětšení buněk), ne k atrofii.",
          "Nesprávně. Změny na komoře jsou primárním kompenzačním mechanismem."
        ]
      }
    ]
  },

  "spec-1-40": {
    richContent: {
      clinicalPearl: "Prodloužení krvácivosti při normálním počtu destiček a normálních koagulačních časech (Quick, APTT) svědčí pro trombocytopatii nebo von Willebrandovu chorobu.",

      definition: "Hemostáza je komplexní systém udržující krev v tekutém stavu a zamezující krvácení při poškození cév. Dělí se na primární (cévy a destičky), sekundární (koagulace) a terciární (fibrinolýza).",
      etiology: [
        "Poruchy primární hemostázy: trombocytopenie, trombocytopatie, vaskulopatie (syndrom Rendu-Osler-Weber).",
        "Poruchy sekundární hemostázy: vrozené (hemofilie, von Willebrandova choroba) a získané (nedostatek vit. K, jaterní selhání).",
        "Poruchy terciární hemostázy (hyperfibrinolýza): vyplavení aktivátorů plazminogenu, předávkování trombolytiky."
      ],
      pathogenesis: [
        "Primární hemostáza: poškození cévy vyvolá vasospasmus. Endotel uvolní vWF, na který adherují destičky přes GP Ib. Aktivované destičky degranulují a agregují přes GP IIb/IIIa za účasti fibrinogenu, vzniká primární destičkový zátka.",
        "Sekundární hemostáza: aktivace vnitřní (kontakt) a vnější (tkáňový faktor) cesty. Obě se spojují ve společnou cestu (aktivace f. X), která přemění protrombin na trombin. Trombin pak štěpí rozpustný fibrinogen na nerozpustný fibrin, který zátku zpevní.",
        "Terciární hemostáza: tPA aktivuje plazminogen na plazmin, který štěpí fibrin na degradované produkty (D-dimery), což brání okluzi cévy."
      ],
      clinicalManifestation: [
        "Defekt primární hemostázy: petechie, purpura, krvácení ze sliznic, krvácení začíná ihned po poranění.",
        "Defekt sekundární hemostázy: hematomy, hemartros (krvácení do kloubů), krvácení bývá pozdní (začne znovu po několika hodinách).",
        "Trombózy při selhání antikoagulačních mechanismů (antitrombin III, protein C/S)."
      ],
      diagnostics: [
        "Počet destiček a doba krvácivosti (testy primární hemostázy).",
        "APTT, Quickův čas, fibrinogen, trombinový čas (testy sekundární hemostázy).",
        "Stanovení D-dimerů k hodnocení aktivity fibrinolýzy."
      ]
    },
    quiz: [
      {
        question: "Jaká je role von Willebrandova faktoru (vWF) v primární hemostáze?",
        options: [
          "Funguje jako enzym štěpící fibrinogen",
          "Slouží jako molekulární můstek zprostředkující adhezi krevních destiček k subendotelovému kolagenu poškozené cévy a zároveň chrání faktor VIII před degradací",
          "Inaktivuje aktivovaný protein C",
          "Způsobuje vazodilataci cév v místě poranění"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Fibrinogen štěpí trombin, ne vWF.",
          "Správně! vWF se váže na kolagen odhalený porušením endotelu a zároveň na glykoprotein Ib destiček, což umožní jejich zachycení v proudu krve. Dále v oběhu funguje jako nosič a stabilizátor koagulačního faktoru VIII.",
          "Nesprávně. vWF nemá vliv na protein C.",
          "Nesprávně. vWF nepůsobí vazodilatačně, v místě poranění je nutná vazokonstrikce."
        ]
      }
    ]
  },

  "spec-1-41": {
    richContent: {
      clinicalPearl: "Srdeční tamponáda je urgentní komplikací perikarditidy, kdy hromadění tekutiny v perikardu stlačuje pravé srdce, což znemožňuje plnění komor a vede k hypotenzi a šoku.",

      definition: "Zánětlivá onemocnění srdečních stěn zahrnují endokarditidu (postižení chlopní), myokarditidu (postižení svaloviny) a perikarditidu (postižení osrdečníku, hrozící tamponádou).",
      etiology: [
        "Infekční endokarditida: bakteriální infekce chlopní (často *Staphylococcus aureus* u I.V. narkomanů, *Streptococcus viridans* po zubařských výkonech).",
        "Myokarditida: nejčastěji virová (coxsackieviry, parvovirus B19, SARS-CoV-2).",
        "Perikarditida: infekční (viry, tbc), autoimunitní (Dresslerův syndrom po infarktu), uremická (při selhání ledvin).",
        "Srdeční tamponáda: akumulace tekutiny v perikardu (trauma, ruptura komory, malignita)."
      ],
      pathogenesis: [
        "Myokarditida: přímá lýza kardiomyocytů virem a následná imunitní reakce (T-lymfocyty), což vede k dilatační kardiomyopatii a poruchám rytmu.",
        "Endokarditida: na poškozeném endotelu chlopně adherují destičky a fibrin (sterilní vegetace), bakterie v krvi je kolonizují a vytvářejí infekční vegetace, které ničí chlopeň a uvolňují septické emboly.",
        "Srdeční tamponáda: tekutina v pevném perikardu zvýší intraperikardiální tlak. Tlak stlačí nízkotlaké pravé srdce, znemožní plnění komor v diastole a prudce sníží srdeční výdej."
      ],
      clinicalManifestation: [
        "Endokarditida: septické horečky, šelest na srdci, embolizační projevy (třískové hemoragie pod nehty, Janewayovy léze).",
        "Perikarditida: ostrá bolest za hrudní kostí (zhoršuje se vleže a při nádechu, zmírňuje se v předklonu), perikardiální třecí šelest.",
        "Tamponáda: **Beckova triáda** (hypotenze, tiché srdeční ozvy, zvýšená náplň krčních žil), pulsus paradoxus."
      ],
      diagnostics: [
        "Echokardiografie (detekce vegetací na chlopních u endokarditidy, výpotku a kolapsu síní u tamponády).",
        "Hemokultury (klíč k diagnostice infekční endokarditidy).",
        "EKG (difúzní elevace ST s konkávním průběhem a deprese PQ u perikarditidy)."
      ]
    },
    quiz: [
      {
        question: "Co tvoří tzv. Beckovu triádu příznaků, která je patognomická pro rozvoj srdeční tamponády?",
        options: [
          "Horečka, splenomegalie a šelest na chlopni",
          "Systémová hypotenze, zvýšená náplň krčních žil a oslabené (tiché) srdeční ozvy",
          "Ostrá bolest na hrudi, suchý kašel a dušnost",
          "Tachykardie, anurie a otoky kotníků"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Toto jsou známky infekční endokarditidy.",
          "Správně! Beckova triáda odráží hemodynamické důsledky tamponády. Útlak srdce znemožní plnění komor, klesá srdeční výdej (hypotenze). Krev se hromadí před srdcem v žilním systému (distenze krčních žil) a tekutina kolem srdce tlumí přenos zvuků (tiché ozvy).",
          "Nesprávně. Bolest a kašel jsou symptomy perikarditidy, ale neindikují přímo kritickou tamponádu.",
          "Nesprávně. Tyto příznaky jsou obecné pro srdeční selhání, ne specifické pro tamponádu."
        ]
      }
    ]
  },

  "spec-1-42": {
    richContent: {
      clinicalPearl: "Imunokomplexová glomerulonefritida (např. poststreptokoková) poškozuje filtrační bariéru zánětem, což vede k hematurii s přítomností dysmorfních erytrocytů a erytrocytárních válců.",
      definition: "Glomerulopatie jsou onemocnění postihující strukturu a funkci ledvinných glomerulů. Mohou být primární (omezené na ledviny) nebo sekundární (součást systémových chorob).",
      etiology: [
        "Primární glomerulopatie (omezené na ledviny): nemoc minimálních změn (Minimal Change Disease - MCD), fokálně segmentální glomeruloskleróza (FSGS), membranózní glomerulonefritida (MGN), IgA nefropatie (Bergerova choroba).",
        "Sekundární glomerulopatie (součást systémových onemocnění): diabetická nefropatie (Kimmelstiel-Wilsonova léze), lupusová nefritida (u SLE), amyloidóza ledvin, postinfekční (poststreptokoková) glomerulonefritida, Goodpastureův syndrom, ANCA-asociovaná vaskulitida.",
        "Genetické vlivy: Alportův syndrom (mutace kolagenu IV).",
        "Léky a toxiny: zlato, penicilamin, NSAID."
      ],
      pathogenesis: [
        "Filtrační bariéra ledvin se skládá ze tří vrstev: fenestrovaného endotelu, glomerulární bazální membrány (GBM) a podocytů s jejich výběžky (pedicely). Bariéra funguje na principu velikostní selektivity a nábojové selektivity (záporný náboj glykosaminoglykanů v GBM a sialoproteinů podocytů odpuzuje záporně nabité proteiny, zejména albumin).",
        "Nezánětlivé poškození (typicky vyúsťující v nefrotický syndrom): poškození podocytů (fúze a vyhlazení pedicelů) nebo ztráta záporného náboje filtrační bariéry vede k masivnímu úniku albuminu (proteinurii). Hypoalbuminémie snižuje onkotický tlak plazmy, což vede k otokům a kompenzační stimulaci RAAS a sympatiku. Játra zvyšují syntézu lipoproteinů, což vede k hyperlipidémii.",
        "Zánětlivé poškození (typicky vyúsťující v nefritický syndrom): ukládání imunitních komplexů in situ či cirkulujících aktivuje komplement a přitahuje leukocyty. Ty uvolňují enzymy poškozující stěnu kapilár, což vede k hematurii (únik erytrocytů) a poklesu GFR (oligurie, hypertenze).",
        "Sklerotizace glomerulů: Dlouhodobé poškození vede k náhradě glomerulů vazivem (glomeruloskleróza), což snižuje počet funkčních nefronů a vede k chronickému selhání ledvin (CKD)."
      ],
      clinicalManifestation: [
        "Nefrotický syndrom: proteinurie > 3.5 g/24h, těžké otoky (obličej, anasarka), hypoalbuminémie, hyperlipidémie, sklon k infekcím a trombózám.",
        "Nefritický syndrom: makroskopická hematurie (barvy čaje), hypertenze, oligurie.",
        "Plicní krvácení a hemoptýza (u Goodpastureova syndromu z důvodu zkřížené reakce protilátek proti plicním alveolům)."
      ],
      diagnostics: [
        "Renální biopsie s imunofluorescenčním a elektronovým mikroskopickým vyšetřením (zlatý standard).",
        "Vyšetření močového sedimentu (dysmorfní erytrocyty, erytrocytární válce) a kvantifikace proteinurie.",
        "Stanovení autoprotilátek (anti-GBM, ANCA, ANA)."
      ]
    },
    quiz: [
      {
        question: "Který patofyziologický mechanismus je podstatou Goodpastureova syndromu?",
        options: [
          "Ukládání amyloidových plátů v ledvinných tubulech",
          "Tvorba autoprotilátek proti alfa-3 řetězci kolagenu IV. typu v bazální membráně glomerulů a plicních alveolů, což vyvolá glomerulonefritidu a plicní krvácení",
          "Nekontrolující se mutace inzulínového receptoru",
          "Uzávěr ledvinné žíly krevní sraženinou"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Amyloidóza je jiná patologie.",
          "Správně! Goodpastureův syndrom je autoimunitní onemocnění s orgánově specifickými protilátkami proti kolagenu IV, který je klíčovou strukturní složkou jak glomerulární bazální membrány (GBM) ledvin, tak alveolární bazální membrány plic. Projevuje se jako plicně-renální syndrom.",
          "Nesprávně. Inzulínový receptor s Goodpastureovým syndromem nesouvisí.",
          "Nesprávně. Jde o imunologickou destrukci, ne o mechanickou venózní trombózu."
        ]
      },
      {
        question: "Která složka filtrační bariéry glomerulu je primárně poškozena u 'nemoci minimálních změn' (Minimal Change Disease), což vede k masivní selektivní proteinurii?",
        options: [
          "Fenestrovaný endotel kapilár, který se zcela rozpadá.",
          "Podocyty (dochází k fúzi a vyhlazení jejich pedicelů/výběžků) se ztrátou záporného náboje filtrační bariéry, přičemž světelný mikroskop vykazuje normální nález.",
          "Přívodná tepna (vas afferens), která podléhá spasmu.",
          "Tubulární buňky proximálního tubulu, které přestávají resorbovat bílkoviny."
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Endotel kapilár je u MCD intaktní.",
          "Správně! Nemoc minimálních změn (Minimal Change Disease, MCD) je typická pro děti a projevuje se nefrotickým syndromem. Pod světelným mikroskopem vypadá glomerulus normálně (odtud název), ale elektronový mikroskop odhalí fúzi a vymizení pedicelů (výběžků) podocytů. Ztrácí se záporný náboj bariéry, což umožňuje masivní únik záporně nabitého albuminu do moči (selektivní proteinurie).",
          "Nesprávně. Jde o glomerulární postižení filtrace, nikoli o spasmus vas afferens.",
          "Nesprávně. Proximální tubulus sice resorbuje malé proteiny, ale masivní proteinurie u nefrotického syndromu vzniká selháním filtrace v glomerulu, které přesahuje kapacitu tubulů."
        ]
      }
    ]
  },

  "spec-1-43": {
    richContent: {
      clinicalPearl: "AV blokáda III. stupně (kompletní disociace síní a komor) vyžaduje implantaci kardiostimulátoru, protože náhradní komorový rytmus je pomalý a nespolehlivý.",

      definition: "Bradyarytmie jsou poruchy srdečního rytmu s frekvencí pod 50-60/min. Vznikají v důsledku poruchy tvorby vzruchu v SA uzlu nebo poruchy vedení vzruchu v AV uzlu a Hisově svazku.",
      etiology: [
        "Degenerativní fibróza převodního systému věkem (Lenégrova choroba).",
        "Ischemie myokardu: akutní infarkt spodní stěny (často postihuje a. nodi atrioventricularis).",
        "Léky: beta-blokátory, blokátory vápníkových kanálů (verapamil, diltiazem), digoxin.",
        "Zvýšený tonus parasympatiku (např. u trénovaných sportovců, vazovagální stavy) a hypotyreóza."
      ],
      pathogenesis: [
        "Dysfunkce SA uzlu (sick sinus syndrom): selhání tvorby impulsů (sinusová bradykardie, sinusový arrest).",
        "AV blokády (porucha vedení ze síní na komory): I. stupeň (prodloužení PQ > 200 ms), II. stupeň (Mobitz I / Wenckebach s postupným prodlužováním PQ, Mobitz II s náhlým vypadnutím QRS), III. stupeň (kompletní blok s AV disociací a pomalým náhradním rytmem).",
        "Pokles frekvence pod kritickou mez vyvolá hypoperfuzi mozku."
      ],
      clinicalManifestation: [
        "Únava, snížená výkonnost, závratě, dušnost.",
        "**Stokes-Adamsův syndrom**: náhlá synkopa (ztráta vědomí) vyvolaná asystolií trvající několik sekund při přechodu do kompletního bloku.",
        "Kardiogenní šok při extrémní bradykardii."
      ],
      diagnostics: [
        "12svodové EKG (hodnocení trvání PQ intervalu a vztahu vln P a komplexů QRS).",
        "24hodinový EKG Holter k záchytu intermitentních (občasných) blokád.",
        "Farmakologický atropinový test (rozlišení funkčního vagového vlivu od organického poškození)."
      ]
    },
    quiz: [
      {
        question: "Který EKG nález definuje atrioventrikulární (AV) blokádu III. stupně?",
        options: [
          "Postupné prodlužování intervalu PQ, až vypadne jeden QRS komplex",
          "Úplná nezávislost vln P a QRS komplexů (AV disociace), kdy síně pulzují rychleji a komory jsou řízeny pomalým náhradním rytmem",
          "Zkrácení PQ intervalu pod 100 ms",
          "Přítomnost delta vlny"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Wenckebachova perioda charakterizuje AV blok II. stupně, typ Mobitz I.",
          "Správně! U AV bloku III. stupně neprojde ze síní na komory žádný vzruch. Síně a komory mají své vlastní, na sobě nezávislé pacemakery (síně jedou frekvencí SA uzlu, komory pomalým idioventrikulárním či junkčním rytmem).",
          "Nesprávně. Zkrácení PQ je typické pro WPW syndrom.",
          "Nesprávně. Delta vlna je známkou preexcitace, ne AV bloku."
        ]
      }
    ]
  },

  "spec-1-44": {
    richContent: {
      clinicalPearl: "Megaloblastová anémie (deficit B12 či folátu) je charakterizována makrocytózou (vysoké MCV) a přítomností hypersegmentovaných neutrofilů v nátěru periferní krve.",

      definition: "Anémie z nedostatečné produkce (sideropenická, megaloblastová) a ze zvýšených ztrát (akutní posthemoragická) představují stavy snížené kyslíkové kapacity krve s odlišnou etiopatogenezí.",
      etiology: [
        "Sideropenická anémie: chronické ztráty krve (okultní krvácení z GIT u nádorů, menoragie), nedostatečný příjem železa stravou, malabsorpce (celiakie).",
        "Megaloblastová anémie: nedostatek vitamínu B12 (perniciózní anémie - autoimunitní zničení parietálních buněk žaludku produkujících vnitřní faktor) nebo deficit kyseliny listové (alkoholismus).",
        "Akutní posthemoragická anémie: úrazové krvácení, ruptura jícnových varixů, prasklý vřed žaludku."
      ],
      pathogenesis: [
        "Sideropenická: nedostatek železa blokuje syntézu hemu. Erytrocyty procházejí nadbytečným dělením a vzniká **mikrocytární hypochromní anémie** (nízké MCV, MCH).",
        "Megaloblastová: nedostatek B12/folátu blokuje syntézu thyminu a DNA. Buněčné dělení je zpomaleno, ale syntéza hemoglobinu v cytoplazmě pokračuje. Vznikají obrovské buňky – **makrocytární hyperchromní anémie** (vysoké MCV).",
        "Akutní posthemoragická: bezprostředně po krvácení je anémie normocytární normochromní, dochází k hemodiluci (přesun tekutiny z intersticia do cév k udržení objemu)."
      ],
      clinicalManifestation: [
        "Sideropenická: lámavost nehtů (koilonychie - lžičkovité nehty), pálení jazyka, atrofie sliznic, pica (chuť jíst hlínu, křídu).",
        "Megaloblastová: Hunterova glositida (vyhlazený, červený, pálící jazyk), neurologické symptomy (funikulární myelóza - demyelinizace zadních a postranních provazců míšních vyvolaná nedostatkem B12).",
        "Akutní posthemoragická: hypovolemetrický šok (hypotenze, tachykardie, studený pot, oligurie)."
      ],
      diagnostics: [
        "Biochemie: nízký ferritin (nejlepší marker deficitu železa u sideropenické anémie).",
        "Krevní obraz: MCV < 80 fl (sideropenická), MCV > 100 fl (megaloblastová).",
        "Průkaz protilátek proti parietálním buňkám nebo vnitřnímu faktoru (perniciózní anémie)."
      ]
    },
    quiz: [
      {
        question: "Který z následujících projevů je specifickým neurologickým důsledkem těžkého deficitu vitamínu B12 (megaloblastové anémie) z důvodu poruchy metabolické dráhy myelinu?",
        options: [
          "Myasthenia gravis",
          "Funikulární myelóza (demyelinizace zadních a postranních provazců míšních)",
          "Aseptická meningitida",
          "Parkinsonismus"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Myasthenia gravis je autoimunitní porucha Ach receptorů na nervosvalové ploténce.",
          "Správně! Vitamín B12 je kofaktor pro enzymy podílející se na syntéze myelinu (metylmalonyl-CoA mutáza). Jeho deficit vede k akumulaci kyseliny metylmalonové, která poškozuje myelin v míše, což se projeví paresteziemi, ztrátou hlubokého čití a spastickou parézou.",
          "Nesprávně. Meningitida je zánět plen, deficit B12 ji nevyvolává.",
          "Nesprávně. Parkinsonova choroba je degenerace dopaminergních drah v substantia nigra."
        ]
      }
    ]
  },

  "spec-1-45": {
    richContent: {
      clinicalPearl: "Laboratorními známkami intravaskulární hemolýzy jsou zvýšený nekonjugovaný bilirubin, zvýšená laktátdehydrogenáza (LDH), pokles haptoglobinu a přítomnost hemoglobinurie.",

      definition: "Anémie ze zvýšené spotřeby (destrukce) červených krvinek představují hemolytické anémie. Životnost erytrocytů je zkrácena pod 120 dní a dřeň nestačí ztráty kompenzovat.",
      etiology: [
        "Intrakorpuskulární (vrozené): hereditární sférocytóza (porucha spektrinu/ankyrenu cytoskeletu), srpkovitá anémie (abnormální řetězec HbS), deficit G6PD (enzymopatie).",
        "Extrakorpuskulární (získané): autoimunitní hemolytická anémie (AIHA - protilátky teplé IgG či studené IgM), mikroangiopatická (TTP, HUS - mechanické potrhání).",
        "Toxické vlivy: olovo, hadí jedy, těžké infekce (malárie)."
      ],
      pathogenesis: [
        "Intravaskulární hemolýza: erytrocyty praskají přímo v krevním oběhu (např. u komplementem mediované AIHA nebo mechanicky u TMA). Uvolňuje se volný hemoglobin, který se filtruje do moči (hemoglobinurie).",
        "Extravaskulární hemolýza: poškozené erytrocyty (sférocyty, srpky) jsou rozpoznány a fagocytovány makrofágy ve slezině a játrech. Uvolněný hem se mění na nekonjugovaný bilirubin.",
        "Kompenzační reakce: ledviny detekují hypoxii, uvolní erytropoetin a kostní dřeň masivně produkuje mladé formy (**retikulocytóza**)."
      ],
      clinicalManifestation: [
        "Klasická triáda: anémie (únava, bledost), **ikterus** (žluté zbarvení kůže a bělma ze zvýšeného nekonjugovaného bilirubinu) a **splenomegalie** (zvětšení sleziny z přetížení extravaskulární destrukcí).",
        "U srpkovité anémie: bolestivé vazookluzivní krize (srpkovité buňky ucpávají mikrocirkulaci a vyvolávají tkáňové infarkty).",
        "Tmavá moč u těžké hemoglobinurie."
      ],
      diagnostics: [
        "Krevní nátěr: sférocyty (u sférocytózy), schistocyty (u TMA), srpky (u srpkovité anémie).",
        "Laboratoř: vzestup LDH a nekonjugovaného bilirubinu, hluboký pokles haptoglobinu.",
        "Coombsův test (k průkazu autoimunitní etiologie AIHA)."
      ]
    },
    quiz: [
      {
        question: "Který z následujících laboratorních nálezů je typickým znakem kompenzační aktivity kostní dřeně u pacienta s hemolytickou anémií?",
        options: [
          "Kompletní vymizení retikulocytů",
          "Výrazná retikulocytóza (podíl mladých erytrocytů > 5-10 %)",
          "Pokles hladiny erytropoetinu na nulu",
          "Leukopenie s lymfocytózou"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Vymizení retikulocytů (retikulocytopenie) svědčí pro útlum dřeně (aplastická krize).",
          "Správně! Při zvýšeném rozpadu erytrocytů reaguje zdravá dřeň na stimulaci erytropoetinem zvýšenou krvetvorbou. Vyplavuje do oběhu nezralé erytrocyty – retikulocyty (které si zachovávají zbytky ribozomální RNA).",
          "Nesprávně. EPO je naopak extrémně zvýšené v reakci na hypoxii.",
          "Nesprávně. Bílá řada reaguje nezávisle, hemolýza postihuje červenou řadu."
        ]
      }
    ]
  },

  "spec-1-46": {
    richContent: {
      clinicalPearl: "Obstrukční atelektáza vzniká uzávěrem průdušky (např. nádorem či cizím tělesem) s následným vstřebáním vzduchu za překážkou, což vede ke kolapsu plicní tkáně a přetažení mediastina k postižené straně.",

      definition: "Atelektáza je kolaps plicních alveolů, který vede k nevzdušnosti části nebo celé plíce. Způsobuje rozvoj plicního zkratu a hypoxémie.",
      etiology: [
        "Obstrukční (resorpční) atelektáza: ucpání lumen bronchu cizím tělesem, hlenovou zátkou (pooperační stavy), nebo nádorem.",
        "Kompresivní atelektáza: stlačení plicního parenchymu zvenčí (pleurální výpotek, pneumotorax, nádor pleury).",
        "Kontrakční (jizevnatá) atelektáza: lokální fibrotizace plíce brání jejímu rozepnutí.",
        "Kontaktní (mikroatelektáza): ztráta surfaktantu (např. u ARDS)."
      ],
      pathogenesis: [
        "Při obstrukci: vzduch za překážkou se vstřebá do krve, alveoly nemohou být dosycovány novým vzduchem a kolabují.",
        "Kolabovaný úsek plíce ztrácí ventilační schopnost, ale kapilární krev jím nadále protéká – vzniká **pravolevý plicní zkrat (shunt)**.",
        "Eulerův-Liljestrandův reflex se snaží krev odklonit, ale při větším rozsahu atelektázy se rozvíjí systémová hypoxémie."
      ],
      clinicalManifestation: [
        "Dušnost a tachypnoe, jejichž tíže závisí na rychlosti vzniku a rozsahu atelektázy.",
        "Dráždivý kašel spuštěný kolapsem dýchacích cest.",
        "Fyzikální nález: oslabené až vymizelé dýchání nad postiženou oblastí, zkrácený (temný) poklep."
      ],
      diagnostics: [
        "Rentgen hrudníku (průkaz homogenního zastínění s posunem mediastina a bránice směrem k postižené straně - zmenšení objemu).",
        "Bronchoskopie (umožňuje odhalit a případně odstranit mechanickou překážku – hlen, těleso).",
        "CT hrudníku k přesné lokalizaci kolapsu."
      ]
    },
    quiz: [
      {
        question: "Jak se liší rentgenový nález u obstrukční atelektázy od pleurálního výpotku (který plíci také stlačuje)?",
        options: [
          "U atelektázy se mediastinum posouvá na zdravou stranu",
          "U atelektázy dochází k tahu mediastina a průdušnice na postiženou stranu (ztráta objemu plíce), zatímco výpotek mediastinum přetlačuje na stranu zdravou",
          "Rentgenový nález je u obou stavů zcela identický",
          "Atelektáza vykazuje zvýšenou vzdušnost plíce"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Mediastinum se u atelektázy posouvá k patologii.",
          "Správně! Kolaps alveolů u atelektázy vede k podtlaku a zmenšení objemu postižené poloviny hrudníku. To přitahuje mediastinum a tracheu k atelektáze. Pleurální výpotek naopak funguje jako expanzivní proces a přetlačuje mediastinum na stranu zdravou.",
          "Nesprávně. Směr posunu mediastina je klíčovým rozlišovacím znakem na RTG.",
          "Nesprávně. Atelektáza vykazuje nevzdušnost (zastínění), nikoliv zvýšenou vzdušnost (která je typická pro PNO)."
        ]
      }
    ]
  },

  "spec-1-47": {
    richContent: {
      clinicalPearl: "ARDS se vyznačuje difúzním alveolárním poškozením (DAD) s tvorbou hyalinních blan, ztrátou surfaktantu a těžkou refrakterní hypoxémií (paO2/FiO2 < 300 mmHg).",

      definition: "ARDS (Syndrom akutní respirační tísně) je závažná forma nekardiogenního plicního edému charakterizovaná difúzním alveolárním poškozením (DAD) a těžkou hypoxémií refrakterní k oxygenoterapii.",
      etiology: [
        "Přímé poškození plic: aspirace žaludečního obsahu, těžká pneumonie, tonutí, inhalace toxických plynů, plicní kontuze.",
        "Nepřímé poškození plic (systémové): sepse (nejčastější), těžké mimoplicní trauma s šokem, akutní pankreatitida, syndrom masivní transfúze."
      ],
      pathogenesis: [
        "Exsudativní fáze: aktivace a migrace neutrofilů do alveolů, uvolnění cytokinů a proteáz poškozuje alveolo-kapilární membránu.",
        "Únik tekutiny bohaté na bílkoviny do alveolů s polymerací fibrinu a tvorbou hyalinních blan bránících difúzi plynů.",
        "Inaktivace a deficit surfaktantu poškozením pneumocytů II. typu vede k plošnému kolapsu alveolů (atelektázám) a poklesu poddajnosti plic.",
        "Vznik pravolevého zkratu (krev protéká nevětranými atelektatickými oblastmi), což způsobuje těžkou refrakterní hypoxémii."
      ],
      clinicalManifestation: [
        "Rychle progredující dušnost (tachypnoe, zapojování pomocných svalů) rozvíjející se do 72 hodin od vyvolávajícího inzultu.",
        "Těžká hypoxémie (poměr PaO2/FiO2 <= 300 mmHg / 40 kPa) refrakterní na podávání kyslíku.",
        "Difúzní oboustranné infiltráty na RTG/CT hrudníku (vzhled 'mléčného skla') bez známek levostranného srdečního selhání."
      ],
      diagnostics: [
        "Kritéria ARDS (Berlínská definice): časový faktor, vyloučení kardiální příčiny edému, oboustranné infiltráty, stupeň hypoxémie podle PaO2/FiO2.",
        "Vyšetření krevních plynů k průkazu hypoxémie a laktátu k průkazu tkáňové ischémie.",
        "Echokardiografie k vyloučení městnání z levého srdce (normální EF a chlopně)."
      ]
    },
    quiz: [
      {
        question: "Co je hlavním patofyziologickým důsledkem poškození pneumocytů II. typu u syndromu ARDS?",
        options: [
          "Nadprodukce hlenu a obstrukce bronchů",
          "Deficit a inaktivace surfaktantu vedoucí k alveolárnímu kolapsu (atelektázám) a prudkému poklesu poddajnosti plic",
          "Zvýšení tlaku v levé síni nad 25 mmHg",
          "Ucpání plicních kapilár tromby ze žilního oběhu"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Hlen tvoří pohárkové buňky a bronchiální žlázky, ne pneumocyty II. typu.",
          "Správně! Pneumocyty II. typu secernují surfaktant. Jejich poškození a inaktivace surfaktantu plazmatickými bílkovinami v alveolech zvýší povrchové napětí, což vede k mikroatelektázám, kolapsu plíce a snížení její poddajnosti (compliance).",
          "Nesprávně. ARDS je nekardiogenní edém, tlak v levé síni (PCWP) je normální (do 18 mmHg).",
          "Nesprávně. Ucpání plicních kapilár tromby popisuje plicní embolii."
        ]
      }
    ]
  },

  "spec-1-48": {
    richContent: {
      clinicalPearl: "Akutní respirační selhání typu I (hypoxemické) je způsobeno poruchou V/Q poměru nebo zkratem, zatímco typ II (hyperkapnické) vzniká selháním respirační pumpy.",

      definition: "Akutní respirační selhání je stav, kdy plíce náhle nedokážou zajistit adekvátní výměnu plynů, což vede k hypoxémii (typ I) a/nebo hyperkapnii (typ II).",
      etiology: [
        "Typ I (hypoxemické): poruchy ventilačně-perfúzního poměru (např. CHOPN, astma, plicní edém), plicní zkraty (ARDS, atelektázy), difuzní bariéra.",
        "Typ II (hyperkapnické/ventilační): deprese dechového centra (předávkování opioidů), nervosvalové poruchy (myasthenia gravis, Guillain-Barré), únava dýchacích svalů, obstrukce dýchacích cest."
      ],
      pathogenesis: [
        "Typ I (oxygenační selhání): dochází k neschopnosti okysličit krev protékající plícemi, přičemž eliminace CO2 může být kompenzačně zvýšena hyperventilací.",
        "Typ II (ventilační selhání / hypoventilace): dochází k selhání respirační pumpy k odvětrání alveolů. Oxid uhličitý se hromadí v těle (hyperkapnie), což vede k respirační acidóze."
      ],
      clinicalManifestation: [
        "Dušnost, tachypnoe, zapojení pomocného svalstva, neklid, úzkost, zmatenost až poruchy vědomí (somnolence, kóma u hyperkapnie).",
        "Cyanóza (modravé zbarvení kůže a sliznic při vzestupu redukovaného hemoglobinu nad 50 g/l).",
        "Respirační acidóza (pokles pH, vzestup paCO2) doprovázená hypoxémií (pokles paO2)."
      ],
      diagnostics: [
        "Vyšetření krevních plynů (Astrup) – klíčový diagnostický test stanovující paO2, paCO2 a pH.",
        "Typ I: paO2 < 8.0 kPa (60 mmHg) při normálním nebo nízkém paCO2.",
        "Typ II: paCO2 > 6.7 kPa (50 mmHg) a pH < 7.35."
      ]
    },
    quiz: [
      {
        question: "Která z následujících definic a kritérií charakterizuje ventilaci u II. typu (hyperkapnického) akutního respiračního selhání?",
        options: [
          "Selhání oxygenace s paO2 < 8 kPa při nízkém nebo normálním paCO2",
          "Alveolární hypoventilace a selhání respirační pumpy projevující se hromaděním CO2 s paCO2 > 6.7 kPa a acidózou",
          "Zvýšená plicní poddajnost bez ovlivnění plynů",
          "Pravolevý srdeční zkrat s normálním paCO2"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Toto popisuje typ I (hypoxemické) respirační selhání.",
          "Správně! Typ II (globální respirační selhání) je způsobeno neschopností odvětrat plíce (hypoventilace). To vede k retenci CO2 v krvi (hyperkapnii) a rozvoji respirační acidózy.",
          "Nesprávně. Poddajnost bývá často naopak snížena a plyny jsou zásadně změněny.",
          "Nesprávně. Pravolevý zkrat je typickou příčinou hypoxemického selhání (typ I)."
        ]
      }
    ]
  },

  "spec-1-49": {
    richContent: {
      clinicalPearl: "Při STEMI dochází k transmurální ischemii myokardu, což se na EKG projevuje elevacemi ST segmentu, zatímco u NSTEMI je ischemie subendokardiální s depresemi ST či T inverzí.",

      definition: "Akutní ischemie a infarkt myokardu (AIM) představují kritické stavy způsobené náhlým přerušením krevního toku věnčitou tepnou, což vede k ischemické nekróze kardiomyocytů.",
      etiology: [
        "Aterotrombóza: ruptura nebo eroze aterosklerotického plátu s nasedající trombózou (90 % případů).",
        "Embolizace do koronárních tepen (např. při infekční endokarditidě).",
        "Spasmus koronární arterie (Prinzmetalova angina).",
        "Disekce koronární tepny (vzácně, např. poporodní)."
      ],
      pathogenesis: [
        "Zástava toku krve zastaví dodávku kyslíku. Do 60 sekund klesá kontraktilita a kardiomyocyty přecházejí na anaerobní metabolismus (deplece ATP, acidóza).",
        "Pokud ischemie trvá déle než 20-30 minut, dochází k ireverzibilnímu poškození a smrti buněk (nekróza) postupující od subendokardu k epikardu (tzv. wave-front fenomén).",
        "Během nekrózy se uvolňují intracelulární proteiny (troponiny) do oběhu a ischemická tkáň se stává nestabilní (riziko maligních arytmií VF)."
      ],
      clinicalManifestation: [
        "Těžká, svíravá, pálivá bolest za hrudní kostí (stenokardie) trvající > 20 minut, nereagující na nitroglycerin.",
        "Propagace bolesti do levého ramene, krku, čelisti nebo epigastria (může simulovat akutní břicho).",
        "Doprovodné příznaky: studený pot, dušnost, nauzea, zvracení, úzkost ze smrti (angor animi)."
      ],
      diagnostics: [
        "EKG (elevace ST segmentu tvaru myšího ouška u STEMI, deprese ST a negativní T vlny u NSTEMI).",
        "Biochemie: elevace kardiospecifických troponinů (hsTnI / hsTnT) v séru.",
        "Akutní koronarografie k lokalizaci a otevření postižené tepny."
      ]
    },
    quiz: [
      {
        question: "Jak dlouho mohou kardiomyocyty tolerovat těžkou ischemii, než dojde k zahájení ireverzibilního poškození a smrti buněk (nekrózy)?",
        options: [
          "Přibližně 20 až 30 minut",
          "Více než 12 hodin",
          "Pouze 10 sekund",
          "Přesně 5 sekund"
        ],
        correct: 0,
        explanations: [
          "Správně! Okno reverzibility ischemického poškození myokardu je poměrně krátké – cca 20-30 minut. Pokud je průtok obnoven (reperfúze) do této doby, buňky se zotaví. Poté začíná nekróza a k záchraně myokardu je nutné tepnu otevřít co nejdříve (čas je sval).",
          "Nesprávně. Po 12 hodinách je nekróza kompletní a myokard je nahrazen jizvou.",
          "Nesprávně. Po 10 sekundách dochází k poklesu kontraktility, ale poškození je stále plně reverzibilní.",
          "Nesprávně. 5 sekund je příliš krátká doba pro strukturální změny."
        ]
      }
    ]
  },

  "spec-1-50": {
    detailContent: `
      <div class="medical-detail">
        <section>
          <h3>1. Definice a diagnostická kritéria AKI</h3>
          <p><strong>Akutní poškození ledvin (AKI)</strong> je charakterizováno náhlým (v průběhu hodin až dnů) poklesem GFR, což vede k retenci dusíkatých katabolitů (kreatinin, močovina) v krvi a rozvratu homeostázy vnitřního prostředí. Klasifikuje se podle systému KDIGO na základě vzestupu sérového kreatininu a/nebo oligurie.</p>
        </section>
        <section>
          <h3>2. Klasifikace podle příčiny a patofyziologie</h3>
          <ol>
            <li><strong>Prerenální AKI (funkční) - 55-60 % případů:</strong>
              <ul>
                <li><strong>Patofyziologie:</strong> Snížení renální perfuze bez strukturálního poškození ledvinného parenchymu. Ledviny se snaží kompenzovat pokles tlaku maximálním vstřebáváním sodíku a vody (moč má vysokou osmolaritu a nízkou koncentraci sodíku - U_Na < 20 mmol/l).</li>
                <li><strong>Etiologie:</strong> Dehydratace, krvácení, popáleniny (hypovolémie), kardiogenní šok, sepse.</li>
              </ul>
            </li>
            <li><strong>Renální / Intrinzické AKI - 35-40 % případů:</strong>
              <ul>
                <li><strong>Patofyziologie:</strong> Strukturální poškození glomerulů, tubulů, cév nebo intersticia ledvin. Tubulární buňky ztrácejí schopnost reabsorbovat ionty, moč je izostenurická a sodík v moči stoupá (U_Na > 40 mmol/l).</li>
                <li><strong>Etiologie:</strong> Akutní tubulární nekróza (ATN), glomerulonefritidy, akutní intersticiální nefritida.</li>
              </ul>
            </li>
            <li><strong>Postrenální AKI (obstrukční) - &lt; 5 % případů:</strong>
              <ul>
                <li><strong>Patofyziologie:</strong> Překážka v močových cestách zvyšuje hydrostatický tlak v pánvičce a Bowmanově pouzdru, což působí proti filtračnímu tlaku a zastavuje filtraci.</li>
                <li><strong>Etiologie:</strong> Urolitiáza (oboustranná), hypertrofie prostaty, retroperitoneální tumory.</li>
              </ul>
            </li>
          </ol>
        </section>
        <section>
          <h3>3. Hlavní klinické projevy a následky</h3>
          <ul>
            <li><strong>Uremický syndrom:</strong> Nauzea, zvracení, uremická perikarditida, uremická encefalopatie (poruchy vědomí, křeče).</li>
            <li><strong>Hyperhydratace:</strong> Otoky, ascites a život ohrožující plicní edém při neschopnosti vylučovat vodu.</li>
            <li><strong>Metabolická acidóza:</strong> Retence fixních kyselin (H+) a ztráty bikarbonátů vedou k poklesu pH krve.</li>
            <li><strong>Hyperkalémie:</strong> Závažná akumulace draslíku (K+ > 6.0 mmol/l) ohrožuje pacienta maligními arytmiemi. Na EKG nacházíme vysoké, hrotité T vlny a rozšíření QRS.</li>
          </ul>
        </section>
      
        <section class="clinical-pearl">
          <h3>Klinická perla</h3>
          <p>Prerenální AKI je funkční odpovědí na hypoperfuzi ledvin (vysoká osmolalita a nízká koncentrace sodíku v moči), na rozdíl od renálního AKI (např. ATN), kde jsou tubulární funkce poškozeny.</p>
        </section>
      </div>
    `,
    quiz: [
      {
        question: "Který z následujících laboratorních nálezů pomůže odlišit prerenální AKI od renálního AKI (akutní tubulární nekrózy)?",
        options: [
          "Přítomnost glukózy v moči",
          "Frakční exkrece sodíku (FeNa) pod 1 % u prerenálního AKI, a nad 2 % u renálního poškození",
          "Vysoká koncentrace hemoglobinu v moči u obou typů",
          "Snížení hladiny draslíku v séru u prerenálního AKI"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Glukóza v moči svědčí pro diabetes nebo tubulární dysfunkci.",
          "Správně! U prerenálního AKI jsou tubuly funkční a reagují na hypoperfuzi maximální reabsorpcí sodíku, proto je jeho frakční exkrece (FeNa) nízká. U renálního poškození jsou tubuly poškozené a nedokážou sodík vstřebat.",
          "Nesprávně. Hemoglobinurie indikuje hemolýzu.",
          "Nesprávně. U obou typů AKI draslík v séru stoupá."
        ]
      }
    ]
  }
};

// Pomocná funkce pro vygenerování klinicky bohatého textu pro ostatní otázky
function getExtendedSpecial1Content(q) {
  return `
    <div class="medical-detail">
      <section>
        <h3>1. Etiologie a patofyziologický úvod</h3>
        <p>Otázka <strong>${q.title}</strong> představuje závažný patofyziologický okruh v rámci <em>${q.organSystem}</em>. Tento stav vzniká působením různých vnějších a vnitřních etiologických faktorů, které narušují homeostázu a vedou k rozvoji kompenzačních i patologických kaskád.</p>
        <p>Etiologické faktory mohou zahrnovat ischemické poškození tkání, toxické vlivy, autoimunitní reakce nebo geneticky podmíněné poruchy transportních mechanismů a buněčné signalizace.</p>
      </section>
      
      <section>
        <h3>2. Patofyziologické mechanismy na buněčné a tkáňové úrovni</h3>
        <p>Rozvoj tohoto onemocnění/poruchy je charakterizován řetězcem dějů:</p>
        <ol>
          <li><strong>Primární inzult:</strong> Zásah buněčného metabolismu, poškození membrán, porucha mitochondriální respirace nebo receptorová dysfunkce.</li>
          <li><strong>Aktivace kompenzačních drah:</strong> Snaha organismu minimalizovat poškození (např. aktivace sympatického nervového systému, osa RAAS, sekrece specifických cytokinů, zvýšení exprese stresových proteinů).</li>
          <li><strong>Přechod do dekompenzace:</strong> Pokud patologický podnět trvá, dochází k vyčerpání kompenzačních rezerv, strukturálnímu poškození buněk (apoptóza/nekróza) a fibrotizaci tkáně s následnou ztrátou funkce.</li>
        </ol>
      </section>

      <section class="diagram-section">
        <h3>Patofyziologická kaskáda rozvoje stavu</h3>
        <pre class="ascii-diagram">
[Etiologický podnět / Inzult] ──► [Porucha buněčné homeostázy]
                                        │
                                        ▼
[Vyčerpání kompenzačních mechanismů] ◄── [Buněčný stres a poškození]
                 │
                 ▼
[Strukturální a funkční selhání orgánu] ──► [Klinické symptomy]
        </pre>
      </section>
    </div>
  `;
}

// --- WAVE 1: KARDIOVASKULÁRNÍ, ARYTMICKÁ A EKG TÉMATA (11 témat) ---
// Doplňující podrobnosti, interaktivní EKG demonstrace a revidovaný active recall (vyvážené MCQ + 1–2slovné type-in)
Object.assign(SPECIAL_1_DETAILS["spec-1-1"], {
  additionalInfo: `
    <h4>Diferenciace rytmů srdeční zástavy (ALS)</h4>
    <ul>
      <li><strong>Defibrilovatelné rytmy:</strong> komorová fibrilace (VF) a bezpulsová komorová tachykardie (pVT) — prioritou je okamžitý výboj a kvalitní KPR.</li>
      <li><strong>Nedefibrilovatelné rytmy:</strong> asystolie a bezpulsová elektrická aktivita (PEA) — podává se adrenalin a cíleně se hledají reverzibilní příčiny (4H a 4T).</li>
    </ul>
    <h4>Reverzibilní příčiny zástavy (4H &amp; 4T)</h4>
    <ul>
      <li><strong>4H:</strong> Hypoxie, Hypovolémie, Hypo-/hyperkalémie (a metabolické poruchy), Hypotermie.</li>
      <li><strong>4T:</strong> Tenzní pneumotorax, Tamponáda srdce, Toxiny, Tromboembolie (masivní plicní embolie / koronární trombóza).</li>
    </ul>
    <h4>Časová dynamika hypoxie CNS</h4>
    <p>Bezvědomí nastává do ~10–15 s od zástavy oběhu, irreverzibilní poškození mozkové kůry začíná přibližně po 3–5 minutách bez resuscitace (při normotermii).</p>
  `,
  ekgDemos: [
    {
      rhythmId: "vfib",
      caption: "Fibrilace komor (VF)",
      badge: "Defibrilovatelný",
      note: "Chaotické, nepravidelné výchylky bez rozeznatelných vln P, QRS komplexů či vln T. Efektivní srdeční výdej je nulový.",
      heartRate: 300
    },
    {
      rhythmId: "vt",
      caption: "Setrvalá komorová tachykardie (VT)",
      badge: "Defibrilovatelný bez pulzu",
      note: "Pravidelný sled širokých QRS komplexů (> 120 ms) s frekvencí typicky 150–250/min a AV disociací.",
      heartRate: 185
    },
    {
      rhythmId: "asystole",
      caption: "Asystolie",
      badge: "Nedefibrilovatelný",
      note: "Chybí jakákoli komorová aktivita (izoelektrická linie). Vždy je nutné vyloučit technickou chybu nebo jemnovlnnou VF.",
      heartRate: 0
    },
    {
      rhythmId: "pea",
      caption: "Bezpulsová elektrická aktivita (PEA)",
      badge: "Nedefibrilovatelný",
      note: "Organizovaný elektrický záznam na monitoru, ale bez hmatného pulzu. Často důsledek tamponády, tenzního PNO nebo masivní PE.",
      heartRate: 65
    }
  ],
  quiz: [
    {
      question: "Které dva rytmy na zobrazeném monitoru v rámci srdeční zástavy patří mezi defibrilovatelné?",
      ekgConfig: { rhythmType: "vfib", heartRate: 280, voltageScaling: 1.0, hasArtifacts: false },
      options: [
        "Asystolie a bezpulsová elektrická aktivita",
        "Komorová fibrilace a bezpulsová komorová tachykardie",
        "Sinusová bradykardie a kompletní AV blokáda",
        "Flutter síní 3:1 a fibrilace síní s rychlou odpovědí"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. Asystolie i PEA jsou nedefibrilovatelné rytmy; výboj by nepomohl a přerušil by komprese hrudníku.",
        "Správně! Pouze VF a bezpulsová VT reagují na časnou defibrilaci, protože existuje nekoordinovaná či reentry aktivita myokardu.",
        "Nesprávně. Jde o bradyarytmie, které se řeší léčbou příčiny, případně kardiostimulací.",
        "Nesprávně. Supraventrikulární tachyarytmie samy o sobě nejsou rytmy srdeční zástavy pro ALS defibrilaci."
      ]
    },
    {
      question: "Na EKG je organizovaný sinusový rytmus s úzkými QRS, ale pacient nemá hmatný pulz ani měřitelný TK. Jaký je nejpravděpodobnější patofyziologický mechanismus tohoto stavu?",
      ekgConfig: { rhythmType: "pea", heartRate: 68, voltageScaling: 1.0, hasArtifacts: false },
      options: [
        "Závažná porucha mechanické kontrakce nebo plnění komor (např. tamponáda)",
        "Úplné vyhasnutí automatismu sinusového uzlu i převodního systému",
        "Spontánní synchronizace všech kardiomyocytů do jedné refrakterní vlny",
        "Přechodný vagový reflex vedoucí ke krátké sinusové pauze"
      ],
      correct: 0,
      explanations: [
        "Správně! U PEA elektrická depolarizace probíhá, ale srdce nevytváří dostatečný tlak ani výdej (např. tamponáda, hypovolémie, PE, tenzní PNO).",
        "Nesprávně. Při vyhasnutí automatismu by vznikla asystolie (izoelektrická linie), nikoli organizovaný rytmus.",
        "Nesprávně. Synchronizace refrakterních period by neodpovídala mechanickému selhání při normálním QRS.",
        "Nesprávně. Vagový reflex způsobuje bradykardii či krátkou synkopu, ne bezpulsovou elektrickou aktivitu."
      ]
    },
    {
      question: "Jak se označuje stav, při kterém je na monitoru vidět organizovaná elektrická aktivita srdce bez hmatného pulzu (zkratka)?",
      type: "type-in",
      correct: ["PEA", "EMD", "bezpulsová elektrická aktivita", "elektromechanická disociace"],
      explanation: "PEA (Pulseless Electrical Activity, dříve EMD – elektromechanická disociace) vyžaduje KPR, podání adrenalinu a okamžité pátrání po 4H a 4T."
    },
    {
      question: "Která z následujících příčin srdeční zástavy patří do skupiny „4T“ podle ALS algoritmu?",
      options: [
        "Těžká hypoxémie při aspiraci",
        "Závažná hyperkalémie při renálním selhání",
        "Tenzní pneumotorax",
        "Náhodná hypotermie pod 28 °C"
      ],
      correct: 2,
      explanations: [
        "Nesprávně. Hypoxie patří mezi 4H.",
        "Nesprávně. Hypo-/hyperkalémie patří mezi 4H.",
        "Správně! Tenzní pneumotorax utlačuje velké žíly i srdce (obstrukční šok) a patří mezi 4T spolu s tamponádou, toxiny a tromboembolií.",
        "Nesprávně. Hypotermie patří mezi 4H."
      ]
    }
  ]
});

Object.assign(SPECIAL_1_DETAILS["spec-1-7"], {
  additionalInfo: `
    <h4>Klasifikace mechanismů tachyarytmií</h4>
    <ul>
      <li><strong>Reentry (krouživý vzruch):</strong> vyžaduje dvě dráhy s rozdílnou rychlostí vedení a refrakterní periodou + jednosměrnou blokádu. Nejčastější mechanismus SVT, flutteru i VT po infarktu.</li>
      <li><strong>Zvýšená automaticita:</strong> zrychlená spontánní diastolická depolarizace (např. při nadbytku katecholaminů, ischemii, hypokalémii).</li>
      <li><strong>Spouštěná (triggered) aktivita:</strong> časné následné depolarizace (EAD → Torsades de Pointes u dlouhého QT) a pozdní následné depolarizace (DAD → toxicita digitalisu).</li>
    </ul>
    <h4>ESC 2024 – praktické rozlišení AFib vs. Flutter</h4>
    <p>U <strong>fibrilace síní</strong> chybí organizované vlny P a RR intervaly jsou zcela nepravidelné (absolutní arytmie). U <strong>typického flutteru síní</strong> jsou patrné pravidelné „pilovité“ vlny F (~300/min), nejčastěji s blokádou 2:1 (tep ~150/min) nebo 3:1.</p>
  `,
  ekgDemos: [
    {
      rhythmId: "afib",
      caption: "Fibrilace síní (arrhythmia absoluta)",
      badge: "SVT • nepravidelná",
      note: "Absence vln P, jemné fibrilační vlny f a zcela nepravidelné R–R intervaly.",
      heartRate: 125
    },
    {
      rhythmId: "flutter",
      caption: "Flutter síní s blokádou 3:1",
      badge: "SVT • makroreentry",
      note: "Typické pilovité vlny F (cca 300/min) převáděné pravidelně v poměru 3:1 na komory.",
      heartRate: 100
    },
    {
      rhythmId: "vt",
      caption: "Monomorfní komorová tachykardie",
      badge: "Širokokomplexová",
      note: "Široké QRS komplexy (> 120 ms), vysoká frekvence, riziko hemodynamického kolapsu i přechodu do VF.",
      heartRate: 175
    }
  ],
  quiz: [
    {
      question: "Jaký hlavní rys na zobrazeném EKG záznamu nejlépe odlišuje fibrilaci síní od sinusové tachykardie?",
      ekgConfig: { rhythmType: "afib", heartRate: 130, voltageScaling: 1.0, hasArtifacts: false },
      options: [
        "Pravidelný sled širokých QRS komplexů nad 160 ms",
        "Přítomnost pilovitých vln F v poměru 2:1 ke QRS",
        "Chybějící vlny P a zcela nepravidelné intervaly R–R",
        "Prodloužený interval PR stabilně nad 200 ms"
      ],
      correct: 2,
      explanations: [
        "Nesprávně. Široké pravidelné QRS svědčí spíše pro komorovou tachykardii nebo SVT s raménkovou blokádou.",
        "Nesprávně. Pilovité vlny F jsou charakteristické pro flutter síní, nikoli fibrilaci.",
        "Správně! Chaotická síňová aktivita ruší sinusovou vlnu P a AV uzel převádí impulsy náhodně – vzniká absolutní arytmie.",
        "Nesprávně. Prodloužený interval PR je známkou AV blokády I. stupně."
      ]
    },
    {
      question: "Které tři elektrofyziologické podmínky jsou nezbytné pro udržení klasického reentry mechanismu?",
      options: [
        "Dvě dráhy s různými vlastnostmi, jednosměrný blok a pomalé vedení",
        "Zúžení koronární tepny, hyperkalémie a zvýšený vagový tonus",
        "Homogenní rychlost vedení, krátká refrakterita a blokáda SA uzlu",
        "Zvýšená koncentrace vápníku, absence P vln a dilatace levé síně"
      ],
      correct: 0,
      explanations: [
        "Správně! Funkčně odlišné dráhy, jednosměrný blok a zpomalené vedení umožní vzruchu vrátit se do původního místa po odeznění refrakterní periody.",
        "Nesprávně. Jde o spouštěcí nebo modulační faktory, ne o samotnou elektrofyziologickou triádu reentry.",
        "Nesprávně. Homogenní rychlé vedení znemožňuje návrat vzruchu mimo refrakterní periodu.",
        "Nesprávně. Tato kombinace není podmínkou reentry okruhu."
      ]
    },
    {
      question: "Jak se nazývá patologická akcesorní dráha charakterizovaná krátkým PQ intervalem, delta vlnou a rizikem preexcitované tachyarytmie (zkratka syndromu)?",
      type: "type-in",
      correct: ["WPW", "Wolff-Parkinson-White", "Wolff Parkinson White"],
      explanation: "WPW syndrom vzniká díky Kentově svazku, který obchází AV uzel. Na EKG vidíme krátké PQ (< 120 ms), delta vlnu a rozšířený QRS."
    },
    {
      question: "U pacienta s WPW syndromem a fibrilací síní jsou blokátory AV uzlu (např. verapamil) kontraindikovány, protože:",
      options: [
        "Zpomalují vedení akcesorní dráhou a vyvolávají těžkou asystolii",
        "Zvyšují dráždivost sinusového uzlu a prodlužují interval QT",
        "Podporují vznik rozsáhlých intrakardiálních trombů v oušku",
        "Umožní rychlý převod chaotických impulzů Kentovým svazkem až do VF"
      ],
      correct: 3,
      explanations: [
        "Nesprávně. Blokátory AV uzlu nebrzdí Kentův svazek.",
        "Nesprávně. Hlavním rizikem není prodloužení QT ani excitace SA uzlu.",
        "Nesprávně. Tromboembolie není akutním elektrofyziologickým důsledkem blokády AV uzlu u WPW.",
        "Správně! Zablokování fyziologické brzdy (AV uzlu) přesměruje téměř všechny síňové impulsy na rychlou akcesorní dráhu, což může spustit fibrilaci komor."
      ]
    }
  ]
});

Object.assign(SPECIAL_1_DETAILS["spec-1-8"], {
  additionalInfo: `
    <h4>Akutní vs. chronické pravostranné selhání</h4>
    <ul>
      <li><strong>Akutní (akutní cor pulmonale):</strong> nejčastěji masivní plicní embolie, infarkt pravé komory nebo tenzní pneumotorax. Pravá komora nemá čas hypertrofovat → rychle dilatuje a utlačuje septum doleva (pokles plnění LK → šok).</li>
      <li><strong>Chronické:</strong> CHOPN, plicní fibróza, chronická tromboembolická plicní hypertenze (CTEPH), dlouhodobé levostranné selhání (nejčastější příčina celkově).</li>
    </ul>
    <h4>Zkouškové rozlišení</h4>
    <p>U izolovaného <strong>infarktu pravé komory</strong> je pacient extrémně citlivý na preload — nitráty a agresivní diuretika mohou způsobit prudký pokles TK, zatímco opatrné doplnění objemu často hemodynamiku zlepší.</p>
  `,
  ekgDemos: [
    {
      rhythmId: "rbbb",
      caption: "Blokáda pravého raménka (RBBB)",
      badge: "Přetížení / obraz PK",
      note: "Široký QRS s tvarem rsR' ve V1 a širokým S v I, V6. Může provázet akutní i chronické zatížení pravé komory.",
      heartRate: 92
    }
  ],
  quiz: [
    {
      question: "Co je celkově nejčastější příčinou chronického pravostranného srdečního selhání?",
      options: [
        "Vrozená stenóza trikuspidální chlopně",
        "Chronické levostranné srdeční selhání",
        "Akutní zánět osrdečníku s výpotkem",
        "Izolovaná arteriální hypotenze"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. Stenóza trikuspidální chlopně je vzácná.",
        "Správně! Zvýšený tlak v levé síni se zpětně přenáší do plicních žil a kapilár (postkapilární plicní hypertenze) a chronicky přetěžuje pravou komoru.",
        "Nesprávně. Perikardiální výpotek způsobuje spíše poruchu plnění než typické chronické selhání PK.",
        "Nesprávně. Hypotenze nevede k chronické tlakové zátěži pravé komory."
      ]
    },
    {
      question: "Proč u masivní plicní embolie dochází k rychlému poklesu srdečního výdeje levé komory?",
      options: [
        "Při akutním uzávěru plicnice stoupá preload levé síně nad normu",
        "Pravá komora dilatuje, septum se vyklenuje doleva a klesá plnění LK",
        "Embolus přímo ucpává kmen levé koronární tepny",
        "Aktivace parasympatiku zastavuje kontraktilitu levé komory"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. Přítok krve do levé síně z plicního řečiště naopak výrazně klesá.",
        "Správně! Kombinace sníženého žilního návratu do levého srdce a posunu mezikomorového septa doleva (komorová interdependance) omezuje plnění LK.",
        "Nesprávně. Plicní embolie je v malém (plicním) oběhu, nikoli v koronárním řečišti (vyjma vzácné paradoxní embolie).",
        "Nesprávně. U masivní PE naopak dominuje sympatická aktivace a tachykardie."
      ]
    },
    {
      question: "Jak se latinsky označuje postižení (hypertrofie/selhání) pravé komory způsobené plicním onemocněním?",
      type: "type-in",
      correct: ["cor pulmonale", "plicní srdce"],
      explanation: "Cor pulmonale označuje přetížení a selhání pravé komory vyvolané primární poruchou plicní cirkulace nebo plicního parenchymu (např. CHOPN, PE)."
    }
  ]
});

Object.assign(SPECIAL_1_DETAILS["spec-1-9"], {
  additionalInfo: `
    <h4>Klasifikace srdečního selhání podle ejekční frakce (ESC)</h4>
    <ul>
      <li><strong>HFrEF (redukovaná EF):</strong> EF LK ≤ 40 % — dominuje systolická dysfunkce (např. po AIM, dilatační KMP).</li>
      <li><strong>HFmrEF (mírně redukovaná EF):</strong> EF LK 41–49 %.</li>
      <li><strong>HFpEF (zachovalá EF):</strong> EF LK ≥ 50 % — dominuje diastolická dysfunkce (tuhá hypertrofická komora, často hypertenze, obezita, diabetes).</li>
    </ul>
    <h4>Neurohumorální aktivace – bludný kruh</h4>
    <p>Krátkodobě pomáhají <strong>sympatikus a RAAS</strong> udržet TK a perfuzi, dlouhodobě však vedou k retenci Na⁺/H₂O, vazokonstrikci (vyšší afterload), remodelaci a fibróze myokardu. Proti nim působí <strong>natriuretické peptidy (BNP, NT-proBNP)</strong>.</p>
  `,
  ekgDemos: [
    {
      rhythmId: "tachykardie",
      caption: "Kompenzační sinusová tachykardie",
      badge: "Sympatická aktivace",
      note: "Častý průvodní nález u dekompenzovaného srdečního selhání — snaží se udržet minutový výdej (CO = SV × SF).",
      heartRate: 112
    }
  ],
  quiz: [
    {
      question: "Který neurohumorální systém v chronickém srdečním selhání působí vazodilatačně a natriureticky (tzn. protektivně proti RAAS)?",
      options: [
        "Natriuretické peptidy (ANP, BNP)",
        "Systém renin–angiotenzin–aldosteron",
        "Sympatoadrenální systém (noradrenalin)",
        "Antidiuretický hormon (vazopresin)"
      ],
      correct: 0,
      explanations: [
        "Správně! ANP a BNP se uvolňují při roztažení síní a komor, podporují vazodilataci a vylučování sodíku a vody.",
        "Nesprávně. RAAS zvyšuje vazokonstrikci, retenci sodíku a podporuje remodelaci myokardu.",
        "Nesprávně. Sympatikus chronicky zvyšuje spotřebu kyslíku, afterload i riziko arytmií.",
        "Nesprávně. ADH zvyšuje zpětné vstřebávání vody a prohlubuje dilutivní hyponatrémii."
      ]
    },
    {
      question: "Jaký je hlavní rozdíl mezi HFpEF a HFrEF podle ESC klasifikace srdečního selhání?",
      options: [
        "U HFpEF je ejekční frakce ≤ 35 % s výraznou dilatací komory",
        "U HFrEF je porucha omezena pouze na plnění síní bez změny EF",
        "U HFpEF je EF ≥ 50 % a dominuje porucha relaxace a poddajnosti LK",
        "HFpEF se vyskytuje výlučně u akutních chlopenních regurgitací"
      ],
      correct: 2,
      explanations: [
        "Nesprávně. Snížená EF a dilatace charakterizují HFrEF.",
        "Nesprávně. HFrEF je definováno sníženou ejekční frakcí LK (≤ 40 %).",
        "Správně! U HFpEF je globální systolická funkce (EF ≥ 50 %) zachována, ale tuhá komora má porušenou diastolickou relaxaci a vyšší plnicí tlaky.",
        "Nesprávně. HFpEF typicky provází chronickou hypertenzi, obezitu, diabetes a starší věk."
      ]
    },
    {
      question: "Jaká je zkratka natriuretického peptidu uvolňovaného ze stěny srdečních komor, který je zlatým standardem pro vyloučení srdečního selhání?",
      type: "type-in",
      correct: ["BNP", "NT-proBNP", "NT proBNP"],
      explanation: "BNP (mozkový/komorový natriuretický peptid) a stabilnější štěpný fragment NT-proBNP mají vysokou negativní prediktivní hodnotu pro srdeční selhání."
    },
    {
      question: "V Frank-Starlingově mechanismu při pokročilém systolickém selhání platí, že:",
      options: [
        "Jakékoli zvýšení preloadu neomezeně zvyšuje tepový objem",
        "Křivka se oplošťuje, takže další objemové přetížení zvyšuje hlavně městnání",
        "Tepová frekvence automaticky klesá na polovinu pro úsporu ATP",
        "Kontraktilita myokardu roste úměrně k hladině aldosteronu"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. Na ploché (vyčerpané) části křivky už větší objem nevede k významnému růstu tepového objemu.",
        "Správně! Selhávající komora pracuje na ploché části křivky – další retence tekutin nezvyšuje výdej, jen zhoršuje plicní či systémové městnání.",
        "Nesprávně. V srdečním selhání frekvence kompenzačně stoupá.",
        "Nesprávně. Aldosteron nefunguje jako pozitivní inotropikum a dlouhodobě poškozuje myokard."
      ]
    }
  ]
});

Object.assign(SPECIAL_1_DETAILS["spec-1-11"], {
  additionalInfo: `
    <h4>Přehled tří hlavních mechanismů arytmogeneze</h4>
    <ul>
      <li><strong>Poruchy tvorby vzruchu:</strong> změněná automaticita (fyziologická SA uzlu i ektopická) a spouštěná aktivita (EAD vs. DAD).</li>
      <li><strong>Poruchy vedení vzruchu:</strong> zpomalení/blokáda (SA, AV, raménka) a reentry okruhy.</li>
      <li><strong>Elektrolytové a lékové vlivy:</strong> hyperkalémie (hrotnaté T → široké QRS → sinusoida), hypokalémie (ploché T, vlna U), prodloužení QT → Torsades de Pointes.</li>
    </ul>
  `,
  ekgDemos: [
    {
      rhythmId: "qt_prolongation",
      caption: "Prodloužení intervalu QT",
      badge: "Riziko EAD",
      note: "Prodloužená repolarizace (QTc > 470 ms muži / > 480 ms ženy) predisponuje k časným následným depolarizacím.",
      heartRate: 62
    },
    {
      rhythmId: "torsades",
      caption: "Torsades de Pointes (TdP)",
      badge: "Polymorfní VT",
      note: "Charakteristické „kroucení hrotů“ QRS komplexů kolem izoelektrické linie. Léčbou volby je i.v. magnesium.",
      heartRate: 210
    }
  ],
  quiz: [
    {
      question: "Jaký typ spouštěné aktivity vznikající během fáze 2 nebo 3 akčního potenciálu vede při dlouhém QT ke vzniku Torsades de Pointes?",
      ekgConfig: { rhythmType: "torsades", heartRate: 210, voltageScaling: 1.0, hasArtifacts: false },
      options: [
        "Pozdní následné depolarizace (DAD) z přetížení vápníkem",
        "Časné následné depolarizace (EAD) při opožděné repolarizaci",
        "Fyziologická diastolická depolarizace sinusového uzlu",
        "Izolovaný blok sodíkových kanálů v AV uzlu"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. DAD vznikají ve fázi 4 (po repolarizaci), typicky u toxicity digitalisu.",
        "Správně! Prodloužená repolarizace (QT) umožňuje reaktivaci L-typu kalciových kanálů a vznik EAD → polymorfní VT (TdP).",
        "Nesprávně. Spontánní depolarizace SA uzlu je normálním pacemakerovým dějem.",
        "Nesprávně. AV uzel je závislý hlavně na kalciových kanálech a takový blok nespouští TdP."
      ]
    },
    {
      question: "Jaký je lék první volby u pacienta s recidivující Torsades de Pointes při prodlouženém intervalu QT?",
      type: "type-in",
      correct: ["magnesium", "MgSO4", "síran hořečnatý", "hořčík"],
      explanation: "Intravenózní síran hořečnatý (MgSO4) stabilizuje membránu kardiomyocytů a potlačuje časné následné depolarizace (EAD)."
    },
    {
      question: "Která iontová porucha je typicky spojena s oploštěním vlny T a objevením se výrazné vlny U na EKG?",
      options: [
        "Těžká hyperkalémie",
        "Závažná hypokalémie",
        "Výrazná hyperkalcémie",
        "Hypermagnezémie"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. Hyperkalémie tvoří vysoké, špičaté vlny T a rozšiřuje QRS.",
        "Správně! Hypokalémie zpomaluje repolarizaci, snižuje amplitudu T a zviditelňuje vlnu U se zvýšeným rizikem TdP.",
        "Nesprávně. Hyperkalcémie zkracuje interval QT.",
        "Nesprávně. Hypermagnezémie prodlužuje PQ a QRS, ale vlnu U nezpůsobuje."
      ]
    }
  ]
});

Object.assign(SPECIAL_1_DETAILS["spec-1-30"], {
  additionalInfo: `
    <h4>Zpětné vs. dopředné projevy levostranného selhání</h4>
    <ul>
      <li><strong>Zpětné (městnání v plicích):</strong> námahová i klidová dušnost, ortopnoe, paroxysmální noční dušnost (PND), chrůpky při bázích, až kardiální plicní edém.</li>
      <li><strong>Dopředné (nízký minutový výdej):</strong> únava, svalová slabost, oligurie (prerenální azotémie), chladná akra, poruchy vědomí v těžkých fázích.</li>
    </ul>
    <h4>EKG souvislost: dyssynchronie</h4>
    <p>Nově vzniklá <strong>LBBB</strong> u pacienta s bolestí na hrudi je vysoce suspektní z akutního koronárního uzávěru; u chronického HFrEF znamená elektrickou i mechanickou dyssynchronii levé komory (indikace k srdeční resynchronizační terapii – CRT).</p>
  `,
  ekgDemos: [
    {
      rhythmId: "lbbb",
      caption: "Blokáda levého raménka (LBBB)",
      badge: "Dyssynchronie LK",
      note: "Široký QRS (> 120 ms), hluboké S ve V1 a široké, rozštěpené R v I, aVL, V5–V6 bez Q kmitů.",
      heartRate: 78
    }
  ],
  quiz: [
    {
      question: "Proč u levostranného srdečního selhání vzniká paroxysmální noční dušnost a ortopnoe?",
      options: [
        "Vleže dochází k redistribuci tekutin do plicního řečiště a stoupá tlak v kapilárách",
        "Vleže se reflexně uzavírá dýchací centrum v prodloužené míše",
        "Během spánku mizí produkce natriuretických peptidů v levé komoře",
        "V horizontální poloze se zrychluje glomerulární filtrace a vzniká dehydratace"
      ],
      correct: 0,
      explanations: [
        "Správně! Zvýšený žilní návrat z dolních končetin v poloze vleže a resorpce otoků zatíží selhávající LK a zvýší hydrostatický tlak v plicních kapilárách.",
        "Nesprávně. Dýchací centrum se při ortopnoi neuzavírá.",
        "Nesprávně. Produkce BNP je naopak řízena roztažením komor, nikoli spánkem samotným.",
        "Nesprávně. Vleže spíše stoupá návrat tekutin než vznik dehydratace."
      ]
    },
    {
      question: "Která z následujících změn na EKG ukazuje na blokádu levého raménka Tawarova (LBBB) s možnou mechanickou dyssynchronií LK?",
      ekgConfig: { rhythmType: "lbbb", heartRate: 80, voltageScaling: 1.0, hasArtifacts: false },
      options: [
        "Úzké QRS komplexy pod 90 ms a vysoká R ve V1",
        "Široký QRS (> 120 ms) s širokým rozštěpeným R ve V5–V6 a hlubokým S ve V1",
        "Pilovité síňové vlny bez jasné aktivity v hrudních svodech",
        "Extrémní zkrácení PQ intervalu pod 100 ms"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. To neodpovídá blokádě levého raménka.",
        "Správně! Levá komora se depolarizuje opožděně zprava doleva, což vytváří široké QRS, hluboké S ve V1 a rozštěpené R v laterálních svodech.",
        "Nesprávně. Pilovité vlny jsou znakem flutteru síní.",
        "Nesprávně. Krátké PQ svědčí pro preexcitaci (např. WPW)."
      ]
    },
    {
      question: "Jak se nazývá nutnost zaujmout polohu vstoje či vsedě pro zmírnění dušnosti u levostranného srdečního selhání?",
      type: "type-in",
      correct: ["ortopnoe"],
      explanation: "Ortopnoe je klasický příznak městnání v malém oběhu — vzpřímená poloha snižuje žilní návrat do plic a zlepšuje mechaniku bránice."
    }
  ]
});

Object.assign(SPECIAL_1_DETAILS["spec-1-32"], {
  additionalInfo: `
    <h4>Klasifikace akutních koronárních syndromů (ESC)</h4>
    <ul>
      <li><strong>STEMI:</strong> akutní kompletní uzávěr koronární tepny → transmurální ischemie a elevace úseku ST (emergentní PCI!).</li>
      <li><strong>NSTEMI:</strong> subtotální uzávěr / mikrotromby → subendokardiální nekróza (elevace hs-troponinu, bez ST elevací).</li>
      <li><strong>Nestabilní angina pectoris (NAP):</strong> akutní ischemie bez měřitelné nekrózy (normální/stabilní hs-troponin).</li>
    </ul>
    <h4>Proč je subendokard nejzranitelnější?</h4>
    <p>Během systoly je intramyokardiální tlak nejvyšší právě v subendokardu levé komory, což omezuje jeho perfuzi a činí ho nejcitlivějším na pokles koronární rezervy.</p>
  `,
  ekgDemos: [
    {
      rhythmId: "ischemia",
      caption: "Subendokardiální ischemie / NSTEMI",
      badge: "Deprese ST",
      note: "Horizontální či descendentní deprese úseku ST a negativní vlny T při nerovnováze nabídky a poptávky kyslíku.",
      heartRate: 96
    },
    {
      rhythmId: "stemi",
      caption: "Akutní STEMI (transmurální ischemie)",
      badge: "Elevace ST",
      note: "Výrazná konvexní elevace úseku ST (Pardeeho vlna) vyžadující okamžitou reperfuzi (primární PCI).",
      heartRate: 92
    }
  ],
  quiz: [
    {
      question: "Co přesně odlišuje NSTEMI od nestabilní anginy pectoris (NAP)?",
      options: [
        "Přítomnost typické stenokardie trvající déle než 10 minut",
        "Pozitivní elevace kardiospecifických troponinů svědčící pro nekrózu",
        "Přítomnost elevací úseku ST ve třech sousedních svodech",
        "Anamnéza kouření a neléčené arteriální hypertenze"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. Bolest na hrudi může být zcela totožná u NAP i NSTEMI.",
        "Správně! Obě jednotky nemají elevace ST, ale NSTEMI provází nekróza kardiomyocytů s dynamickým vzestupem hs-troponinu.",
        "Nesprávně. Přetrvávající elevace ST definují STEMI.",
        "Nesprávně. Rizikové faktory nerozlišují akutní nekrózu od ischemie bez nekrózy."
      ]
    },
    {
      question: "Která vrstva stěny levé komory trpí ischemií při stenóze koronární tepny nejdříve?",
      type: "type-in",
      correct: ["subendokard", "subendokardiální"],
      explanation: "Subendokard je vystaven nejvyššímu intramyokardiálnímu tlaku během systoly, takže má nejnižší rezervu koronární perfuze."
    },
    {
      question: "Jaká změna na zobrazeném EKG záznamu je charakteristická pro subendokardiální ischemii (NSTEMI / stabilní AP při zátěži)?",
      ekgConfig: { rhythmType: "ischemia", heartRate: 98, voltageScaling: 1.0, hasArtifacts: false },
      options: [
        "Vysoké symetrické špičaté vlny T se širokým QRS",
        "Prodloužený interval PR s postupným vypadáváním QRS",
        "Deprese úseku ST a případná inverze vln T",
        "Chybějící vlny P s nepravidelnými R–R intervaly"
      ],
      correct: 2,
      explanations: [
        "Nesprávně. To je obraz hyperkalémie.",
        "Nesprávně. Jde o AV blokádu II. stupně typu Mobitz I.",
        "Správně! Subendokardiální ischemie vychyluje ST vektor směrem k poškozené vnitřní vrstvě, což se na povrchovém EKG projeví depresí ST.",
        "Nesprávně. To odpovídá fibrilaci síní."
      ]
    }
  ]
});

Object.assign(SPECIAL_1_DETAILS["spec-1-39"], {
  additionalInfo: `
    <h4>Klasické typy remodelace podle zátěže</h4>
    <ul>
      <li><strong>Tlakové přetížení (aortální stenóza, hypertenze):</strong> paralelní přidávání sarkomer → <strong>koncentrická hypertrofie</strong> (tlustší stěna, menší/normální dutina, porucha diastoly).</li>
      <li><strong>Objemové přetížení (aortální či mitrální regurgitace):</strong> sériové přidávání sarkomer → <strong>excentrická hypertrofie a dilatace</strong> dutiny.</li>
    </ul>
    <h4>Hlavní kardiomyopatie</h4>
    <p><strong>Dilatační (DKMP):</strong> systolické selhání + arytmie. <strong>Hypertrofická (HKMP):</strong> asymetrická hypertrofie septa, dynamická obstrukce výtokového traktu LK, riziko náhlé smrti u mladých. <strong>Restriktivní (RKMP):</strong> tuhý myokard (např. amyloidóza), těžká diastolická dysfunkce.</p>
  `,
  ekgDemos: [
    {
      rhythmId: "afib",
      caption: "Fibrilace síní u chlopenní vady / KMP",
      badge: "Dilatace levé síně",
      note: "Mitrální vady i pokročilé kardiomyopatie vedou k dilataci a fibróze levé síně, což vyvolává AFib a riziko tromboembolie.",
      heartRate: 118
    }
  ],
  quiz: [
    {
      question: "Jaký typ remodelace myokardu levé komory vyvolává chronické tlakové přetížení (např. aortální stenóza)?",
      options: [
        "Excentrickou dilataci s výrazným ztenčením stěny",
        "Koncentrickou hypertrofii s paralelním řazením sarkomer",
        "Tukovou infiltraci výhradně volné stěny pravé komory",
        "Okamžitou atrofii kardiomyocytů s poklesem EF"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. Excentrická hypertrofie vzniká při objemovém přetížení (regurgitace).",
        "Správně! Podle Laplaceova zákona zvyšuje komora tloušťku stěny paralelním přidáváním sarkomer, aby snížila nástěnné napětí.",
        "Nesprávně. To připomíná arytmogenní kardiomyopatii pravé komory (ARVC).",
        "Nesprávně. Na tlakovou zátěž myokard reaguje hypertrofií, nikoli okamžitou atrofií."
      ]
    },
    {
      question: "Která klasická triáda symptomů je typická pro pokročilou symptomatickou aortální stenózu?",
      options: [
        "Cyanóza, paličkovité prsty a hemoptýza",
        "Otoky kotníků, ascites a ikterus",
        "Angina pectoris, synkopa a dušnost",
        "Horizontální nystagmus, ataxie a diplopie"
      ],
      correct: 2,
      explanations: [
        "Nesprávně. To je obraz chronické hypoxémie a pravolevozkratových vad nebo plicních nemocí.",
        "Nesprávně. To popisuje spíše pokročilé pravostranné selhání či jaterní cirhózu.",
        "Správně! Fixovaná obstrukce brání zvýšení výdeje při námaze → dušnost, synkopa a relativní ischemie hypertrofované LK (angina pectoris).",
        "Nesprávně. Jde o neurologické příznaky."
      ]
    },
    {
      question: "Který typ kardiomyopatie je nejčastější genetickou příčinou náhlé srdeční smrti u mladých sportovců?",
      type: "type-in",
      correct: ["HKMP", "HCM", "hypertrofická kardiomyopatie", "hypertrofická"],
      explanation: "Hypertrofická kardiomyopatie (HKMP/HCM) způsobuje poruchu uspořádání kardiomyocytů (disarray), fibrózu a riziko maligních komorových arytmií při zátěži."
    }
  ]
});

Object.assign(SPECIAL_1_DETAILS["spec-1-41"], {
  additionalInfo: `
    <h4>Beckova triáda srdeční tamponády</h4>
    <ul>
      <li><strong>Hypotenze</strong> (pokles srdečního výdeje v důsledku komprese komor).</li>
      <li><strong>Zvýšená náplň krčních žil</strong> (zhoršený žilní návrat do pravého srdce).</li>
      <li><strong>Tiché srdeční ozvy</strong> (tlumení vrstvou perikardiální tekutiny).</li>
    </ul>
    <h4>Pulsus paradoxus</h4>
    <p>Pokles systolického TK v inspiriu o více než <strong>10 mmHg</strong> — při nádechu se více plní PK, septum se vyklenuje doleva a v pevném perikardiálním vaku utlačuje LK.</p>
  `,
  ekgDemos: [
    {
      rhythmId: "tachykardie",
      caption: "Kompenzační sinusová tachykardie",
      badge: "Tamponáda / myokarditida",
      note: "U tamponády srdce udržuje výdej téměř jen vysokou frekvencí při malém tepovém objemu; typická je i nízká voltáž QRS.",
      heartRate: 128
    }
  ],
  quiz: [
    {
      question: "Která trojice nálezů tvoří klasickou Beckovu triádu u akutní srdeční tamponády?",
      options: [
        "Hypertenze, bradykardie a nepravidelné dýchání",
        "Hypotenze, zvýšená náplň krčních žil a tiché srdeční ozvy",
        "Horečka, bolest kloubů a nový diastolický šelest",
        "Hemoptýza, pleuritická bolest a asymetrický otok lýtka"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. To je Cushingova triáda nitrolební hypertenze.",
        "Správně! Rychle hromadící se perikardiální tekutina omezuje diastolické plnění všech oddílů srdce.",
        "Nesprávně. To připomíná revmatickou horečku nebo infekční endokarditidu.",
        "Nesprávně. To jsou klasické známky plicní embolie."
      ]
    },
    {
      question: "Proč při srdeční tamponádě vzniká tzv. pulsus paradoxus (pokles systolického TK v inspiriu > 10 mmHg)?",
      options: [
        "V inspiriu dochází ke krátké kompresi aorty bránicí",
        "Zvýšené plnění PK tlačí septum doleva a omezuje plnění LK",
        "Během nádechu se zastavuje elektrická aktivita AV uzlu",
        "Vysoký nitrohrudní tlak v nádechu zvyšuje afterload pravé komory"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. Aorta není při tamponádě komprimována bránicí.",
        "Správně! V neroztažitelném perikardiálním vaku větší inspiratorní návrat do PK mechanicky utlačuje levou komoru a snižuje tepový objem.",
        "Nesprávně. AV uzel se při inspiriu neblokuje.",
        "Nesprávně. V nádechu nitrohrudní tlak naopak klesá."
      ]
    },
    {
      question: "Jak se nazývá pokles systolického krevního tlaku o více než 10 mmHg během normálního nádechu (dvě slova)?",
      type: "type-in",
      correct: ["pulsus paradoxus"],
      explanation: "Pulsus paradoxus je zvýrazněním fyziologického poklesu STK v inspiriu; je typický pro tamponádu srdce a těžký astmatický záchvat."
    }
  ]
});

Object.assign(SPECIAL_1_DETAILS["spec-1-43"], {
  additionalInfo: `
    <h4>Přehled AV blokád a jejich prognózy</h4>
    <ul>
      <li><strong>AV blok I. st.:</strong> konstantně prodloužený interval PR (&gt; 200 ms), všechny vlny P se převádějí.</li>
      <li><strong>AV blok II. st. Mobitz I (Wenckebach):</strong> postupné prodlužování PR až do vypadnutí QRS (zpravidla v AV uzlu, lepší prognóza).</li>
      <li><strong>AV blok II. st. Mobitz II:</strong> náhlé vypadnutí QRS bez předchozího prodlužování PR (infranodální, vysoké riziko progrese do III. st.!).</li>
      <li><strong>AV blok III. st.:</strong> úplná AV disociace — síně i komory bijí nezávisle; nutná kardiostimulace.</li>
    </ul>
  `,
  ekgDemos: [
    {
      rhythmId: "avblock1",
      caption: "AV blokáda I. stupně",
      badge: "PR > 200 ms",
      note: "Každá vlna P je následována komplexem QRS, ale interval PR je konstantně prodloužený.",
      heartRate: 62
    },
    {
      rhythmId: "avblock2_mob1",
      caption: "AV blokáda II. st. – Mobitz I (Wenckebach)",
      badge: "Postupné prodlužování PR",
      note: "PR interval se s každým stahem prodlužuje, až jedna vlna P není převedena na komory.",
      heartRate: 56
    },
    {
      rhythmId: "avblock2_mob2",
      caption: "AV blokáda II. st. – Mobitz II",
      badge: "Vysoké riziko asystolie",
      note: "Konstantní interval PR s náhlým, neočekávaným vypadnutím komplexu QRS. Indikace ke kardiostimulaci.",
      heartRate: 48
    },
    {
      rhythmId: "avblock3",
      caption: "AV blokáda III. stupně (kompletní)",
      badge: "AV disociace",
      note: "Vlny P a komplexy QRS na sobě nejsou závislé; náhradní komorový rytmus je pomalý a nespolehlivý.",
      heartRate: 36
    }
  ],
  quiz: [
    {
      question: "Jaký typ AV blokády ukazuje tento EKG záznam s postupným prodlužováním intervalu PR až po vypadnutí QRS?",
      ekgConfig: { rhythmType: "avblock2_mob1", heartRate: 55, voltageScaling: 1.0, hasArtifacts: false },
      options: [
        "AV blokáda I. stupně",
        "AV blokáda II. stupně typu Mobitz I (Wenckebach)",
        "AV blokáda II. stupně typu Mobitz II",
        "AV blokáda III. stupně s úplnou disociací"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. U I. stupně žádný komplex QRS nevypadává.",
        "Správně! Typická Wenckebachova periodika vzniká nejčastěji přímo v AV uzlu a mívá benignější průběh.",
        "Nesprávně. U Mobitz II je interval PR u převedených stahů stálý.",
        "Nesprávně. U III. stupně neexistuje žádná závislost mezi P a QRS."
      ]
    },
    {
      question: "Která z následujících AV blokád je typicky infranodální (His-Purkyňův systém) a nese vysoké riziko náhlé asystolie?",
      ekgConfig: { rhythmType: "avblock2_mob2", heartRate: 46, voltageScaling: 1.0, hasArtifacts: false },
      options: [
        "Izolovaná AV blokáda I. stupně u mladého sportovce",
        "Sinusová bradykardie během nočního spánku",
        "AV blokáda II. stupně typu Mobitz II",
        "Fyziologická respirační sinusová arytmie"
      ],
      correct: 2,
      explanations: [
        "Nesprávně. U sportovce jde často o zvýšený vagový tonus bez rizika asystolie.",
        "Nesprávně. Noční sinusová bradykardie je běžným fyziologickým jevem.",
        "Správně! Mobitz II s náhlým vypadnutím QRS bez prodlužování PR často přechází do kompletního bloku nebo asystolie.",
        "Nesprávně. Respirační arytmie je benigní projev vagové modulace."
      ]
    },
    {
      question: "Jak se jmenuje eponymní označení pro AV blokádu II. stupně typu Mobitz I s postupným prodlužováním intervalu PR?",
      type: "type-in",
      correct: ["Wenckebach", "Wenckebachova periodika"],
      explanation: "Wenckebachova periodika popisuje postupné unavování AV uzlu, které vede k prodlužování PR až do vypadnutí QRS."
    },
    {
      question: "Jaký je hlavní znak AV blokády III. stupně na EKG?",
      ekgConfig: { rhythmType: "avblock3", heartRate: 36, voltageScaling: 1.0, hasArtifacts: false },
      options: [
        "Pravidelný převod každé druhé vlny P se stejným PR",
        "Úplná AV disociace — vlny P a QRS bijí nezávisle",
        "Chybění všech vln P a nepravidelný úzký QRS",
        "Elevace úseku ST ve svodech V1 až V4"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. Pravidelný převod 2:1 je forma AV blokády II. stupně.",
        "Správně! Žádný síňový vzruch se nepřevede na komory, takže komory musí přebírat pomalý únikový rytmus.",
        "Nesprávně. To je popis fibrilace síní.",
        "Nesprávně. ST elevace značí transmurální ischemii (STEMI)."
      ]
    }
  ]
});

Object.assign(SPECIAL_1_DETAILS["spec-1-49"], {
  additionalInfo: `
    <h4>Topografie STEMI podle postižené tepny</h4>
    <ul>
      <li><strong>Přední stěna (V1–V4):</strong> RIA (LAD) — největší masa myokardu, vyšší riziko kardiogenního šoku a aneurysmatu.</li>
      <li><strong>Spodní stěna (II, III, aVF):</strong> pravá koronární tepna (ACD/RCA) — častější vagotonie, bradyarytmie a AV blokády, možné postižení pravé komory.</li>
      <li><strong>Laterální stěna (I, aVL, V5–V6):</strong> ramus circumflexus (RCx).</li>
    </ul>
    <h4>Časová posloupnost mechanických komplikací AIM</h4>
    <p>Arytmie (VF/VT) dominují v prvních hodinách; ruptury volné stěny, septa nebo papilárního svalu typicky hrozí mezi <strong>3. a 7. dnem</strong> v důsledku nekrózy a makrofágové resorpce před zformováním pevné jizvy.</p>
  `,
  ekgDemos: [
    {
      rhythmId: "stemi",
      caption: "Akutní STEMI s elevací ST (Pardeeho vlna)",
      badge: "Emergentní PCI",
      note: "Konvexní elevace úseku ST splývající s vlnou T. V prvních minutách předchází hrotnatá hyperakutní vlna T.",
      heartRate: 94
    },
    {
      rhythmId: "vfib",
      caption: "Komorová fibrilace jako časná komplikace AIM",
      badge: "Nejčastější příčina smrti",
      note: "Hlavní příčina náhlé smrti v prvních hodinách infarktu ještě před příjezdem ZZS.",
      heartRate: 300
    }
  ],
  quiz: [
    {
      question: "Co je nejčastější příčinou náhlé smrti v prvních hodinách akutního infarktu myokardu?",
      options: [
        "Ruptura papilárního svalu s akutní mitrální regurgitací",
        "Chronická perikarditida s kalcifikací",
        "Maligní komorové arytmie, zejména fibrilace komor",
        "Pravostranné srdeční selhání z plicní hypertenze"
      ],
      correct: 2,
      explanations: [
        "Nesprávně. Ruptura papilárního svalu nastává typicky později (3.–7. den).",
        "Nesprávně. Konstriktivní perikarditida je dlouhodobý proces.",
        "Správně! Elektrická nestabilita ischemického myokardu spouští VF/pVT v prvních minutách až hodinách po uzávěru tepny.",
        "Nesprávně. Plicní hypertenze není hlavní příčinou akutní smrti v prvních hodinách AIM."
      ]
    },
    {
      question: "Jak se nazývá typická obloukovitá elevace úseku ST na EKG u akutního transmurálního infarktu myokardu (eponym)?",
      type: "type-in",
      correct: ["Pardeeho vlna", "Pardeeho"],
      explanation: "Pardeeho vlna (konvexní elevace ST splývající s vlnou T) odráží akutní transmurální proud poškození při uzávěru koronární tepny."
    },
    {
      question: "Pacient má akutní STEMI spodní stěny (II, III, aVF) a náhle u něj vznikne sinusová bradykardie a hypotenze. Která tepna je nejpravděpodobněji uzavřena?",
      ekgConfig: { rhythmType: "stemi", heartRate: 52, voltageScaling: 1.0, hasArtifacts: false },
      options: [
        "Pravá koronární tepna (ACD / RCA)",
        "Kmen levé koronární tepny",
        "Větve ramus diagonalis přední stěny",
        "Pouze distální marginální větev bez vztahu k převodu"
      ],
      correct: 0,
      explanations: [
        "Správně! ACD (RCA) zásobuje spodní stěnu i SA/AV uzel u většiny lidí a může postihnout i pravou komoru (výrazný vagový tonus a hypotenze).",
        "Nesprávně. Uzávěr kmene levé koronárky vede k rozsáhlé ischemii přední i laterální stěny a těžkému šoku.",
        "Nesprávně. Diagonální větve zásobují anterolaterální část levé komory.",
        "Nesprávně. Takto malá větev nevysvětluje spodní STEMI s bradykardií."
      ]
    },
    {
      question: "Které mechanické komplikace AIM hrozí nejvíce mezi 3. a 7. dnem po infarktu?",
      options: [
        "Ruptura volné stěny komory, defekt septa nebo papilárního svalu",
        "Izolovaná infekce chlopně a vznik plicního emfyzému",
        "Akutní kalcifikace celé aortální chlopně",
        "Těžká hypertrofie levé síně s dilatací plicnice"
      ],
      correct: 0,
      explanations: [
        "Správně! V tomto okně je nekrotický myokard nejvíc změkčený makrofágy, ale ještě není nahrazen pevnou kolagenní jizvou.",
        "Nesprávně. Nejde o typické mechanické komplikace infarktu.",
        "Nesprávně. Kalcifikace chlopně probíhá roky.",
        "Nesprávně. Tyto změny vznikají chronicky."
      ]
    }
  ]
});

// --- WAVE 2A: PLICNÍ A RESPIRAČNÍ TÉMATA (16 témat) ---
Object.assign(SPECIAL_1_DETAILS["spec-1-3"], {
  additionalInfo: `
    <h4>Spirometrické rozlišení: obstrukce vs. restrikce</h4>
    <ul>
      <li><strong>Obstrukce:</strong> klesá především <strong>FEV₁</strong>, takže poměr <strong>FEV₁/FVC &lt; 0,70</strong> (Tiffeneauův index). Roste RV a FRC (air trapping).</li>
      <li><strong>Restrikce:</strong> klesají <strong>FVC i TLC (&lt; 80 % náležité hodnoty)</strong>; FEV₁ klesá proporcionálně, takže <strong>FEV₁/FVC ≥ 0,70</strong> (normální nebo zvýšený).</li>
    </ul>
    <h4>Zkoušková pastička</h4>
    <p>Pseudorestriktivní obraz (nízké FVC u těžké obstrukce) vzniká při masivním air trappingu. Definitivně je odliší až <strong>bodypletysmografie (TLC)</strong>.</p>
  `,
  quiz: [
    {
      question: "Která spirometrická kombinace nejspolehlivěji svědčí pro čistě obstrukční ventilační poruchu?",
      options: [
        "Normální FEV₁/FVC a snížená TLC",
        "FEV₁/FVC pod 0,70 a zvýšený RV",
        "Zvýšený FEV₁/FVC a snížená FVC",
        "Normální FEV₁ a snížené DLCO"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. Snížená TLC při normálním poměru FEV₁/FVC definuje restrikční poruchu.",
        "Správně! Zpomalený výdech snižuje FEV₁ více než FVC a uzávěr dýchacích cest způsobuje zadržování vzduchu (vyšší RV).",
        "Nesprávně. Vyšší poměr FEV₁/FVC s nízkou FVC je typický pro restrikci.",
        "Nesprávně. Izolovaný pokles DLCO ukazuje spíše na poruchu difuze nebo plicní cévní onemocnění."
      ]
    },
    {
      question: "Které vyšetření jednoznačně potvrdí pravou restrikční poruchu měřením celkové kapacity plic (TLC)?",
      type: "type-in",
      correct: ["bodypletysmografie", "pletysmografie"],
      explanation: "Bodypletysmografie umožňuje změřit i objemy nedostupné běžné spirometrii (RV, FRC, TLC) a odlišit pravou restrikci od těžké obstrukce s air trappingem."
    },
    {
      question: "Proč u restrikčních onemocnění zůstává poměr FEV₁/FVC normální nebo mírně zvýšený?",
      options: [
        "Hladká svalovina průdušek je výrazně relaxovaná",
        "Odpor velkých dýchacích cest klesá pod nulu",
        "FVC i FEV₁ klesají přibližně stejným podílem",
        "Produkce surfaktantu zvyšuje poddajnost alveolů"
      ],
      correct: 2,
      explanations: [
        "Nesprávně. Restrikce není primárně způsobena bronchodilatací.",
        "Nesprávně. Odpor dýchacích cest nemůže být záporný.",
        "Správně! Elasticita plic bývá zachovaná či zvýšená, takže zmenšený objem se vydechne poměrně rychle.",
        "Nesprávně. Deficit surfaktantu poddajnost snižuje."
      ]
    }
  ]
});

Object.assign(SPECIAL_1_DETAILS["spec-1-13"], {
  additionalInfo: `
    <h4>Dělení restrikčních poruch podle lokalizace</h4>
    <ul>
      <li><strong>Intrapulmonální (vnitřní):</strong> plicní fibróza, sarkoidóza, pneumokoniózy, ARDS — typicky snížená poddajnost plic a snížené <strong>DLCO</strong>.</li>
      <li><strong>Extrapulmonální (vnější):</strong> kyfoskolióza, těžká obezita, myasthenia gravis, pleurální výpotek, pneumotorax — <strong>DLCO bývá normální</strong> (parenchym je zdravý).</li>
    </ul>
  `,
  quiz: [
    {
      question: "Který parametr odliší intrapulmonální restrikci (např. fibrózu) od extrapulmonální (např. kyfoskoliózy)?",
      options: [
        "Tiffeneauův index (FEV₁/FVC)",
        "Hladina bikarbonátu v séru",
        "Difuzní kapacita plic (DLCO)",
        "Vrcholová výdechová rychlost"
      ],
      correct: 2,
      explanations: [
        "Nesprávně. Poměr FEV₁/FVC je normální nebo zvýšený u obou typů restrikce.",
        "Nesprávně. Bikarbonát odráží acidobazickou kompenzaci, ne stav parenchymu.",
        "Správně! Zesílení alveolo-kapilární membrány u fibrózy snižuje DLCO, zatímco u kyfoskoliózy je membrána nepoškozená.",
        "Nesprávně. PEF není specifický pro rozlišení typu restrikce."
      ]
    },
    {
      question: "Který z uvedených stavů způsobuje extrapulmonální (mimoplicní) restrikční poruchu?",
      options: [
        "Idiopatická plicní fibróza",
        "Těžká kyfoskolióza hrudníku",
        "Chronická silikóza plic",
        "Alveolární proteinóza"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. Jde o klasickou intrapulmonální intersticiální restrikci.",
        "Správně! Deformita hrudního koše omezuje mechanické rozpínání plic zvenčí.",
        "Nesprávně. Silikóza fibrotizuje samotný plicní parenchym.",
        "Nesprávně. Jde o poruchu uvnitř alveolů."
      ]
    },
    {
      question: "Jak se při restrikční poruce mění hodnota celkové kapacity plic (TLC) — slovně jedním slovem?",
      type: "type-in",
      correct: ["klesá", "snížená", "sníží", "snižuje"],
      explanation: "Restrikční ventilační porucha je definována poklesem TLC pod 80 % náležité hodnoty."
    }
  ]
});

Object.assign(SPECIAL_1_DETAILS["spec-1-16"], {
  additionalInfo: `
    <h4>Extrémy V/Q poměru a reakce na 100 % O₂</h4>
    <ul>
      <li><strong>Zkrat / shunt (V/Q = 0):</strong> perfuze bez ventilace (atelektáza, pneumonie, plicní edém). Hypoxémie je <strong>refrakterní na 100 % O₂</strong>.</li>
      <li><strong>Mrtvý prostor (V/Q → ∞):</strong> ventilace bez perfuze (plicní embolie, emfyzém).</li>
      <li><strong>Nízký V/Q (0 &lt; V/Q &lt; 0,8):</strong> částečná hypoventilace (astma, CHOPN) — hypoxémie se <strong>dobře upravuje podáním O₂</strong>.</li>
    </ul>
  `,
  quiz: [
    {
      question: "Jaký je hlavní důvod, proč hypoxémie při pravolevém plicním zkratu (V/Q = 0) nereaguje na inhalaci 100 % O₂?",
      options: [
        "Hemoglobin v neventilované oblasti ztrácí železo",
        "Krev obtéká neventilované alveoly bez kontaktu s O₂",
        "Vysoký kyslík okamžitě uzavírá plicní kapiláry",
        "Oxid uhličitý blokuje vazebná místa pro kyslík"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. Hemoglobin zůstává funkční, jen se k němu kyslík nedostane.",
        "Správně! Zkratová krev přitéká do levé síně neokysličená a mísí se s okysličenou krví (která už je téměř saturovaná).",
        "Nesprávně. Kyslík naopak působí v plicích vazodilatačně.",
        "Nesprávně. Nejde o kompetitivní blokádu CO₂ na hemu."
      ]
    },
    {
      question: "Který klinický stav je prototypem zvýšeného alveolárního mrtvého prostoru (V/Q → ∞)?",
      type: "type-in",
      correct: ["plicní embolie", "embolie"],
      explanation: "U plicní embolie jsou alveoly nadále ventilovány, ale uzávěr větve plicnice přeruší jejich perfuzi."
    },
    {
      question: "Která část plic má ve vzpřímené poloze fyziologicky nejvyšší poměr V/Q?",
      options: [
        "Hroty plic (apikální oblasti)",
        "Báze plic při bránici",
        "Střední zóna kolem hilu",
        "Subpleurální okraje dolního laloku"
      ],
      correct: 0,
      explanations: [
        "Správně! V hrotech klesá gravitací perfuze výrazněji než ventilace, takže poměr V/Q dosahuje ~3,0.",
        "Nesprávně. Na bázích převažuje perfuze nad ventilací (V/Q ~0,6).",
        "Nesprávně. Ve středu je poměr blízký celkovému průměru ~0,8.",
        "Nesprávně. Tato oblast nemá nejvyšší V/Q."
      ]
    }
  ]
});

Object.assign(SPECIAL_1_DETAILS["spec-1-18"], {
  additionalInfo: `
    <h4>Fickův zákon difuze</h4>
    <p>Rychlost difuze plynu je <strong>přímo úměrná ploše</strong> alveolo-kapilární membrány a tlakovému gradientu a <strong>nepřímo úměrná tloušťce</strong> membrány. CO₂ difunduje ~20× snadněji než O₂, proto se poruchy difuze projeví nejdříve <strong>hypoxémií</strong> (zvláště při zátěži).</p>
    <h4>Alveolo-arteriální diference (A-a gradient)</h4>
    <p>Zvýšený A-a gradient odlišuje plicní příčinu hypoxémie (difuze, V/Q nepoměr, shunt) od čisté extrapulmonální hypoventilace (kde je A-a gradient normální).</p>
  `,
  quiz: [
    {
      question: "Proč se porucha difuze přes alveolo-kapilární membránu zpočátku projevuje hypoxémií bez hyperkapnie?",
      options: [
        "Ledviny vylučují veškerý CO₂ do moči",
        "CO₂ difunduje přibližně dvacetkrát rychleji než O₂",
        "O₂ má menší molekulovou hmotnost než CO₂",
        "Plicní cirkulace při zátěži zpomaluje průtok krve"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. Hlavní vylučování CO₂ zajišťují plíce.",
        "Správně! Vysoká rozpustnost CO₂ v membráně kompenzuje její zesílení a navíc pomáhá kompenzační hyperventilace.",
        "Nesprávně. Rozhodující je rozpustnost v tkáni, ne jen molekulová hmotnost.",
        "Nesprávně. Při zátěži se průtok krve zrychluje a zkracuje čas pro oxygenaci."
      ]
    },
    {
      question: "U které příčiny hypoxémie zůstává alveolo-arteriální (A-a) gradient fyziologický (nezvýšený)?",
      options: [
        "Plicní fibróza s poruchou difuze",
        "Rozsáhlý pravolevý plicní zkrat",
        "Čistá centrální hypoventilace",
        "Těžká pneumonie s konsolidací"
      ],
      correct: 2,
      explanations: [
        "Nesprávně. Zesílená membrána A-a gradient zvětšuje.",
        "Nesprávně. Shunt výrazně zvyšuje A-a gradient.",
        "Správně! Při útlumu dechového centra je samotná výměna plynů v alveolech neporušená.",
        "Nesprávně. Pneumonie vytváří lokální shunt a zvyšuje A-a gradient."
      ]
    },
    {
      question: "Jaký plyn se v malé koncentraci používá k vyšetření difuzní kapacity plic (DLCO) — vzorec nebo název?",
      type: "type-in",
      correct: ["CO", "oxid uhelnatý"],
      explanation: "Oxid uhelnatý (CO) se velmi silně váže na hemoglobin, takže jeho přestup je limitován samotnou difuzí přes membránu."
    }
  ]
});

Object.assign(SPECIAL_1_DETAILS["spec-1-19"], {
  additionalInfo: `
    <h4>Euler-Liljestrandův reflex (hypoxická plicní vazokonstrikce)</h4>
    <p>Na rozdíl od systémového oběhu reagují plicní arterioly na lokální hypoxii <strong>vazokonstrikcí</strong>. Lokálně to optimalizuje V/Q poměr, ale při globální hypoxii (např. CHOPN) vede k difuznímu zvýšení plicní cévní rezistence a vzniku plicní hypertenze.</p>
    <h4>Definice plicní hypertenze (ESC/ERS)</h4>
    <p>Střední tlak v plicnici <strong>mPAP &gt; 20 mmHg</strong> v klidu při pravostranné katetrizaci. Rozlišení: prekapilární (PAWP ≤ 15 mmHg) vs. postkapilární (PAWP &gt; 15 mmHg).</p>
  `,
  ekgDemos: [
    {
      rhythmId: "rbbb",
      caption: "Blokáda pravého raménka u přetížení PK",
      badge: "Plicní hypertenze / PE",
      note: "Akutní či chronické zvýšení afterloadu pravé komory může vyvolat neúplnou/úplnou RBBB, osu doprava a obraz S1Q3T3.",
      heartRate: 102
    }
  ],
  quiz: [
    {
      question: "Jak reagují plicní arterioly na lokální alveolární hypoxii na rozdíl od cév systémového oběhu?",
      options: [
        "Prudkou vazodilatací pro přívod krve",
        "Vazokonstrikcí (Euler-Liljestrandův reflex)",
        "Zástavou produkce surfaktantu v okolí",
        "Zvýšenou propustností pro albumin"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. Vazodilatace nastává v systémových cévách, ne v plicním řečišti.",
        "Správně! Hypoxická vazokonstrikce přesměruje krev z nevětraných alveolů do lépe ventilovaných oblastí.",
        "Nesprávně. Nejde o primární mechanismus regulace surfaktantu.",
        "Nesprávně. Přesun albuminu není součástí reflexní regulace odporu."
      ]
    },
    {
      question: "Jaká hodnota středního tlaku v plicnici (mPAP) definuje podle současných ESC/ERS doporučení plicní hypertenzi?",
      options: [
        "Nad 10 mmHg",
        "Nad 20 mmHg",
        "Nad 35 mmHg",
        "Nad 50 mmHg"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. 10–14 mmHg je normální hodnota mPAP.",
        "Správně! Hranice byla v novějších ESC/ERS doporučeních snížena z původních 25 na > 20 mmHg.",
        "Nesprávně. To už odpovídá výraznější plicní hypertenzi.",
        "Nesprávně. Taková hodnota značí těžkou plicní hypertenzi."
      ]
    },
    {
      question: "Jak se jmenuje reflexní plicní vazokonstrikce při alveolární hypoxii (eponymní dvojice)?",
      type: "type-in",
      correct: ["Euler-Liljestrandův", "Euler-Liljestrand", "Eulerův-Liljestrandův"],
      explanation: "Euler-Liljestrandův reflex chrání před plicním zkratem přesměrováním krve k ventilovaným alveolům."
    }
  ]
});

Object.assign(SPECIAL_1_DETAILS["spec-1-22"], {
  additionalInfo: `
    <h4>Tenzní pneumotorax – život ohrožující stav</h4>
    <p>Ventilový mechanismus vpouští vzduch do pleurální dutiny při nádechu, ale brání jeho úniku při výdechu. Rychle stoupající nitrohrudní tlak <strong>stlačuje duté žíly a přesouvá mediastinum na zdravou stranu</strong> → akutní <strong>obstrukční šok</strong>.</p>
    <h4>Fluidothorax: Lightova kritéria (exsudát vs. transsudát)</h4>
    <p>Exsudát splňuje alespoň jedno z kritérií: protein výpotek/sérum &gt; 0,5; LDH výpotek/sérum &gt; 0,6; nebo LDH výpotku &gt; 2/3 horní hranice normy v séru.</p>
  `,
  ekgDemos: [
    {
      rhythmId: "pea",
      caption: "PEA při tenzním pneumotoraxu",
      badge: "4T – reverzibilní příčina",
      note: "Těžký tenzní PNO brání žilnímu návratu do srdce — monitor ukazuje elektrickou aktivitu bez hmatného pulzu.",
      heartRate: 118
    }
  ],
  quiz: [
    {
      question: "Jaký typ šoku bezprostředně vyvolává tenzní pneumotorax?",
      options: [
        "Distribuční (vazoplegický) šok",
        "Obstrukční šok",
        "Kardiogenní šok z ischemie",
        "Hypovolemický šok ze ztráty plazmy"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. Vazoplegie dominuje u septického či anafylaktického šoku.",
        "Správně! Vysoký pleurální tlak stlačuje duté žíly a srdce, čímž mechanicky blokuje žilní návrat a plnění.",
        "Nesprávně. Myokard samotný nebývá primárně ischemický.",
        "Nesprávně. Celkový intravaskulární objem neklesá."
      ]
    },
    {
      question: "Na kterou stranu se u tenzního pneumotoraxu přesouvá trachea a mediastinum?",
      type: "type-in",
      correct: ["zdravou", "na zdravou", "kontralaterální", "protilehlou"],
      explanation: "Přetlak v postižené pleurální dutině odtlačuje srdce, velké cévy i tracheu směrem ke zdravé (protilehlé) straně."
    },
    {
      question: "Který z těchto parametrů v Lightových kritériích svědčí pro exsudát (zánětlivý/nádorový výpotek)?",
      options: [
        "Poměr proteinů výpotek/sérum pod 0,3",
        "Poměr LDH výpotek/sérum nad 0,6",
        "Čirý vzhled bez přítomnosti leukocytů",
        "Nízká hustota tekutiny pod 1012"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. Nízký poměr proteinů svědčí pro transsudát (např. při srdečním selhání).",
        "Správně! Zvýšená LDH a bílkoviny vznikají v důsledku poškození buněk a zvýšené permeability kapilár.",
        "Nesprávně. Transsudát bývá čirý a chudý na buňky.",
        "Nesprávně. Nízká specifická hmotnost patří k transsudátu."
      ]
    }
  ]
});

Object.assign(SPECIAL_1_DETAILS["spec-1-23"], {
  additionalInfo: `
    <h4>Fáze klasické lobární pneumonie</h4>
    <p>1. <strong>Překrvení (kongesce)</strong> → 2. <strong>Červená hepatizace</strong> (fibrin, erytrocyty, neutrofily) → 3. <strong>Šedá hepatizace</strong> (rozpad erytrocytů, hojné neutrofily) → 4. <strong>Rezoluce</strong> (enzymatická lýza a resorpce exsudátu makrofágy).</p>
    <h4>Patofyziologie hypoxémie</h4>
    <p>Alveoly vyplněné zánětlivým exsudátem nejsou ventilovány, ale zůstávají perfundovány → vzniká lokální <strong>pravolevý plicní zkrat (V/Q = 0)</strong>.</p>
  `,
  quiz: [
    {
      question: "Jaký patofyziologický mechanismus primárně způsobuje hypoxémii při rozsáhlé lobární pneumonii?",
      options: [
        "Lokální pravolevý zkrat v konsolidovaném laloku",
        "Zúžení průdušnice při nádechu",
        "Zvýšený mrtvý prostor bez alveolární ventilace",
        "Útlum dechového centra v prodloužené míše"
      ],
      correct: 0,
      explanations: [
        "Správně! Exsudát brání vstupu vzduchu do stále perfundovaných alveolů (V/Q = 0).",
        "Nesprávně. Pneumonie nezužuje primárně tracheu.",
        "Nesprávně. Mrtvý prostor vzniká při poruše perfuze (např. embolie).",
        "Nesprávně. Pacient naopak obvykle hyperventiluje."
      ]
    },
    {
      question: "Jaký je rozdíl v hlavním mikrobiologickém nálezu mezi typickou a atypickou pneumonií?",
      options: [
        "Typická je vždy virová bez exsudátu",
        "Atypickou vyvolávají výhradně parazité",
        "Atypická postihuje spíše intersticium (např. Mycoplasma)",
        "Typická nezpůsobuje horečku ani leukocytózu"
      ],
      correct: 2,
      explanations: [
        "Nesprávně. Typickou lobární pneumonii působí hlavně bakterie (Streptococcus pneumoniae).",
        "Nesprávně. Atypické pneumonie působí hlavně intracelulární bakterie (Mycoplasma, Chlamydophila, Legionella) nebo viry.",
        "Správně! Atypické patogeny vyvolávají hlavně intersticiální zánět s minimálním poslechovým nálezem a suchým kašlem.",
        "Nesprávně. Typická pneumonie mívá vysokou horečku a leukocytózu."
      ]
    },
    {
      question: "Jak se označuje proces vyplnění alveolů tekutinou a zánětlivým exsudátem, typický pro obraz pneumonie na RTG?",
      type: "type-in",
      correct: ["konsolidace", "hepatizace"],
      explanation: "Konsolidace (alveolární výplň exsudátem) způsobuje na RTG homogenní zastínění a poslechově trubicové dýchání."
    }
  ]
});

Object.assign(SPECIAL_1_DETAILS["spec-1-24"], {
  additionalInfo: `
    <h4>Kardiogenní vs. nekardiogenní plicní edém (Starlingova rovnice)</h4>
    <ul>
      <li><strong>Kardiogenní (hydrostatický):</strong> roste hydrostatický tlak v plicních kapilárách (typicky PCWP &gt; 18 mmHg u selhání LK nebo mitrální stenózy).</li>
      <li><strong>Nekardiogenní (permeabilní):</strong> poškození alveolo-kapilární membrány zvyšuje její propustnost pro proteiny i při normálním PCWP (např. ARDS, sepse, inhalace toxických plynů).</li>
    </ul>
  `,
  quiz: [
    {
      question: "Který parametr Starlingovy rovnice je primárně zvýšen u kardiogenního plicního edému?",
      options: [
        "Onkotický tlak v plicních kapilárách",
        "Hydrostatický tlak v plicních kapilárách",
        "Intersticiální lymfatická drenáž",
        "Obsah surfaktantu na povrchu alveolů"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. Pokles onkotického tlaku podporuje edém, ale hlavní příčinou kardiogenního edému je přetlak.",
        "Správně! Selhávající levá komora zvyšuje zpětný tlak v plicních žilách a kapilárách (PCWP > 18 mmHg).",
        "Nesprávně. Lymfatická drenáž edému brání, při přetížení však nestačí.",
        "Nesprávně. Surfaktant se při edému ředí, ale není primární příčinou kardiogenního úniku tekutin."
      ]
    },
    {
      question: "Co nejlépe odlišuje nekardiogenní plicní edém (ARDS) od kardiogenního při měření tlaku v zaklínění?",
      options: [
        "Normální tlak v zaklínění (PCWP ≤ 18 mmHg)",
        "Výrazně vyšší PCWP nad 30 mmHg",
        "Absence jakéhokoli poklesu SpO₂",
        "Normální nález na RTG snímku hrudníku"
      ],
      correct: 0,
      explanations: [
        "Správně! U nekardiogenního edému je hlavním problémem poškozená membrána, nikoli vysoký hydrostatický tlak.",
        "Nesprávně. Vysoký PCWP definuje kardiogenní etiologii.",
        "Nesprávně. Oba typy plicního edému způsobují závažnou hypoxémii.",
        "Nesprávně. Na RTG bývají difuzní bilaterální infiltráty."
      ]
    },
    {
      question: "Jak se jmenuje rovnice popisující rovnováhu hydrostatického a onkotického tlaku mezi kapilárou a intersticiem?",
      type: "type-in",
      correct: ["Starlingova", "Starlingova rovnice", "Starlingův zákon"],
      explanation: "Starlingova rovnice vysvětluje přesun tekutin přes kapilární stěnu při vzniku otoků včetně plicního edému."
    }
  ]
});

Object.assign(SPECIAL_1_DETAILS["spec-1-26"], {
  additionalInfo: `
    <h4>Dva hlavní mechanismy bronchiální obstrukce</h4>
    <ul>
      <li><strong>Intraluminální / stěnový (astma, chronická bronchitida):</strong> bronchospasmus hladké svaloviny, edém sliznice, hypertrofie žlázek a vazký hlen.</li>
      <li><strong>Extramurální ztráta opory (emfyzém):</strong> destrukce elastických vláken vede k předčasnému <strong>exspiračnímu kolapsu</strong> malých dýchacích cest (dynamická komprese).</li>
    </ul>
    <p>Prodloužené exspirium a pískoty jsou typickým poslechovým korelátem obstrukce.</p>
  `,
  quiz: [
    {
      question: "Proč se obstrukce dýchacích cest projevuje zejména při výdechu (exspiriu)?",
      options: [
        "V inspiriu jsou průdušky úplně uzavřeny",
        "Při nádechu se snižuje aktivita srdce",
        "Pozitivní nitrohrudní tlak při výdechu stlačuje průdušky",
        "Surfaktant brání průtoku vzduchu pouze při výdechu"
      ],
      correct: 2,
      explanations: [
        "Nesprávně. Při nádechu tah okolního parenchymu průdušky naopak rozšiřuje.",
        "Nesprávně. To není příčinou dynamické obstrukce.",
        "Správně! Zvláště při úsilném výdechu a ztrátě elastické opory (emfyzém) stoupá okolní tlak a způsobí kolaps dýchacích cest.",
        "Nesprávně. Surfaktant stabilizuje alveoly, není brzdou výdechu."
      ]
    },
    {
      question: "Jaký tvar má výdechová část křivky průtok–objem u intratorakální obstrukční poruchy?",
      type: "type-in",
      correct: ["konkávní", "vykrojená", "prohnutá"],
      explanation: "Typický konkávní (vykrojený) pokles výdechové křivky průtok–objem odráží zpomalení proudění vzduchu v malých dýchacích cestách."
    },
    {
      question: "Který parametr se u těžké obstrukce s air trappingem typicky zvyšuje?",
      options: [
        "Vitální kapacita (VC)",
        "Reziduální objem (RV)",
        "Maximální minutová ventilace",
        "Tiffeneauův index (FEV₁/FVC)"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. Vitální kapacita bývá snížena na úkor většího RV.",
        "Správně! Vzduch se při nedokonalém výdechu hromadí v plicích, roste RV i FRC.",
        "Nesprávně. MVV je při obstrukci snížená.",
        "Nesprávně. Tiffeneauův index klesá pod 0,70."
      ]
    }
  ]
});

Object.assign(SPECIAL_1_DETAILS["spec-1-27"], {
  additionalInfo: `
    <h4>Klinické znaky obstrukce horních dýchacích cest (HDC)</h4>
    <ul>
      <li><strong>Inspirační stridor:</strong> vysoký pískavý zvuk při nádechu (extratorakální obstrukce — např. edém hrtanu, epiglotitida, cizí těleso).</li>
      <li><strong>Křivka průtok–objem:</strong> oploštění (plateau) inspirační větve u variabilní extratorakální obstrukce; oploštění obou větví u fixované stenózy trachey.</li>
    </ul>
  `,
  quiz: [
    {
      question: "Který poslechový fenomén je typický pro akutní extratorakální obstrukci horních dýchacích cest (např. edém hrtanu)?",
      options: [
        "Tiché chrůpky při bázích plic",
        "Hlasitý inspirační stridor",
        "Výhradně exspirační pískoty",
        "Pleurální třecí šelest"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. Chrůpky ukazují na tekutinu v alveolech (edém, pneumonie).",
        "Správně! Při nádechu podtlak přitahuje stěny mimoplicní části HDC k sobě a zužuje průsvit.",
        "Nesprávně. Exspirační pískoty svědčí pro obstrukci dolních dýchacích cest.",
        "Nesprávně. Třecí šelest je známkou zánětu pleury."
      ]
    },
    {
      question: "Jak se při variabilní extratorakální obstrukci mění inspirační větev křivky průtok–objem?",
      options: [
        "Stává se nápadně špičatou",
        "Je výrazně oploštěná (plateau)",
        "Zcela kopíruje fyziologický tvar",
        "Ukazuje dvojnásobný průtok"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. Špičatý průběh vzniká u neomezeného nádechu.",
        "Správně! Podtlak při nádechu dynamicky omezuje průchod vzduchu zúženým místem a vytváří ploché plateau.",
        "Nesprávně. Tvar křivky je typicky deformován.",
        "Nesprávně. Průtok je omezen, ne zdvojnásoben."
      ]
    },
    {
      question: "Jak se nazývá hrubý vysoký zvuk vznikající při zúžení hrtanu nebo trachey?",
      type: "type-in",
      correct: ["stridor"],
      explanation: "Stridor je typickým varovným příznakem obstrukce horních dýchacích cest a vyžaduje rychlé zhodnocení průchodnosti."
    }
  ]
});

Object.assign(SPECIAL_1_DETAILS["spec-1-33"], {
  additionalInfo: `
    <h4>Cystická fibróza (CF) – genetická podstata</h4>
    <p>Autozomálně recesivní mutace v genu <strong>CFTR</strong> (chloridový kanál na chromozomu 7, nejčastěji <strong>ΔF508</strong>). Porucha transportu Cl⁻ a druhotná resorpce Na⁺ a vody vedou k produkci <strong>extrémně vazkého hlenu</strong> v dýchacích cestách, pankreatu (exokrinní insuficience) a žlučovodech. Diagnosticky je zvýšená koncentrace chloridů v potu (&gt; 60 mmol/l).</p>
  `,
  quiz: [
    {
      question: "Který iontový kanál je primárně poškozen u cystické fibrózy?",
      type: "type-in",
      correct: ["CFTR", "chloridový kanál", "chloridový"],
      explanation: "Mutace genu CFTR narušuje chloridový kanál, což zahušťuje sekrety exokrinních žláz (plíce, pankreas, potní žlázy)."
    },
    {
      question: "Proč u cystické fibrózy dochází k opakovaným těžkým bakteriálním infekcím dýchacích cest (např. Pseudomonas)?",
      options: [
        "Úplně chybí produkce protilátek IgG",
        "Vazký dehydratovaný hlen blokuje mukociliární clearance",
        "Plicní tepny se uzavírají mikrotromby",
        "Hladká svalovina průdušek je atrofická"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. Protilátková imunita je zachována.",
        "Správně! Zahuštěný hlen brání pohybu řasinek a vytváří ideální prostředí pro chronickou kolonizaci a vznik bronchiektázií.",
        "Nesprávně. Primární problém není trombóza plicních tepen.",
        "Nesprávně. Atrofie hladké svaloviny není příčinou kolonizace."
      ]
    },
    {
      question: "Jaký je hlavní nález při klasickém potním testu u pacienta s cystickou fibrózou?",
      options: [
        "Výrazně snížená koncentrace sodíku pod 10 mmol/l",
        "Zvýšená koncentrace chloridů nad 60 mmol/l",
        "Přítomnost glukózy nad 15 mmol/l",
        "Nulová hladina všech elektrolytů"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. V potních žlázách selhává zpětná resorpce NaCl, takže sodík i chloridy v potu stoupají.",
        "Správně! Porucha CFTR v potních kanálcích znemožňuje vstřebávání chloridů, proto je pot typicky výrazně slaný.",
        "Nesprávně. Glukóza v potu není diagnostickým kritériem CF.",
        "Nesprávně. Elektrolyty jsou v potu naopak zvýšené."
      ]
    }
  ]
});

Object.assign(SPECIAL_1_DETAILS["spec-1-35"], {
  additionalInfo: `
    <h4>Dva typy chronického respiračního selhání</h4>
    <ul>
      <li><strong>Typ I (hypoxemické / parciální):</strong> PaO₂ &lt; 8,0 kPa, normální nebo snížený PaCO₂.</li>
      <li><strong>Typ II (hyperkapnické / globální):</strong> PaO₂ &lt; 8,0 kPa <strong>a současně PaCO₂ &gt; 6,0–6,7 kPa</strong> (chronická alveolární hypoventilace).</li>
    </ul>
    <p>Chronická hyperkapnie vede k <strong>renální kompenzaci</strong> (retence HCO₃⁻) a chronické hypoxémie k <strong>sekundární polyglobulii</strong> (EPO) a plicní hypertenzi (cor pulmonale).</p>
  `,
  quiz: [
    {
      question: "Jaká změna v krevních plynech a ABR je typická pro plně kompenzované chronické respirační selhání typu II?",
      options: [
        "Nízký PaCO₂ a nízký HCO₃⁻",
        "Vysoký PaCO₂ a zvýšený HCO₃⁻",
        "Normální PaCO₂ a vysoký laktát",
        "Nízký PaO₂ a pH hluboko pod 7,1"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. To odpovídá spíše chronické respirační alkalóze.",
        "Správně! Ledviny postupně zadržují bikarbonáty, aby udržely pH krve blízko normy i přes trvale vysoký PaCO₂.",
        "Nesprávně. To neodpovídá globálnímu respiračnímu selhání.",
        "Nesprávně. Při chronické kompenzaci není pH tak hluboce snížené."
      ]
    },
    {
      question: "Který hormon stimuluje kostní dřeň ke vzniku sekundární polyglobulie při chronické hypoxémii?",
      type: "type-in",
      correct: ["erytropoetin", "EPO"],
      explanation: "Hypoxie v peritubulárních buňkách ledvin aktivuje HIF a zvyšuje sekreci erytropoetinu (EPO)."
    },
    {
      question: "Proč může nekontrolovaná aplikace vysokého průtoku O₂ u těžké CHOPN s chronickou hyperkapnií zhoršit acidózu?",
      options: [
        "Kyslík okamžitě rozpouští krevní sraženiny v plicích",
        "Snižuje hypoxický dechový podnět a zhoršuje V/Q nepoměr",
        "Způsobuje prudkou aktivaci inzulínu a hypoglykémii",
        "Zastavuje vylučování bikarbonátů v ledvinách"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. Kyslík nemá trombolytický účinek.",
        "Správně! Zrušení hypoxické vazokonstrikce zvýší fyziologický mrtvý prostor a spolu s Haldaneovým efektem i poklesem ventilačního pohonu prohloubí retenci CO₂.",
        "Nesprávně. Nemá tento metabolický účinek.",
        "Nesprávně. Renální kompenzace se nemění během několika minut."
      ]
    }
  ]
});

Object.assign(SPECIAL_1_DETAILS["spec-1-36"], {
  additionalInfo: `
    <h4>Klíčové rozdíly: Astma bronchiale vs. CHOPN</h4>
    <ul>
      <li><strong>Astma:</strong> eosinofilní zánět (Th2, IL-4/5/13), <strong>reverzibilní</strong> obstrukce (po salbutamolu FEV₁ stoupne ≥ 12 % a ≥ 200 ml), DLCO normální.</li>
      <li><strong>CHOPN:</strong> neutrofilní/makrofágový zánět (kouření), <strong>málo reverzibilní</strong> či fixovaná obstrukce, při emfyzému výrazně klesá <strong>DLCO</strong>.</li>
    </ul>
    <h4>Emfyzém: nerovnováha proteáz</h4>
    <p>Zásadní roli hraje nadbytek elastáz (z neutrofilů a makrofágů) nebo deficit <strong>α₁-antitrypsinu</strong> (panacinární emfyzém dolních laloků u mladých nekuřáků).</p>
  `,
  quiz: [
    {
      question: "Jaký výsledek bronchodilatačního testu (po inhalaci salbutamolu) podporuje diagnózu bronchiálního astmatu oproti CHOPN?",
      options: [
        "Pokles FEV₁ o více než 15 %",
        "Vzestup FEV₁ nejméně o 12 % a 200 ml",
        "Nulová změna všech objemů",
        "Výrazný pokles DLCO pod 50 %"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. Pokles po bronchodilatanciu není pozitivní test reverzibility.",
        "Správně! Významná reverzibilita bronchospasmu je klasickým rozlišovacím znakem astmatu.",
        "Nesprávně. Fixovaná obstrukce bez odpovědi svědčí spíše pro CHOPN.",
        "Nesprávně. Nízké DLCO je znakem emfyzému, nikoli nekomplikovaného astmatu."
      ]
    },
    {
      question: "Deficit kterého inhibitoru proteáz predisponuje mladé jedince ke vzniku panacinárního plicního emfyzému?",
      type: "type-in",
      correct: ["alfa-1-antitrypsin", "α1-antitrypsin", "AAT", "alfa 1 antitrypsin"],
      explanation: "Deficit α₁-antitrypsinu umožňuje nekontrolovanou aktivitu neutrofilní elastázy, která ničí alveolární septa (i jaterní parenchym)."
    },
    {
      question: "Které zánětlivé buňky a cytokiny typicky dominují u alergického bronchiálního astmatu?",
      options: [
        "Eozinofily a Th2 lymfocyty",
        "Výhradně plazmatické buňky bez IgE",
        "Osteoklasty a fibroblastické buňky",
        "Neutrofily bez účasti histaminu"
      ],
      correct: 0,
      explanations: [
        "Správně! Th2 imunitní odpověď (IL-4, IL-5, IL-13), eozinofily a IgE na mastocytech řídí typický astmatický zánět.",
        "Nesprávně. IgE má u alergického astmatu ústřední roli.",
        "Nesprávně. Osteoklasty se účastní kostní resorpce.",
        "Nesprávně. Neutrofilní zánět dominuje spíše u CHOPN než u klasického alergického astmatu."
      ]
    }
  ]
});

Object.assign(SPECIAL_1_DETAILS["spec-1-46"], {
  additionalInfo: `
    <h4>Hlavní typy atelektázy</h4>
    <ul>
      <li><strong>Resorpční (obstrukční):</strong> uzávěr bronchu (hlenová zátka, nádor, cizí těleso) → vzduch se vstřebá → kolaps úseku, <strong>mediastinum se táhne NA postiženou stranu</strong>.</li>
      <li><strong>Kompresní (pasivní):</strong> útlak plíce zvenčí (fluidothorax, pneumotorax, tumor) → <strong>mediastinum se odtlačuje na zdravou stranu</strong>.</li>
      <li><strong>Adhezivní:</strong> ztráta surfaktantu (ARDS, novorozenecký RDS).</li>
    </ul>
  `,
  quiz: [
    {
      question: "Na kterou stranu se při rozsáhlé resorpční atelektáze jednoho plicního laloku přesouvá mediastinum?",
      type: "type-in",
      correct: ["postiženou", "na postiženou", "ipsilaterální", "nemocnou"],
      explanation: "Ztráta objemu v kolabované plíci vytváří podtlak, který přitahuje mediastinum i bránici směrem k postižené straně."
    },
    {
      question: "Která z těchto příčin vede k adhezivní atelektáze?",
      options: [
        "Uzávěr hlavního bronchu aspirací oříšku",
        "Rozsáhlý fluidothorax v pleurální dutině",
        "Nedostatek plicního surfaktantu",
        "Vazivová jizva po proběhlé tuberkulóze"
      ],
      correct: 2,
      explanations: [
        "Nesprávně. Cizí těleso působí resorpční (obstrukční) atelektázu.",
        "Nesprávně. Výpotek působí kompresní atelektázu.",
        "Správně! Bez surfaktantu prudce stoupá povrchové napětí a alveoly kolabují (typicky u novorozeneckého RDS nebo ARDS).",
        "Nesprávně. Jizva způsobuje kontrakční (jizevnatou) atelektázu."
      ]
    },
    {
      question: "Jaký vliv má akutní atelektáza větší části plíce na poměr V/Q?",
      options: [
        "Vytváří ideální rovnováhu 1,0",
        "Vytváří oblast zkratu (V/Q = 0)",
        "Zvyšuje pouze alveolární mrtvý prostor",
        "Zabraňuje jakékoli perfuzi zdravé plíce"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. Kolabovaný úsek není ventilován.",
        "Správně! Neventilované alveoly jsou zpočátku dále perfundovány, dokud nenastoupí hypoxická vazokonstrikce.",
        "Nesprávně. Mrtvý prostor nastává při přerušení perfuze.",
        "Nesprávně. Krev se naopak postupně přesměrovává do zdravé plíce."
      ]
    }
  ]
});

Object.assign(SPECIAL_1_DETAILS["spec-1-47"], {
  additionalInfo: `
    <h4>Berlínská kritéria ARDS</h4>
    <ul>
      <li>Akutní začátek do <strong>1 týdne</strong> od známého inzultu (sepse, aspirace, trauma, těžká pankreatitida).</li>
      <li>Oboustranné plicní infiltráty na RTG/CT nevysvětlené výpotkem ani atelektázou.</li>
      <li><strong>Nevyplývá ze srdečního selhání</strong> ani z objemového přetížení.</li>
      <li>Porucha oxygenace při PEEP ≥ 5 cm H₂O: lehký PaO₂/FiO₂ 200–300, střední 100–200, těžký ≤ 100 mmHg.</li>
    </ul>
  `,
  quiz: [
    {
      question: "Co je celkově nejčastější spouštěcí příčinou (rizikovým faktorem) ARDS?",
      type: "type-in",
      correct: ["sepse", "septický šok"],
      explanation: "Těžká sepse vyvolává systémovou zánětlivou bouři, která poškozuje endotel plicních kapilár i alveolární epitel."
    },
    {
      question: "Který histologický obraz je pro časnou (exsudativní) fázi ARDS charakteristický?",
      options: [
        "Difuzní alveolární poškození s hyalinními membránami",
        "Izolovaná hypertrofie hladkého svalu bronchů",
        "Rozsáhlá kalcifikace viscerální pleury",
        "Kaseózní granulomy s obrovskými buňkami"
      ],
      correct: 0,
      explanations: [
        "Správně! Únik proteinů a fibrinu do alveolů spolu s nekrotickými pneumocyty vytváří hyalinní membrány a masivně zhoršuje difuzi.",
        "Nesprávně. To je znak bronchiálního astmatu.",
        "Nesprávně. Kalcifikace pleury vzniká chronicky (např. azbestóza, starý empyém).",
        "Nesprávně. To je znak tuberkulózy."
      ]
    },
    {
      question: "Jaký hlavní poměr se v Berlínských kritériích používá k určení závažnosti ARDS?",
      options: [
        "FEV₁ / FVC",
        "PaO₂ / FiO₂",
        "Na⁺ / K⁺ v séru",
        "Bilirubin / albumin"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. To je Tiffeneauův index pro spirometrii.",
        "Správně! Horovitzův index (PaO₂/FiO₂) vyjadřuje tíži poruchy oxygenace ve vztahu k frakci vdechovaného kyslíku.",
        "Nesprávně. Elektrolyty neurčují tíži ARDS.",
        "Nesprávně. Tyto parametry hodnotí funkci jater."
      ]
    }
  ]
});

Object.assign(SPECIAL_1_DETAILS["spec-1-48"], {
  additionalInfo: `
    <h4>Dělení akutního respiračního selhání (ARF)</h4>
    <ul>
      <li><strong>Typ I (hypoxemické):</strong> PaO₂ &lt; 8,0 kPa při normálním nebo nízkém PaCO₂ (ARDS, pneumonie, edém plic, PE).</li>
      <li><strong>Typ II (hyperkapnické / ventilační):</strong> PaCO₂ &gt; 6,7 kPa při selhání dechové pumpy (útlum CNS předávkováním opioidy, myasthenia, těžká exacerbace CHOPN).</li>
    </ul>
    <p>U <strong>akutní</strong> hyperkapnie nestihnou ledviny kompenzovat → vyvíjí se <strong>nekompenzovaná respirační acidóza</strong> s prudkým poklesem pH.</p>
  `,
  quiz: [
    {
      question: "Jaký nález v acidobazické rovnováze provází akutní intoxikaci opioidy s útlumem dechového centra?",
      options: [
        "Nízký PaCO₂ a pH nad 7,50",
        "Vysoký PaCO₂ a nízké pH (akutní respirační acidóza)",
        "Normální PaCO₂ a vysoký bikarbonát",
        "Výrazný pokles laktátu s alkalózou"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. To je respirační alkalóza z hyperventilace.",
        "Správně! Ledviny nestihnou během minut/hodin zvýšit HCO₃⁻, takže vzestup PaCO₂ rychle snižuje pH.",
        "Nesprávně. Vysoký HCO₃⁻ značí chronickou kompenzaci.",
        "Nesprávně. Hypoxie při útlumu dýchání laktát nesnižuje."
      ]
    },
    {
      question: "Který typ akutního respiračního selhání je definován jako hypoxémie bez hyperkapnie?",
      type: "type-in",
      correct: ["typ I", "I", "hypoxemické", "parciální", "typ 1"],
      explanation: "ARF typu I (hypoxemické / parciální) vyjadřuje poruchu oxygenace (V/Q nepoměr, shunt, difuze) při zachované ventilaci."
    },
    {
      question: "Proč u akutní exacerbace těžkého astmatického záchvatu představuje náhlá „normalizace“ nebo vzestup PaCO₂ varovný znak?",
      options: [
        "Znamená rychlé uzdravení bronchospasmu",
        "Ukazuje na vyčerpání dechových svalů a selhávání ventilace",
        "Je přímým důsledkem zvýšené diurézy",
        "Potvrzuje fyziologickou spánkovou fázi pacienta"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. Pacient v těžkém záchvatu by měl mít PaCO₂ snížený z hyperventilace.",
        "Správně! Vzestup PaCO₂ při dušnosti signalizuje únavu dýchacích svalů a hrozící zástavu dýchání.",
        "Nesprávně. Diuréza takto nezvyšuje PaCO₂.",
        "Nesprávně. Jde o kritickou známku respirační únavy."
      ]
    }
  ]
});

// --- WAVE 2B: CÉVNÍ, HYPERTENZE, HYPOTENZE A PORTÁLNÍ HYPERTENZE (5 témat) ---
Object.assign(SPECIAL_1_DETAILS["spec-1-4"], {
  additionalInfo: `
    <h4>Klasifikace portální hypertenze podle místa blokády</h4>
    <ul>
      <li><strong>Prehepatální:</strong> trombóza v. portae nebo v. lienalis (játra sama bývají normální).</li>
      <li><strong>Intrahepatální (nejčastější):</strong> jaterní cirhóza (sinusoidální blokáda vazivem a ztráta fenestrací), schistosomóza (presinusoidální).</li>
      <li><strong>Posthepatální:</strong> Budd-Chiariho syndrom (trombóza jaterních žil), těžké pravostranné srdeční selhání.</li>
    </ul>
    <h4>Hlavní portokavální anastomózy</h4>
    <p>Jícnové a žaludeční varixy (riziko život ohrožujícího krvácení), rektální pleteně (hemoroidy) a periumbilikální žíly (<em>caput medusae</em>).</p>
  `,
  quiz: [
    {
      question: "Jaký hlavní patofyziologický mechanismus vede ke vzniku ascitu při jaterní cirhóze s portální hypertenzí?",
      options: [
        "Vysoký sinusoidální tlak a hypoalbuminémie",
        "Akutní uzávěr renálních tepen trombem",
        "Nadprodukce aldosteronu z nádoru hypofýzy",
        "Zvýšený onkotický tlak v portálním řečišti"
      ],
      correct: 0,
      explanations: [
        "Správně! Zvýšený hydrostatický tlak v jaterních sinusoidech v kombinaci s poklesem onkotického tlaku (hypoalbuminémie) a aktivací RAAS vytlačuje tekutinu do peritonea.",
        "Nesprávně. Renální tepny nejsou primárně uzavřeny.",
        "Nesprávně. Aldosteron roste sekundárně přes aktivaci RAAS ze splanchnické vazodilatace, nikoli z hypofýzy.",
        "Nesprávně. Onkotický tlak je při cirhóze naopak snížený."
      ]
    },
    {
      question: "Která z následujících příčin patří mezi posthepatální formy portální hypertenze?",
      options: [
        "Alkoholová jaterní cirhóza",
        "Izolovaná trombóza v. portae",
        "Trombóza jaterních žil (Budd-Chiari)",
        "Jaterní postižení u schistosomózy"
      ],
      correct: 2,
      explanations: [
        "Nesprávně. Cirhóza je klasickou intrahepatální (sinusoidální) příčinou.",
        "Nesprávně. Trombóza portální žíly je prehepatální blokáda.",
        "Správně! Budd-Chiariho syndrom blokuje odtok krve za játry (posthepatálně).",
        "Nesprávně. Schistosomóza poškozuje portální řečiště uvnitř jater (presinusoidálně)."
      ]
    },
    {
      question: "Jak se latinsky nazývají rozšířené periumbilikální kolaterály na břišní stěně u portální hypertenze (dvě slova)?",
      type: "type-in",
      correct: ["caput medusae"],
      explanation: "Caput medusae vzniká rekanalizací umbilikální žíly a odvádí přetlakovou krev z v. portae do systémového žilního oběhu."
    }
  ]
});

Object.assign(SPECIAL_1_DETAILS["spec-1-6"], {
  additionalInfo: `
    <h4>Hlavní mechanismy systémové arteriální hypotenze</h4>
    <ul>
      <li><strong>Hypovolemie:</strong> ztráta krve, dehydratace, popáleniny → pokles preloadu a tepového objemu.</li>
      <li><strong>Pokles periferního odporu (vazoplegie):</strong> sepse, anafylaxe, neurogenní šok, ortostatická dysautonomie.</li>
      <li><strong>Pokles srdečního výdeje:</strong> kardiogenní šok, arytmie, tamponáda.</li>
    </ul>
    <p>Baroreceptorový reflex v karotickém sinu a oblouku aorty při poklesu TK okamžitě tlumí parasympatikus a aktivuje <strong>sympatikus</strong> (tachykardie, vazokonstrikce).</p>
  `,
  ekgDemos: [
    {
      rhythmId: "tachykardie",
      caption: "Reflexní sinusová tachykardie u hypotenze",
      badge: "Baroreceptorový reflex",
      note: "Kompenzační zrychlení srdeční frekvence při hypovolémii nebo vazodilataci. Chybí u neurogenního šoku a při betablokádě.",
      heartRate: 118
    },
    {
      rhythmId: "bradykardie",
      caption: "Sinusová bradykardie (vazovagální synkopa)",
      badge: "Vagová převaha",
      note: "U neurokardiogenní (vazovagální) synkopy může náhlý vagový impuls vést k bradykardii i vazodilataci s krátkodobou hypoperfuzí mozku.",
      heartRate: 44
    }
  ],
  quiz: [
    {
      question: "Co znamená klasická definice ortostatické hypotenze při postavení pacienta do 3 minut?",
      options: [
        "Pokles STK ≥ 10 mmHg nebo DTK ≥ 5 mmHg",
        "Pokles STK ≥ 40 mmHg v sedě bez změny",
        "Vzestup DTK ≥ 20 mmHg nad klidovou hodnotu",
        "Pokles STK ≥ 20 mmHg nebo DTK ≥ 10 mmHg"
      ],
      correct: 3,
      explanations: [
        "Nesprávně. Takto mírný pokles je ještě pod diagnostickou hranicí.",
        "Nesprávně. Ortostatická hypotenze se testuje změnou z lehu do stoje.",
        "Nesprávně. Jde o pokles tlaku, nikoli jeho vzestup.",
        "Správně! Pokles ≥ 20/10 mmHg do 3 minut od postavení značí nedostatečnou kompenzaci žilního návratu."
      ]
    },
    {
      question: "Který stav typicky kombinuje systémovou hypotenzi s relativní bradykardií místo očekávané tachykardie?",
      ekgConfig: { rhythmType: "bradykardie", heartRate: 45, voltageScaling: 1.0, hasArtifacts: false },
      options: [
        "Hemoragický šok při ztrátě 2 litrů krve",
        "Těžká dehydratace u akutní gastroenteritidy",
        "Neurogenní šok po míšním poranění nad Th6",
        "Časná fáze septického šoku s horečkou"
      ],
      correct: 2,
      explanations: [
        "Nesprávně. Hemoragický šok vyvolává výraznou kompenzační tachykardii.",
        "Nesprávně. Dehydratace aktivuje baroreceptory a zrychluje tep.",
        "Správně! Přerušení sympatické inervace srdce (Th1–Th4) a cév způsobí vazoplegii spolu s převahou vagu (bradykardie).",
        "Nesprávně. Septický šok typicky provází tachykardie."
      ]
    },
    {
      question: "Které receptory v karotickém sinu a oblouku aorty reagují na náhlý pokles arteriálního tlaku?",
      type: "type-in",
      correct: ["baroreceptory", "presoreceptory"],
      explanation: "Snížené roztažení arteriálních baroreceptorů snižuje inhibici vazomotorického centra a rychle zvyšuje sympatický tonus."
    }
  ]
});

Object.assign(SPECIAL_1_DETAILS["spec-1-12"], {
  additionalInfo: `
    <h4>Nejčastější příčiny sekundární hypertenze</h4>
    <ul>
      <li><strong>Renální parenchymatózní</strong> (chronická onemocnění ledvin) a <strong>renovaskulární</strong> (stenóza a. renalis → aktivace RAAS).</li>
      <li><strong>Endokrinní:</strong> primární hyperaldosteronismus (Connův syndrom — <em>hypokalémie + metabolická alkalóza</em>), feochromocytom, Cushingův syndrom, poruchy štítné žlázy.</li>
      <li><strong>Ostatní:</strong> obstrukční spánková apnoe (OSA), koarktace aorty, léky (NSAID, kortikoidy, HAK).</li>
    </ul>
  `,
  quiz: [
    {
      question: "Která laboratorní kombinace je klasickým vodítkem pro primární hyperaldosteronismus (Connův syndrom)?",
      options: [
        "Hyperkalémie a metabolická acidóza",
        "Hyponatrémie a těžká hypoglykémie",
        "Hyperkalcémie a pokles parathormonu",
        "Hypokalémie a metabolická alkalóza"
      ],
      correct: 3,
      explanations: [
        "Nesprávně. To je obraz deficitu aldosteronu (Addisonova choroba).",
        "Nesprávně. U Connova syndromu nebývá hyponatrémie ani hypoglykémie.",
        "Nesprávně. To odpovídá spíše primární hyperparatyreóze (až na nízký PTH).",
        "Správně! Nadbytek aldosteronu zvyšuje v distálním nefronu resorpci Na⁺ a vylučování K⁺ a H⁺."
      ]
    },
    {
      question: "Jaký hlavní mechanismus zvyšuje krevní tlak u jednostranné stenózy a. renalis?",
      options: [
        "Pokles sekrece kortizolu v kůře nadledvin",
        "Aktivace osy renin–angiotenzin–aldosteron",
        "Útlum sympatického nervového systému",
        "Ztráta sodíku a vody z distálního tubulu"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. Kortizol se při stenóze renální tepny nesnižuje.",
        "Správně! Hypoperfuze juxtaglomerulárního aparátu stimuluje uvolnění reninu → angiotenzin II (vazokonstrikce) a aldosteron (retence Na⁺).",
        "Nesprávně. Sympatikus bývá spíše aktivovaný.",
        "Nesprávně. Dochází naopak k retenci sodíku a vody."
      ]
    },
    {
      question: "Jak se jmenuje nádor dřeně nadledvin produkující záchvatovitě katecholaminy a způsobující paroxysmální hypertenzi?",
      type: "type-in",
      correct: ["feochromocytom"],
      explanation: "Feochromocytom se typicky projevuje triádou: bolest hlavy, palpitace a profuzní pocení při záchvatovitém vzestupu TK."
    }
  ]
});

Object.assign(SPECIAL_1_DETAILS["spec-1-14"], {
  additionalInfo: `
    <h4>Klasifikace krevního tlaku podle ESC 2024</h4>
    <ul>
      <li><strong>Non-elevated BP:</strong> &lt; 120 / &lt; 70 mmHg.</li>
      <li><strong>Elevated BP:</strong> 120–139 / 70–89 mmHg.</li>
      <li><strong>Hypertenze:</strong> ≥ 140 / ≥ 90 mmHg (ordinace).</li>
    </ul>
    <h4>Cílové orgánové poškození (HMOD)</h4>
    <p>Srdce (koncentrická hypertrofie LK, HFpEF, AFib), mozek (CMP, vaskulární demence), ledviny (nefroskleróza, albuminurie), sítnice (hypertenzní retinopatie) a cévy (ateroskleróza, disekce aorty).</p>
  `,
  ekgDemos: [
    {
      rhythmId: "lbbb",
      caption: "Poškození myokardu u chronické hypertenze",
      badge: "HMOD – zatížení LK",
      note: "Dlouhodobá hypertenze vede k hypertrofii levé komory (Sokolow-Lyonův index) a může progredovat až do LBBB či srdečního selhání.",
      heartRate: 76
    }
  ],
  quiz: [
    {
      question: "Jaký tlak v ordinaci definuje podle doporučení ESC 2024 diagnózu arteriální hypertenze?",
      options: [
        "≥ 140 / ≥ 90 mmHg",
        "≥ 120 / ≥ 80 mmHg",
        "≥ 160 / ≥ 100 mmHg",
        "≥ 130 / ≥ 75 mmHg"
      ],
      correct: 0,
      explanations: [
        "Správně! Hranice pro diagnózu hypertenze v ordinaci zůstává ≥ 140/90 mmHg (rozmezí 120–139/70–89 mmHg je v ESC 2024 nově „elevated BP“).",
        "Nesprávně. Tato hodnota spadá do kategorie zvýšeného tlaku (elevated BP).",
        "Nesprávně. To už je hypertenze vyššího stupně.",
        "Nesprávně. Také spadá pod elevated BP."
      ]
    },
    {
      question: "Jaký je hlavní důvod zvýšení rizika aterosklerózy a cévních příhod při dlouhodobé primární hypertenzi?",
      options: [
        "Úplné vymizení LDL cholesterolu z plazmy",
        "Snížená produkce endotelinu a angiotenzinu",
        "Chronická endoteliální dysfunkce a remodeling",
        "Nadměrná elasticita velkých arterií"
      ],
      correct: 2,
      explanations: [
        "Nesprávně. Hypertenze nesnižuje LDL cholesterol.",
        "Nesprávně. U hypertenze je endotelin i RAAS spíše nadměrně aktivní.",
        "Správně! Vysoké mechanické napětí snižuje dostupnost NO, podporuje zánět, tuhost cévní stěny a aterogenezi.",
        "Nesprávně. Tepny se naopak stávají tužšími (ztrácejí elasticitu)."
      ]
    },
    {
      question: "Která plynná molekula produkovaná zdravým endotelem působí silně vazodilatačně a při hypertenzi její dostupnost klesá (zkratka)?",
      type: "type-in",
      correct: ["NO", "oxid dusnatý"],
      explanation: "Oxid dusnatý (NO) uvolňovaný endotelem relaxuje hladkou svalovinu cév a brání agregaci trombocytů."
    }
  ]
});

Object.assign(SPECIAL_1_DETAILS["spec-1-17"], {
  additionalInfo: `
    <h4>Virchowova triáda žilní trombózy</h4>
    <ul>
      <li><strong>Stáza krve</strong> (imobilizace, dlouhý let, žilní insuficience, městnání).</li>
      <li><strong>Poškození endotelu</strong> (trauma, operace, katetrizace, zánět).</li>
      <li><strong>Hyperkoagulace</strong> (trombofilie, malignita, těhotenství, estrogeny).</li>
    </ul>
    <h4>Lymfedém vs. žilní otok</h4>
    <p>Chronický lymfedém je bohatý na bílkoviny, časem vazivově tuhne (přestává být těstovitý) a postihuje i hřbet nohy a prsty (pozitivní <strong>Stemmerovo znamení</strong>).</p>
  `,
  quiz: [
    {
      question: "Který z těchto faktorů NENÍ součástí klasické Virchowovy triády vzniku žilní trombózy?",
      options: [
        "Stáza proudění krve v žílách",
        "Poškození cévního endotelu",
        "Zvýšená srážlivost (hyperkoagulace)",
        "Těžká sideropenická anémie"
      ],
      correct: 3,
      explanations: [
        "Nesprávně. Stáza krve je jedním ze tří pilířů triády.",
        "Nesprávně. Endoteliální léze je součástí triády.",
        "Nesprávně. Hyperkoagulace patří do triády.",
        "Správně! Sideropenická anémie není definující složkou Virchowovy triády."
      ]
    },
    {
      question: "Proč je pokročilý chronický lymfedém tuhý a nezůstává po stlačení prstem tak snadno jamka (non-pitting)?",
      options: [
        "Vzniká výhradně ukládáním kalcia v tepnách",
        "Bílkoviny v intersticiu stimulují chronickou fibrózu",
        "Tlak v hlubokých žílách klesá pod nulu",
        "Chybí jakákoli produkce kolagenu v podkoží"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. Kalcifikace tepen nezpůsobuje lymfedém.",
        "Správně! Hromadění proteinů v lymfě vyvolává chronický zánět a přestavbu podkoží na tuhé vazivo a tuk.",
        "Nesprávně. To není mechanismem tuhého lymfedému.",
        "Nesprávně. Kolagenu se naopak ukládá nadbytek."
      ]
    },
    {
      question: "Jak se jmenuje eponymní triáda popisující tři hlavní příčiny vzniku žilní trombózy?",
      type: "type-in",
      correct: ["Virchowova", "Virchowova triáda"],
      explanation: "Virchowova triáda zahrnuje zpomalení krevního toku (stázu), poškození cévní stěny a hyperkoagulační stav."
    }
  ]
});

// --- WAVE 2D: NEFROLOGIE (5 témat) ---
Object.assign(SPECIAL_1_DETAILS["spec-1-10"], {
  additionalInfo: `
    <h4>Dvě hlavní příčiny akutní tubulární nekrózy (ATN)</h4>
    <ul>
      <li><strong>Ischemická ATN:</strong> prolongovaný šok, sepse, těžká hypotenze (nejcitlivější je proximální tubulus a vzestupné raménko Henleovy kličky).</li>
      <li><strong>Nefrotoxická ATN:</strong> aminoglykosidy, cisplatina, kontrastní látky, myoglobin (rhabdomyolýza), lehké řetězce (myelom).</li>
    </ul>
    <h4>Průběh ATN</h4>
    <p>Iniciální fáze → oligoanurická/udržovací fáze (riziko <strong>hyperkalémie</strong>, acidózy, hyperhydratace) → polyurická (reparační) fáze → zotavení.</p>
  `,
  ekgDemos: [
    {
      rhythmId: "hyperkalemia",
      caption: "Těžká hyperkalémie u oligoanurické ATN",
      badge: "Život ohrožující komplikace",
      note: "Vysoké špičaté vlny T, postupné oploštění P vln, prodlužování PR a rozšiřování QRS až do sinusoidy.",
      heartRate: 58
    }
  ],
  quiz: [
    {
      question: "Který nález v močovém sedimentu je nejtypičtější pro akutní tubulární nekrózu (ATN)?",
      options: [
        "Dysmorfní erytrocyty a erytrocytární válce",
        "Blátivě hnědé granulované válce",
        "Velké množství krystalů kyseliny močové",
        "Čistý sediment bez jakýchkoli elementů"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. Dysmorfní erytrocyty a erytrocytární válce ukazují na glomerulonefritidu.",
        "Správně! Odloupané nekrotické buňky tubulů vytvářejí tzv. muddy brown (blátivě hnědé) granulované válce.",
        "Nesprávně. Krystaly neurčují ATN.",
        "Nesprávně. Prázdný sediment je spíše u prerenální azotémie."
      ]
    },
    {
      question: "Jaká nebezpečná iontová změna hrozí u oligoanurické fáze ATN a projevuje se na monitoru špičatými vlnami T?",
      ekgConfig: { rhythmType: "hyperkalemia", heartRate: 56, voltageScaling: 1.0, hasArtifacts: false },
      options: [
        "Závažná hypokalémie",
        "Těžká hyperkalcémie",
        "Těžká hyperkalémie",
        "Izolovaná hyponatrémie"
      ],
      correct: 2,
      explanations: [
        "Nesprávně. Hypokalémie vlny T oplošťuje a vyvolává vlny U.",
        "Nesprávně. Hyperkalcémie zkracuje QT interval.",
        "Správně! Selhání vylučování draslíku v ledvinách vede k rychlému vzestupu K⁺ v séru a riziku smrtelných arytmií.",
        "Nesprávně. Hyponatrémie nedělá typické hrotnaté vlny T."
      ]
    },
    {
      question: "Který pigment uvolněný ze svalů při rozsáhlém zhmoždění (crush syndromu) přímo poškozuje renální tubuly?",
      type: "type-in",
      correct: ["myoglobin"],
      explanation: "Myoglobinurie při rhabdomyolýze způsobuje tubulární obstrukci válci, přímou toxicitu a renální vazokonstrikci."
    }
  ]
});

Object.assign(SPECIAL_1_DETAILS["spec-1-28"], {
  additionalInfo: `
    <h4>Rychlé srovnání: Nefrotický vs. Nefritický syndrom</h4>
    <ul>
      <li><strong>Nefrotický syndrom:</strong> masivní proteinurie (&gt; 3,5 g/24 h), hypoalbuminémie, těžké otoky, hyperlipidémie a riziko trombóz (ztráta antitrombinu III).</li>
      <li><strong>Nefritický syndrom:</strong> glomerulární hematurie (dysmorfní erytrocyty, válce), hypertenze, mírná až střední proteinurie (&lt; 3,5 g/24 h), oligurie a vzestup kreatininu.</li>
    </ul>
  `,
  quiz: [
    {
      question: "Proč mají pacienti s těžkým nefrotickým syndromem výrazně zvýšené riziko žilní trombózy?",
      options: [
        "Ztrácí močí přirozený inhibitor antitrombin III",
        "Dochází k akutnímu deficitu fibrinogenu",
        "Krevní destičky zcela zanikají v glomerulech",
        "Játra přestávají tvořit všechny koagulační faktory"
      ],
      correct: 0,
      explanations: [
        "Správně! Ztráta antitrombinu III a proteinu S/C spolu s kompenzační jaterní nadprodukcí fibrinogenu vede k hyperkoagulaci.",
        "Nesprávně. Hladina fibrinogenu je naopak zvýšená.",
        "Nesprávně. Trombocytopenie není typickou příčinou trombóz u nefrotického syndromu.",
        "Nesprávně. Játra proteosyntézu při hypoalbuminémii naopak zvyšují."
      ]
    },
    {
      question: "Který nález je určující pro nefrotický syndrom na rozdíl od nefritického?",
      options: [
        "Dysmorfní erytrocyty a erytrocytární válce",
        "Proteinurie nad 3,5 g za 24 hodin",
        "Náhlá arteriální hypertenze nad 180/110",
        "Absence otoků a normální albumin v séru"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. Glomerulární hematurie charakterizuje nefritický syndrom.",
        "Správně! Nefrotická proteinurie (> 3,5 g/den) vede k hypoalbuminémii, otokům a hyperlipidémii.",
        "Nesprávně. Hypertenze s oligurií dominuje u nefritického syndromu.",
        "Nesprávně. Hypoalbuminémie a generalizované otoky jsou pilíři nefrotického syndromu."
      ]
    },
    {
      question: "Jaký krevní protein při ztrátě do moči nejvíce podmiňuje pokles onkotického tlaku a vznik otoků u nefrotického syndromu?",
      type: "type-in",
      correct: ["albumin"],
      explanation: "Albumin tvoří přibližně 70–80 % onkotického tlaku plazmy; jeho masivní únik poškozeným glomerulem způsobuje otoky."
    }
  ]
});

Object.assign(SPECIAL_1_DETAILS["spec-1-34"], {
  additionalInfo: `
    <h4>Hlavní systémové komplikace chronického selhání ledvin (CKD)</h4>
    <ul>
      <li><strong>Anémie:</strong> deficit erytropoetinu (normocytární, normochromní).</li>
      <li><strong>CKD-MBD (minerálová a kostní porucha):</strong> retence fosfátů + pokles kalcitriolu → hypokalcémie → <strong>sekundární hyperparatyreóza</strong> → renální osteodystrofie.</li>
      <li><strong>Kardiovaskulární:</strong> hypertenze, akcelerovaná ateroskleróza, uremická perikarditida, arytmie (hyperkalémie).</li>
      <li><strong>Acidobazická:</strong> metabolická acidóza se zvýšeným anion gapem (porucha vylučování H⁺ a tvorby NH₄⁺).</li>
    </ul>
  `,
  ekgDemos: [
    {
      rhythmId: "hyperkalemia",
      caption: "Hyperkalémie při pokročilém CKD",
      badge: "Renální komplikace",
      note: "Při poklesu GFR klesá schopnost vylučovat draslík; riziko dramaticky zvyšuje současná léčba ACEi/ARB nebo NSAID.",
      heartRate: 54
    }
  ],
  quiz: [
    {
      question: "Proč u pokročilého chronického onemocnění ledvin (CKD) vzniká sekundární hyperparatyreóza?",
      options: [
        "Stoupá hladina kalcitriolu a klesají fosfáty",
        "Hromadí se fosfáty a klesá tvorba kalcitriolu",
        "Příštítná tělíska jsou přímo zničena ureou",
        "Ledviny začnou vylučovat veškerý hořčík a fosfor"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. U CKD dochází přesně k opačné změně.",
        "Správně! Retence fosfátů a nedostatek aktivního vitaminu D (kalcitriolu) vedou k hypokalcémii, která trvale stimuluje PTH.",
        "Nesprávně. Příštítná tělíska naopak reagují hyperplazií.",
        "Nesprávně. Ledviny fosfáty zadržují."
      ]
    },
    {
      question: "Jaký typ anémie je nejtypičtější pro chronické selhání ledvin při deficitu erytropoetinu?",
      options: [
        "Mikrocytární hypochromní anémie",
        "Makrocytární megaloblastová anémie",
        "Normocytární normochromní anémie",
        "Hemolytická sférocytová anémie"
      ],
      correct: 2,
      explanations: [
        "Nesprávně. Mikrocytární anémie je typická pro nedostatek železa nebo talasémii.",
        "Nesprávně. Makrocytární anémie vzniká z deficitu B12 nebo folátu.",
        "Správně! Deficit EPO zpomaluje tvorbu jinak normálně tvarovaných a naplněných erytrocytů.",
        "Nesprávně. Dědičná sférocytóza není důsledkem deficitu EPO."
      ]
    },
    {
      question: "Který aktivní metabolit vitaminu D se přestává v ledvinách tvořit v důsledku poklesu funkce 1α-hydroxylázy?",
      type: "type-in",
      correct: ["kalcitriol", "calcitriol"],
      explanation: "Kalcitriol (1,25-dihydroxyvitamin D₃) vzniká hydroxylací v proximálním tubulu ledvin a zajišťuje vstřebávání vápníku ve střevě."
    }
  ]
});

Object.assign(SPECIAL_1_DETAILS["spec-1-42"], {
  additionalInfo: `
    <h4>Hlavní mechanismy poškození glomerulu</h4>
    <ul>
      <li><strong>Imunokomplexové (typ III):</strong> ukládání cirkulujících nebo in situ tvořených komplexů (např. IgA nefropatie, poststreptokoková GN, lupusová nefritida) → aktivace komplementu.</li>
      <li><strong>Protilátky proti bazální membráně (typ II):</strong> Goodpastureův syndrom (anti-GBM protilátky → plicní krvácení + RPGN).</li>
      <li><strong>ANCA-asociované (pauci-imunní):</strong> vaskulitidy malých cév bez významných depozit imunoglobulinů.</li>
    </ul>
  `,
  quiz: [
    {
      question: "Který nález v imunofluorescenci je typický pro Goodpastureův syndrom (anti-GBM nemoc)?",
      options: [
        "Granulární depozita IgA v mezangiu",
        "Lineární depozita IgG podél bazální membrány",
        "Úplná nepřítomnost všech imunoglobulinů",
        "Izolovaná depozita komplementu v tubulech"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. Granulární depozita IgA v mezangiu jsou znakem IgA nefropatie (Bergerovy nemoci).",
        "Správně! Protilátky přímo cílí na kolagen IV. typu glomerulární i alveolární bazální membrány, takže tvoří souvislou (lineární) linii.",
        "Nesprávně. To je obraz pauci-imunních ANCA vaskulitid.",
        "Nesprávně. Hlavní léze je v glomerulu, nikoli v tubulech."
      ]
    },
    {
      question: "Jak se nazývá nejzávažnější histologický nález u rychle progredující glomerulonefritidy (RPGN), který utlačuje glomerulární kličky?",
      type: "type-in",
      correct: ["srpek", "srpky", "glomerulární srpek", "buněčné srpky"],
      explanation: "Srpky vznikají proliferací parietálních epiteliálních buněk Bowmanova pouzdra, makrofágů a únikem fibrinu po ruptuře bazální membrány."
    },
    {
      question: "Proč u nemocných s glomerulonefritidou vzniká hematurie s dysmorfními erytrocyty?",
      options: [
        "Krvácení pochází z močového měchýře",
        "Erytrocyty jsou deformovány průchodem přes GBM",
        "Vznikají v důsledku nadbytku kyseliny močové",
        "Jde o artefakt vzniklý při zmrazení vzorku"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. Krvácení z dolních cest dává izomorfní (normálně tvarované) erytrocyty.",
        "Správně! Mechanické stlačení přes poškozenou glomerulární membránu a osmotické změny v tubulech deformují erytrocyty (akantocyty).",
        "Nesprávně. Krystaly močanu neurčují glomerulární dysmorfii.",
        "Nesprávně. Dysmorfní erytrocyty jsou reálný patologický nález."
      ]
    }
  ]
});

Object.assign(SPECIAL_1_DETAILS["spec-1-50"], {
  additionalInfo: `
    <h4>Klasifikace akutního poškození ledvin (AKI) podle příčiny</h4>
    <ul>
      <li><strong>Prerenální (nejčastější):</strong> hypoperfuze (dehydratace, krvácení, šok, srdeční selhání). Tubuly jsou zpočátku intaktní (FENa &lt; 1 %, vysoká osmolalita moči).</li>
      <li><strong>Renální (intrinsické):</strong> ATN (ischemická/toxická), akutní intersticiální nefritida, rychle progredující glomerulonefritida (FENa &gt; 2 %).</li>
      <li><strong>Postrenální:</strong> obstrukce odtoku moči (hyperplazie prostaty, urolitiáza, nádor).</li>
    </ul>
    <p><strong>KDIGO kritéria:</strong> vzestup kreatininu ≥ 26,5 µmol/l během 48 h, ≥ 1,5× baseline do 7 dnů, nebo diuréza &lt; 0,5 ml/kg/h po dobu ≥ 6 h.</p>
  `,
  ekgDemos: [
    {
      rhythmId: "hyperkalemia",
      caption: "Riziko hyperkalémie při akutním poklesu GFR",
      badge: "Urgentní indikace k dialýze",
      note: "Refrakterní hyperkalémie (AEIOU: Acidóza, Elektrolyty/K⁺, Intoxikace, Overload, Uremie) patří mezi hlavní indikace akutní hemodialýzy.",
      heartRate: 52
    }
  ],
  quiz: [
    {
      question: "Který parametr v moči pomáhá odlišit prerenální AKI od rozvinuté akutní tubulární nekrózy (ATN)?",
      options: [
        "Frakční exkrece sodíku (FENa) pod 1 %",
        "Přítomnost glukózy při normální glykémii",
        "Masivní bakteriurie s dusitany",
        "Vysoký počet dlaždicových epitelií"
      ],
      correct: 0,
      explanations: [
        "Správně! Zdravé tubuly při hypoperfuzi aktivně šetří sodík a vodu (FENa < 1 %); poškozené tubuly u ATN toho nejsou schopny (FENa > 2 %).",
        "Nesprávně. Normoglykemická glykosurie značí proximální tubulopatii, ne rozlišení prerenální AKI.",
        "Nesprávně. To svědčí pro infekci močových cest.",
        "Nesprávně. Dlaždicové epitelie jsou běžná kontaminace vzorku."
      ]
    },
    {
      question: "Která z následujících příčin vede k postrenálnímu typu akutního poškození ledvin?",
      options: [
        "Těžká sepse s hypotenzí",
        "Oboustranná obstrukce močovodů kameny",
        "Nefrotoxický účinek gentamicinu",
        "Akutní poststreptokoková glomerulonefritida"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. Sepse vyvolává prerenální nebo intrinsickou (ATN) AKI.",
        "Správně! Překážka v odtokových cestách zvyšuje zpětný tlak v tubulech a snižuje čistou filtraci.",
        "Nesprávně. Gentamicin způsobuje intrinsickou nefrotoxickou ATN.",
        "Nesprávně. Glomerulonefritida je renální (intrinsická) příčina."
      ]
    },
    {
      question: "Jaká zkratka označuje indikační pomůcku (Acidóza, Elektrolyty, Intoxikace, Overload, Uremie) pro urgentní zahájení dialýzy?",
      type: "type-in",
      correct: ["AEIOU"],
      explanation: "AEIOU shrnuje pět život ohrožujících stavů u AKI, které vyžadují neodkladnou náhradu funkce ledvin."
    }
  ]
});

// --- WAVE 2C: HEMATOLOGIE A HEMOSTÁZA (13 témat) ---
Object.assign(SPECIAL_1_DETAILS["spec-1-2"], {
  additionalInfo: `
    <h4>Morfologické dělení anémií podle MCV</h4>
    <ul>
      <li><strong>Mikrocytární (MCV &lt; 80 fl):</strong> nedostatek železa (sideropenie), talasémie, anémie chronických onemocnění (později), sideroblastická anémie.</li>
      <li><strong>Normocytární (MCV 80–100 fl):</strong> akutní krevní ztráta, deficit EPO (CKD), anémie chronických onemocnění, aplazie, časná hemolýza.</li>
      <li><strong>Makrocytární (MCV &gt; 100 fl):</strong> deficit vitaminu B₁₂ či kyseliny listové (megaloblastové), alkohol, myelodysplazie, hypotyreóza.</li>
    </ul>
  `,
  ekgDemos: [
    {
      rhythmId: "tachykardie",
      caption: "Kompenzační sinusová tachykardie u anémie",
      badge: "Anemický syndrom",
      note: "Při poklesu přenosové kapacity pro O₂ zvyšuje srdce minutový výdej (tachykardie, vyšší tepový objem), což může vyvolat funkční šelest či anginu.",
      heartRate: 114
    }
  ],
  quiz: [
    {
      question: "Jak se při výrazné chronické anémii kardiovaskulární systém primárně snaží udržet dodávku kyslíku tkáním?",
      options: [
        "Zpomalením srdeční frekvence a vazokonstrikcí",
        "Zvýšením minutového výdeje a 2,3-BPG v erytrocytech",
        "Uzavřením plicních kapilár v dolních lalocích",
        "Poklesem tepového objemu a zvýšením viskozity"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. Bradykardie by dodávku kyslíku dále snížila.",
        "Správně! Vyšší srdeční výdej spolu s posunem disociační křivky hemoglobinu doprava (2,3-BPG) usnadňují uvolňování O₂ v tkáních.",
        "Nesprávně. To by způsobilo hypoxémii.",
        "Nesprávně. Viskozita krve u anémie klesá a tepový objem roste."
      ]
    },
    {
      question: "Který parametr v krevním obraze rozděluje anémie na mikrocytární, normocytární a makrocytární (zkratka)?",
      type: "type-in",
      correct: ["MCV"],
      explanation: "MCV (Mean Corpuscular Volume – střední objem erytrocytu) je základním krokem v diferenciální diagnostice anémií."
    },
    {
      question: "Který nález je charakteristický pro těžkou sideropenickou (mikrocytární) anémii?",
      options: [
        "Vysoký feritin a zvýšená saturace transferinu",
        "Zvýšený počet megaloblastů v kostní dřeni",
        "Nízký feritin a zvýšená vazebná kapacita (TIBC)",
        "Výrazný vzestup MCV nad 110 fl"
      ],
      correct: 2,
      explanations: [
        "Nesprávně. Vysoký feritin ukazuje na dostatek zásob železa nebo zánět.",
        "Nesprávně. Megaloblasty svědčí pro deficit B₁₂ nebo folátu.",
        "Správně! Vyčerpání zásob železa snižuje feritin a játra kompenzačně zvyšují tvorbu transferinu (vyšší TIBC).",
        "Nesprávně. Sideropenická anémie má MCV snížené."
      ]
    }
  ]
});

Object.assign(SPECIAL_1_DETAILS["spec-1-5"], {
  additionalInfo: `
    <h4>Klinický obraz poruchy primární hemostázy (trombocytopenie / trombocytopatie)</h4>
    <p>Dominuje <strong>povrchové krvácení</strong> do kůže a sliznic: petechie, ekchymózy, epistaxe, krvácení z dásní a menoragie. Na rozdíl od koagulopatií jsou krvácení do kloubů (hemartros) a hlubokých svalů vzácné.</p>
    <p>Příčiny: snížená tvorba (dřeňové útlumy), zvýšený zánik (ITP, TTP, HUS, DIC, HIT), sekvestrace (hypersplenismus).</p>
  `,
  quiz: [
    {
      question: "Který typ krvácení je nejtypičtější pro závažnou trombocytopenii nebo poruchu funkce destiček?",
      options: [
        "Hluboké krvácení do kolenního kloubu (hemartros)",
        "Drobné petechie na kůži a krvácení ze sliznic",
        "Pozdní retroperitoneální hematom po 48 hodinách",
        "Izolovaná trombóza dolní duté žíly"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. Hemartros je typický pro poruchy sekundární hemostázy (hemofilie).",
        "Správně! Destičková zátka je nezbytná pro okamžité zastavení krvácení z kapilár kůže a sliznic.",
        "Nesprávně. Hluboké pozdní hematomy jsou typické pro koagulopatie.",
        "Nesprávně. Samotná trombocytopenie vede ke krvácení, nikoli k žilní trombóze."
      ]
    },
    {
      question: "Co je primární příčinou destrukce destiček u imunitní trombocytopenické purpury (ITP)?",
      options: [
        "Nedostatek vitaminu K v potravě",
        "Autoprotilátky proti glykoproteinům destiček",
        "Mechanické drcení v kalcifikované aortě",
        "Úplné selhání syntézy von Willebrandova faktoru"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. Deficit vitaminu K způsobuje koagulopatii, nikoli ITP.",
        "Správně! Opsonizované destičky (nejčastěji proti GPIIb/IIIa) jsou předčasně fagocytovány makrofágy ve slezině.",
        "Nesprávně. Mechanické poškození vzniká u umělých chlopní nebo mikroangiopatií.",
        "Nesprávně. To je podstata von Willebrandovy nemoci."
      ]
    },
    {
      question: "Jak se nazývají drobné tečkovité krevní výrony do kůže velikosti špendlíkové hlavičky typické pro trombocytopenii?",
      type: "type-in",
      correct: ["petechie"],
      explanation: "Petechie vznikají drobným krvácením z kapilár do kůže/sliznic a na rozdíl od erytému nemizí po vitropresi (stlačení sklíčkem)."
    }
  ]
});

Object.assign(SPECIAL_1_DETAILS["spec-1-15"], {
  additionalInfo: `
    <h4>Hlavní potransfuzní reakce</h4>
    <ul>
      <li><strong>Akutní hemolytická reakce:</strong> AB0 inkompatibilita (IgM protilátky → aktivace komplementu → intravaskulární hemolýza, šok, DIC, AKI).</li>
      <li><strong>TRALI:</strong> transfuzí indukované akutní poškození plic (nekardiogenní plicní edém do 6 h).</li>
      <li><strong>TACO:</strong> objemové přetížení oběhu po transfuzi (kardiogenní edém plic).</li>
      <li><strong>GvHD (reakce štěpu proti hostiteli):</strong> imunokompetentní T-lymfocyty dárce napadají kůži, játra a střevo příjemce po transplantaci kostní dřeně.</li>
    </ul>
  `,
  quiz: [
    {
      question: "Jaký imunologický typ reakce způsobuje akutní hemolytickou potransfuzní reakci při AB0 inkompatibilitě?",
      options: [
        "Přirozené IgM protilátky aktivující komplement",
        "Pozdní buněčná reakce po dvou týdnech",
        "IgE protilátky vázané na bazofily kůže",
        "Ukládání imunokomplexů v synovii kloubů"
      ],
      correct: 0,
      explanations: [
        "Správně! Přirozené izohemaglutininy IgM spustí rychlou intravaskulární hemolýzu s rizikem šoku, DIC a renálního selhání.",
        "Nesprávně. Pozdní reakce jsou typické pro některé IgG protilátky, nikoli pro akutní AB0 inkompatibilitu.",
        "Nesprávně. IgE mediují anafylaktickou či urtikariální reakci.",
        "Nesprávně. To odpovídá sérové nemoci."
      ]
    },
    {
      question: "Jaká je podstata reakce štěpu proti hostiteli (GvHD) po alogenní transplantaci kostní dřeně?",
      options: [
        "Protilátky příjemce rychle ničí nové erytrocyty",
        "T-lymfocyty dárce napadají tkáně příjemce",
        "Všechny kmenové buňky zahynou v důsledku chladu",
        "Plazmatické buňky příjemce vyvolají anafylaxi"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. To by šlo o reakci hostitele proti štěpu (HvG / rejekci).",
        "Správně! Dárcovské T-lymfocyty rozpoznají tkáně příjemce (typicky kůži, střevo, játra) jako cizí.",
        "Nesprávně. Nejde o fyzikální zánik buněk.",
        "Nesprávně. GvHD je především T-buněčně zprostředkovaná reakce."
      ]
    },
    {
      question: "Jaká zkratka označuje akutní nekardiogenní poškození plic vzniklé do 6 hodin po podání transfuze?",
      type: "type-in",
      correct: ["TRALI"],
      explanation: "TRALI (Transfusion-Related Acute Lung Injury) je závažná imunitně podmíněná komplikace, kterou je nutné odlišit od objemového přetížení (TACO)."
    }
  ]
});

Object.assign(SPECIAL_1_DETAILS["spec-1-20"], {
  additionalInfo: `
    <h4>Diferenciace trombotických mikroangiopatií (TMA)</h4>
    <ul>
      <li><strong>TTP (trombotická trombocytopenická purpura):</strong> těžký deficit metaloproteázy <strong>ADAMTS13</strong> → ultra-dlouhé multimery vWF → destičkové mikrotromby (klasická pentáda: TMA, trombocytopenie, neurologické příznaky, horečka, renální postižení).</li>
      <li><strong>Typický HUS:</strong> nejčastěji po infekci STEC (<em>E. coli</em> O157:H7, <strong>Shiga toxin</strong>) — krvavý průjem, hemolytická anémie, trombocytopenie, AKI.</li>
      <li><strong>aHUS (atypický):</strong> dysregulace alternativní dráhy komplementu.</li>
    </ul>
  `,
  quiz: [
    {
      question: "Deficit kterého enzymu štěpícího ultra-dlouhé multimery von Willebrandova faktoru způsobuje TTP?",
      type: "type-in",
      correct: ["ADAMTS13", "ADAMTS-13"],
      explanation: "ADAMTS13 za normálních okolností zkracuje obrovské multimery vWF; při jeho deficitu vznikají spontánní destičkové mikrotromby."
    },
    {
      question: "Který typický nález v krevním nátěru potvrzuje mechanickou fragmentaci erytrocytů u TMA (TTP, HUS)?",
      options: [
        "Hypersegmentované neutrofily",
        "Fragmentované schistocyty",
        "Auerovy tyče v blastech",
        "Howell-Jollyho tělíska"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. Hypersegmentované neutrofily značí megaloblastovou anémii.",
        "Správně! Erytrocyty se mechanicky roztrhávají při průchodu přes fibrinové a destičkové mikrotromby v malých cévách.",
        "Nesprávně. Auerovy tyče jsou typické pro akutní myeloidní leukémii.",
        "Nesprávně. Howell-Jollyho tělíska vznikají po splenektomii / při hyposplenismu."
      ]
    },
    {
      question: "Co nejčastěji spouští typický hemolyticko-uremický syndrom (HUS) u dětí?",
      options: [
        "Dlouhodobý deficit vitaminu B₁₂",
        "Těžká intoxikace paracetamolem",
        "Infekce Shiga-toxin produkující E. coli",
        "Vrozený nedostatek faktoru VIII"
      ],
      correct: 2,
      explanations: [
        "Nesprávně. To způsobuje megaloblastovou anémii.",
        "Nesprávně. Paracetamol poškozuje primárně játra.",
        "Správně! Shiga toxin poškozuje endotel renálních glomerulů a spouští tvorbu mikrotrombů.",
        "Nesprávně. To je hemofilie A."
      ]
    }
  ]
});

Object.assign(SPECIAL_1_DETAILS["spec-1-21"], {
  additionalInfo: `
    <h4>Rozlišení polycytémie a hyperviskózního syndromu</h4>
    <ul>
      <li><strong>Primární (polycytemia vera):</strong> myeloproliferativní neoplazie (mutace <strong>JAK2 V617F</strong>), autonomní tvorba erytrocytů, <strong>nízké EPO</strong>.</li>
      <li><strong>Sekundární polyglobulie:</strong> fyziologická reakce na chronickou hypoxii (CHOPN, vysoká nadmořská výška, zkraty) nebo nádor produkující EPO → <strong>vysoké EPO</strong>.</li>
      <li><strong>Relativní (pseudopolyglobulie):</strong> hemokoncentrace při dehydrataci (zmenšený objem plazmy).</li>
    </ul>
  `,
  quiz: [
    {
      question: "Který laboratorní parametr nejspolehlivěji odliší polycytemia vera od sekundární polyglobulie při CHOPN?",
      options: [
        "Celkový počet erytrocytů v krvi",
        "Hladina erytropoetinu (EPO) v séru",
        "Hodnota hemoglobinu v g/l",
        "Výška hematokritu nad 52 %"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. Počet erytrocytů je zvýšený u obou stavů.",
        "Správně! U polycytemia vera je EPO potlačené (nízké), zatímco u sekundární hypoxické polyglobulie je zvýšené.",
        "Nesprávně. Hemoglobin je zvýšený v obou případech.",
        "Nesprávně. Hematokrit sám o sobě neodliší primární od sekundární etiologie."
      ]
    },
    {
      question: "Mutace kterého genu je přítomna u více než 95 % pacientů s polycytemia vera?",
      type: "type-in",
      correct: ["JAK2", "JAK2 V617F"],
      explanation: "Aktivační mutace tyrozinkinázy JAK2 (nejčastěji V617F) vede k proliferaci kmenových buněk nezávisle na erytropoetinu."
    },
    {
      question: "Jaký hlavní hemodynamický následek má výrazný hyperviskózní syndrom při extrémní polycytémii nebo Waldenströmově makroglobulinémii?",
      options: [
        "Zrychlení kapilární perfuze v mozku",
        "Zpomalení mikrocirkulace a riziko trombóz",
        "Masivní pokles periferního cévního odporu",
        "Spontánní lýza všech krevních destiček"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. Vyšší viskozita průtok kapilárami naopak zpomaluje.",
        "Správně! Hustá krev klade velký odpor v drobných cévách → bolesti hlavy, poruchy zraku, krvácení i arteriální/žilní trombózy.",
        "Nesprávně. Odpor v cévách naopak stoupá.",
        "Nesprávně. K lýze destiček nedochází."
      ]
    }
  ]
});

Object.assign(SPECIAL_1_DETAILS["spec-1-25"], {
  additionalInfo: `
    <h4>Důsledky splenektomie / asplenie</h4>
    <p>Slezina je klíčová pro vychytávání <strong>opuzdřených bakterií</strong> (<em>Streptococcus pneumoniae</em>, <em>Haemophilus influenzae</em>, <em>Neisseria meningitidis</em>). Pacienti po splenektomii jsou ohroženi fulminantní sepsí (<strong>OPSI</strong>) a vyžadují očkování. V krevním nátěru se objevují <strong>Howell-Jollyho tělíska</strong> (zbytky jader v erytrocytech).</p>
  `,
  quiz: [
    {
      question: "Proti které skupině bakterií je pacient po splenektomii nejzranitelnější (riziko OPSI sepse)?",
      options: [
        "Výhradně anaerobní střevní bakterie",
        "Opuzdřené bakterie (např. pneumokok)",
        "Acidorezistentní mykobakteria",
        "Intracelulární chlamydie"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. Hlavní riziko nepředstavují běžná anaerobia.",
        "Správně! Bez slezinných makrofágů a marginální zóny klesá clearance opuzdřených patogenů (pneumokok, meningokok, Haemophilus).",
        "Nesprávně. Obrana proti mykobakteriím je především T-buněčná.",
        "Nesprávně. Nejde o hlavní hrozbu po splenektomii."
      ]
    },
    {
      question: "Jaká charakteristická inkluze v erytrocytech svědčí pro hyposplenismus nebo stav po splenektomii?",
      type: "type-in",
      correct: ["Howell-Jollyho", "Howell-Jolly", "Howell-Jollyho tělíska"],
      explanation: "Howell-Jollyho tělíska jsou zbytky jaderné DNA, které zdravá slezina normálně z erytrocytů odstraňuje."
    },
    {
      question: "Co přesně definuje syndrom hypersplenismu?",
      options: [
        "Splenomegalie, cytopenie a kompenzační hyperplazie dřeně",
        "Atrofie sleziny, trombocytóza a aplazie kostní dřeně",
        "Izolovaná leukocytóza bez zvětšení sleziny",
        "Zvětšení sleziny s úplnou absencí makrofágů"
      ],
      correct: 0,
      explanations: [
        "Správně! Zvětšená slezina nadměrně sekvestruje a odbourává krevní elementy, na což kostní dřeň reaguje zvýšenou tvorbou.",
        "Nesprávně. To je opak hypersplenismu.",
        "Nesprávně. Chybí splenomegalie i cytopenie.",
        "Nesprávně. Makrofágy jsou u hypersplenismu aktivně zapojeny do zániku buněk."
      ]
    }
  ]
});

Object.assign(SPECIAL_1_DETAILS["spec-1-29"], {
  additionalInfo: `
    <h4>Klinický význam neutropenie a agranulocytózy</h4>
    <p>Riziko těžkých bakteriálních a mykotických infekcí prudce roste při absolutním počtu neutrofilů (ANC) <strong>&lt; 0,5 × 10⁹/l</strong> (agranulocytóza). <strong>Febrilní neutropenie</strong> (teplota + těžká neutropenie) je urgentní stav vyžadující okamžitá širokospektrá i.v. antibiotika.</p>
  `,
  quiz: [
    {
      question: "Pod jakou hodnotu absolutního počtu neutrofilů (ANC) mluvíme o těžké neutropenii / agranulocytóze s vysokým rizikem sepse?",
      options: [
        "Pod 4,0 × 10⁹/l",
        "Pod 2,5 × 10⁹/l",
        "Pod 1,8 × 10⁹/l",
        "Pod 0,5 × 10⁹/l"
      ],
      correct: 3,
      explanations: [
        "Nesprávně. 4,0 × 10⁹/l je běžná fyziologická hodnota.",
        "Nesprávně. Jde ještě o normální hodnotu.",
        "Nesprávně. Hodnota 1,5–1,8 je dolní hranice normy / velmi lehká neutropenie.",
        "Správně! Pod 0,5 × 10⁹/l drasticky stoupá riziko závažných bakteriálních i plísňových infekcí (febrilní neutropenie)."
      ]
    },
    {
      question: "Proč u pacienta s těžkou neutropenií často chybí při těžké infekci typický hnisavý exsudát a výrazné lokální zarudnutí?",
      options: [
        "Bakterie v této situaci nezpůsobují poškození tkání",
        "Chybí neutrofily jako hlavní složka hnisavého zánětu",
        "Všechny infekce jsou u neutropenie výhradně virové",
        "Tělesná teplota je vždy výrazně snížená pod 34 °C"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. Infekce probíhá často velmi rychle a invazivně.",
        "Správně! Bez neutrofilů nemůže vzniknout typická lokální zánětlivá bariéra ani hnis — horečka může být jediným příznakem.",
        "Nesprávně. Hlavním rizikem jsou právě bakterie a houby.",
        "Nesprávně. Naopak dominuje horečka (febrilní neutropenie)."
      ]
    },
    {
      question: "Jak se nazývá urgentní stav kombinující horečku a těžkou neutropenii (dvě slova)?",
      type: "type-in",
      correct: ["febrilní neutropenie"],
      explanation: "Febrilní neutropenie vyžaduje okamžité odebrání hemokultur a co nejrychlejší empirické podání širokospektrých antibiotik."
    }
  ]
});

Object.assign(SPECIAL_1_DETAILS["spec-1-31"], {
  additionalInfo: `
    <h4>Dělení leukocytózy a myeloproliferací</h4>
    <ul>
      <li><strong>Reaktivní (nenádorová):</strong> posun doleva u bakteriálních infekcí, leukemoidní reakce (bez klonality, vysoká aktivita ALP leukocytů).</li>
      <li><strong>Akutní leukémie:</strong> blokáda vyzrávání a hromadění blastů (≥ 20 % v dřeni/krvi) → selhání dřeně (anémie, infekce, krvácení).</li>
      <li><strong>Chronická myeloidní leukémie (CML):</strong> translokace <strong>t(9;22) – Philadelphia chromozom</strong> → fúzní gen <strong>BCR-ABL1</strong> (konstitutivně aktivní tyrozinkináza).</li>
    </ul>
  `,
  quiz: [
    {
      question: "Která chromozomální translokace vytváří Philadelphia chromozom typický pro chronickou myeloidní leukémii (CML)?",
      options: [
        "t(8;14) s aktivací MYC",
        "t(9;22) vytvářející BCR-ABL1",
        "t(15;17) s poruchou PML-RARA",
        "t(14;18) s aktivací BCL2"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. t(8;14) je charakteristická pro Burkittův lymfom.",
        "Správně! Translokace t(9;22) produkuje onkogen BCR-ABL1 s trvale aktivní tyrozinkinázou (cíl pro imatinib).",
        "Nesprávně. t(15;17) je typická pro akutní promyelocytární leukémii (APL).",
        "Nesprávně. t(14;18) provází folikulární lymfom."
      ]
    },
    {
      question: "Jak se nazývá nahrazení krvetvorné tkáně v kostní dřeni nádorovými metastázami, fibrózou či granulomy?",
      type: "type-in",
      correct: ["myeloftíza"],
      explanation: "Myeloftíza vede k úbytku normální krvetvorby a charakteristickému leukoerytroblastickému obrazu v periferní krvi."
    },
    {
      question: "Jaký hlavní rys odlišuje akutní leukémii od chronické z hlediska buněčného vývoje?",
      options: [
        "U akutní dominuje úplná blokáda vyzrávání (blasty)",
        "U chronické chybí jakákoli proliferace bílých krvinek",
        "Akutní nikdy nezpůsobuje anémii ani trombocytopenii",
        "Chronická je vždy vyvolána pouze bakteriální sepsí"
      ],
      correct: 0,
      explanations: [
        "Správně! Akutní leukémie jsou charakteristické hromaděním nezralých blastů, které potlačují normální krvetvorbu.",
        "Nesprávně. Chronické leukémie mají naopak zvýšenou proliferaci, ale se zachovalým vyzráváním.",
        "Nesprávně. Dřeňové selhání s cytopenií je pro akutní leukémie typické.",
        "Nesprávně. Leukémie je klonální nádorové onemocnění."
      ]
    }
  ]
});

Object.assign(SPECIAL_1_DETAILS["spec-1-37"], {
  additionalInfo: `
    <h4>Přehled laboratorních testů koagulace</h4>
    <ul>
      <li><strong>aPTT (vnitřní cesta):</strong> prodlužuje se u <strong>hemofilie A (VIII), B (IX)</strong>, XI, heparinu a lupusu.</li>
      <li><strong>PT / Quick / INR (vnější cesta):</strong> prodlužuje se u <strong>warfarinu</strong>, deficitu vitaminu K, jaterního selhání a deficitu faktoru VII.</li>
      <li><strong>DIC (diseminovaná intravaskulární koagulace):</strong> spotřební koagulopatie — ↓ destičky, ↓ fibrinogen, ↑ PT i aPTT, ↑ D-dimery.</li>
    </ul>
  `,
  quiz: [
    {
      question: "Který laboratorní profil nejlépe odpovídá klasické hemofilii A (deficit faktoru VIII)?",
      options: [
        "Prodloužené PT/INR a normální aPTT",
        "Prodloužené aPTT a normální PT/INR",
        "Výrazný pokles destiček pod 20 × 10⁹/l",
        "Extrémní vzestup D-dimerů a nízký fibrinogen"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. Izolované prodloužení PT značí poruchu vnější cesty (např. deficit f. VII).",
        "Správně! Faktor VIII patří do vnitřní koagulační cesty, proto se selektivně prodlužuje aPTT při normálním počtu destiček i PT.",
        "Nesprávně. Trombocytopenie není rysem hemofilie A.",
        "Nesprávně. To je typický profil konsumpční koagulopatie (DIC)."
      ]
    },
    {
      question: "Které čtyři koagulační faktory vyžadují pro svou γ-karboxylaci v játrech vitamin K?",
      options: [
        "Faktory I, V, VIII a XIII",
        "Faktory II, VII, IX a X",
        "Faktory III, IV, XI a XII",
        "Pouze faktor VIII a vWF"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. Tyto faktory nejsou závislé na vitaminu K.",
        "Správně! Pomůcka 1972 → faktory X, IX, VII a II (plus přirozené inhibitory protein C a S).",
        "Nesprávně. Tato skupina není souhrnně K-dependentní.",
        "Nesprávně. Faktor VIII ani vWF nevyžadují vitamin K."
      ]
    },
    {
      question: "Jak se označuje zkratkou závažná konsumpční koagulopatie s současnou tvorbou mikrotrombů i krvácením?",
      type: "type-in",
      correct: ["DIC"],
      explanation: "DIC (diseminovaná intravaskulární koagulace) vzniká sekundárně (sepse, trauma, porodnické komplikace) a spotřebovává destičky i koagulační faktory."
    }
  ]
});

Object.assign(SPECIAL_1_DETAILS["spec-1-38"], {
  additionalInfo: `
    <h4>Nejčastější dědičné trombofilie</h4>
    <ul>
      <li><strong>Leidenská mutace (faktor V Leiden):</strong> rezistence faktoru V k inaktivaci aktivovaným proteinem C (APC rezistence) — nejčastější dědičná trombofilie v Evropě.</li>
      <li><strong>Mutace protrombinu (F2 G20210A):</strong> vyšší hladina protrombinu v plazmě.</li>
      <li><strong>Deficit antitrombinu III, proteinu C nebo proteinu S:</strong> ztráta přirozených antikoagulačních brzd.</li>
    </ul>
  `,
  quiz: [
    {
      question: "Jaký je molekulární mechanismus zvýšené srážlivosti u Leidenské mutace (faktor V Leiden)?",
      options: [
        "Faktor V se nedá inaktivovat aktivovaným proteinem C",
        "Destičky produkují trojnásobné množství serotoninu",
        "Dochází k rychlému zániku fibrinogenu v plazmě",
        "Játra přestávají tvořit vitamin K-dependentní faktory"
      ],
      correct: 0,
      explanations: [
        "Správně! Bodová mutace zabraňuje štěpení faktoru Va proteinem C (tzv. APC rezistence), což udržuje trombinovou generaci déle aktivní.",
        "Nesprávně. Leidenská mutace se týká plazmatického faktoru V, ne destičkového serotoninu.",
        "Nesprávně. Fibrinogen při Leidenské mutaci nemizí.",
        "Nesprávně. Produkce faktorů v játrech zůstává zachována."
      ]
    },
    {
      question: "Který štěpný produkt zesíťovaného fibrinu se v praxi měří pro vysokou negativní prediktivní hodnotu při vyloučení žilní trombózy a plicní embolie?",
      type: "type-in",
      correct: ["D-dimery", "D-dimer", "D dimery"],
      explanation: "Negativní D-dimery při nízké/střední klinické pravděpodobnosti spolehlivě vylučují akutní tromboembolickou nemoc."
    },
    {
      question: "Který přirozený inhibitor koagulace je primárně potencován nefrakcionovaným i nízkomolekulárním heparinem?",
      options: [
        "Plazminogen",
        "Antitrombin III",
        "Tromboxan A₂",
        "Faktor XII"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. Plazminogen patří do fibrinolýzy, ne do účinku heparinu.",
        "Správně! Heparin zvyšuje inhibiční aktivitu antitrombinu III vůči trombinu a/nebo faktoru Xa.",
        "Nesprávně. Tromboxan A₂ podporuje agregaci destiček.",
        "Nesprávně. Faktor XII je startérem vnitřní koagulace."
      ]
    }
  ]
});

Object.assign(SPECIAL_1_DETAILS["spec-1-40"], {
  additionalInfo: `
    <h4>Tři fáze hemostázy</h4>
    <ul>
      <li><strong>Primární (cévní a destičková):</strong> vazokonstrikce + adheze (vWF – GPIb) + aktivace/agregace (fibrinogen – GPIIb/IIIa) → bílý trombus.</li>
      <li><strong>Sekundární (koagulační kaskáda):</strong> přeměna fibrinogenu na nerozpustný fibrin (trombin = faktor IIa) → červený trombus.</li>
      <li><strong>Terciární (fibrinolýza):</strong> aktivace plazminogenu na <strong>plazmin</strong> (tPA) → štěpení fibrinu (vznik D-dimerů).</li>
    </ul>
  `,
  quiz: [
    {
      question: "Který glykoproteinový receptor na povrchu destiček zprostředkovává jejich vzájemnou agregaci pomocí můstků z fibrinogenu?",
      options: [
        "Receptor GPIb-IX-V",
        "Receptor GPIIb/IIIa",
        "Integrin LFA-1",
        "CD20 receptor"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. GPIb zajišťuje hlavně primární adhezi destiček k von Willebrandovu faktoru.",
        "Správně! Aktivovaný receptor GPIIb/IIIa váže fibrinogen, který spojuje jednotlivé trombocyty do pevnější agregace.",
        "Nesprávně. LFA-1 slouží hlavně k adhezi leukocytů.",
        "Nesprávně. CD20 je markerem B-lymfocytů."
      ]
    },
    {
      question: "Jak se jmenuje hlavní proteolytický enzym terciární hemostázy, který rozkládá fibrinovou síť?",
      type: "type-in",
      correct: ["plazmin", "plasmin"],
      explanation: "Plazmin vzniká z plazminogenu působením tkáňového aktivátoru (tPA) a rozpouští krevní sraženinu."
    },
    {
      question: "Která molekula je nezbytná pro zachycení destiček na poraněný subendotel při vysokém smykovém napětí v arteriolách?",
      options: [
        "Albumin",
        "Inzulín",
        "von Willebrandův faktor",
        "Erytropoetin"
      ],
      correct: 2,
      explanations: [
        "Nesprávně. Albumin udržuje onkotický tlak.",
        "Nesprávně. Inzulín reguluje glykémii.",
        "Správně! vWF vytváří molekulární most mezi kolagenem subendotelu a receptorem GPIb na trombocytech.",
        "Nesprávně. EPO stimuluje erytropoézu."
      ]
    }
  ]
});

Object.assign(SPECIAL_1_DETAILS["spec-1-44"], {
  additionalInfo: `
    <h4>Hlavní typy anémií ze snížené produkce a ztrát</h4>
    <ul>
      <li><strong>Chronické krevní ztráty (GI trakt, menoragie):</strong> vedou k vyčerpání zásob železa → mikrocytární hypochromní anémie.</li>
      <li><strong>Deficit vitaminu B₁₂ / kyseliny listové:</strong> porucha syntézy DNA → megaloblastová makrocytární anémie. Deficit B₁₂ navíc způsobuje <strong>neurologické příznaky</strong> (subakutní kombinovaná degenerace míchy).</li>
      <li><strong>Aplastická anémie:</strong> pancytopenie s tukovou přestavbou kostní dřeně.</li>
    </ul>
  `,
  quiz: [
    {
      question: "Co spolehlivě odliší deficit vitaminu B₁₂ od izolovaného deficitu kyseliny listové v klinickém obraze?",
      options: [
        "Výskyt těžké mikrocytární anémie",
        "Přítomnost neurologických příznaků (neuropatie)",
        "Zvýšení počtu retikulocytů bez léčby",
        "Snížení hladiny hemoglobinu pod 100 g/l"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. Oba deficity způsobují makrocytární (megaloblastovou) anémii.",
        "Správně! Vitamin B₁₂ je nezbytný pro myelinizaci — jeho nedostatek vede k poruchám zadních i postranních provazců míchy.",
        "Nesprávně. Bez léčby jsou retikulocyty u obou nízké.",
        "Nesprávně. Hladina hemoglobinu je snížená u obou."
      ]
    },
    {
      question: "Jaký parametr ukazuje schopnost kostní dřeně reagovat na anémii zvýšenou tvorbou nových červených krvinek?",
      type: "type-in",
      correct: ["retikulocyty", "počet retikulocytů"],
      explanation: "Nízké retikulocyty značí poruchu tvorby (hypoproliferaci), zatímco zvýšené retikulocyty svědčí pro krevní ztrátu nebo hemolýzu."
    },
    {
      question: "Který glykoprotein tvořený parietálními buňkami žaludku je nutný pro vstřebávání vitaminu B₁₂ v terminálním ileu?",
      options: [
        "Transferin",
        "Haptoglobin",
        "Vnitřní faktor (intrinsic factor)",
        "Hepcidin"
      ],
      correct: 2,
      explanations: [
        "Nesprávně. Transferin transportuje železo v plazmě.",
        "Nesprávně. Haptoglobin váže volný hemoglobin při hemolýze.",
        "Správně! Deficit vnitřního faktoru (např. u perniciózní anémie nebo po gastrektomii) znemožňuje resorpci B₁₂.",
        "Nesprávně. Hepcidin reguluje uvolňování železa z buněk."
      ]
    }
  ]
});

Object.assign(SPECIAL_1_DETAILS["spec-1-45"], {
  additionalInfo: `
    <h4>Laboratorní profil hemolýzy (intravaskulární vs. extravaskulární)</h4>
    <ul>
      <li><strong>Společné znaky:</strong> ↑ retikulocyty, ↑ <strong>nekonjugovaný (nepřímý) bilirubin</strong>, ↑ LDH, <strong>↓ haptoglobin</strong> (váže volný hemoglobin).</li>
      <li><strong>Intravaskulární (např. AB0 inkompatibilita, PNH):</strong> navíc hemoglobinémie, hemoglobinurie, hemosiderinurie a téměř nulový haptoglobin.</li>
      <li><strong>Extravaskulární (např. dědičná sférocytóza, AIHA):</strong> destrukce makrofágy ve slezině → častější splenomegalie.</li>
    </ul>
  `,
  quiz: [
    {
      question: "Která plazmatická bílkovina výrazně klesá při hemolýze, protože váže uvolněný volný hemoglobin?",
      type: "type-in",
      correct: ["haptoglobin"],
      explanation: "Haptoglobin vychytává volný hemoglobin, aby nepoškozoval ledvinné tubuly; jeho rychlá spotřeba snižuje hladinu v séru."
    },
    {
      question: "Který typ bilirubinu typicky stoupá při zrychleném rozpadu erytrocytů (hemolýze)?",
      options: [
        "Převážně nekonjugovaný (nepřímý) bilirubin",
        "Výhradně konjugovaný bilirubin v moči",
        "Pouze žlučové kyseliny bez bilirubinu",
        "Celkový bilirubin zůstává vždy nulový"
      ],
      correct: 0,
      explanations: [
        "Správně! Nadbytek hemu překračuje konjugační kapacitu jater → stoupá nekonjugovaný bilirubin (neprochází do moči – acholurický ikterus).",
        "Nesprávně. Konjugovaný bilirubin převládá u cholestázy a obstrukčního ikteru.",
        "Nesprávně. Zvýšení bilirubinu je základním znakem hemolýzy.",
        "Nesprávně. Při hemolýze dochází k jeho vzestupu."
      ]
    },
    {
      question: "Jaký test přímo prokazuje autoprotilátky nebo komplement navázané na povrchu erytrocytů u autoimunitní hemolytické anémie (AIHA)?",
      options: [
        "Quickův test (PT/INR)",
        "Přímý Coombsův test (DAT)",
        "Schillingův test resorpce",
        "D-dimery v citrátové plazmě"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. Quickův test hodnotí vnější cestu koagulace.",
        "Správně! Přímý antiglobulinový test (DAT / Coombs) identifikuje IgG či C3d na membráně pacientových erytrocytů.",
        "Nesprávně. Schillingův test se používal k vyšetření deficitu B₁₂.",
        "Nesprávně. D-dimery odrážejí fibrinolýzu."
      ]
    }
  ]
});

function mergeSpecial1Details() {
  const completeList = window.COMPLETE_QUESTIONS || [];
  
  completeList.forEach(q => {
    if (q.category === "Speciální I.") {
      const rich = SPECIAL_1_DETAILS[q.id];
      if (rich) {
        if (rich.detailContent) {
          q.detailContent = rich.detailContent;
        } else if (rich.richContent) {
          const keywordsHTML = (q.keyTerms || []).map(k => `<span class="keyword-tag">${k}</span>`).join(" ");
          const etiolHTML = (rich.richContent.etiology || []).map(e => `<li>${e}</li>`).join("");
          const pathoHTML = (rich.richContent.pathogenesis || []).map(p => `<li>${p}</li>`).join("");
          const clinHTML = (rich.richContent.clinicalManifestation || []).map(c => `<li>${c}</li>`).join("");
          const diagHTML = (rich.richContent.diagnostics || []).map(d => `<li>${d}</li>`).join("");
          const pearlHTML = rich.richContent.clinicalPearl ? `<section class="clinical-pearl"><h3>Klinická perla</h3><p>${rich.richContent.clinicalPearl}</p></section>` : "";
          
          const diagramHTML = window.generatePathogenesisDiagram ? window.generatePathogenesisDiagram(rich.richContent.pathogenesis) : `
[Vyvolávající příčina / Inzult]
               │
               ▼
   [Buněčný a metabolický stres]
               │
               ▼
[Rozvoj klinických symptomů a komplikací]
          `;

          q.detailContent = `
            <div class="medical-detail">
              <section>
                <h3>1. Definice a úvod do patofyziologie</h3>
                <p><strong>${q.title}</strong>: ${rich.richContent.definition}</p>
              </section>
              
              <section>
                <h3>2. Etiologie a rizikové faktory</h3>
                <ul>
                  ${etiolHTML}
                </ul>
              </section>

              <section>
                <h3>3. Patofyziologické mechanismy (Patogeneze)</h3>
                <ol>
                  ${pathoHTML}
                </ol>
              </section>

              <section class="diagram-section">
                <h3>Patofyziologické schéma rozvoje stavu</h3>
                <pre class="ascii-diagram">${diagramHTML}</pre>
              </section>

              <section>
                <h3>4. Klinické projevy a patofyziologické komplikace</h3>
                <ul>
                  ${clinHTML}
                </ul>
              </section>

              <section>
                <h3>5. Diagnostické principy a vyšetřovací metody</h3>
                <ul>
                  ${diagHTML}
                </ul>
              </section>
              ${pearlHTML}
            </div>
          `;
        } else {
          q.detailContent = getExtendedSpecial1Content(q);
        }
        q.additionalInfo = rich.additionalInfo || "";
        q.ekgDemos = Array.isArray(rich.ekgDemos) ? rich.ekgDemos : [];
        q.quiz = rich.quiz;
      }
    }
  });
}

// Spustíme sloučení
mergeSpecial1Details();
window.SPECIAL_1_DETAILS = SPECIAL_1_DETAILS;
