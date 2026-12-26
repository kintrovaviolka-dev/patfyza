// data_special2.js - Podrobné klinické texty a kvízy pro Speciální II.
const SPECIAL_2_DETAILS = {
"spec-2-1": {
    keyTerms: ["Helicobacter pylori", "Peptický vřed", "NSAID", "Slizniční bariéra", "Gastritida", "Kyselina chlorovodíková"],
    detailContent: `
      <div class="medical-detail">
        <section>
          <h3>1. Patofyziologie slizniční bariéry žaludku</h3>
          <p>Sliznice žaludku a dvanáctníku je vystavena extrémně kyselému prostředí ($pH \\approx 1-2$) a proteolytickému pepsinu. Integrity sliznice je udržována **rovnováhou mezi ochrannými (defenzivními) a poškozujícími (agresivními) faktory**.</p>
          <ul>
            <li><strong>Defenzivní faktory:</strong> Vrstva hlenu (mucin), sekrece hydrogenuhličitanových iontů ($HCO_3^-$), rychlá obnova epitelu, bohaté prokrvení (přísun kyslíku a živin, odplavení $H^+$) a **prostaglandiny** (zejména $PGE_2$), které stimulují sekreci hlenu a tlumí sekreci $HCl$.</li>
            <li><strong>Agresivní faktory:</strong> Kyselina chlorovodíková ($HCl$), pepsin, infekce <em>Helicobacter pylori</em> a užívání nesteroidních antirevmatik (NSAID).</li>
          </ul>
        </section>

        <section>
          <h3>2. Etiopatogeneze vředové choroby</h3>
          <ul>
            <li><strong>Helicobacter pylori:</strong> Gramnegativní bakterie, která produkuje enzym **ureázu**. Ureáza štěpí močovinu na amoniak a $CO_2$, čímž neutralizuje kyselé prostředí a umožňuje bakterii přežít. Amoniak a bakteriální toxiny (CagA, VacA) přímo poškozují epitel a vyvolávají chronický zánět, který stimuluje sekreci gastrinu a kyseliny.</li>
            <li><strong>Nesteroidní antirevmatika (NSAID):</strong> Blokují enzymy **cyklooxygenázy (COX-1 a COX-2)**, čímž potlačují syntézu prostaglandinů. Následuje pokles sekrece hlenu a bikarbonátů, zhoršení mikrocirkulace a přímé poškození sliznice.</li>
          </ul>
        </section>

        <section>
          <h3>3. Komplikace vředové choroby</h3>
          <ol>
            <li><strong>Krvácení (hemoragie):</strong> Eroze velké cévy na dně vředu. Projevuje se hematemézou (zvracení natrávené krve vzhledu kávové sedliny) nebo melénou (černá, koloidní stolice).</li>
            <li><strong>Perforace:</strong> Prohloubení vředu skrz celou stěnu žaludku/duodena do peritoneální dutiny. Vyvolá náhlou, krutou bolest (příznak 'udeření nožem') a difúzní peritonitidu.</li>
            <li><strong>Stenóza pyloru:</strong> Jizvení po chronických vředech zužuje výtokový trakt žaludku.</li>
          </ol>
        </section>
      
        <section class="clinical-pearl">
          <h3>Klinická perla</h3>
          <p>Inhibice COX-1 nesteroidními antirevmatiky (NSAID) blokuje syntézu prostaglandinů, což oslabuje žaludeční slizniční bariéru a vede k vysokému riziku asymptomatického, náhlého krvácení.</p>
        </section>
      </div>
    `,
    quiz: [
      {
        question: "Jaký je hlavní patofyziologický mechanismus, kterým nesteroidní antirevmatika (NSAID) jako aspirin či ibuprofen poškozují žaludeční sliznici?",
        options: [
          "Přímá chemická neutralizace žaludečního hlenu",
          "Inhibice cyklooxygenázy (COX-1), což vede k deficitu prostaglandinů, poklesu sekrece hlenu a hydrogenuhličitanu a zhoršení prokrvení sliznice",
          "Stimulace nervus vagus k nadprodukci acetylcholinu",
          "Zvýšení sekrece bikarbonátu z pankreatu"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. NSAID neneutralizují hlen chemicky.",
          "Správně! Prostaglandiny ($PGE_2$) jsou klíčové pro ochranu sliznice. Blokádou COX-1 (která za fyziologických okolností prostaglandiny tvoří) dochází k ochromení všech ochranných mechanismů žaludeční bariéry.",
          "Nesprávně. NSAID nestimulují vagus.",
          "Nesprávně. Pankreatický bikarbonát s tímto nesouvisí."
        ]
      }
    ]
  },

  // spec-2-2: Urolitiáza,

"spec-2-2": {
    keyTerms: ["Nefrolitiáza", "Kalciumoxalátové kameny", "Saturace moči", "Renální kolika", "Obstrukční uropatie", "Hydronefróza"],
    detailContent: `
      <div class="medical-detail">
        <section>
          <h3>1. Patofyziologie tvorby kamenů</h3>
          <p><strong>Urolitiáza (ledvinové kameny)</strong> vzniká v důsledku precipitace rozpuštěných minerálů a solí v močových cestách. Proces zahrnuje **supersaturaci (přesycení)** moči danou látkou, nukleaci (vznik krystalizačního jádra), růst krystalů a jejich agregaci.</p>
          <p>Rozvoj usnadňuje dehydratace (koncentrovaná moč), změny pH moči a nedostatek inhibitorů krystalizace (např. citrát, pyrofosfát, glykoproteiny).</p>
        </section>

        <section>
          <h3>2. Typy močových kamenů</h3>
          <ul>
            <li><strong>Kalciumoxalátové / Kalciumfosfátové (75-80 %):</strong> Nejčastější. Vznikají při hyperkalciurii, hyperoxalurii a kyselém/neutrálním pH.</li>
            <li><strong>Struvitové (infekční - 10-15 %):</strong> Složené z fosforečnanu amonno-hořečnatého. Vznikají při infekcích bakteriemi produkujícími ureázu (např. <em>Proteus mirabilis</em>), které alkalizují moč ($pH > 7.2$). Mohou tvořit odlitkové kameny.</li>
            <li><strong>Kyselina močová (5-10 %):</strong> Vznikají při hyperurikosurii (dna, rozpad buněk) a trvale kyselém pH moči ($pH < 5.5$). Jsou skiagraficky nekontrastní (rentgenem neviditelné).</li>
            <li><strong>Cystinové (vzácné):</strong> Genetická porucha tubulárního transportu dibazických aminokyselin.</li>
          </ul>
        </section>

        <section>
          <h3>3. Projevy a následky</h3>
          <p>Hlavním projevem je **renální kolika** – krutá, záchvatovitá bolest vyvolaná spasmy hladké svaloviny močovodu při snaze posunout uvízlý kámen. Bolest se propaguje do třísel. Obstrukce odtoku moči vede k **hydronefróze** (rozšíření pánvičky a kalichů) a hrozí postrenální akutní poškození ledvin nebo rozvoj urosepse.</p>
        </section>
      
        <section class="clinical-pearl">
          <h3>Klinická perla</h3>
          <p>Struvitové (infekční) kameny vznikají výhradně v alkalické moči při infekcích bakteriemi produkujícími ureázu (např. Proteus), které štěpí močovinu na amoniak.</p>
        </section>
      </div>
    `,
    quiz: [
      {
        question: "Který patogenní faktor je nezbytný pro vznik struvitových (infekčních) močových kamenů?",
        options: [
          "Trvale nízké pH moči pod 5.0",
          "Přítomnost bakterií produkujících enzym ureázu (např. Proteus), které štěpí močovinu na amoniak a alkalizují moč",
          "Extrémní konzumace potravin bohatých na puriny",
          "Deficit parathormonu v krvi"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Nízké pH přeje tvorbě kamenů z kyseliny močové, nikoli struvitu.",
          "Správně! Ureáza produkuje amoniak ($NH_3$), který přijímá proton a tvoří amonný kationt ($NH_4^+$) a zvyšuje pH. V zásadité moči precipituje fosforečnan amonno-hořečnatý (struvit).",
          "Nesprávně. Puriny vedou k urátové litiáze.",
          "Nesprávně. Deficit PTH by vedl k hypokalcémii, nikoli k infekčním kamenům."
        ]
      }
    ]
  },

  // spec-2-3: Urgentní stavy z endokrinních příčin,

"spec-2-3": {
    keyTerms: ["Tyreotoxická krize", "Myxedémové kóma", "Adrenální krize", "Diabetická ketoacidóza", "Hyperosmolární hyperglykemický syndrom"],
    detailContent: `
      <div class="medical-detail">
        <section>
          <h3>1. Tyreotoxická krize</h3>
          <p>Život ohrožující vystupňování hypertyreózy vyvolané zátěží (infekce, operace). Dochází k masivnímu zaplavení organismu hormony $T_3$ a $T_4$ a hyperreaktivitě na katecholaminy. Projevy: těžká tachykardie, arytmie (fibrilace síní), hypertermie (až > 41 °C), dehydratace, neklid, delirium a srdeční selhání.</p>
        </section>

        <section>
          <h3>2. Myxedémové kóma</h3>
          <p>Terminální stádium neléčené hypotyreózy. Dochází k extrémnímu poklesu metabolismu buněk. Projevy: těžká hypotermie, bradykardie, hypoventilace (hromadění $CO_2$), hyponatrémie, generalizované myxedémové otoky a kóma.</p>
        </section>

        <section>
          <h3>3. Adrenální (addisonská) krize</h3>
          <p>Akutní nedostatek glukokortikoidů (kortizolu) a mineralokortikoidů (aldosteronu) u pacientů s insuficiencí nadledvin při stresu. Projevy: těžká refrakterní hypotenze (kardiogenní a distribuční šok), těžká hyponatrémie, hyperkalémie a hypoglykémie.</p>
        </section>
      
        <section class="clinical-pearl">
          <h3>Klinická perla</h3>
          <p>Při tyreotoxické krizi dochází k život ohrožujícímu vystupňování účinků hormonů štítné žlázy na cílové tkáně, což se projevuje hypertermií, těžkou tachykardii a deliriem.</p>
        </section>
      </div>
    `,
    quiz: [
      {
        question: "Která z následujících kombinací elektrolytových a metabolických poruch je typická pro akutní adrenální (addisonskou) krizi?",
        options: [
          "Hypernatrémie, hypokalémie a hyperglykémie",
          "Hyponatrémie, hyperkalémie a hypoglykémie",
          "Hyperkalcémie, hypofosfatémie a metabolická alkalóza",
          "Normální ionty a extrémní dehydratace bez acidózy"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Toto je spíše obraz Cushingova syndromu/Connova syndromu.",
          "Správně! Deficit aldosteronu znemožňuje vylučování draslíku a reabsorpci sodíku ledvinami (hyponatrémie + hyperkalémie). Deficit kortizolu narušuje glukoneogenezi, což vede k hypoglykémii a těžké hypotenzi.",
          "Nesprávně. Tato kombinace odpovídá spíše hyperparatyreóze.",
          "Nesprávně. Iontové dysbalance jsou pro adonisovou krizi klíčovým diagnostickým znakem."
        ]
      }
    ]
  },

  // spec-2-4: Traumatické poškození mozku,

"spec-2-4": {
    keyTerms: ["Komoce (otřes mozku)", "Kontuze (pohmoždění)", "Epidurální hematom", "Subdurální hematom", "Intrakraniální tlak (ICP)", "Lucidní interval"],
    detailContent: `
      <div class="medical-detail">
        <section>
          <h3>1. Komoce a Kontuze mozku</h3>
          <ul>
            <li><strong>Komoce (commotio cerebri):</strong> Funkční, reverzibilní porucha mozkové aktivity bez strukturálního poškození (CT nález je normální). Projevuje se krátkodobou ztrátou vědomí (do 15 minut), retrográdní amnézií, nauzeou a zvracením.</li>
            <li><strong>Kontuze (contusio cerebri):</strong> Strukturální poškození mozkové tkáně (ložisková nekróza, edém, krvácení). Vzniká v místě nárazu (coup) a na protilehlé straně (contre-coup). CT vykazuje ložiskové změny.</li>
          </ul>
        </section>

        <section>
          <h3>2. Intrakraniální hematomy</h3>
          <table>
            <thead>
              <tr>
                <th>Vlastnost</th>
                <th>Epidurální hematom (EDH)</th>
                <th>Subdurální hematom (SDH)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Zdroj krvácení</strong></td>
                <td>Arteriální (nejčastěji <em>a. meningea media</em>)</td>
                <td>Venózní (přemosťující žíly jdoucí do splavů)</td>
              </tr>
              <tr>
                <td><strong>Lokalizace</strong></td>
                <td>Mezi lebeční kostí a tvrdou plenou (dura mater)</td>
                <td>Mezi tvrdou plenou a pavučnicí (arachnoidea)</td>
              </tr>
              <tr>
                <td><strong>CT nález</strong></td>
                <td>Bikonvexní (čočkovitý) hyperdenzní útvar</td>
                <td>Srpkovitý hyperdenzní útvar podél hemisféry</td>
              </tr>
              <tr>
                <td><strong>Klinický průběh</strong></td>
                <td>Rychlá progrese, typický **lucidní interval** (přechodné probrání před kompresí mozku)</td>
                <td>Pomalejší progrese, u starších lidí může být chronický (týdny až měsíce po úrazu)</td>
              </tr>
            </tbody>
          </table>
        </section>

        <section>
          <h3>3. Patofyziologie nitrolební hypertenze</h3>
          <p>Podle **Monro-Kellyho doktríny** je objem lebky konstantní. Hromadění krve (hematom) vede k vytlačení likvoru a venózní krve. Po vyčerpání kompenzačních možností dochází k prudkému vzestupu **intrakraniálního tlaku (ICP)**, poklesu mozkového perfuzního tlaku ($CPP = MAP - ICP$) a hrozí herniace (vklínění) mozkového kmene do týlního otvoru (foramen magnum) – Cushingův reflex (hypertenze, bradykardie, nepravidelné dýchání).</p>
        </section>
      
        <section class="clinical-pearl">
          <h3>Klinická perla</h3>
          <p>Epidurální hematom (krvácení z a. meningea media) se typicky projevuje lucidním intervalem (přechodné probrání k vědomí) před rozvojem nitrolební hypertenze.</p>
        </section>
      </div>
    `,
    quiz: [
      {
        question: "Proč vzniká typický 'lucidní interval' u pacienta s epidurálním hematomem?",
        options: [
          "Dochází k okamžitému zhojení poškozené tepny",
          "Po úvodním otřesu mozku (bezvědomí) nastává období vědomí, než narůstající arteriální krvácení zvýší ICP a stlačí mozek",
          "Pacient upadá do trvalého bezvědomí až po podání léků",
          "Krev uniká do dýchacích cest"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Tepna a. meningea media sama spontánně nezanikne a nezahojí se bez intervence.",
          "Správně! První bezvědomí je způsobeno otřesem mozku (komocí). Po probrání se pacient cítí relativně dobře (lucidní interval), ale v epidurálním prostoru se hromadí arteriální krev. Jakmile tlak hematomu překročí kritickou mez, dojde ke stlačení mozku a rychlému kolapsu vědomí.",
          "Nesprávně. Bezvědomí je způsobeno mechanickým tlakem krve na mozek.",
          "Nesprávně. Krev se hromadí uvnitř lebky, nikoli v dýchacích cestách."
        ]
      }
    ]
  },

  // spec-2-5: Poruchy vestibuláru a mozečku,

"spec-2-5": {
    richContent: {
      clinicalPearl: "U mozečkových poruch je Rombergův stoj nestabilní bez ohledu na to, zda má pacient otevřené či zavřené oči, na rozdíl od vestibulárních a proprioreceptivních poruch.",
      definition: "Poruchy vestibulárního systému a mozečku způsobují narušení rovnováhy, koordinace cílených pohybů a svalového tonu. Ataxie je hlavním projevem motorické inkoordinace.",
      etiology: [
        "Cerebelární ischémie/krvácení, roztroušená skleróza (demyelinizační plaky v mozečku).",
        "Chronický alkoholismus vyvolávající atrofii vermis (červa mozečku).",
        "Vestibulární neuronitida, benigní paroxysmální polohové vertigo (BPPV), Menièrova choroba.",
        "Geneticky podmíněné spinocerebelární ataxie (SCA)."
      ],
      pathogenesis: [
        "Vermis mozečku integruje propriorecepci a řídí axiální svalstvo (stoj a chůze). Jeho poškození vede k trupové ataxii.",
        "Hemisféry mozečku (neocerebellum) plánují a jemně cílí pohyby končetin. Poškození vyvolá dysmetrii na končetinách.",
        "Vestibulární aparát detekuje pohyb hlavy. Asymetrické dráždění vestibulárních jader vede k iluzi pohybu (vertigo) a nystagmu."
      ],
      clinicalManifestation: [
        "Mozečková ataxie (chůze o široké bázi, vrávorání), intenční třes (třes narůstá s přibližováním se k cíli).",
        "Dysmetrie (přestřelování cíle při testu prst-nos) a adiadochokinéza (neschopnost provádět rychlé střídavé pohyby).",
        "Nystagmus (rytmické kmitání očí), rotační vertigo (závrať) doprovázené nauzeou a zvracením."
      ],
      diagnostics: [
        "Klinické vyšetření chůze (přímá chůze, chůze po čáře) a zkouška prst-nos / pata-koleno.",
        "Rombergův test (hodnotí příspěvek zraku k udržení stoje; u mozečkových poruch je stoj labilní bez ohledu na otevřené/zavřené oči).",
        "MRI mozku k zobrazení strukturálních kmenových a mozečkových změn."
      ]
    },
    quiz: [
      {
        question: "Který symptom je nejtypičtější pro ložiskové poškození mozečkové hemisféry?",
        options: [
          "Klidový třes rukou, který mizí při pohybu",
          "Intenční třes ruky doprovázený dysmetrií (přestřelováním při cílení)",
          "Spastická paréza dolních končetin s hyperreflexií",
          "Výpadek sluchu na straně poškození"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Klidový třes je typický pro Parkinsonovu nemoc (bazální ganglia), nikoliv mozeček.",
          "Správně! Intenční třes a dysmetrie jsou klasické příznaky neocerebelární léze, protože hemisféry odpovídají za přesné cílení pohybů ruky.",
          "Nesprávně. Mozečkové léze způsobují hypotonii, nikoliv spasticitu.",
          "Nesprávně. Sluch nesouvisí přímo s funkcí mozečkových hemisfér."
        ]
      }
    ]
  },

  // spec-2-6: Regulace endokrinního systému - negativní zpětná vazba,

"spec-2-6": {
    richContent: {
      clinicalPearl: "Při podezření na endokrinní hyperfunkci (např. Cushingův syndrom) provádíme supresní testy, zatímco u suspektní hypofunkce (např. Addisonova choroba) používáme testy stimulační.",
      definition: "Endokrinní regulace je založena na principu negativní zpětné vazby, kde zvýšená koncentrace periferního hormonu tlumí produkci regulačních hormonů v hypothalamu a hypofýze.",
      etiology: [
        "Primární poruchy: destrukce periferní žlázy (autoimunitní, infekční, operační) nebo autonomní adenom.",
        "Sekundární poruchy: adenomy hypofýzy secernující tropní hormony (např. ACTH) nebo destruující okolní tkáň.",
        "Terciární poruchy: poškození hypothalamu (nádory, úrazy, ischémie).",
        "Receptorová rezistence: genetické mutace receptorů (androgeny) nebo postreceptorové defekty (inzulínová rezistence)."
      ],
      pathogenesis: [
        "Jednoduchá vazba: koncentrace látky (např. glukózy) přímo stimuluje uvolnění hormonu (inzulínu) pro její snížení.",
        "Komplexní osa: Hypothalamus (liberiny/statiny) -> Adenohypofýza (tropní hormony) -> Periferní žláza (efektorové hormony).",
        "Při primárním selhání žlázy klesá sekrece hormonu, což odblokuje negativní zpětnou vazbu a stoupá produkce tropních hormonů v hypofýze."
      ],
      clinicalManifestation: [
        "Syndromy z nadbytku hormonů (hyperfunkce – např. Cushingův syndrom, hypertyreóza, akromegalie).",
        "Syndromy z nedostatku hormonů (hypofunkce – např. Addisonova choroba, myxedém, hypopituitarismus).",
        "Poruchy vnitřního prostředí (glykémie, elektrolytů, osmolality) a celkového metabolismu."
      ],
      diagnostics: [
        "Současné stanovení koncentrace periferního a tropního hormonu (např. volný T4 + TSH) k rozlišení primární a sekundární poruchy.",
        "Funkční dynamické testy: stimulační testy u suspektní hypofunkce (např. synacthenový test) nebo supresní testy u hyperfunkce (dexamethasonový supresní test).",
        "Zobrazovací metody: MRI sely (hypofýza), ultrazvuk a CT periferních žláz."
      ]
    },
    quiz: [
      {
        question: "Jaké laboratorní nálezy v séru jsou typické pro primární periferní hypokortizolismus (Addisonovu chorobu)?",
        options: [
          "Nízký ranní kortizol a nízké ACTH",
          "Vysoký ranní kortizol a vysoké ACTH",
          "Nízký ranní kortizol a vysoké ACTH",
          "Vysoký ranní kortizol a nízké ACTH"
        ],
        correct: 2,
        explanations: [
          "Nesprávně. Nízké ACTH by indikovalo sekundární (hypofyzární) insuficienci nadledvin.",
          "Nesprávně. Addisonova choroba je spojena s nedostatkem kortizolu.",
          "Správně! U primárního selhání nadledvin je poškozena produkce kortizolu. Nízká hladina kortizolu v krvi stimuluje hypofýzu (chybí negativní zpětná vazba), což vede k extrémní sekreci ACTH.",
          "Nesprávně. Toto neodpovídá klinickému obrazu hypofunkce nadledvin."
        ]
      }
    ]
  },

  // spec-2-7: Preeklampsie, tubuly, autoimunity, OSA,

  "spec-2-7": {
    richContent: {
      clinicalPearl: "Preeklampsie je charakterizována triádou hypertenze, proteinurie a otoků po 20. týdnu těhotenství; patofyziologickým základem je porucha placentace a endoteliální dysfunkce.",
      definition: "Preeklampsie je multiorgánový syndrom specifický pro těhotenství, charakterizovaný nově vzniklou hypertenzí a proteinurií po 20. týdnu gestace, způsobený generalizovanou dysfunkcí mateřského cévního endotelu.",
      etiology: [
        "Porucha invaze trofoblastu do mateřských spirálních arterií v děloze, což brání jejich adekvátní remodelaci.",
        "Placentární ischémie s následným uvolňováním humorálních faktorů do oběhu matky.",
        "Rizikové faktory: primiparita, chronická hypertenze matky, diabetes mellitus, obezita, antifosfolipidový syndrom."
      ],
      pathogenesis: [
        "Ischemická placenta produkuje nadbytek rozpustné fms-like tyrosinkinázy-1 (sFlt-1) a rozpustného endoglinu (sEng).",
        "sFlt-1 a sEng vyvazují proangiogenní faktory VEGF (cévní endotelový růstový faktor) a PlGF (placentární růstový faktor) v mateřském oběhu.",
        "Nedostatek volného VEGF a PlGF vede k systémové dysfunkci endotelu matky, poškození glomerulární filtrace (glomerulární endotelióza) a vazospasmu.",
        "Eklampsie vzniká v důsledku edému mozku, ztráty autoregulace mozkového oběhu a vyvolání tonicko-klonických křečí.",
        "HELLP syndrom představuje závažnou formu s mikroangiopatickou hemolýzou (poškození erytrocytů v poškozených cévách), nekrózou hepatocytů (elevace AST/ALT) a spotřební trombocytopenií."
      ],
      clinicalManifestation: [
        "Arteriální hypertenze (krevní tlak >= 140/90 mmHg) a proteinurie (> 300 mg za 24 hodin) po 20. týdnu těhotenství.",
        "Příznaky nitrolebního edému a hypertenze: bolesti hlavy, poruchy vidění (mžitky, rozmazané vidění), epigastrická bolest (otok jater).",
        "Generalizované otoky (obličej, ruce) z důvodu poklesu onkotického tlaku a cévního úniku."
      ],
      diagnostics: [
        "Opakované měření krevního tlaku a stanovení proteinurie v moči.",
        "Stanovení poměru sFlt-1/PlGF v séru matky (zvýšený poměr predikuje rozvoj preeklampsie).",
        "Laboratorní vyšetření krve: trombocyty, jaterní enzymy (AST, ALT), bilirubin, LDH, kreatinin."
      ]
    },
    quiz: [
      {
        question: "Co je hlavním patogenetickým faktorem systémové endoteliózy a hypertenze u preeklampsie?",
        options: [
          "Nadbytek placentárních faktorů sFlt-1 a sEng vyvazujících VEGF a PlGF v mateřském oběhu",
          "Přímá bakteriální infekce dělohy a plodové vody",
          "Deficit estrogenů v časném stadiu puberty matky",
          "Ucpání ledvinných tubulů urolity"
        ],
        correct: 0,
        explanations: [
          "Správně! Ischemická placenta secernuje sFlt-1 a rozpustný endoglin. Tyto molekuly fungují jako 'lapače' pro VEGF a PlGF, což vyvolá deficit těchto růstových faktorů nezbytných pro zdravý mateřský endotel.",
          "Nesprávně. Preeklampsie není způsobena přímou bakteriální infekcí.",
          "Nesprávně. Jedná se o komplikaci těhotenství, s pubertou nesouvisí.",
          "Nesprávně. Urolitiáza nepatří do patogeneze preeklampsie."
        ]
      }
    ]
  },

  "spec-2-8": {
    richContent: {
      clinicalPearl: "Tubulointersticiální nefritida (často indukovaná léky - např. NSAID či antibiotiky) se projevuje sterilní pyurií, eosinofilií a mírnou proteinurií při poklesu renálních funkcí.",
      definition: "Poruchy tubulárního transportu a tubulointersticiální nefritidy představují skupinu onemocnění poškozujících renální tubuly a okolní intersticiální tkáň, což vede k narušení koncentrační schopnosti ledvin, acidobazické rovnováhy a resorpce elektrolytů.",
      etiology: [
        "Akutní tubulointersticiální nefritida (aTIN): nejčastěji poléková (vyvolaná přecitlivělostí na NSAID, beta-laktamová antibiotika, sulfonamidy, PPI), infekční (pyelonefritida, leptospiróza, CMV, EBV) nebo autoimunitní (Sjögrenův syndrom, sarkoidóza).",
        "Chronická tubulointersticiální nefritida (cTIN): způsobená dlouhodobým užíváním analgetik (analgetická nefropatie), intoxikací těžkými kovy (olovo, kadmium), chronickou obstrukcí/refluxem nebo metabolickými poruchami (urátová nefropatie, hyperkalcémie).",
        "Dědičné tubulopatie: Bartterův syndrom (porucha Na-K-2Cl v Henleově kličce), Gitelmanův syndrom (porucha Na-Cl v distálním tubulu), Liddleův syndrom, Fanconiho syndrom (generalizovaná dysfunkce proximálního tubulu)."
      ],
      pathogenesis: [
        "Imunopatologická reakce u aTIN: Lék funguje jako hapten, který vyvolá imunitní odpověď (nejčastěji opožděný IV. typ přecitlivělosti s infiltrací T-lymfocytů a makrofágů, nebo I. typ s účastí IgE a eozinofilů). Zánětlivý infiltrát a edém v intersticiu poškozují tubulární buňky a vedou k poklesu GFR.",
        "Renální tubulární acidóza (RTA): 1. Distální RTA (typ I): Porucha sekrece H+ v interkalárních buňkách sběrného kanálku, což vede k neschopnosti okyselit moč pod pH 5.3 a metabolické acidóze s hypokalémií. 2. Proximální RTA (typ II): Porucha resorpce HCO3- v proximálním tubulu vedoucí k hydrogenuhličitanovému deficitu. 3. Typ IV RTA: Nedostatek či rezistence na aldosteron, způsobující acidózu s hyperkalémii.",
        "Bartterův vs. Gitelmanův syndrom: Bartterův syndrom napodobuje účinek kličkových diuretik (ztráty soli, hypokalémie, metabolická alkalóza a hyperkalciurií). Gitelmanův syndrom napodobuje účinek thiazidových diuretik (hypokalémie, metabolická alkalóza, hypomagnezémie, hypokalciurie)."
      ],
      clinicalManifestation: [
        "Polyurie, polydipsie (nadměrná žízeň) a snížená koncentrační schopnost ledvin (isostenurie).",
        "Svalová slabost a křeče z hypokalémie, případně metabolická acidóza (RTA) s hyperventilací (Kussmaulovo dýchání).",
        "U akutní TIN: horečka, kožní exantém (vyrážka), arthralgie (bolesti kloubů) a možný rozvoj akutního poškození ledvin s oligurií."
      ],
      diagnostics: [
        "Vyšetření moči: proteinurie (tubulární - nízká molekulární hmotnost, do 2 g/den), leukocyturie (u TIN s přítomností eozinofilů), glykosurie bez hyperglykémie (Fanconiho syndrom).",
        "Biochemické vyšetření krve: urea, kreatinin, elektrolyty (Na, K, Cl, Ca, Mg), Astrup (pH, HCO3-).",
        "Biopsie ledvin (zlatý standard pro odlišení TIN od glomerulonefritid)."
      ]
    },
    quiz: [
      {
        question: "Která biochemická odchylka v moči je charakteristická pro izolované poškození proximálního tubulu (např. u Fanconiho syndromu)?",
        options: [
          "Masivní glomerulární proteinurie nad 5 g/den s přítomností IgG",
          "Renální glykosurie, aminokyselinurie a fosfaturie při normální hladině glukózy v krvi",
          "Extrémní alkalizace moči na pH 8.5 s přítomností struvitů",
          "Nález hematurie s dysmorfními erytrocyty"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Masivní proteinurie nad 3.5 g/den značí nefrotický syndrom (glomerulární poškození).",
          "Správně! Proximální tubulus resorbuje většinu glukózy, aminokyselin a fosfátů. Jeho selektivní poškození vede k jejich úniku do moči (glykosurie, aminokyselinurie) přestože hladiny v krvi jsou v normě.",
          "Nesprávně. Toto je typické pro infekci ureáza-pozitivními bakteriemi u struvitové litiázy.",
          "Nesprávně. Dysmorfní erytrocyty svědčí o glomerulárním krvácení."
        ]
      },
      {
        question: "Jak se patofyziologicky liší renální tubulární acidóza typu I (distální) od typu II (proximální)?",
        options: [
          "U typu I je zvýšená filtrace glukózy, u typu II je zablokována.",
          "U typu I (distální) jsou ledviny neschopné secernovat vodíkové ionty (H+) v distálním tubulu a moč zůstává alkalická (pH > 5.3) i při acidóze, zatímco u typu II (proximální) je narušena resorpce hydrogenuhličitanů (HCO3-) v proximálním tubulu.",
          "Typ I postihuje pouze játra, typ II pouze srdce.",
          "U typu I dochází k hyperkalémii, u typu II k hypokalémii."
        ],
        correct: 1,
        explanations: [
          "Nesprávně. RTA se týká výhradně transportu kyselin a zásad, nikoli glukózy.",
          "Správně! Distální RTA (typ I) je charakterizována selháním H+-ATPázy v interkalárních buňkách sběrného kanálku, takže tělo nedokáže vyloučit H+ a pH moči neklesne pod 5,3 ani při systémové acidóze. Proximální RTA (typ II) je poruchou kotransportéru Na/HCO3 nebo karboanhydrázy v proximálním tubulu, což vede k neschopnosti resorbovat hydrogenuhličitany.",
          "Nesprávně. Obě formy jsou čistě renální tubulární patologie.",
          "Nesprávně. U obou forem (typ I i typ II) je typicky přítomna hypokalémie (ztráty draslíku), hyperkalémie je charakteristická pro typ IV RTA."
        ]
      }
    ]
  },

  "spec-2-9": {
    richContent: {
      clinicalPearl: "U systémového lupus erytematodes (SLE) jsou tkáňová poškození způsobena ukládáním cirkulujících imunokomplexů (reakce III. typu) v cévách, kloubech, kůži a ledvinách.",
      definition: "Systémová autoimunitní onemocnění (kolagenózy) jsou chronická zánětlivá onemocnění způsobená ztrátou autotolerance, při nichž imunitní systém napadá různé tkáně a orgány vlastního těla, což vede k multiorgánovému poškození.",
      etiology: [
        "Genetická predispozice (zejména asociace s určitými HLA alelami, např. HLA-DR4 u revmatoidní artritidy).",
        "Spouštěče z vnějšího prostředí: virové a bakteriální infekce, UV záření (indukuje apoptózu keratinocytů u SLE), stres, některé léky.",
        "Hormonální vlivy (estrogeny zesilují imunitní odpověď, což vysvětluje výrazně vyšší prevalenci u žen)."
      ],
      pathogenesis: [
        "Ztráta autotolerance vede k aktivaci autoreaktivních T- a B-lymfocytů a tvorbě autoprotilátek.",
        "Systémový lupus erythematodes (SLE): tvorba protilátek proti jaderným antigenům (ANA, anti-dsDNA). Ty tvoří cirkulující imunokomplexy, které se ukládají v cévních stěnách, kloubech a glomerulech ledvin, což spouští komplement a zánět (vaskulitida, nefritida).",
        "Revmatoidní artritida (RA): zánětlivá infiltrace synovie kloubu (synovitida) vede k tvorbě granulační tkáně (pannus), která destruuje kloubní chrupavku a kost.",
        "Systémová sklerodermie: autoimunitní vaskulopatie a aktivace fibroblastů vede k nadměrnému ukládání kolagenu a fibrotizaci kůže a vnitřních orgánů.",
        "Sjögrenův syndrom: autoimunitní destrukce exokrinních žláz (slzné, slinné) lymfocytárním infiltrátem."
      ],
      clinicalManifestation: [
        "SLE: motýlovitý exantém na obličeji, artritida, lupusová nefritida, serozitidy (pleuritida, perikarditida), únava.",
        "RA: symetrická bolest a ranní ztuhlost drobných kloubů rukou a nohou, kloubní deformity (ulnární deviace prstů).",
        "Sklerodermie: Raynaudův fenomén (záchvatovité zbělení prstů chladem), tuhnutí kůže obličeje (maskovitý obličej), dysfágie.",
        "Sjögrenův syndrom: keratoconjunctivitis sicca (suchost očí, pocit písku v očích) a xerostomie (suchost v ústech)."
      ],
      diagnostics: [
        "Laboratorní průkaz autoprotilátek: ANA (vysoce senzitivní u SLE), anti-dsDNA a anti-Sm (specifické pro SLE); RF (revmatoidní faktor) a anti-CCP (vysoce specifické pro RA); anti-SSA a anti-SSB (Sjögrenův syndrom).",
        "Markery zánětu: elevace CRP a sedimentace erytrocytů (FW).",
        "Rentgenové snímky kloubů u RA (průkaz erozí a zúžení kloubních štěrbin)."
      ]
    },
    quiz: [
      {
        question: "Který imunopatologický mechanismus je klíčový pro rozvoj orgánového poškození (např. nefritidy) u Systémového lupusu erythematodes (SLE)?",
        options: [
          "Typ III imunopatologické reakce - ukládání cirkulujících imunokomplexů (antigen-protilátka) v tkáních a následná aktivace komplementu",
          "Typ I hypersenzitivní reakce zprostředkovaná IgE a degranulací žírných buněk",
          "Přímé toxické působení kyseliny močové na buněčné membrány",
          "Nervosvalová blokáda protilátkami proti acetylcholinovému receptoru"
        ],
        correct: 0,
        explanations: [
          "Správně! SLE je prototypem onemocnění vyvolaného imunokomplexy (reakce III. typu). Protilátky proti jaderným strukturám (např. anti-dsDNA) tvoří s antigeny komplexy, které se zachycují v cévách a glomerulech (lupusová nefritida), kde vyvolají zánět a poškození tkání.",
          "Nesprávně. Reakce I. typu (IgE) se uplatňuje u alergií a anafylaxe.",
          "Nesprávně. Kyselina močová způsobuje dnu, nikoliv SLE.",
          "Nesprávně. Protilátky proti AChR způsobují myasthenia gravis."
        ]
      }
    ]
  },

  "spec-2-10": {
    richContent: {
      clinicalPearl: "Obstrukční spánková apnoe (OSA) vede k opakované noční hypoxii, což stimuluje sympatikus, vyvolává endoteliální dysfunkce a je významným rizikovým faktorem pro hypertenzi.",
      definition: "Poruchy spánku zahrnují stavy narušující kvalitu, délku a časování spánku. Obstrukční spánková apnoe (OSA) je závažné onemocnění charakterizované opakovaným kolapsem horních dýchacích cest během spánku, což vede k zástavám dechu (apnoím) a chronické intermitentní hypoxii.",
      etiology: [
        "Obezita (zejména akumulace tuku v oblasti krku zvyšující mechanický tlak na hltan).",
        "Anatomické poměry: mikrognatie (malá dolní čelist), makroglosie (velký jazyk), hypertrofie tonzil (zejména u dětí).",
        "Faktory snižující svalový tonus: alkohol před spaním, sedativa, myorelaxancia, stárnutí."
      ],
      pathogenesis: [
        "Během spánku fyziologicky klesá svalový tonus. U predisponovaných jedinců to vede k úplnému nebo částečnému uzávěru (kolapsu) lumen hltanu při nádechu.",
        "Kolaps dýchacích cest vyvolá apnoi (zástavu dechu na >= 10 sekund) nebo hypopnoi, což vede k poklesu tlaku kyslíku (O2) a vzestupu oxidu uhličitého (CO2) v krvi.",
        "Hypoxie a hyperkapnie stimulují chemoreceptory a aktivují sympatický nervový systém, což vyvolá mikroprobuzení (arousal), které obnoví svalový tonus hltanu a umožní nádech (často doprovázený hlasitým zachrápáním).",
        "Opakovaná fragmentace spánku a sympatická aktivita vedou k endoteliální dysfunkci, inzulínové rezistenci, arteriální hypertenzi a zvýšenému kardiovaskulárnímu riziku."
      ],
      clinicalManifestation: [
        "Hlasité, nepravidelné chrápání střídané tichými apnoickými pauzami (často referováno partnerem).",
        "Výrazná denní spavost (hypersomnie), únava, ranní bolesti hlavy, poruchy soustředění a kognitivních funkcí.",
        "Rozvoj rezistentní arteriální hypertenze, plicní hypertenze a srdečních arytmií."
      ],
      diagnostics: [
        "Polysomnografie (PSG) ve spánkové laboratoři: monitorování EEG, EKG, dýchání, saturace O2 a pohybů těla.",
        "Limitovaná polygrafie (domácí screeningový test monitorující saturaci, puls a dechové úsilí).",
        "Klíčový ukazatel: AHI (Apnea-Hypopnea Index) – průměrný počet apnoí a hypopnoí za hodinu spánku (AHI >= 5 je patologické)."
      ]
    },
    quiz: [
      {
        question: "Co je bezprostředním patofyziologickým spouštěčem mikroprobuzení (arousalu) na konci apnoické pauzy u pacientů s OSA?",
        options: [
          "Extrémní nárůst krevního tlaku stimulující baroreceptory",
          "Rozvoj hypoxémie a hyperkapnie detekovaný chemoreceptory, doprovázený dechovým úsilím proti uzavřeným dýchacím cestám",
          "Pokles srdeční frekvence pod 30 tepů za minutu",
          "Náhlá sekrece melatoninu z epifýzy"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Baroreceptory dech nestartují přímo.",
          "Správně! Během apnoe klesá pO2 a roste pCO2. Stimulace chemoreceptorů a rostoucí úsilí dýchacích svalů překonat překážku vysílají silné signály do mozkové kůry, což vede k probuzení (arousalu), zvýšení tonu svalů hltanu a otevření dýchacích cest.",
          "Nesprávně. Bradykardie doprovází apnoi, ale arousal je vyvolán metabolickými signály a dechovým úsilím.",
          "Nesprávně. Melatonin spánek navozuje, mikroprobuzení nezpůsobuje."
        ]
      }
    ]
  },

"spec-2-11": {
    richContent: {
      clinicalPearl: "Věkem podmíněná makulární degenerace (VPMD) postihuje oblast žluté skvrny a vede ke ztrátě centrálního vidění, přičemž periferní vidění zůstává zachováno.",
      definition: "Sensorické deficity postihující analyzátor sluchu (převodní a percepční vady) a zraku (glaukom, katarakta, retinopatie).",
      etiology: [
        "Presbyakuze (stárnutím navozená ztráta sluchu), dlouhodobá expozice hluku (akustické trauma).",
        "Ototoxické látky poškozující vláskové buňky (aminoglykosidy, kličková diuretika, cisplatina).",
        "Glaukom (zelený zákal): porucha odtoku komorové tekutiny trabekulární síťovinou.",
        "Katarakta (šedý zákal): neenzymatická glykace a agregace proteinů čočky (věk, diabetes)."
      ],
      pathogenesis: [
        "Převodní porucha sluchu: bariéra v přenosu zvuku ve zvukovodu či středouší (vosk, zánět, otoskleróza kůstek).",
        "Percepční porucha sluchu: destrukce řasinkových buněk v Cortiho orgánu nebo degenerace n. vestibulocochlearis.",
        "Glaukom: vzestup nitroočního tlaku utlačuje a poškozuje axony gangliových buněk sítnice v oblasti papily zrakového nervu.",
        "Retinopatie (diabetická): mikrovaskulární poškození kapilár sítnice, ztráta pericytů, ischémie a neovaskularizace."
      ],
      clinicalManifestation: [
        "Nedoslýchavost (zejména vysokých frekvencí u presbyakuze), tinitus (šelest v uších).",
        "Výpadky zorného pole (skotomy) začínající v periférii (glaukom), postupné bezbolestné zamlžení vidění (katarakta).",
        "Fluktující ostrost vidění, krvácení do sklivce a trakční odchlípení sítnice (diabetická retinopatie)."
      ],
      diagnostics: [
        "Audiometrie (rozliší kostní a vzdušné vedení u převodních vs percepčních vad) a tympanometrie.",
        "Tonometrie (měření nitroočního tlaku), perimetrie (zorné pole) a oftalmoskopie očního pozadí.",
        "Optická koherentní tomografie (OCT) k detailnímu zobrazení vrstev sítnice a terče zrakového nervu."
      ]
    },
    quiz: [
      {
        question: "Která z následujících patologií vede ke vzniku percepční (senzorineurální) nedoslýchavosti?",
        options: [
          "Nahromadění ušního mazu (cerumenu) ve zvukovodu",
          "Poškození vláskových buněk v hlemýždi působením ototoxických antibiotik (např. gentamicinu)",
          "Ztuhnutí kloubů středoušních kůstek (otoskleróza)",
          "Perforace bubínku po akustickém traumatu"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Cerumen působí převodní nedoslýchavost.",
          "Správně! Ototoxické látky ničí přímo smyslové vláskové buňky ve vnitřním uchu, což vede k trvalé percepční poruše sluchu.",
          "Nesprávně. Otoskleróza je klasickým příkladem převodní nedoslýchavosti.",
          "Nesprávně. Perforace bubínku narušuje mechanický přenos zvuku, jde tedy o převodní vadu."
        ]
      }
    ]
  },

  // spec-2-9: Poruchy menstruačního cyklu,

"spec-2-12": {
    richContent: {
      clinicalPearl: "Syndrom polycystických ovárií (PCOS) je spojen s inzulínovou rezistencí a hyperandrogenismem, což narušuje zrání folikulů a vede k anovulačním cyklům.",
      definition: "Poruchy menstruačního cyklu a dysfunkce osy hypothalamus-hypofýza-ovaria (HPO), projevující se jako amenorea, nepravidelné krvácení nebo anovulační cykly.",
      etiology: [
        "Syndrom polycystických ovarií (PCOS) – nejčastější příčina anovulační neplodnosti.",
        "Hypotalamická amenorea (vyvolaná stresem, anorexií, podvýživou, extrémní fyzickou zátěží).",
        "Hyperprolaktinémie (prolaktinom hypofýzy, vedlejší účinky antipsychotik).",
        "Sheehanův syndrom (poporodní nekróza hypofýzy po těžkém krvácení)."
      ],
      pathogenesis: [
        "PCOS: narušená pulzní sekrece GnRH stimuluje nadměrnou sekreci LH, což vede k hyperprodukci androgenů v ovariích a zástavě zrání folikulů.",
        "Hypotalamická amenorea: energetický deficit tlumí sekreci GnRH, což vede k deficitu gonadotropinů (LH, FSH) a hypoestrogenismu.",
        "Hyperprolaktinémie: vysoký prolaktin tlumí sekreci GnRH, což přímo blokuje ovulační cyklus.",
        "Sheehanův syndrom: ischemická destrukce buněk hypofýzy vede k panhypopituitarismu (výpadek LH, FSH, TSH, ACTH)."
      ],
      clinicalManifestation: [
        "Amenorea (primární nebo sekundární), oligomenorea (prodloužený cyklus).",
        "Hirsutismus (nadměrné ochlupení), akné, androidní obezita a neplodnost (typické u PCOS).",
        "Galaktorea (sekrece mléka mimo kojení u hyperprolaktinémie) a osteoporóza z deficitu estrogenů."
      ],
      diagnostics: [
        "Hormonální profil: stanovení hladin LH, FSH, estradiolu, progesteronu, prolaktinu a volného testosteronu.",
        "Sonografické vyšetření malé pánve (detekce cystického vzhledu ovarií u PCOS a tloušťky endometria).",
        "MRI sely u podezření na adenom hypofýzy secernující prolaktin."
      ]
    },
    quiz: [
      {
        question: "Jakým mechanismem způsobuje hyperprolaktinémie sekundární amenoreu?",
        options: [
          "Přímou destrukcí folikulů ve vaječníku",
          "Inhibicí pulzní sekrece gonadotropin-releasing hormonu (GnRH) v hypothalamu, což vede k poklesu LH a FSH",
          "Stimulací nadměrné sekrece progesteronu z corpus luteum",
          "Navozením destrukce děložní sliznice"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Prolaktin neničí folikuly přímo.",
          "Správně! Vysoké hladiny prolaktinu tlumí uvolňování GnRH v hypothalamu. Následkem toho klesá stimulace hypofýzy (nízké LH a FSH) a vaječníky netvoří estrogeny nezbytné pro menstruační cyklus.",
          "Nesprávně. Prolaktin netlumí cyklus přes stimulaci progesteronu.",
          "Nesprávně. Prolaktin neničí sliznici dělohy."
        ]
      }
    ]
  },

  // spec-2-10: Poruchy kostního metabolismu,

"spec-2-13": {
    richContent: {
      clinicalPearl: "U osteomalacie (rachitidy u dětí) dochází k poruše mineralizace nově tvořeného osteoidu z důvodu nedostatku vitamínu D, na rozdíl od osteoporózy, kde klesá celkové množství kostní hmoty.",
      definition: "Metabolická onemocnění skeletu charakterizovaná poklesem celkové kostní hmoty (osteoporóza) nebo poruchou mineralizace nově tvořeného osteoidu (osteomalacie, u dětí rachitida).",
      etiology: [
        "Osteoporóza: postmenopauzální deficit estrogenů, senilní involuce, dlouhodobá léčba glukokortikoidy (steroidní osteoporóza).",
        "Osteomalacie a rachitida: nedostatečný příjem vitaminu D, malabsorpce (celiakie), renální tubulární poruchy.",
        "Renální osteodystrofie: chronické selhání ledvin s poklesem hydroxylace vitaminu D a retencí fosfátů."
      ],
      pathogenesis: [
        "Osteoporóza: převaha aktivity osteoklastů nad osteoblasty. Deficit estrogenů zvyšuje sekreci RANKL a snižuje produkci osteoprotegerinu (OPG), což urychluje kostní resorpci.",
        "Osteomalacie / Rachitida: nedostatek aktivního vitaminu D ($1,25(OH)_2D$) brání vstřebávání vápníku a fosforu ve střevě. Nedostatečná saturace extracelulární tekutiny těmito ionty znemožňuje depozici hydroxyapatitu do osteoidní matrice.",
        "Sekundární hyperparatyreóza: hypokalcémie stimuluje příštítná tělíska k nadprodukci PTH, což vede k další demineralizaci kostí."
      ],
      clinicalManifestation: [
        "Osteoporóza: asymptomatická až do vzniku zlomeniny (kompresivní zlomeniny obratlů, zlomenina krčku femuru, Collesova zlomenina radia). Vznik kyfózy (vdovský hrb).",
        "Rachitida: deformity dlouhých kostí dolních končetin (nohy do O nebo X), rachitický růženec na žebrech, opožděný uzávěr fontanel.",
        "Osteomalacie: difúzní tupé bolesti kostí (zejména pánev a dolní končetiny) a proximální svalová slabost."
      ],
      diagnostics: [
        "Dvouenergetická rentgenová absorpciometrie (DXA) – měření kostní minerální hustoty (BMD). Osteoporóza je definována T-skóre $\\le -2.5$.",
        "Laboratorní parametry: hladiny vápníku, fosforu, alkalické fosfatázy (zvýšená u osteomalacie), PTH a 25-hydroxyvitaminu D v séru.",
        "Kostní markery: osteokalcin (novotvorba), CTx (resorpce)."
      ]
    },
    quiz: [
      {
        question: "Co je hlavním patofyziologickým rozdílem mezi osteoporózou a osteomalacií?",
        options: [
          "U osteoporózy chybí pouze vápník, u osteomalacie chybí kolagen",
          "U osteoporózy dochází k úbytku celkové kostní tkáně jako celku (organické i minerální složky), zatímco u osteomalacie je narušena specificky mineralizace organického osteoidu",
          "Osteomalacie postihuje výhradně kloubní chrupavku",
          "Osteoporóza vzniká pouze u dětí s nedostatkem vitaminu D"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Kolagen u osteomalacie tvořen je, chybí jeho mineralizace.",
          "Správně! Osteoporóza představuje kvantitativní úbytek normálně mineralizované kosti (kost je křehká). Osteomalacie je kvalitativní porucha, kdy se tvoří měkká, nedostatečně mineralizovaná kost (kosti se deformují a bolí).",
          "Nesprávně. Osteomalacie je choroba kosti, nikoliv chrupavky.",
          "Nesprávně. Nedostatek vitaminu D u dětí způsobuje rachitidu. Osteoporóza je typická pro dospělé po menopauze."
        ]
      }
    ]
  },

  // spec-2-11: Onemocnění žlučníku a žlučových cest,

"spec-2-14": {
    richContent: {
      clinicalPearl: "Choledocholitiáza (kámen ve žlučovodu) vyvolá obstrukční ikterus (zvýšený konjugovaný bilirubin) a acholickou (světlou) stolici kvůli chybějícímu sterkobilinu.",
      definition: "Zánětlivá a litiatická onemocnění žlučníku (cholecystolitiáza, cholecystitida) a žlučových cest (choledocholitiáza, cholangoitida) s rizikem obstrukce odtoku žluči.",
      etiology: [
        "Supersaturace žluči cholesterolem, snížená sekrece žlučových kyselin a hypomotilita žlučníku.",
        "Rizikové faktory (4F): Female (ženské pohlaví), Fat (obezita), Fertile (plodnost), Forty (věk nad 40 let).",
        "Bakteriální infekce (E. coli, Klebsiella) při stáze žluči nad překážkou."
      ],
      pathogenesis: [
        "Cholecystolitiáza: krystalizace cholesterolu či bilirubinu a vznik konkrementů ve žlučníku.",
        "Akutní cholecystitida: zaklesnutí kamene v ductus cysticus vyvolá distenzi žlučníku, ischemii stěny a sterilní chemický zánět, který je často sekundárně bakteriálně infikován.",
        "Choledocholitiáza a cholangoitida: kámen vycestuje do ductus choledochus, způsobí mechanickou překážku odtoku žluči (cholestáza) a městnání. Stagnující žluč nad překážkou se infikuje bakteriemi stoupajícími z duodena."
      ],
      clinicalManifestation: [
        "Biliární kolika: náhlá, krutá kolikovitá bolest v pravém podžebří s propagací pod pravou lopatku, často spuštěná tučným jídlem.",
        "Murphyho příznak (bolestivá zástava nádechu při palpaci pod pravým žeberním obloukem) u cholecystitidy, doprovázená horečkou.",
        "Charcotova triáda u cholangoitidy: horečka s třesavkou, biliární kolika a obstrukční ikterus (žloutenka s tmavou močí a acholickou stolicí)."
      ],
      diagnostics: [
        "Ultrasonografie břicha: vysoce senzitivní metoda k detekci kamenů (akustický stín) a ztluštění stěny žlučníku nad 4 mm.",
        "Laboratorní markery cholestázy (elevace konjugovaného bilirubinu, ALP, GMT) a zánětu (leukocytóza, CRP).",
        "ERCP (endoskopická retrográdní cholangiopankreatografie) s možností terapeutického odstranění kamene z choledochu (papilotomie)."
      ]
    },
    quiz: [
      {
        question: "Který z následujících projevů je typický pro kompletní obstrukci ductus choledochus (choledocholitiázu)?",
        options: [
          "Tmavá stolice a světlá moč",
          "Acholická (světlá, jílovitá) stolice a tmavá moč s obsahem bilirubinu",
          "Hypoglykémie a metabolická acidóza",
          "Extrémní nárůst nekonjugovaného bilirubinu bez ovlivnění moči"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. U obstrukce je tomu přesně naopak.",
          "Správně! Blokáda žlučovodu brání odchodu konjugovaného bilirubinu do střeva, stolice proto ztrácí barvu (je acholická). Konjugovaný bilirubin se hromadí v krvi a jelikož je rozpustný ve vodě, ledviny ho filtrují do moči, která tmavne.",
          "Nesprávně. Obstrukce žlučovodu nemá přímý vliv na glykémii.",
          "Nesprávně. Nekonjugovaný bilirubin stoupá u hemolýzy a neprochází ledvinami."
        ]
      }
    ]
  },

  // spec-2-12: Endokrinní ledviny, bazální ganglia, Parkinson, limbický systém, mícha,

  "spec-2-15": {
    richContent: {
      clinicalPearl: "Snížená sekrece erytropoetinu a porucha hydroxylace vitamínu D na aktivní kalcitriol jsou hlavními endokrinními důsledky chronického selhání ledvin.",
      definition: "Ledviny mají významné endokrinní funkce, produkují hormony (renin, erytropoetin, aktivní vitamin D - kalcitriol) a působí jako cílový orgán for jiné hormony. Poruchy těchto funkcí doprovázejí zejména chronická onemocnění ledvin.",
      etiology: [
        "Chronické onemocnění ledvin (CKD) jakékoliv příčiny (diabetická nefropatie, hypertenzní nefroskleróza, chronické glomerulonefritidy), vedoucí k postupnému zániku funkčního parenchymu ledvin.",
        "Renální ischémie vyvolaná stenózou renální tepny (fibromuskulární dysplázie, ateroskleróza) stimulující juxtaglomerulární buňky.",
        "Genetické defekty: mutace genu pro 1a-hydroxylázu (způsobuje pseudodeficienci vitaminu D typ I) nebo mutace receptoru pro vitamin D.",
        "Nádory ledvin produkující hormony (reninom)."
      ],
      pathogenesis: [
        "Erytropoetinová osa: Erytropoetin (EPO) je glykoproteinový hormon syntetizovaný převážně peritubulárními intersticiálními buňkami (fibroblasty) v ledvinné kůře v reakci na hypoxii. Při chronickém poškození a fibrotizaci ledvin tyto buňky zanikají nebo se mění na myofibroblasty, které ztrácejí schopnost produkovat EPO, což vede k poklesu stimulace erytropoézy a rozvoji anémie.",
        "Osa vitaminu D a vápníku: Ledviny obsahují enzym 1a-hydroxylázu (v buňkách proximálního tubulu), který převádí 25-hydroxyvitamin D na aktivní kalcitriol. Při CKD klesá aktivita 1a-hydroxylázy (vlivem úbytku tubulů a vzestupu FGF-23). Nedostatek kalcitriolu snižuje aktivní vstřebávání vápníku a fosfátů v tenkém střevě, což vede k hypokalcémii.",
        "Sekundární hyperparatyreóza a kostní obrat: Současně dochází při poklesu GFR k retenci fosfátů, které přímo stimulují sekreci parathormonu (PTH) a vážou volný vápník v krvi. Hypokalcémie, hyperfosfatémie a deficit kalcitriolu stimulují hyperplázii příštítných tělísek a masivní sekreci PTH, což vede k odbourávání kostí (renální osteodystrofie).",
        "Renin-angiotenzin-aldosteronový systém (RAAS): Juxtaglomerulární buňky secernují renin při poklesu perfuzního tlaku, snížení dodávky NaCl k macula densa nebo stimulaci sympatikem. Renin aktivuje kaskádu RAAS, což vede k tvorbě Angiotenzinu II (silná vazokonstrikce) a aldosteronu (retence sodíku a vody) a rozvoji závažné hypertenze."
      ],
      clinicalManifestation: [
        "Renální anémie (normocytární, normochromní) projevující se únavou, bledostí, dušností a sníženou kognitivní funkcí.",
        "Renální osteodystrofie (bolesti kostí, zvýšené riziko patologických zlomenin, kalcifylaxe) v důsledku sekundární hyperparatyreózy.",
        "Renální hypertenze (často refrakterní a závažná, zatěžující levé srdce)."
      ],
      diagnostics: [
        "Laboratorní vyšetření: krevní obraz (hemoglobin, hematokrit), vápník, fosfor, PTH (parathormon), urea, kreatinin, eGFR.",
        "Stanovení hladiny erytropoetinu a aktivního vitaminu D (kalcitriolu) v séru.",
        "Měření krevního tlaku a duplexní sonografie ledvinných tepen (u podezření na stenózu)."
      ]
    },
    quiz: [
      {
        question: "Jakým patofyziologickým mechanismem vede chronické selhání ledvin k rozvoji sekundární hyperparatyreózy?",
        options: [
          "Nedostatkem hydroxylace vitaminu D a retencí fosfátů ledvinami, což způsobuje hypokalcémii, která stimuluje příštítná tělíska k sekreci PTH",
          "Přímou stimulací příštítných tělísek hromadícím se močovým dusíkem (ureou)",
          "Nadprodukcí reninu, který přímo stimuluje buňky příštítných tělísek",
          "Zvýšenou ztrátou PTH do moči tubulárním systémem"
        ],
        correct: 0,
        explanations: [
          "Správně! Ledviny za normálních okolností aktivují vitamin D a vylučují fosfáty. Při jejich selhání klesá kalcitriol (snižuje se absorpce Ca ve střevě) a stoupá fosforem vyvolaná hypokalcémie. Nízká hladina volného vápníku v krvi stimuluje příštítná tělíska k masivní sekreci PTH.",
          "Nesprávně. Urea přímo příštítná tělíska nestimuluje.",
          "Nesprávně. Renin působí na angiotenzinogen, nikoli na příštítná tělíska.",
          "Nesprávně. PTH se do moči významně neztrácí, jeho hladina v krvi stoupá."
        ]
      },
      {
        question: "Jaký vliv má zvýšená hladina fibroblastového růstového faktoru 23 (FGF-23) u pacientů s chronickým selháním ledvin?",
        options: [
          "FGF-23 stimuluje tvorbu erytropoetinu v ledvinách.",
          "FGF-23 je secernován osteocyty v reakci na retenci fosfátů; zvyšuje vylučování fosfátů močí a tlumí aktivitu 1a-hydroxylázy v ledvinách, což vede k dalšímu poklesu hladiny kalcitriolu.",
          "FGF-23 působí jako silný vazodilatátor snižující krevní tlak.",
          "Způsobuje ukládání cholesterolu do stěny cév."
        ],
        correct: 1,
        explanations: [
          "Nesprávně. FGF-23 nemá přímou souvislost s erytropoézou.",
          "Správně! FGF-23 (fibroblast growth factor 23) je tvořen osteocyty při hyperfosfatémii. Zvyšuje vylučování fosfátů v proximálním tubulu a zároveň potlačuje syntézu kalcitriolu (tlumí 1a-hydroxylázu), což dále prohlubuje hypokalcémii.",
          "Nesprávně. FGF-23 neovlivňuje cévní tonus přímo jako vazodilatátor.",
          "Nesprávně. FGF-23 přímo neovlivňuje metabolismus a ukládání lipidů."
        ]
      }
    ]
  },

  "spec-2-16": {
    richContent: {
      clinicalPearl: "U Parkinsonovy nemoci vede degenerace dopaminergních neuronů v substantia nigra k převaze cholinergní aktivity v bazálních gangliích, což způsobuje rigiditu, tremor a hypokinézi.",
      definition: "Poruchy bazálních ganglií (např. Parkinsonova nemoc) vedou k narušení kontroly a modulace volní motoriky. Poruchy limbického systému postihují zpracování emocí, paměť a autonomní reakce.",
      etiology: [
        "Parkinsonova nemoc: neurodegenerativní proces spojený s degenerací dopaminergních neuronů v substantia nigra pars compacta a hromaděním Lewyho tělísek (alfa-synuklein).",
        "Poruchy limbického systému: traumata spánkového laloku, ischémie, virová encefalitida (herpes simplex), Alzheimerova choroba."
      ],
      pathogenesis: [
        "Parkinson: Deficit dopaminu ve striatu vede k nerovnováze mezi přímou (facilitující pohyb) a nepřímou (tlumící pohyb) dráhou bazálních ganglií. Převaha nepřímé dráhy vede k nadměrnému útlumu motorické kůry přes thalamus.",
        "Limbický systém: Poškození hippokampu narušuje konsolidaci paměťové stopy (anterográdní amnézie). Poškození amygdaly narušuje emoční zpracování (strach, agrese)."
      ],
      clinicalManifestation: [
        "Parkinson: Klasická triáda - klidový třes (tremor), rigidita (zvýšený svalový tonus se syndromem ozubeného kola), bradykinéza (pomalost pohybu) až akineze. Dále posturální nestabilita (pády) a hypomimie (maskovitý obličej).",
        "Limbický systém: Poruchy paměti (Korsakovův syndrom, Alzheimerova demence), emoční labilita, Klüver-Bucy syndrom (hyperorálnost, hypersexualita, absence strachu při oboustranném poškození amygdaly)."
      ],
      diagnostics: [
        "Klinické neurologické vyšetření (hodnocení motoriky, třesu, chůze a kognitivních testů jako MMSE).",
        "MRI mozku k vyloučení ložiskových lézí (nádory, CMP) a posouzení atrofie hippokampů.",
        "DaTSCAN (SPECT s ligandem pro dopaminergní transportéry) k průkazu deficitu dopaminergních zakončení ve striatu."
      ]
    },
    quiz: [
      {
        question: "Která z následujících patofyziologických změn v bazálních gangliích je přímou příčinou bradykinézy u Parkinsonovy nemoci?",
        options: [
          "Deficit dopaminu ze substantia nigra vede k nedostatečné stimulaci striata, což způsobí nadměrný útlum thalamu a motorické kůry",
          "Nadbytek acetylcholinu v mozkové kůře, který ničí motorické neurony",
          "Destrukce motoneuronů v předních rozích míšních",
          "Blokáda sodíkových kanálů na nervosvalové ploténce"
        ],
        correct: 0,
        explanations: [
          "Správně! Degenerace dopaminergních neuronů substantia nigra pars compacta vede k deficitu dopaminu ve striatu. To zvýší aktivitu tlumivých výstupních drah bazálních ganglií, které utlumí thalamus, což následně sníží stimulaci motorické kůry a vyvolá bradykinézu.",
          "Nesprávně. Acetylcholinové neurony neumírají a neničí přímo motorickou kůru.",
          "Nesprávně. Motoneurony v míše jsou poškozeny u ALS (amyotrofické laterální sklerózy), ne u Parkinsonovy nemoci.",
          "Nesprávně. Sodíkové kanály na ploténce nejsou u Parkinsonovy nemoci postiženy."
        ]
      }
    ]
  },

  "spec-2-17": {
    richContent: {
      clinicalPearl: "Míšní šok po akutním poranění míchy se projevuje dočasnou ztrátou všech reflexů, motorické a senzorické aktivity pod úrovní léze a rozvojem chabé parézy.",
      definition: "Poranění míchy a transverzální léze míšní vedou k přerušení motorických, senzitivních a autonomních drah mezi mozkem a periferií pod úrovní poškození, což vede k plegii, anestezii a dysfunkci vnitřních orgánů.",
      etiology: [
        "Trauma páteře (autonehody, pády, sportovní úrazy, skoky do vody) s frakturou a dislokací obratlů.",
        "Komprese míchy: spinální tumory, metastázy, epidurální absces, výhřez meziobratlové ploténky.",
        "Ischémie míchy (uzávěr a. spinalis anterior)."
      ],
      pathogenesis: [
        "Akutní fáze - Míšní šok: bezprostředně po úrazu dochází k dočasnému vyhasnutí veškeré reflexní aktivity pod úrovní léze z důvodu náhlé ztráty descendentní facilitace z mozku.",
        "Chronická fáze - Spasticita: po odeznění míšního šoku (týdny) dochází k rozvoji hyperreflexie a spasticity, protože míšní segmenty pod lézí jsou zbaveny tlumivých vlivů kůry.",
        "Přerušení drah: tractus corticospinalis (plegie), zadní provazce a tractus spinothalamicus (ztráta čití).",
        "Autonomní dysreflexie: u lézí nad úrovní Th6 může nekontrolovaná aktivace sympatiku (vyvolaná např. distenzí močového měchýře) způsobit extrémní hypertenzi s rizikem CMP."
      ],
      clinicalManifestation: [
        "Plegie (paraplegie u hrudní/bederní léze, tetraplegie u krční léze).",
        "Ztráta všech kvalit čití (dotek, bolest, teplota, vibrace, propriocepce) pod úrovní léze.",
        "Míšní šok: chabá obrna, areflexie, svalová atonie, retence moči a stolice. Později: spastická obrna, hyperreflexie, Babinského příznak.",
        "Poruchy sfinkterů (spastický močový měchýř, inkontinence)."
      ],
      diagnostics: [
        "Neurologické vyšetření: stanovení výšky léze (podle dermatomů a myotomů) pomocí škály ASIA.",
        "CT páteře k zobrazení kostních traumat.",
        "MRI páteře a míchy k posouzení otoku míchy, hematomu, komprese nebo anatomického přerušení."
      ]
    },
    quiz: [
      {
        question: "Který z následujících projevů charakterizuje stav pacienta během akutního míšního šoku (těsně po traumatu míchy)?",
        options: [
          "Spastická paralýza s výraznou hyperreflexií a klonem",
          "Chabá paralýza se ztrátou svalového tonu, areflexií a retencí moči",
          "Extrémní pocení a hypertermie v dolní polovině těla",
          "Zvýšená citlivost na vibrace"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Spastická paralýza a hyperreflexie se rozvíjejí až v chronické fázi po odeznění míšního šoku.",
          "Správně! Bezprostředně po přerušení míchy dochází k míšnímu šoku. Ztráta veškerých nervových impulsů z vyšších center způsobí chabou obrnu, ztrátu šlachových reflexů, atonii svalů a neschopnost vyprázdnit močový měchýř (retence moči).",
          "Nesprávně. Dochází k anhidróze (suchá kůže) a poikilotermii pod úrovní léze.",
          "Nesprávně. Citlivost je zcela vymizelá (anestezie)."
        ]
      }
    ]
  },

"spec-2-18": {
    detailContent: `
      <div class="medical-detail">
        <section>
          <h3>1. Demence a Alzheimerova choroba (AD)</h3>
          <p>AD je nejčastější neurodegenerativní příčinou demence. Je charakterizována progresivním úbytkem synapsí a neuronů, zejména v mozkové kůře a hipokampu (klíčové centrum pro paměť).</p>
        </section>
        <section>
          <h3>2. Etiopatogeneze</h3>
          <ul>
            <li><strong>Beta-amyloid ($A\\beta_{42}$):</strong> Abnormální štěpení APP (amyloidového prekurzorového proteinu) $\\beta$- a $\\gamma$-sekretázou produkuje hydrofobní monomery, které agregují do **extracelulárních amyloidových plaků**. Tyto plaky vyvolávají synaptickou dysfunkci a neurotoxicitu.</li>
            <li><strong>Tau protein a Neurofibrilární klubka:</strong> Abnormální hyperfosforylace tau proteinu vede k jeho odpojení od mikrotubulů. Stabilita cytoskeletu klesá a poškozený tau protein tvoří nerozpustná **intracelulární neurofibrilární klubka**, což naruší axonální transport.</li>
            <li><strong>Cholinergní deficit:</strong> Výrazná degenerace neuronů v **nucleus basalis Meynerti** vede k těžkému nedostatku acetylcholinu, což je klíčový neurotransmiter pro kognitivní procesy.</li>
          </ul>
        </section>
      
        <section class="clinical-pearl">
          <h3>Klinická perla</h3>
          <p>U Alzheimerovy choroby dochází k extracelulárnímu ukládání beta-amyloidových plaků a intracelulární akumulaci hyperfosforylovaného tau proteinu s následnou atrofií kůry.</p>
        </section>
      </div>
    `,
    quiz: [
      {
        question: "Který enzymatický krok je zodpovědný za patologickou produkci beta-amyloidu u Alzheimerovy choroby?",
        options: [
          "Alfa-sekretáza a monoaminooxidáza",
          "Štěpení amyloidového prekurzorového proteinu (APP) pomocí beta- a gama-sekretázy",
          "Rozpad acetylcholinu acetylcholinesterázou",
          "Fosforylace tau proteinu kinázami"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Alfa-sekretáza štěpí APP ne-amyloidogenní cestou (netvoří plaky).",
          "Správně! Sekvenční štěpení APP pomocí $\\beta$- a $\\gamma$-sekretázy uvolňuje neurotoxické fragmenty $A\\beta_{40-42}$, které se shlukují do amyloidových plaků.",
          "Nesprávně. Tento krok odstraňuje acetylcholin, ale netvoří amyloid.",
          "Nesprávně. Fosforylace tau proteinu je jiný patologický děj AD."
        ]
      }
    ]
  },

  // spec-2-14: Hemoragické cévní mozkové příhody,

"spec-2-19": {
    richContent: {
      clinicalPearl: "Krvácení z ruptury aneuryzmatu v oblasti circulus Willisi vede k subarachnoidálnímu krvácení, které se typicky projevuje náhlou krutou bolestí hlavy ('nejhorší bolest v životě') a meningismem.",
      definition: "Hemoragická cévní mozková příhoda (hCMP) vzniká v důsledku netraumatické ruptury mozkové cévy s následným krvácením do mozkového parenchymu nebo subarachnoidálního prostoru.",
      etiology: [
        "Chronická arteriální hypertenze (způsobuje sklerózu malých cév a vznik Charcot-Bouchardových mikroaneuryzmat).",
        "Mozková amyloidová angiopatie (ukládání amyloidu ve stěnách cév u starších osob vyvolává lobární krvácení).",
        "Ruptura sakulárního aneuryzmatu Willisova okruhu (zdroj 85 % netraumatických subarachnoidálních krvácení).",
        "Koagulopatie, užívání antikoagulancií (warfarin, NOAC) a cévní malformace (AVM)."
      ],
      pathogenesis: [
        "Intracerebrální krvácení: ruptura cévy v parenchymu vede k rychlé tvorbě hematomu, který mechanicky ničí okolní vlákna a utlačuje tkáň.",
        "Hromadění krve zvyšuje intrakraniální objem a tlak (ICP), což vede k lokální ischémii a hrozí herniací mozkového kmene.",
        "Subarachnoidální krvácení (SAK): krev pod tlakem proniká do likvorových cest. Rozpad erytrocytů uvolňuje oxyhemoglobin, který dráždí hladkou svalovinu mozkových cév a indukuje **sekundární vazospasmy** (4.-12. den po SAK) vedoucí k ischémii."
      ],
      clinicalManifestation: [
        "Náhlý, dramatický začátek s ložiskovým neurologickým deficitem (hemiparéza, porucha řeči) doprovázený zvracením a alterací vědomí.",
        "SAK: náhlá, extrémně krutá bolest hlavy (často přirovnávaná k 'úderu do hlavy'), meningismus (opozice šíje), fotofobie, neklid.",
        "Cushingův reflex (vzestup krevního tlaku a bradykardie) jako pozdní projev kritické intrakraniální hypertenze."
      ],
      diagnostics: [
        "Urgentní CT mozku (okamžitě zobrazí čerstvou krev jako hyperdenzní ložisko, což spolehlivě odliší krvácení od ischémie).",
        "CTA (CT angiografie) nebo klasická subtrakční angiografie k identifikaci zdroje krvácení (aneuryzma, cévní malformace).",
        "Lumbální punkce (pouze pokud je CT negativní, ale přetrvává podezření na SAK – prokáže spektrofotometricky přítomnost xanthochromie)."
      ]
    },
    quiz: [
      {
        question: "Která z následujících komplikací je nejčastější příčinou sekundárního neurologického zhoršení u pacientů 4 až 12 dní po subarachnoidálním krvácení (SAK)?",
        options: [
          "Bakteriální meningitida",
          "Mozkové vazospasmy vyvolané rozpadovými produkty erytrocytů s rizikem ischemického infarktu",
          "Okamžitá atrofie mozečku",
          "Kompletní uzávěr a. carotis communis"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Meningitida může nastat, ale není typickým časovým rizikem v této fázi.",
          "Správně! Rozpad erytrocytů v subarachnoidálním prostoru uvolňuje spasmogenní látky (oxyhemoglobin), které způsobují konstrikci velkých mozkových cév. Tyto vazospasmy mohou vyvolat sekundární ischemické poškození mozku.",
          "Nesprávně. SAK nezpůsobuje rychlou atrofii mozečku.",
          "Nesprávně. Spasmy postihují intrakraniální větve, nikoliv a. carotis communis na krku."
        ]
      }
    ]
  },

  // spec-2-15: Nespecifická zánětlivá onemocnění střev,

"spec-2-20": {
    richContent: {
      clinicalPearl: "Crohnova choroba postihuje kteroukoli část trávicí trubice segmentálně a transmurálně (hrozí píštěle a striktury), zatímco ulcerózní kolitida postihuje pouze tlusté střevo a sliznici kontinuálně.",
      definition: "Chronická imunitně mediovaná zánětlivá onemocnění gastrointestinálního traktu. Zahrnují Crohnovu chorobu (CD) a ulcerózní kolitidu (UC).",
      etiology: [
        "Abnormální slizniční imunitní odpověď na složky normálního střevního mikrobiomu u geneticky náchylných jedinců.",
        "Genetická asociace: polymorfismy v genu NOD2 (u Crohnovy choroby).",
        "Faktory prostředí: kouření (zvyšuje riziko a zhoršuje průběh CD, ale snižuje riziko a zmírňuje UC), západní styl stravování."
      ],
      pathogenesis: [
        "Crohnova choroba: transmurální (postihuje všechny vrstvy stěny), segmentální (skip-léze střídající zdravé a nemocné úseky) zánět s tvorbou nesýrovatících granulomů. Může postihnout kteroukoli část GIT od úst po anus, nejčastěji terminální ileum.",
        "Ulcerózní kolitida: povrchový zánět (sliznice a podsliznice) postihující výhradně tlusté střevo, šířící se kontinuálně od rekta proximálně. Charakteristické jsou kryptové abscesy.",
        "Chronický zánět u obou nemocí zvyšuje riziko vzniku dysplázie a kolorektálního karcinomu (zejména u dlouhodobé aktivní UC)."
      ],
      clinicalManifestation: [
        "Crohnova choroba: chronické bolesti břicha (často v pravém podbřišku), průjmy bez krve, hubnutí, únava, perianální píštěle a abscesy.",
        "Ulcerózní kolitida: křečovité bolesti břicha před stolicí (tenesmy), časté průjmy s příměsí krve a hlenu, dehydratace.",
        "Mimostřevní projevy: erythema nodosum, kloubní záněty (axiální spondylartritida), uveitida a primární sklerozující cholangitida (PSC - typicky u UC)."
      ],
      diagnostics: [
        "Kolonoskopie s mnohočetnými biopsiemi z různých etáží střeva k histologickému potvrzení.",
        "Průkaz fekálního kalprotektinu ve stolici – vysoce citlivý marker slizničního zánětu rozlišující IBD od funkčních poruch.",
        "Zvýšené systémové markery zánětu (CRP, leukocytóza) a mikrocytární anémie z chronických ztrát krve."
      ]
    },
    quiz: [
      {
        question: "Která z následujících charakteristik spolehlivě odlišuje Crohnovu chorobu od ulcerózní kolitidy?",
        options: [
          "Crohnova choroba postihuje pouze sliznici tlustého střeva",
          "Crohnova choroba je charakterizována transmurálním zánětem a segmentálním postižením kterékoli části GIT",
          "Ulcerózní kolitida tvoří hluboké píštěle do okolních orgánů",
          "Kouření cigaret dramaticky zlepšuje průběh Crohnovy choroby"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Toto platí pro ulcerózní kolitidu.",
          "Správně! Crohnova choroba prochází celou tloušťkou stěny střeva (transmurální zánět), což vysvětluje vznik píštělí a striktur, a typicky přeskakuje úseky (segmentální distribuce). UC postihuje pouze sliznici tlustého střeva difúzně a kontinuálně.",
          "Nesprávně. Píštěle jsou typické pro Crohnovu chorobu z důvodu transmurálního zánětu.",
          "Nesprávně. Kouření průběh Crohnovy choroby výrazně zhoršuje."
        ]
      }
    ]
  },

  // spec-2-16: Nemoci úst, jícnu, dysfágie, dyspepsie, GERD,

"spec-2-21": {
    richContent: {
      clinicalPearl: "Gastroezofageální refluxní choroba (GERD) může vede k rozvoji Barrettova jícnu, což je metaplazie dlaždicového epitelu na cylindrický a představuje prekancerózu adenokarcinomu.",
      definition: "Patologie horní části zažívacího traktu zahrnující poruchy polykání (dysfágie), dyspeptický syndrom a refluxní chorobu jícnu (GERD).",
      etiology: [
        "GERD: snížení tonu dolního jícnového svěrače (LES), hiátová hernie, obezita, kouření, potraviny (kofein, alkohol).",
        "Mechanická dysfágie: karcinom jícnu, peptické striktury.",
        "Motorická dysfágie: achalázie (degenerace myenterického plexu), cévní mozkové příhody (bulbární paréza)."
      ],
      pathogenesis: [
        "GERD: zpětný tok kyselého žaludečního obsahu a pepsinu do jícnu poškozuje dlaždicový epitel. Dlouhodobé dráždění vede k ezofagitidě a metaplázii epitelu (náhrada cylindrickým epitelem – **Barrettův jícen**, prekanceróza).",
        "Achalázie: ztráta inhibičních nitrergních neuronů v plexus myentericus znemožňuje relaxaci LES při polykání a vede k dilataci jícnu nad ním.",
        "Dyspepsie: porucha motility žaludku, viscerální hypersenzitivita nebo dysfunkce sekrece kyseliny."
      ],
      clinicalManifestation: [
        "Pyróza (pálení žáhy) a regurgitace kyselého obsahu do úst, zhoršující se vleže.",
        "Dysfágie (pocit váznutí sousta) – u achalázie pro tekutiny i tuhou stravu současně, u karcinomu nejprve pro tuhou stravu.",
        "Odynofágie (bolest při polykání – známka hlubokého poškození sliznice) a extraesofageální symptomy (chronický kašel, chrapot)."
      ],
      diagnostics: [
        "Ezofagogastroduodenoskopie (endoskopie) k vizualizaci sliznice jícnu, žaludku a duodena a odběru biopsií.",
        "24hodinová pH-metrie jícnu (případně s impedancí) – zlatý standard k průkazu patologického refluxu.",
        "Jícnová manometrie vysokého rozlišení k diagnostice poruch motility (achalázie)."
      ]
    },
    quiz: [
      {
        question: "Co je patofyziologickou podstatou Barrettova jícnu?",
        options: [
          "Vznik hlubokých vředů krytých fibrinem v žaludečním antru",
          "Metaplastická přeměna vícevrstvého dlaždicového epitelu jícnu na jednovrstevný cylindrický epitel střevního typu v důsledku chronického kyselého refluxu",
          "Atrofie sliznice jícnu s vymizením cévní kresby",
          "Spastické stažení dolního jícnového svěrače bez organických změn"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Barrettův jícen je lokalizován v distálním jícnu, nikoliv žaludku.",
          "Správně! Barrettův jícen je klasická slizniční adaptace (metaplázie) na chronické kyselé prostředí při GERD. Vícevrstvý dlaždicový epitel je nahrazen cylindrickým epitelem s pohárkovými buňkami, který lépe odolává aciditě, ale představuje riziko vzniku adenokarcinomu.",
          "Nesprávně. Atrofie s vymizením cévní kresby není podstatou Barrettova jícnu.",
          "Nesprávně. Spastické stažení je funkční manometrický nález u jiných chorob (např. achalázie)."
        ]
      }
    ]
  },

  // spec-2-17: Rhabdomyolýza, krvácení GIT, kóma, locked-in, mozková smrt,

  "spec-2-22": {
    richContent: {
      clinicalPearl: "Masivní rhabdomyolýza uvolňuje do oběhu myoglobin, který precipituje v tubulech a přímo poškozuje ledviny; diagnostickým markerem je extrémní vzestup kreatinkinázy (CK).",
      definition: "Myopatie jsou onemocnění postihující kosterní svalovinu, vedoucí k její strukturální a funkční dysfunkci. Rhabdomyolýza je akutní syndrom charakterizovaný rychlým rozpadem poškozených vláken kosterního svalstva a uvolněním svalových komponent (zejména myoglobinu a draslíku) do systémového oběhu.",
      etiology: [
        "Myopatie: dědičné (Duchennova svalová dystrofie), zánětlivé (polymyozitida, dermatomyozitida) nebo toxické (vyvolané statiny, alkoholem).",
        "Rhabdomyolýza: crush syndrom (přímé zavalení a stlačení svalů), ischémie končetin, extrémní svalová zátěž (maraton, křeče), závažné infekce, drogy (kokain, amfetamin)."
      ],
      pathogenesis: [
        "Společný mechanismus poškození: porucha permeability sarkolemy nebo nedostatek buněčné energie (ATP) vede k masivnímu vtoku vápníku (Ca2+) do svalové buňky.",
        "Vysoký intracelulární vápník aktivuje proteázy a fosfolipázy, které destruují buněčné organely a myofilamenta, což vede k nekróze buňky.",
        "Rozpad vláken uvolní do krve myoglobin, draslík (K+ - riziko maligních arytmií), fosfáty a kreatinkinázu.",
        "Myoglobin v tubulech ledvin precipituje v kyselém prostředí moči a vyvolá přímé toxické poškození tubulů (myoglobinurické akutní poškození ledvin - AKI)."
      ],
      clinicalManifestation: [
        "Svalová slabost, myalgie (bolest svalů) a otok poškozených svalů (zejména na stehnech a ramenech).",
        "Tmavě hnědá, zakalená moč (vzhledu koly) způsobená myoglobinurií.",
        "Komplikace: compartment syndrom (otok svalu uvnitř fasciálního lože stlačí cévy a nervy), hyperkalémie a akutní oligurické poškození ledvin."
      ],
      diagnostics: [
        "Biochemický průkaz: extrémní elevace kreatinkinázy v séru (CK, typicky > 5x až 100x nad normu).",
        "Průkaz myoglobinu v moči při absenci erytrocytů v mikroskopickém sedimentu (chemická detekce krve proužkem je pozitivní kvůli pseudoperoxidázové aktivitě myoglobinu).",
        "Laboratorní sledování draslíku, fosforu, urey a kreatininu k včasné detekci selhání ledvin."
      ]
    },
    quiz: [
      {
        question: "Proč vede k poškození ledvin (AKI) při masivní rhabdomyolýze?",
        options: [
          "Myoglobin uvolněný ze svalů je filtrován ledvinami a působí přímo cytotoxicky na tubuly, kde navíc precipituje a ucpává je",
          "Svalová kreatinkináza přímo ucpává glomerulární membránu ledvin",
          "Vysoký draslík vyvolá vazodilataci ledvinných cév a hyperfiltraci",
          "Ledviny jsou napadeny protilátkami proti příčně pruhovanému svalu"
        ],
        correct: 0,
        explanations: [
          "Správně! Svalový protein myoglobin je po rozpadu svalů filtrován v glomerulech. Při jeho vysoké koncentraci a v kyselém prostředí ledvinných tubulů precipituje s Tamm-Horsfallovým proteinem a ucpává je. Navíc má přímý nefrotoxický účinek na buňky tubulů.",
          "Nesprávně. Kreatinkináza je velký protein, který se běžně nefiltruje a ledviny neucpává.",
          "Nesprávně. Draslík způsobuje arytmie, nikoli hyperfiltraci v ledvinách.",
          "Nesprávně. Nejedná se o autoimunitní útok na ledviny."
        ]
      }
    ]
  },

  "spec-2-23": {
    richContent: {
      clinicalPearl: "Krvácení z horní části GIT (nad Treitzovým ligamentem) se projevuje hematemézou nebo melénou (černou stolicí vzniklou působením HCl na hemoglobin), z dolní části pak enteroragií.",
      definition: "Krvácení do gastrointestinálního traktu (GIT) je závažný stav rozdělovaný podle lokalizace na horní (nad Treitzovým ligamentem) a dolní (pod Treitzovým ligamentem), který může vést k rozvoji hemoragického šoku.",
      etiology: [
        "Horní GIT: peptické vředy žaludku a duodena (nejčastější), jícnové varixy (při portální hypertenzi), Mallory-Weissův syndrom (trhliny sliznice jícnu při zvracení), gastropatie.",
        "Dolní GIT: divertikulóza tlustého střeva, hemoroidy, angiodysplázie, kolorektální karcinom, nespecifické záněty (ulcerózní kolitida)."
      ],
      pathogenesis: [
        "Narušení stěny cévy patologickým procesem (kyselina u vředů, mechanická trhlina, nádorový rozpad).",
        "Akutní ztráta krve snižuje cirkulující objem (hypovolémie). Dochází k poklesu žilního návratu, plnícího tlaku srdce a minutového výdeje.",
        "Kompenzace: aktivace sympatiku vyvolá tachykardii, zvýšení kontraktility myokardu a selektivní vazokonstrikci v kůži, splanchniku a ledvinách (centralizace oběhu)."
      ],
      clinicalManifestation: [
        "Krvácení z horního GIT: hemateméza (zvracení čerstvé nebo natrávené krve vzhledu kávové sedliny) a meléna (černá, dehtovitá, zapáchající stolice z důvodu natrávení hemoglobinu).",
        "Krvácení z dolního GIT: enteroragie (odchod čerstvé červené krve z konečníku) nebo příměs krve ve stolici.",
        "Příznaky šoku: hypotenze, tachykardie, bledost, studený pot, oligurie, zmatenost."
      ],
      diagnostics: [
        "Urgentní endoskopie: gastroskopie u horního GIT, kolonoskopie u dolního GIT k lokalizaci a endoskopickému zastavení krvácení.",
        "Sledování krevního obrazu (hemoglobin, hematokrit) a koagulačních parametrů (INR, aPTT).",
        "Angiografie nebo scintigrafie k průkazu zdroje při nejasném krvácení."
      ]
    },
    quiz: [
      {
        question: "Který z následujících klinických projevů je typický pro krvácení z horního úseku GIT (např. prasklý žaludeční vřed)?",
        options: [
          "Meléna - černá, dehtovitá a zapáchající stolice s natrávenou krví",
          "Enteroragie - odchod čisté, jasně červené krve bez příměsi stolice",
          "Tmavě hnědá moč s obsahem myoglobinu",
          "Výskyt pavoučkovitých névů na obličeji"
        ],
        correct: 0,
        explanations: [
          "Správně! U krvácení z horního GIT (nad Treitzovým vazem) je krev v žaludku a tenkém střevě vystavena kyselině chlorovodíkové a trávicím enzymům. Hemoglobin se mění na hematin, což dává stolici typicky černou, dehtovitou barvu (meléna).",
          "Nesprávně. Enteroragie je typická pro krvácení z dolního GIT.",
          "Nesprávně. Hnědá moč značí rhabdomyolýzu, ne krvácení do GIT.",
          "Nesprávně. Pavoučkovité névy jsou projevem chronického selhání jater."
        ]
      }
    ]
  },

  "spec-2-24": {
    richContent: {
      clinicalPearl: "Locked-in syndrom je způsoben oboustrannou lézí pontu (např. při trombóze a. basilaris), kdy je zachováno vědomí i citlivost, ale pacient je schopen komunikovat pouze vertikálními pohyby očí.",
      definition: "Kóma je stav hlubokého bezvědomí, z něhož pacienta nelze probrat ani silnými zevními podněty. Vegetativní stav je ztráta kognitivních funkcí kůry při zachování kmenových funkcí (bdělost, dýchání). Locked-in syndrom je stav kompletní motorické plegie při zachovalém vědomí. Smrt mozku je ireverzibilní ztráta všech mozkových funkcí včetně mozkového kmene.",
      etiology: [
        "Kóma: strukturální poškození mozku (trauma, masivní krvácení, rozsáhlá CMP, tumory) nebo metabolické příčiny (hypoglykémie, urémie, jaterní kóma, intoxikace).",
        "Vegetativní stav: difuzní postižení mozkové kůry (např. po globální ischemii, kraniotraumatu) s ušetřením kmene.",
        "Locked-in syndrom: oboustranný infarkt pontu (např. při uzávěru a. basilaris).",
        "Smrt mozku: těžký edém mozku s nitrolební hypertenzí překračující perfuzní tlak, traumatické přerušení kmene."
      ],
      pathogenesis: [
        "Kóma: narušení buď oboustranných hemisfér mozkové kůry, nebo retikulárního aktivačního systému (ARAS) v mozkovém kmeni, který udržuje bdělost.",
        "Vegetativní stav: ztráta funkce obou hemisfér (výpadek kognice a uvědomování) při zachované funkci retikulární formace (zachován cyklus spánku a bdění).",
        "Locked-in: selektivní léze eferentních motorických drah (pyramidová dráha, kortikobulbární dráha) v pontu. Ascendentní dráhy (čití) a retikulární formace (vědomí) jsou nepoškozené.",
        "Smrt mozku: úplné a nevratné vymizení perfuze mozku. Tlak v lebce (ICP) převýší střední arteriální tlak (MAP), což zastaví přísun kyslíku a živin, a nastává autolýza mozkové tkáně."
      ],
      clinicalManifestation: [
        "Kóma: oči jsou zavřené, absence smysluplné odpovědi na bolest, nepravidelné dechové vzory, vyhasnutí nebo patologie kmenových reflexů.",
        "Vegetativní stav: pacient má otevřené oči, střídá spánek a bdění, spontánně dýchá, ale nevykazuje žádné smysluplné reakce na okolí (nemluví, neplní výzvy).",
        "Locked-in: pacient si plně uvědomuje okolí, slyší a vidí, ale je schopen komunikovat pouze vertikálními pohyby očí a mrkáním.",
        "Smrt mozku: hluboké kóma, areflexie nad úrovní míchy, fixovaná oboustranná mydriáza bez fotoreakce, chybění spontánního dýchání (potvrzeno apnoickým testem)."
      ],
      diagnostics: [
        "Neurologické vyšetření kmenových reflexů (pupilární, korneální, vestibulookulární).",
        "CT a MRI mozku k identifikaci strukturální léze (např. difuzní atrofie kůry u vegetativního stavu).",
        "Potvrzení smrti mozku: panangiografie mozku (průkaz absence toku), transkraniální dopplerovská sonografie, izoelektrické EEG (plochá křivka)."
      ]
    },
    quiz: [
      {
        question: "Která z následujících charakteristik popisuje locked-in syndrom?",
        options: [
          "Stav hlubokého bezvědomí bez jakékoli mozkové aktivity",
          "Stav zachovalého vědomí a kognitivních funkcí, kdy je pacient kvůli lézi pontu kompletně paralyzován a komunikuje pouze pohyby očí",
          "Porucha paměti se zachovalou motorikou",
          "Paréza periferních nervů po infekci boreliózou"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Bezvědomí charakterizuje kóma.",
          "Správně! U locked-in syndromu léze v oblasti mostu (pontu) přeruší motorické dráhy, ale ušetří retikulární formaci odpovídající za vědomí. Pacient je 'uvězněn' ve svém těle - myslí a vnímá, ale nemůže se hýbat ani mluvit.",
          "Nesprávně. Porucha paměti je demence, nikoli locked-in.",
          "Nesprávně. Locked-in je centrální léze kmene."
        ]
      }
    ]
  },

  "spec-2-25": {
    richContent: {
      clinicalPearl: "Transitorní ischemická ataka (TIA) je definována jako přechodný neurologický deficit způsobený ložiskovou ischemií mozku, jehož symptomy plně odezní do 24 hodin bez průkazu infarktu na MRI.",
      definition: "Ischemická cévní mozková příhoda (iCMP) je ložiskové poškození mozkové tkáně způsobené náhlým přerušením nebo výrazným snížením přítoku krve do určité oblasti mozku.",
      etiology: [
        "Aterotrombóza velkých mozkových a krčních tepen (např. a. carotis interna).",
        "Kardioembolizace: embolizace trombů ze srdce (při fibrilaci síní, chlopenních vadách, po infarktu).",
        "Mikroangiopatie (lakunární infarkty drobných hlubokých tepen při hypertenzi)."
      ],
      pathogenesis: [
        "Uzávěr tepny vede k okamžitému rozvoji ischémie a nedostatku O2 a glukózy.",
        "Centrální jádro infarktu: oblast s kritickým poklesem průtoku, kde dochází k rychlé nekróze buněk.",
        "Penumbra (ischemický polostín): okrajová zóna s částečně zachovaným průtokem díky kolaterálnímu oběhu. Buňky jsou nefunkční, ale strukturálně ještě živé. Lze je zachránit rychlou reperfuzí (trombolýza, trombektomie) do několika hodin.",
        "Excitotoxicita: nedostatek ATP zastaví sodno-draselnou pumpu, dochází k depolarizaci membrány a masivnímu uvolnění glutamátu, což vyvolá vtok vápníku do buněk a jejich apoptózu."
      ],
      clinicalManifestation: [
        "Náhlý vznik ložiskových příznaků (FAST): pokles ústního koutku, slabost/ochrnutí končetin na jedné straně (hemiparéza), porucha řeči (afázie nebo dysartrie).",
        "Výpadky zorného pole, poruchy citlivosti, závratě."
      ],
      diagnostics: [
        "Nativní CT mozku (klíčové pro urgentní rozlišení ischemické a hemoragické CMP - ischemické změny se na CT zobrazí až s časovým odstupem, krvácení je vidět okamžitě).",
        "CT angiografie k lokalizaci uzávěru tepny.",
        "MRI mozku (vysoce senzitivní v difúzním zobrazení - DWI)."
      ]
    },
    quiz: [
      {
        question: "Co označuje pojem 'penumbra' v patofyziologii ischemické CMP?",
        options: [
          "Oblast mozkové tkáně, která je nenávratně zničena nekrózou během prvních sekund",
          "Oblast ischemického polostínu kolem jádra infarktu, která je funkčně němá, ale stále živá a reverzibilně zachranitelná včasnou reperfuzí",
          "Zánětlivý lem tvořený mikroglíemi kolem ložiska krvácení",
          "Dutina vyplněná likvorem po zhojeném infarktu"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Jádro infarktu je oblast odumřelé tkáně.",
          "Správně! Penumbra je zóna s hraniční perfuzí. Buňky zde trpí nedostatkem energie a nefungují (proto má pacient neurologický deficit), ale ještě nedošlo k jejich strukturální smrti. Pokud se obnoví průtok krve (trombolýzou), tkáň se uzdraví.",
          "Nesprávně. Penumbra nesouvisí se zánětlivým lemem.",
          "Nesprávně. Dutina po infarktu se nazývá postischemická pseudocysta."
        ]
      }
    ]
  },

  "spec-2-26": {
    richContent: {
      clinicalPearl: "Cushingův reflex (triáda: hypertenze, bradykardie a nepravidelné dýchání) je pozdní známkou nitrolební hypertenze a hrozící herniace mozkového kmene.",
      definition: "Intrakraniální hypertenze je stav zvýšeného tlaku uvnitř lebky (nad 15-20 mmHg). Autoregulace mozkového oběhu je schopnost udržovat konstantní průtok krve mozkem (CBF) v rozmezí středního arteriálního tlaku (MAP) 50-150 mmHg.",
      etiology: [
        "Expanzivní nitrolební procesy: hematomy (epidurální, subdurální), tumory, abscesy.",
        "Edém mozku: cytotoxický (při ischémii a otoku buněk) nebo vazogenní (při poškození hematoencefalické bariéry).",
        "Poruchy cirkulace likvoru (hydrocefalus)."
      ],
      pathogenesis: [
        "Monro-Kellyho doktrína: objem lebky je fixní. Lebka obsahuje mozkovou tkáň, krev a likvor. Zvětšení jednoho z nich musí být kompenzováno vytlačením likvoru a venózní krve.",
        "Po vyčerpání kompenzačních rezerv prudce stoupá intrakraniální tlak (ICP), což snižuje mozkový perfuzní tlak (CPP = MAP - ICP).",
        "Při selhání/paralýze autoregulace (způsobené např. těžkým traumatem) dochází k vazodilataci a pasivní závislosti CBF na systémovém tlaku, což zhoršuje edém.",
        "Herniace (vklínění): tlak vytlačí části mozku pod durální duplikatury nebo do foramen magnum, což utlačí mozkový kmen."
      ],
      clinicalManifestation: [
        "Bolest hlavy (typicky horší vleže a ráno), zvracení bez předchozí nauzei, edém papily zrakového nervu (stáza).",
        "Poruchy vědomí od somnolence po hluboké kóma.",
        "Cushingova triáda (projev komprese kmene a aktivace sympatiku): arteriální hypertenze, bradykardie a nepravidelné dýchání."
      ],
      diagnostics: [
        "Nativní CT/MRI mozku (prokazuje edém, setření rýh, posun středočarových struktur, herniace).",
        "Přímé měření ICP pomocí intrakraniálního čidla (zavedeného do komory nebo parenchymu).",
        "Oční vyšetření očního pozadí (detekce edému papily)."
      ]
    },
    quiz: [
      {
        question: "Která klinická triáda symptomů doprovází pokročilou intrakraniální hypertenzi s rizikem herniace mozkového kmene (Cushingův reflex)?",
        options: [
          "Hypotenze, tachykardie a hyperventilace",
          "Systémová hypertenze, bradykardie a nepravidelné dechové vzory",
          "Glykosurie, ketonurie a acidóza",
          "Třes, rigidita a bradykinéza"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Hypotenze a tachykardie doprovázejí hypovolemický šok.",
          "Správně! Cushingův reflex vzniká, když ischémie mozkového kmene vyvolá masivní sympatickou odpověď ke zvýšení MAP (hypertenze), což baroreceptory kompenzují zvýšením parasympatického tonu (bradykardie). Tlak na kmen zároveň narušuje dechové centrum (nepravidelné dýchání).",
          "Nesprávně. Toto charakterizuje diabetickou ketoacidózu.",
          "Nesprávně. Toto je triáda Parkinsonovy nemoci."
        ]
      }
    ]
  },

  "spec-2-27": {
    richContent: {
      clinicalPearl: "Jaterní cirhóza vede k portální hypertenzi, hypoalbuminémii (pokles onkotického tlaku) a aktivaci RAAS, což jsou klíčové mechanismy vzniku ascitu.",
      definition: "Jaterní cirhóza je konečné stadium chronických jaterních procesů charakterizované uzlovou přestavbou parenchymu a fibrotizací. Hepatorenální syndrom (HRS) je funkční selhání ledvin u pacientů s pokročilou jaterní cirhózou a ascitem.",
      etiology: [
        "Chronický abúzus alkoholu.",
        "Chronické virové hepatitidy B a C.",
        "NASH (nealkoholická steatohepatitida) spojená s obezitou a diabetem, autoimunitní hepatitidy."
      ],
      pathogenesis: [
        "Dlouhodobé poškození hepatocytů aktivuje Itoovy buňky (hvězdicové buňky jater), které se mění na myofibroblasty a secernují kolagen.",
        "Fibrotické jizvy stlačují sinusoidy a větve portální žíly, což zvyšuje odpor v portálním řečišti a vede k portální hypertenzi.",
        "Portální hypertenze stimuluje uvolnění vazodilatačních látek (zejména oxidu dusnatého - NO) ve splanchnickém řečišti.",
        "Splanchnická vazodilatace vede k poklesu efektivního cirkulujícího objemu krve a aktivaci sympatiku a RAAS.",
        "HRS: Extrémní aktivace sympatiku a RAAS vyvolá těžkou konstrikci ledvinných cév (vazokonstrikce v ledvinách), což prudce sníží glomerulární filtraci (GFR) při strukturálně zdravých ledvinách."
      ],
      clinicalManifestation: [
        "Cirhóza: ascites, pavoučkovité névy na kůži, palmární erytém, splenomegalie, jícnové varixy.",
        "Poruchy syntézy: krvácivé stavy (hypokoagulace), hypalbuminémie (otoky).",
        "Jaterní encefalopatie (zmatenost, flapping tremor) z důvodu hromadění amoniaku (NH3).",
        "HRS: těžká oligurie až anurie, progresivní nárůst urey a kreatininu v séru, minimální nález v moči."
      ],
      diagnostics: [
        "Laboratorní vyšetření: elevace bilirubinu, ALP, GMT, pokles albuminu a prodloužení protrombinového času (Quick).",
        "Ultrasonografie břicha (prokazuje zmenšená, hrbolatá játra, ascites a splenomegalii).",
        "Kritéria HRS: GFR < 15 ml/min, vyloučení jiných příčin (hypovolémie - podává se infúze albuminu jako test, nefrotoxiny, organické poškození ledvin)."
      ]
    },
    quiz: [
      {
        question: "Co je bezprostřední patofyziologickou příčinou selhání ledvin u hepatorenálního syndromu (HRS)?",
        options: [
          "Strukturální nekróza renálních glomerulů a tubulů",
          "Funkční renální vazokonstrikce vyvolaná masivní aktivací sympatiku a RAAS jako reakce na splanchnickou vazodilataci",
          "Bakteriální pyelonefritida ledvin",
          "Mechanické stlačení močovodů ascitem"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Ledviny u HRS jsou histologicky zcela normální a strukturálně nepoškozené.",
          "Správně! HRS je funkční selhání ledvin. Splanchnická vazodilatace (indukovaná portální hypertenzí) odvede krev z oběhu, tělo reaguje extrémním stažením cév v ledvinách, aby udrželo krevní tlak, což prakticky zastaví glomerulární filtraci.",
          "Nesprávně. HRS není infekční onemocnění ledvin.",
          "Nesprávně. Ascites močovody nestlačuje."
        ]
      }
    ]
  },

"spec-2-28": {
    richContent: {
      clinicalPearl: "Chronická pankreatitida se projevuje chronickou bolestí, steatoreou (mastné stolice z nedostatku lipázy) a sekundárním diabetem mellitus v důsledku destrukce Langerhansových ostrůvků.",
      definition: "Chronické zánětlivé onemocnění slinivky břišní charakterizované progresivní destrukcí acinárních a duktálních buněk a jejich náhradou vazivem, což vede ke ztrátě exokrinní a endokrinní funkce.",
      etiology: [
        "Chronický abúzus alkoholu (způsobuje 70-80 % případů) a kouření.",
        "Genetické mutace: mutace genu pro trypsinogen (PRSS1) nebo inhibitor trypsinu (SPINK1).",
        "Obstrukce pankreatického vývodu (tumory, žlučové kameny, pancreas divisum)."
      ],
      pathogenesis: [
        "Metabolity alkoholu (acetaldehyd) působí toxicky na acinární buňky a stimulují **pankreatické hvězdicovité buňky (PSC)**.",
        "Aktivované PSC začnou produkovat kolagen a mimobuněčnou hmotu, což vede k difúzní fibrotizaci parenchymu.",
        "Destrukce acinů způsobí pokles sekrece trávicích enzymů (lipázy, amylázy, proteáz), což vyvolá malabsorpci.",
        "Pozdní destrukce Langerhansových ostrůvků vede k deficitu inzulínu a glukagonu (pankreatogenní diabetes mellitus)."
      ],
      clinicalManifestation: [
        "Chronická nebo záchvatovitá bolest v epigastriu s propagací do zad, často provokovaná jídlem nebo alkoholem.",
        "Exokrinní insuficience: **steatorea** (objemná, mastná, zapáchající stolice) a hubnutí v důsledku malabsorpce tuků.",
        "Deficity vitaminů rozpustných v tucích (A, D, E, K) a rozvoj sekundárního diabetu (typ 3c)."
      ],
      diagnostics: [
        "Stanovení **fekální elastázy-1** ve stolici – snížení pod 200 ug/g stolice indikuje exokrinní insuficienci.",
        "Zobrazovací metody: CT břicha, MRCP nebo endoskopická ultrasonografie prokazující kalcifikace v parenchymu a dilataci vývodu.",
        "Orální glukózový toleranční test (oGTT) k detekci přidružené poruchy glukózové tolerance."
      ]
    },
    quiz: [
      {
        question: "Který z následujících projevů je nejcharakterističtějším důsledkem selhání exokrinní funkce u chronické pankreatitidy?",
        options: [
          "Zvýšená frekvence močení a polyurie",
          "Steatorea (mastná, objemná stolice) doprovázená hubnutím a deficity liposolubilních vitaminů",
          "Extrémní nárůst svalové hmoty",
          "Kyselé zvracení a pálení žáhy"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Polyurie souvisí s diabetem (endokrinní funkce), nikoliv exokrinní.",
          "Správně! Exokrinní pankreas produkuje lipázu nezbytnou pro štěpení tuků. Při jejím nedostatku odcházejí neštěpené tuky stolicí (steatorea), což vede k malabsorpci a deficitu vitaminů A, D, E, K.",
          "Nesprávně. Malabsorpce vede k hubnutí, nikoliv k nárůstu svalů.",
          "Nesprávně. Kyselé zvracení nesouvisí s exokrinním pankreatem."
        ]
      }
    ]
  },

  // spec-2-20: Hypotyreóza a struma,

"spec-2-29": {
    richContent: {
      clinicalPearl: "Myxedém u hypotyreózy je způsoben hromaděním glykosaminoglykanů (kyseliny hyaluronové) v intersticiu, což váže vodu a vede k tuhému, neprosákavému otoku kůže.",
      definition: "Hypotyreóza je stav způsobený nedostatečnou koncentrací hormonů štítné žlázy (T3, T4) v tkáních. Struma označuje jakékoli zvětšení štítné žlázy nad normu.",
      etiology: [
        "Hashimotova tyroiditida: chronický autoimunitní zánět s destrukcí folikulů (nejčastější příčina).",
        "Nedostatek jódu v potravě (vede k endemické strumě z poruchy syntézy).",
        "Iatrogenní příčiny: stav po totální tyroidektomii (odstranění žlázy) nebo léčbě radiojodem.",
        "Kongenitální hypotyreóza (vrozená porucha vývoje nebo syntézy)."
      ],
      pathogenesis: [
        "Hashimotova tyroiditida: imunitní systém tvoří protilátky proti tyroidální peroxidáze (anti-TPO) a tyreoglobulinu (anti-Tg). Infiltrace CD8+ T-lymfocyty vede k destrukci folikulárních buněk.",
        "Pokles produkce T4 a T3 odblokuje negativní zpětnou vazbu na hypofýzu, což zvýší sekreci TSH.",
        "Struma: trvalá elevace TSH působí troficky na přežívající folikulární buňky, což stimuluje jejich hypertrofii a hyperplázii ve snaze kompenzovat deficit."
      ],
      clinicalManifestation: [
        "Celkové zpomalení metabolismu: únava, spavost, zimomřivost, zácpa, přibývání na váze při snížené chuti k jídlu.",
        "Myxedém: nestlačitelné otoky podkoží (zejména v obličeji a na rukou) způsobené hromaděním mukopolysacharidů v dermis.",
        "Bradykardie, suchá, hrubá kůže, chraplavý hlas a u dětí neléčený kretenismus (těžká porucha mentálního a tělesného vývoje)."
      ],
      diagnostics: [
        "Stanovení **TSH a volného T4 (fT4)** v séru. U primární hypotyreózy je TSH zvýšené a fT4 snížené.",
        "Průkaz autoantiprotiátek: anti-TPO a anti-Tg v séru (potvrzení autoimunitní etiologie).",
        "Ultrasonografie štítné žlázy prokazující nehomogenní echotexturu s hypoechogenními ložisky (Hashimoto) nebo uzlovou přestavbu."
      ]
    },
    quiz: [
      {
        question: "Jaký patofyziologický mechanismus je zodpovědný za vznik struny (zvětšení štítné žlázy) u endemického nedostatku jódu?",
        options: [
          "Zvýšená vazba hormonů štítné žlázy na transportní proteiny",
          "Snížená produkce T3/T4 odblokuje negativní zpětnou vazbu, což vede k trvalé stimulaci folikulárních buněk zvýšenou hladinou TSH",
          "Přímá bakteriální infekce parenchymu",
          "Ukládání nadbytečného jodu ve formě krystalů"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Vazba na proteiny strumu nezpůsobuje.",
          "Správně! Při nedostatku jódu nemůže štítná žláza tvořit dostatek T3 a T4. Nízká hladina hormonů v krvi odblokuje negativní zpětnou vazbu na ose, stoupne produkce TSH z hypofýzy, a TSH působí jako růstový faktor stimulující proliferaci buněk žlázy.",
          "Nesprávně. Endemická struma není infekčního původu.",
          "Nesprávně. Při endemickém nedostatku jod chybí, nemůže se proto ukládat."
        ]
      }
    ]
  },

  // spec-2-21: Hypotalamo-hypofyzární systém & Akutní pankreatitida,

  "spec-2-30": {
    richContent: {
      clinicalPearl: "U Sheehanova syndromu (poporodní nekróza hypofýzy) dochází k ischemické destrukci adenohypofýzy v důsledku masivního krvácení při porodu a hypotenze.",
      definition: "Hypotalamo-hypofyzární systém reguluje většinu endokrinních žláz v těle. Poruchy mohou postihnout hypothalamus (produkce liberinů/statinů), adenohypofýzu (tropní hormony) nebo neurohypofýzu (skladování ADH a oxytocinu).",
      etiology: [
        "Tumory: adenomy hypofýzy (prolaktinom, somatotropní adenom), kraniofaryngeom.",
        "Ischémie a nekróza: Sheehanův syndrom (poporodní nekróza hypofýzy po masivním krvácení).",
        "Traumata hlavy, záněty (hypofyzitida), operační zákroky v oblasti sely."
      ],
      pathogenesis: [
        "Hyperfunkční syndromy: autonomní adenom secernuje nadbytek hormonu (např. PRL - prolaktin, GH - růstový hormon, ACTH - kortikotropin).",
        "Hypofunkční syndromy (panhypopituitarismus): expanzivní proces utlačí a zničí zdravé buňky hypofýzy.",
        "Diabetes insipidus (DI): centrální forma vzniká poruchou syntézy nebo uvolňování vasopresinu (ADH) v hypothalamu/neurohypofýze. Chybí ADH pro vazbu na V2 receptory ve sběrných kanálcích ledvin, což znemožňuje reabsorpci vody.",
        "SIADH (syndrom neadekvátní sekrece ADH): nadměrná, neřízená produkce ADH vede k retenci vody v těle a diluční hyponatrémii."
      ],
      clinicalManifestation: [
        "Zvýšený GH: akromegalie u dospělých (zvětšení koncových částí těla, orgánů), gigantismus u dětí.",
        "Panhypopituitarismus (Sheehanův syndrom): ztráta laktace po porodu, sekundární hypotyreóza, hypokortizolismus, gonadální insuficience.",
        "Diabetes insipidus: polyurie (10-20 litrů velmi zředěné moči za den) a polydipsie (extrémní žízeň).",
        "SIADH: oligurie, otoky chybí, ale rozvíjí se hyponatrémie se zmateností, křečemi a edémem mozku."
      ],
      diagnostics: [
        "Laboratorní vyšetření: hladiny hormonů (GH, IGF-1, ACTH, TSH, LH, FSH, prolaktin, ADH).",
        "Osmolalita krve a moči (u DI je osmolalita séra vysoká a moči extrémně nízká; u SIADH naopak).",
        "MRI mozku se zaměřením na sella turcica."
      ]
    },
    quiz: [
      {
        question: "Který z následujících laboratorních a klinických nálezů je typický pro centrální diabetes insipidus?",
        options: [
          "Vylučování velkého objemu (např. 12 l/den) velmi zředěné moči s nízkou osmolalitou doprovázené vysokou osmolalitou séra a silnou žízní",
          "Vylučování koncentrované moči s vysokým obsahem sodíku",
          "Hyperglykémie s hodnotami nad 25 mmol/l a ketonurie",
          "Výrazné generalizované otoky podkoží"
        ],
        correct: 0,
        explanations: [
          "Správně! Centrální diabetes insipidus je způsoben chyběním antidiuretického hormonu (ADH). Ledviny nedokážou zpětně vstřebávat vodu v kanálcích, což vede k polyurii (masivní vylučování zředěné moči) a zahuštění vnitřního prostředí (vysoká osmolalita a sodík v séru).",
          "Nesprávně. Moč je u DI extrémně zředěná (nízká osmolalita).",
          "Nesprávně. DI nesouvisí s inzulínem a glukózou (nejde o diabetes mellitus).",
          "Nesprávně. Voda se masivně ztrácí, proto otoky nevznikají, hrozí spíše dehydratace."
        ]
      }
    ]
  },

  "spec-2-31": {
    richContent: {
      clinicalPearl: "Akutní pankreatitida je charakterizována předčasnou intracinární aktivací trypsinu, což spustí autotrávení (autodigesci) pankreatické tkáně a rozvoj systémové zánětlivé odpovědi.",
      definition: "Akutní pankreatitida je akutní zánětlivé onemocnění slinivky břišní charakterizované předčasnou aktivací pankreatických enzymů přímo v parenchymu, což vede k autodigesi (samotrávení) žlázy a rozvoji systémové zánětlivé reakce.",
      etiology: [
        "Biliární příčiny (40 %): zaklesnutí žlučového kamene ve společné ampule (papilla Vateri) blokuje odtok pankreatické šťávy.",
        "Alkohol (35 %): vyvolává spasmus Oddiho svěrače a zvyšuje viskozitu pankreatické šťávy (proteinové zátky).",
        "Ostatní: hypertriglyceridémie, úrazy břicha, infekce (příušnice), léky."
      ],
      pathogenesis: [
        "Klíčový moment: intracelulární aktivace trypsinogenu na trypsin v acinárních buňkách (např. v důsledku stagnace sekretu a splynutí lysozomů s zymogenními granuly).",
        "Trypsin následně aktivuje další trávicí enzymy: fosfolipázu A2 (destruuje buněčné membrány), elastázu (destruuje elastická vlákna cév - vede k masivnímu krvácení) a chymotrypsin.",
        "Dochází k autodigesi, nekróze slinivky a okolního tuku (metabolická mýdla - precipitace vápníku).",
        "Uvolněné cytokiny a enzymy vstupují do oběhu, poškozují plicní alveoly (ARDS), cévy (vazodilatace a únik tekutin - šok) a ledviny (AKI)."
      ],
      clinicalManifestation: [
        "Náhlá, extrémně silná bolest v nadbřišku, která má pásovitý charakter a propaguje se do zad.",
        "Opakované zvracení nepřinášející úlevu, meteorismus (paralytický ileus).",
        "Příznaky šoku: hypotenze, tachykardie, anurie.",
        "Pozdní kožní známky: Cullenovo znamení (namodralé zbarvení kolem pupku) a Grey-Turnerovo znamení (v bocích) v důsledku retroperitoneálního krvácení."
      ],
      diagnostics: [
        "Laboratoř: výrazný vzestup sérové amylázy a zejména lipázy (alespoň 3násobek normy).",
        "Ultrasonografie břicha k průkazu žlučových kamenů.",
        "Kontrastní CT břicha (provádí se po 48-72 hodinách k posouzení rozsahu nekrózy pankreatu)."
      ]
    },
    quiz: [
      {
        question: "Který patofyziologický proces bezprostředně spouští rozvoj autodigese slinivky u akutní pankreatitidy?",
        options: [
          "Předčasná aktivace trypsinogenu na trypsin přímo uvnitř pankreatických buněk a tkáně",
          "Vniknutí žaludeční kyseliny do pankreatických vývodů",
          "Autoimunitní útok protilátek proti inzulínu",
          "Ischémie slinivky vyvolaná ucpáním a. mesenterica superior"
        ],
        correct: 0,
        explanations: [
          "Správně! Klíčovým spouštěcím mechanismem akutní pankreatitidy je narušení ochranných bariér slinivky a aktivace trypsinogenu na trypsin uvnitř slinivky. Aktivní trypsin poté spustí kaskádu aktivace ostatních enzymů, které začnou trávit vlastní tkáň slinivky a její cévy.",
          "Nesprávně. Kyselina do slinivky nevniká.",
          "Nesprávně. Nejde o autoimunitní onemocnění namířené proti inzulínu.",
          "Nesprávně. Ischémie z a. mesenterica superior vyvolá infarkt střeva, nikoli typickou akutní pankreatitidu."
        ]
      }
    ]
  },

"spec-2-32": {
    richContent: {
      clinicalPearl: "Gravesova-Basedowova choroba je autoimunitní hypertyreóza způsobená tvorbou protilátek proti TSH receptoru (TRAb), které receptor trvale stimulují a vyvolávají tyreotoxikózu.",
      definition: "Hypertyreóza je syndrom způsobený nadbytkem cirkulujících hormonů štítné žlázy (T3, T4), což vede k hypermetabolickému stavu tkání.",
      etiology: [
        "Graves-Basedowova choroba: autoimunitní stimulace receptoru pro TSH protilátkami (nejčastější příčina).",
        "Toxický adenom (solitární autonomní uzel) a toxická polynodózní struma.",
        "Subakutní de Quervainova tyroiditida (destrukční hypertyreóza s únikem hormonů)."
      ],
      pathogenesis: [
        "Graves-Basedowova choroba: B-lymfocyty tvoří protilátky proti receptoru pro TSH (**TRAb**), které působí jako agonisté.",
        "Vazba TRAb aktivuje adenylátcyklázu a stimuluje nekontrolovanou syntézu a uvolňování T3 a T4.",
        "Tyroidální hormony zvyšují transkripci $Na^+/K^+$-ATPázy a **up-regulují počet beta-adrenergních receptorů** v srdci a dalších tkáních, což zvyšuje citlivost na katecholaminy."
      ],
      clinicalManifestation: [
        "Kardiovaskulární: tachykardie, palpitace, fibrilace síní, zvýšený systolický tlak.",
        "Metabolické: hubnutí při zvýšené chuti k jídlu, intolerance tepla, zvýšené pocení, jemný třes rukou, nervozita, nespavost.",
        "Specifické pro Graves-Basedow: **endokrinní orbitopatie (exoftalmus)** způsobená edémem a infiltrací retrobulbárního vaziva, pretibiální myxedém."
      ],
      diagnostics: [
        "Laboratoř: **suprimovaný (neměřitelný) TSH a zvýšený volný T4 (fT4) a fT3**.",
        "Průkaz protilátek: pozitivní **TRAb** (potvrzuje Graves-Basedowovu chorobu).",
        "Scintigrafie štítné žlázy (rozliší difúzní akumulaci u Graves-Basedow od horkého uzlu)."
      ]
    },
    quiz: [
      {
        question: "Proč jsou pacienti s hypertyreózou extrémně citliví na účinky katecholaminů (projevující se tachykardií a třesem)?",
        options: [
          "Hormony štítné žlázy přímo secernují adrenalin do krve",
          "Hormony štítné žlázy zvyšují expresi (up-regulaci) beta-adrenergních receptorů v cílových tkáních včetně myokardu",
          "Dochází k zablokování odbourávání noradrenalinu v játrech",
          "Katecholaminy jsou chemicky přeměňovány na tyroxin"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Štítná žláza adrenalin netvoří.",
          "Správně! Nadbytek $T_3$ a $T_4$ zvyšuje počet $\\beta_1$-adrenergních receptorů v srdci. Srdce se tak stává mnohem citlivějším na normální hladiny cirkulujícího adrenalinu a noradrenalinu, což vede k tachykardii a arytmiím.",
          "Nesprávně. Odbourávání katecholaminů není hypertyreózou zablokováno.",
          "Nesprávně. Přeměna katecholaminů na tyroxin takto neprobíhá."
        ]
      }
    ]
  },

  // spec-2-23: Hyperparatyreóza,

"spec-2-33": {
    richContent: {
      clinicalPearl: "Primární hyperparatyreóza se projevuje hyperkalcémií, hypofosfatémií a zvýšeným PTH; klinicky se manifestuje litiázou, kostní resorpcí a peptickými vředy.",
      definition: "Hyperparatyreóza je stav charakterizovaný nadměrnou sekrecí parathormonu (PTH) příštítnými tělísky, což narušuje homeostázu vápníku a fosforu.",
      etiology: [
        "Primární (pHPT): autonomně fungující adenom příštítného tělíska (85 %) nebo hyperplázie.",
        "Sekundární (sHPT): reaktivní hypersekrece PTH při chronické hypokalcémii (chronické selhání ledvin, deficit vitaminu D).",
        "Terciární (tHPT): autonomní hypersekrece PTH vznikající po dlouhodobé sekundární HPT (často po transplantaci ledvin)."
      ],
      pathogenesis: [
        "Nadbytek PTH stimuluje osteoklasty k resorpci kosti, což uvolňuje vápník a fosfor do oběhu.",
        "V ledvinách PTH zvyšuje tubulární reabsorpci vápníku, ale **snižuje reabsorpci fosfátů** (phosphaturie).",
        "PTH stimuluje ledvinnou $1\\alpha$-hydroxylázu, což zvyšuje tvorbu kalcitriolu a tím absorpci vápníku ve střevě.",
        "U primární HPT tyto mechanismy vedou k **hyperkalcémii** a hypofosfatémii."
      ],
      clinicalManifestation: [
        "Renální: nefrolitiáza (ledvinové kameny z hyperkalciurie) a nefrokalcinóza.",
        "Kostní: osteoporóza, bolesti kostí a patologické zlomeniny (obraz *osteitis fibrosa cystica*).",
        "Gastrointestinální a neuropsychické: peptické vředy (vápník stimuluje gastrin), zácpa, svalová slabost, deprese, únava."
      ],
      diagnostics: [
        "Průkaz **zvýšené hladiny PTH v séru** současně s **hyperkalcémií** a hypofosfatémií (typické pro primární HPT).",
        "Stanovení exkrece vápníku močí za 24 hodin.",
        "Lokalizační metody: ultrasonografie krku a scintigrafie příštítných tělísek ($^{99m}Tc$-MIBI)."
      ]
    },
    quiz: [
      {
        question: "Jak se mění hladiny vápníku a fosfátů v séru u pacienta s primární hyperparatyreózou?",
        options: [
          "Hypokalcémie a hyperfosfatémie",
          "Hyperkalcémie a hypofosfatémie",
          "Hyperkalcémie a hyperfosfatémie",
          "Hypokalcémie a hypofosfatémie"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Hypokalcémie by stimulovala sekundární HPT, ale u primární je vápník vysoký.",
          "Správně! Parathormon zvyšuje hladinu vápníku v krvi (odbourávání kostí, retence v ledvinách) a zároveň tlumí reabsorpci fosfátů v proximálním tubulu, což vede k jejich ztrátám močí (hypofosfatémie).",
          "Nesprávně. Fosfát v séru klesá z důvodu jeho zvýšeného vylučování močí.",
          "Nesprávně. Nízký vápník s nízkým fosfátem není obrazem primární hyperparatyreózy."
        ]
      }
    ]
  },

  // spec-2-24: Hyperkortizolismus,

"spec-2-34": {
    richContent: {
      clinicalPearl: "Klinickým rozlišovacím znakem Cushingovy nemoci (hypofyzární hypersekrece ACTH) od periferních forem je supresní test s vysokou dávkou dexamethasonu, který u centrální formy sekreci ACTH utlumí.",
      definition: "Cushingův syndrom je soubor klinických příznaků způsobených dlouhodobou expozicí vysokým hladinám glukokortikoidů (kortizolu).",
      etiology: [
        "Exogenní (iatrogenní): dlouhodobé podávání farmakologických dávek glukokortikoidů (nejčastější příčina).",
        "Endogenní ACTH-dependentní (80 %): ACTH-secernující adenom hypofýzy (Cushingova nemoc), ektopická produkce ACTH (např. malobuněčný karcinom plic).",
        "Endogenní ACTH-independentní (20 %): adenom nebo karcinom kůry nadledvin secernující kortizol."
      ],
      pathogenesis: [
        "Nadbytek kortizolu stimuluje glukoneogenezi v játrech a inhibuje utilizaci glukózy v periferních tkáních (steroidní diabetes).",
        "Působí výrazně katabolicky na proteiny (odbourávání kolagenu a svalů) a stimuluje lipogenezi s redistribucí tuku.",
        "Kortizol ve vysokých dávkách vykazuje mineralokortikoidní aktivitu (vazba na MR receptory v ledvinách vede k retenci sodíku, ztrátě draslíku a hypertenzi)."
      ],
      clinicalManifestation: [
        "Redistribuce tuku: centripetální obezita (tuk na trupu), měsíčkovitý obličej (*facies lunata*), tukový hrb za krkem.",
        "Kožní změny: atrofie kůže (papírová kůže), snadná tvorba hematomů, široké fialové strie na břiše a bocích.",
        "Svalová slabost (pletenec dolních končetin), arteriální hypertenze, osteoporóza, steroidní diabetes mellitus, psychické změny."
      ],
      diagnostics: [
        "Průkaz zvýšeného volného kortizolu v moči za 24 hodin a ztráta diurnálního rytmu (vysoký slinný kortizol o půlnoci).",
        "Dexamethasonový supresní test (podání exogenního dexamethasonu nepotlačí sekreci kortizolu u Cushingova syndromu).",
        "Stanovení hladiny ACTH v plazmě (nízké u tumoru nadledvin, vysoké u hypofyzární/ektopické formy), MRI sely, CT nadledvin."
      ]
    },
    quiz: [
      {
        question: "Jaký je patofyziologický rozdíl mezi Cushingovým syndromem a Cushingovou nemocí?",
        options: [
          "Cushingova nemoc je způsobena předávkováním inzulínem",
          "Cushingův syndrom je obecný pojem pro stav nadbytku kortizolu jakékoli etiologie, zatímco Cushingova nemoc je specifická forma způsobená ACTH-secernujícím adenomem hypofýzy",
          "Cushingova nemoc postihuje pouze muže a Cushingův syndrom pouze ženy",
          "U Cushingova syndromu je hladina ACTH vždy zvýšená, u Cushingovy nemoci je vždy snížená"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Inzulín s tímto syndromem nesouvisí.",
          "Správně! Cushingův syndrom zahrnuje všechny příčiny hyperkortizolismu (včetně iatrogenní a nadledvinové). Cushingova nemoc (morbus Cushing) je konkrétní diagnóza, kdy je zdrojem nadbytku kortizolu adenom hypofýzy produkující nadměrně ACTH.",
          "Nesprávně. Obě jednotky mohou postihnout obě pohlaví.",
          "Nesprávně. U hypofyzární formy (Cushingova nemoc) je ACTH zvýšené, u nadledvinové formy Cushingova syndromu je ACTH naopak suprimované."
        ]
      }
    ]
  },

  // spec-2-25: Hyperaldosteronismus,

"spec-2-35": {
    richContent: {
      clinicalPearl: "Connův syndrom (primární hyperaldosteronismus) se projevuje hypertenzí refrakterní na léčbu, hypokalémií a nízkou aktivitou reninu v plazmě.",
      definition: "Stavy spojené s nadměrnou produkcí mineralokortikoidního hormonu aldosteronu, což vede k retenci sodíku, hypertenzi a ztrátám draslíku.",
      etiology: [
        "Primární (PA - Connův syndrom): bilaterální hyperplázie kůry nadledvin (60 %) nebo aldosteron-secernující adenom (Connův adenom - 35 %).",
        "Sekundární hyperaldosteronismus: reaktivní hypersekrece při hyperaktivaci RAAS (např. stenóza renální tepny, srdeční selhání, cirhóza)."
      ],
      pathogenesis: [
        "Aldosteron stimuluje mineralokortikoidní receptory v hlavních buňkách sběrného kanálku ledvin.",
        "Zvyšuje expresi sodíkových kanálů (ENaC) a $Na^+/K^+$-ATPázy, což vede ke **zvýšené reabsorpci sodíku a vody**.",
        "Současně dochází k **vylučování draslíku ($K^+$) a vodíkových iontů ($H^+$)** do moči.",
        "U primárního aldosteronismu vede expanze objemu k supresi sekrece reninu (vysoký aldosteron, nízký renin)."
      ],
      clinicalManifestation: [
        "Arteriální hypertenze (často středně těžká až těžká, refrakterní na běžnou léčbu). Otoky obvykle chybí (fenomén 'aldosteronového úniku').",
        "Hypokalémie: svalová slabost, parestezie, křeče, zácpa.",
        "Polyurie a polydipsie (hypokalémie poškozuje tubuly a navozuje necitlivost k ADH - hypokalemická nefropatie), metabolická alkalóza."
      ],
      diagnostics: [
        "Měření **poměru aldosteronu k reninu (ARR)** v plazmě – u primárního aldosteronismu je ARR zvýšený (vysoký aldosteron, nízký renin).",
        "Konfirmační testy: solný zátěžový test (infuze fyziologického roztoku nepotlačí sekreci aldosteronu u PA).",
        "CT nadledvin a selektivní odběr krve z nadledvinových žil (AVS) k lateralizaci zdroje před operací."
      ]
    },
    quiz: [
      {
        question: "Která trojice laboratorních a klinických nálezů je typická pro primární aldosteronismus (Connův syndrom)?",
        options: [
          "Hypotenze, hyperkalémie a metabolická acidóza",
          "Arteriální hypertenze, hypokalémie a metabolická alkalóza",
          "Hyponatrémie, hypokalémie a vysoká plazmatická aktivita reninu",
          "Hyperglykémie, hypernatrémie a vysoké ACTH"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Aldosteron krevní tlak zvyšuje a draslík snižuje.",
          "Správně! Nadbytek aldosteronu způsobuje retenci sodíku a vody (hypertenze) a zvýšené vylučování draslíku ($K^+$) a vodíku ($H^+$) ledvinami, což vede k hypokalémii a metabolické alkalóze.",
          "Nesprávně. U primární formy je renin potlačen (nízký) a sodík je v normě či mírně zvýšen, nikoliv hyponatrémie.",
          "Nesprávně. Connův syndrom primárně neovlivňuje glykémii ani ACTH."
        ]
      }
    ]
  },

  // spec-2-26: Onemocnění tlustého střeva & Ileus,

"spec-2-36": {
    richContent: {
      clinicalPearl: "Mechanický ileus se vyznačuje vlnami kolikovité bolesti a zesílenou peristaltikou (úsilné šelesty), zatímco paralytický ileus je spojen s tichým břichem a chybějící peristaltikou.",
      definition: "Patologie tlustého střeva (divertikulóza, polypy, kolorektální karcinom) a syndrom střevní neprůchodnosti (ileus).",
      etiology: [
        "Divertikulóza: nedostatek vlákniny, chronická zácpa, zvýšený intraluminální tlak.",
        "Kolorektální karcinom (CRC): genetické syndromy (FAP, Lynchův syndrom), zánětlivé střevní nemoci, západní strava.",
        "Mechanický ileus: obstrukce lumina tumorem, cizím tělesem, strangulace (zaškrcení kýly), srůsty po operacích.",
        "Paralytický ileus: pooperační stav, peritonitida, těžká hypokalémie."
      ],
      pathogenesis: [
        "Divertikulóza: herniace sliznice skrze svalovou vrstvu střeva. Divertikulitida vzniká stagnací stolice v divertiklu s rozvojem mikroperforace a zánětu.",
        "CRC: progrese z benigního polypu (adenomu) akumulací genetických mutací (kaskáda APC -> KRAS -> p53).",
        "Ileus: zástava pasáže vede k hromadění tekutiny a plynů nad překážkou, což zvýší intraluminální tlak. Dochází k útlaku žilního odtoku stěny (venostáza), prosáknutí stěny, bakteriální translokaci a hrozí ischemie (gangréna) s perforací střeva a peritonitidou."
      ],
      clinicalManifestation: [
        "Divertikulitida: bolest v levém podbřišku ('levostranná apendicitida'), horečka, leukocytóza.",
        "Karcinom tlustého střeva: změna rytmu stolice (střídání zácpy a průjmu), přítomnost krve ve stolici, mikrocytární anémie z chronických ztrát.",
        "Ileus: absence odchodu stolice a plynů, kolikovitá (u mechanického) nebo trvalá tupá (u paralytického) bolest břicha, zvracení (může být s příměsí střevního obsahu – *miserere*), meteorismus (vzedmuté břicho)."
      ],
      diagnostics: [
        "Kolonoskopie s biopsií (zlatý standard pro polypy a karcinomy) a test na okultní krvácení (TOKS).",
        "Nativní RTG snímek břicha ve stoji u ileu (průkaz hydroaerických fenoménů – fluidních hladinek v rozepjatých kličkách střevních).",
        "CT břicha s kontrastem k posouzení divertikulitidy, stagingu karcinomu či místa obstrukce."
      ]
    },
    quiz: [
      {
        question: "Co je hlavním nálezem na nativním RTG snímku břicha ve stoji u pacienta s rozvinutým ileem?",
        options: [
          "Úplné vymizení plynu z břišní dutiny",
          "Přítomnost hydroaerických fenoménů (hladinek) v rozepjatých kličkách střeva",
          "Zvětšení žlučníku na trojnásobek normy",
          "Volný vzduch pod bránicí bez přítomnosti plynu ve střevě"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. U ileu se plyn ve střevě hromadí.",
          "Správně! Nad nahromaděnou tekutinou se ve střevních kličkách hromadí plyn. Na snímku ve stoji to vytváří typické horizontální rozhraní mezi tekutinou a plynem – fluidní hladinky (Kloiberovy misky).",
          "Nesprávně. Žlučník není na nativním snímku břicha u ileu klíčovým diagnostickým nálezem.",
          "Nesprávně. Volný vzduch pod bránicí (pneumoperitoneum) značí perforaci dutého orgánu, nikoliv samotný ileus."
        ]
      }
    ]
  },

  // spec-2-27: Diabetes mellitus (Ponecháno původní detailContent),

  "spec-2-37": {
    richContent: {
      clinicalPearl: "Feochromocytom je nádor dřeně nadledvin secernující katecholaminy, což vyvolá paroxysmální hypertenzi doprovázenou triádou: bolesti hlavy, pocení a palpitace.",
      definition: "Feochromocytom je nádor z chromafinních buněk dřeně nadledvin secernující katecholaminy. Syndrom MEN (mnohočetné endokrinní neoplazie) představuje dědičné syndromy s výskytem více endokrinních nádorů. Zollinger-Ellisonův syndrom je charakterizován gastrinomem secernujícím gastrin.",
      etiology: [
        "Feochromocytom: z 25-30 % geneticky podmíněný (mutace v RET, VHL, NF1 genech).",
        "MEN 1 a MEN 2: autozomálně dominantní syndromy způsobené mutacemi v genu MEN1 (menin) resp. RET protoonkoproteinu.",
        "Zollinger-Ellison: gastrin-secernující tumor obvykle lokalizovaný v duodenu nebo pankreatu."
      ],
      pathogenesis: [
        "Feochromocytom: nekontrolovaná sekrece adrenalinu a noradrenalinu působí na a1 receptory (vazokonstrikce - hypertenze) a b1 receptory (tachykardie, zvýšená kontraktilita).",
        "MEN: zárodečné mutace tumor-supresorových genů vedou k hyperplázii a neoplázii žláz (příštítná tělíska, pankreas, hypofýza u MEN 1; medulární karcinom štítné žlázy, feochromocytom u MEN 2).",
        "Zollinger-Ellison: gastrin masivně stimuluje parietální buňky žaludku k produkci HCl a působí troficky na sliznici. Extrémní překyselení vede k mnohačetným peptickým vředům."
      ],
      clinicalManifestation: [
        "Feochromocytom: paroxysmální hypertenze (záchvaty extrémního tlaku), klasická triáda - bolesti hlavy, profúzní pocení a palpitace.",
        "Zollinger-Ellison: mnohočetné, atypicky lokalizované vředy rezistentní k léčbě, těžký průjem (kyselina inaktivuje pankreatickou lipázu).",
        "MEN: příznaky podle postižených žláz (např. hyperkalcémie u hyperparatyreózy)."
      ],
      diagnostics: [
        "Feochromocytom: stanovení volných metanefrinů a normetanefrinů v plazmě nebo moči za 24 hodin; CT/MRI nadledvin.",
        "Zollinger-Ellison: průkaz extrémního nárůstu gastrinu v séru nalačno a stanovení žaludeční sekrece acidity (BAO > 15 mmol/h).",
        "Genetické testování u podezření na syndromy MEN."
      ]
    },
    quiz: [
      {
        question: "Která záchvatovitá klinická triáda projevů je nejcharakterističtější pro feochromocytom z důvodu vyplavení katecholaminů?",
        options: [
          "Bolest hlavy, bušení srdce (palpitace) a výrazné pocení doprovázené těžkou hypertenzí",
          "Hypotermie, bradykardie a zácpa",
          "Steatorea, polyurie a rozostřené vidění",
          "Svalová atrofie, hypoglykémie a hyperpigmentace"
        ],
        correct: 0,
        explanations: [
          "Správně! Feochromocytom periodicky nebo trvale uvolňuje do krve adrenalin a noradrenalin. To vyvolá záchvaty extrémní hypertenze, které se projevují krutou bolestí hlavy (z vazokonstrikce mozkových cév), palpitacemi (b1-stimulace srdce) a pocením.",
          "Nesprávně. Tento je obraz myxedému/hypotyreózy.",
          "Nesprávně. Tyto příznaky s katecholaminy nesouvisí.",
          "Nesprávně. Hyperpigmentace a hypoglykémie značí Addisonovu chorobu."
        ]
      }
    ]
  },

  "spec-2-38": {
    richContent: {
      clinicalPearl: "Patofyziologickým podkladem epileptického záchvatu je náhlá, synchronní a nadměrná elektrická aktivita skupiny neuronů v kůře mozku způsobená nerovnováhou mezi excitací (glutamát) a inhibicí (GABA).",
      definition: "Epilepsie je chronické onemocnění mozku charakterizované trvalou predispozicí k rozvoji epileptických záchvatů, které jsou způsobeny abnormální, synchronní a nadměrnou aktivitou skupin neuronů v mozku.",
      etiology: [
        "Strukturální: poškození mozku po traumatu, CMP, jizvy po infekcích (encefalitida), mozkové nádory.",
        "Genetická: mutace v genech pro iontové kanály (kanálopatie).",
        "Metabolické a toxické: abstinenční příznaky (alkohol), hypoglykémie, urémie."
      ],
      pathogenesis: [
        "Základní mechanismus: narušení rovnováhy mezi excitačními a inhibičními systémy v mozku.",
        "Excitace: zprostředkovaná zejména glutamátem působícím na NMDA a AMPA receptory (vtok sodíku a vápníku).",
        "Inhibice: zprostředkovaná kyselinou gama-aminomáselnou (GABA) působící na GABA-A receptory (vtok chloridů vyvolá hyperpolarizaci).",
        "Při epileptickém záchvatu dochází k paroxysmálnímu depolarizačnímu posunu (PDS) v membráně neuronů, což vede k vysokofrekvenčním výbojům, které se šíří do okolí při selhání lokálních inhibičních mechanismů."
      ],
      clinicalManifestation: [
        "Fokální záchvaty: začínají v omezené části jedné hemisféry. Projevy: motorické (zášuby ruky), senzitivní (pocity brnění), autonomní nebo psychické, vědomí může být zachováno nebo porušeno.",
        "Generalizované záchvaty: postihují obě hemisféry současně. Typy: absence (krátkodobý záraz v činnosti bez křečí), tonicko-klonické záchvaty (grand mal - ztráta vědomí, pád, fáze křeče celého těla, pomočení, pokousání jazyka)."
      ],
      diagnostics: [
        "EEG (elektroencefalografie): klíčové vyšetření k zachycení specifických epileptiformních výbojů (hroty, ostré vlny, komplexy hrot-vlna).",
        "MRI mozku k detekci strukturálních příčin (např. meziální temporální skleróza, tumor).",
        "Laboratorní vyšetření k vyloučení iontových dysbalancí (hyponatrémie, hypokalcémie) a glykémie."
      ]
    },
    quiz: [
      {
        question: "Který neurotransmiter a receptorový systém je hlavním tlumivým (inhibičním) mechanismem, jehož dysfunkce přispívá k rozvoji epileptického záchvatu?",
        options: [
          "Glutamát a jeho NMDA receptory",
          "GABA (kyselina gama-aminomáselná) a její GABA-A receptory",
          "Acetylcholin a nikotinové receptory",
          "Dopamin a D2 receptory"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Glutamát je hlavní excitační neurotransmiter, jeho nadbytek záchvat podporuje.",
          "Správně! GABA je hlavním inhibičním přenašečem v CNS. Vazba GABA na receptor GABA-A otevírá chloridový kanál. Vtok chloridových iontů (Cl-) do buňky vyvolá hyperpolarizaci a ztíží vznik akčního potenciálu. Selhání tohoto systému vede k nekontrolovanému šíření vzruchů.",
          "Nesprávně. Acetylcholin neplní hlavní tlumivou roli v mozku.",
          "Nesprávně. Dopamin v tomto mechanismu nehraje primární roli."
        ]
      }
    ]
  },

  "spec-2-39": {
    richContent: {
      clinicalPearl: "Vazogenní edém mozku vzniká porušením hematoencefalické bariéry s průnikem proteinů a tekutiny do extracelulárního prostoru, na rozdíl od cytotoxického edému, kde tekutina bobtná uvnitř buněk z důvodu selhání Na+/K+-ATPázy.",
      definition: "Edém mozku je patologické zvýšení obsahu vody v mozkovém parenchymu, které vede ke zvětšení objemu mozku a riziku rozvoje nitrolební hypertenze.",
      etiology: [
        "Cytotoxický edém: ischémie mozku (iCMP, stav po srdeční zástavě), těžká hypoxie, intoxikace (oxid uhelnatý).",
        "Vazogenní edém: mozkové tumory, traumata, abscesy, záněty (meningitida, encefalitida).",
        "Intersticiální (hydrocefalický) edém: městnání likvoru při hydrocefalu."
      ],
      pathogenesis: [
        "Cytotoxický edém: je intracelulární otok. Nedostatek O2 a ATP ochromí Na+/K+-ATPázu. Sodík se hromadí uvnitř buněk (neuronů a glie), což nasává vodu z extracelulárního prostoru do buněk. Hematoencefalická bariéra (HEB) je zpočátku neporušená.",
        "Vazogenní edém: je extracelulární otok. Dochází k poškození těsných spojů (tight junctions) endotelu kapilár a narušení HEB. Voda a plazmatické bílkoviny unikají do intersticia (zejména v bílé hmotě).",
        "Intersticiální edém: vzniká při přetlaku likvoru v komorách, který prostupuje přes ependymovou výstelku do okolního mozkového intersticia."
      ],
      clinicalManifestation: [
        "Příznaky intrakraniální hypertenze: bolesti hlavy, zvracení, edém papil, somnolence, sopor až kóma.",
        "Ložiskový neurologický deficit podle lokalizace edému a stlačení okolní tkáně.",
        "Riziko herniace (vklínění) a rozvoje Cushingovy reakce."
      ],
      diagnostics: [
        "CT mozku: setření rýh a závitů (vyhlazení povrchu mozku), komprese mozkových komor, hypodenzní oblasti.",
        "MRI mozku: velmi citlivé pro rozlišení cytotoxického (restrikce difúze na DWI) a vazogenního edému."
      ]
    },
    quiz: [
      {
        question: "Jaký je primární patofyziologický mechanismus vzniku cytotoxického edému mozku např. při těžké ischémii?",
        options: [
          "Poškození hematoencefalické bariéry s únikem bílkovin do intersticia",
          "Selhání Na+/K+-ATPázy z nedostatku energie, hromadění sodíku v buňkách a následný vtok vody do buněk",
          "Přetlak likvoru v mozkových komorách prostupující přes ependym",
          "Průnik žlučových kyselin do mozku"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Únik bílkovin charakterizuje vazogenní edém.",
          "Správně! Cytotoxický edém je způsoben selháním energetického metabolismu. Nefunkční sodno-draselná pumpa nedokáže odčerpávat sodík z buněk. Nahromaděný intracelulární sodík změní osmotický gradient a voda vstupuje do buněk (neuronů i astrocytů), které se zvětšují (otékají).",
          "Nesprávně. Toto popisuje intersticiální edém.",
          "Nesprávně. Žlučové kyseliny edém mozku standardně nezpůsobují."
        ]
      }
    ]
  },

  "spec-2-40": {
    richContent: {
      clinicalPearl: "U diabetu 1. typu dochází k absolutnímu nedostatku inzulínu v důsledku autoimunitní destrukce beta buněk, zatímco u diabetu 2. typu dominuje inzulínová rezistence a relativní deficit inzulínu.",
      definition: "Diabetes mellitus (DM) je skupina chronických metabolických onemocnění charakterizovaných hyperglykémií, která vzniká v důsledku absolutního nebo relativního nedostatku inzulínu a/nebo jeho účinku.",
      etiology: [
        "DM 1. typu: autoimunitní destrukce beta-buněk Langerhansových ostrůvků slinivky břišní u geneticky predisponovaných jedinců.",
        "DM 2. typu: kombinace inzulínové rezistence v tkáních a dysfunkce sekrece inzulínu, úzce spojená s obezitou, nedostatkem pohybu a stárnutím.",
        "Specifické typy: LADA, MODY, gestační diabetes (těhotenský)."
      ],
      pathogenesis: [
        "DM 1. typu: Autoimunitní zánět (insulitida) zprostředkovaný T-lymfocyty vede k postupnému zániku beta-buněk. Klinické příznaky se objeví až po destrukci > 80-90 % beta-buněk. Dochází k absolutnímu deficitu inzulínu.",
        "DM 2. typu: Inzulínová rezistence (snížená citlivost receptorů v játrech, svalech a tuku) nutí beta-buňky k počáteční kompenzační hypersekreci inzulínu (hyperinzulinémie). Postupně dochází k vyčerpání a apoptóze beta-buněk (relativní deficit inzulínu).",
        "Hyperglykémie vzniká sníženým vstupem glukózy do buněk a zvýšenou produkcí glukózy v játrech (glukoneogeneze a glykogenolýza)."
      ],
      clinicalManifestation: [
        "Klasické příznaky: polyurie (močová glykosurie strhává vodu osmózou), polydipsie (žízeň z dehydratace), polyfágie a hubnutí (buňky hladoví a tělo odbourává tuky a svaly).",
        "Únava, rozostřené vidění, sklon k infekcím kůže a močových cest."
      ],
      diagnostics: [
        "Měření glykémie nalačno v plazmě (patologická je hodnota >= 7.0 mmol/l).",
        "Náhodná glykémie >= 11.1 mmol/l doprovázená typickými příznaky.",
        "Orální glukózový toleranční test (oGTT) s glykémií >= 11.1 mmol/l ve 120. minutě.",
        "Měření glykovaného hemoglobinu (HbA1c) k posouzení dlouhodobé kompenzace."
      ]
    },
    quiz: [
      {
        question: "Jaký je základní patofyziologický rozdíl v dostupnosti inzulínu mezi diabetem 1. a 2. typu?",
        options: [
          "U 1. typu je absolutní nedostatek inzulínu kvůli autoimunitní destrukci beta-buněk, u 2. typu je inzulínu zpočátku dostatek až nadbytek, ale tkáně jsou k němu rezistentní",
          "U 1. typu inzulín chybí pouze v noci, u 2. typu chybí trvale",
          "U 2. typu inzulín ničí červené krvinky",
          "U 1. typu je inzulín produkován mozkem"
        ],
        correct: 0,
        explanations: [
          "Správně! Diabetes 1. typu představuje absolutní deficit inzulínu, pacienti jsou vitálně závislí na jeho exogenním podávání. U 2. typu je příčinou inzulínová rezistence buněk a inzulínu je v krvi často nadbytek (hyperinzulinémie), tělo s ním však neumí hospodařit, a až později dochází k vyčerpání slinivky.",
          "Nesprávně. Nedostatek inzulínu u 1. typu je trvalý a celodenní.",
          "Nesprávně. Inzulín erytrocyty neničí.",
          "Nesprávně. Inzulín se tvoří výhradně v beta-buňkách slinivky břišní."
        ]
      }
    ]
  },

"spec-2-41": {
    richContent: {
      clinicalPearl: "Diabetická ketoacidóza (DKA) vzniká u diabetu 1. typu při deficitu inzulínu; dochází k nekontrolované lipolýze a tvorbě ketolátek (kyseliny acetoctové a beta-hydroxymáselné), což vyvolá metabolickou acidózu.",
      definition: "Komplikace diabetu se dělí na akutní metabolické krize (DKA, HHS, hypoglykémie) a chronické postižení cév (mikroangiopatie, makroangiopatie).",
      etiology: [
        "DKA: absolutní nedostatek inzulínu (typicky DM1) kombinovaný se stresem (infekce).",
        "HHS: relativní nedostatek inzulínu u DM2 s těžkou dehydratací.",
        "Hypoglykémie: nesoulad mezi dávkou inzulínu/derivátů sulfonylurey a příjmem sacharidů nebo fyzickou aktivitou.",
        "Chronické komplikace: chronická hyperglykémie a související glukotoxicita."
      ],
      pathogenesis: [
        "DKA: absence inzulínu aktivuje lipolýzu. Mastné kyseliny jsou v játrech přeměňovány na acetoacetát a $\\beta$-hydroxybutyrát, což vede k metabolické acidóze s aniontovým gapem.",
        "HHS: zbytkový inzulín tlumí lipolýzu (netvoří se ketolátky), ale hyperglykémie (>33 mmol/l) navodí masivní osmotickou diurézu a extrémní dehydrataci.",
        "Chronická mikroangiopatie: hyperglykémie stimuluje tvorbu pokročilých produktů glykace (AGEs), aktivuje polyolovou dráhu (sorbitol v nervech a čočce) a proteinkinázu C, což poškozuje endotel kapilár.",
        "Makroangiopatie: akcelerovaná ateroskleróza zánětem a glykací LDL."
      ],
      clinicalManifestation: [
        "DKA: Kussmaulovo dýchání (hluboká hyperventilace), acetonový zápach z úst, bolest břicha, dehydratace, somnolence.",
        "HHS: těžká dehydratace (suché sliznice, pokles turgoru), neurologické příznaky (křeče, ložiskové příznaky), kóma.",
        "Hypoglykémie: pocení, třes, palpitace (sympatikus); zmatenost, křeče, bezvědomí (neuroglykopénie).",
        "Chronické: diabetická retinopatie (slepota), nefropatie (proteinurie, chronické selhání ledvin), polyneuropatie (ztráta citlivosti končetin - syndrom diabetické nohy)."
      ],
      diagnostics: [
        "Laboratoř akutních stavů: glykémie, pH krve, bikarbonáty, ketolátky v séru a moči, osmolalita plazmy.",
        "Laboratoř chronických stavů: **glykovaný hemoglobin (HbA1c)** pro dlouhodobou kompenzaci, screening mikroalbuminurie (poměr albumin/kreatinin v moči).",
        "Pravidelné kontroly očního pozadí a testování čití ladičkou/monofilamentem."
      ]
    },
    quiz: [
      {
        question: "Proč u pacientů s hyperosmolárním hyperglykemickým syndromem (HHS) nevzniká závažná ketoacidóza, přestože mají extrémně vysokou glykémii?",
        options: [
          "Ketolátky u nich odcházejí extrémně rychle plícemi",
          "Přítomnost malého množství inzulínu dostačuje k inhibici lipolýzy v tukové tkáni, což brání uvolnění mastných kyselin pro tvorbu ketolátek",
          "Pacienti s DM2 nemají enzymy pro tvorbu ketolátek v játrech",
          "Ledviny u DM2 tvoří bikarbonát, který acidózu neutralizuje"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Ketolátky se plícemi nevydýchají tak rychle, aby to zabránilo acidóze.",
          "Správně! U DM2 (kde typicky vzniká HHS) je zachována minimální sekrece inzulínu. Toto stopové množství inzulínu stačí na to, aby zablokovalo hormon-senzitivní lipázu v adipocytech (nedojde k lipolýze), ale nestačí k překonání inzulínové rezistence v játrech a svalech pro snížení glykémie.",
          "Nesprávně. Játra u pacientů s DM2 jsou plně funkční a ketolátky tvořit umí.",
          "Nesprávně. Ledviny u DM2 netvoří nadbytek bikarbonátu k neutralizaci ketoacidózy."
        ]
      }
    ]
  },

  // spec-2-29: Cévní mozkové příhody & TIA,

"spec-2-42": {
    richContent: {
      clinicalPearl: "U roztroušené sklerózy jsou autoimunitním zánětem napadány myelinové pochvy v CNS tvořené oligodendrocyty, což vede k poruše slanění (saltatorního) vedení vzruchů.",
      definition: "Roztroušená skleróza (RS) je chronické autoimunitní demyelinizační onemocnění centrálního nervového systému (CNS), které vede k postupné neurodegeneraci a neurologickému deficitu.",
      etiology: [
        "Autoimunitní reakce vyvolaná kombinací genetické náchylnosti (HLA-DRB1) a faktorů prostředí.",
        "Environmentální faktory: nedostatek vitamínu D, kouření, geografická šířka (mírné pásmo).",
        "Spouštěcí infekce: virus Epsteina-Barrové (EBV) vykazující molekulární mimikry.",
        "Častější výskyt u žen v mladém věku (20-40 let)."
      ],
      pathogenesis: [
        "Autoreaktivní CD4+ T-lymfocyty (Th1, Th17) překonají hematoencefalickou bariéru do CNS.",
        "Rozpoznají antigeny myelinové pochvy (např. myelinový bazický protein) a vyvolají zánět za účasti B-lymfocytů a makrofágů.",
        "Dochází k **demyelinizaci** (ztrátě myelinové pochvy), což zpomaluje nebo blokuje vedení akčních potenciálů v axonech. Později dochází k ireverzibilnímu poškození samotných axonů a vzniku gliových jizev (skleróza)."
      ],
      clinicalManifestation: [
        "Retrobulbární neuritida (zánět očního nervu): náhlá porucha vizu, bolest při pohybu oka, výpadek zorného pole.",
        "Senzitivní poruchy: parestezie (brnění), hypestezie končetin, Lhermitteův příznak (pocit elektrického proudu v zádech při předklonu hlavy).",
        "Motorické poruchy: spastická paraparéza dolních končetin, mozečková ataxie (poruchy koordinace), intenční třes, únava."
      ],
      diagnostics: [
        "Magnetická rezonance (MRI) mozku a míchy (průkaz demyelinizačních plaků dispergovaných v prostoru a čase).",
        "Vyšetření likvoru: průkaz **oligoklonálních IgG pásů** (izoelektrická fokusace likvoru vykazuje intratékální syntézu protilátek, které v séru chybí).",
        "Evokované potenciály (VEP) – průkaz zpomalení vedení zrakovou dráhou."
      ]
    },
    quiz: [
      {
        question: "Nález kterého parametru v mozkomíšním moku je typickým diagnostickým znakem roztroušené sklerózy?",
        options: [
          "Extrémně nízká bílkovina a vysoký laktát",
          "Přítomnost oligoklonálních pásů IgG (intratékální syntéza imunoglobulinů)",
          "Polymorfonukleární pleocytóza nad 1000/ul",
          "Nález nádorových buněk"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Nízká bílkovina a vysoký laktát značí bakteriální infekci.",
          "Správně! Oligoklonální pásy IgG v likvoru (které nejsou přítomny v séru) potvrzují, že uvnitř CNS dochází k chronické aktivaci B-lymfocytů a lokální produkci imunoglobulinů namířených proti myelinu.",
          "Nesprávně. Neutrofilní pleocytóza je známkou purulentní meningitidy.",
          "Nesprávně. RS je zánětlivé, nikoliv primárně neoplastické onemocnění."
        ]
      }
    ]
  },

"spec-2-43": {
    richContent: {
      clinicalPearl: "Transitorní ischemická ataka (TIA) představuje varovný signál hrozící velké CMP; symptomy (parézy, afázie, amauróza) odeznívají obvykle do několika minut až hodin bez trvalého poškození.",
      definition: "Cévní mozková příhoda (CMP) je náhle vzniklý neurologický deficit způsobený ložiskovou poruchou mozkového oběhu. TIA je přechodná ischémie bez strukturálního infarktu.",
      etiology: [
        "Ischemická CMP (80 %): trombóza na aterosklerotickém plátu, kardioembolizace (fibrilace síní), hemodynamické selhání.",
        "Hemoragická CMP (20 %): intracerebrální krvácení (hypertenze), subarachnoidální krvácení (ruptura aneuryzmatu).",
        "TIA: mikroembolizace s rychlou spontánní fibrinolýzou."
      ],
      pathogenesis: [
        "Ischémie: přerušení dodávky kyslíku a glukózy vede k depleci ATP. Selhává $Na^+/K^+$-ATPáza, dochází k depolarizaci membrány, masivnímu influxu vápníku a uvolnění glutamátu (excitotoxicita).",
        "Aktivace intracelulárních proteáz a lipáz vede k nekróze buněčného jádra a rozpadu membrán.",
        "TIA: perfuze se obnoví dříve, než nastane ireverzibilní buněčná smrt (infarkt), funkce se vrací k normě."
      ],
      clinicalManifestation: [
        "FAST příznaky: Face (pokles koutku úst), Arm (pokles předpažené končetiny), Speech (afázie, dysartrie), Time (rychlost intervence).",
        "Senzorické výpadky (hemihypestézie), výpadky zorného pole (hemianopsie), poruchy rovnováhy.",
        "Amaurosis fugax (přechodná slepota na jedno oko) – typický příznak TIA v povodí a. carotis interna."
      ],
      diagnostics: [
        "Nativní CT mozku – zásadní krok k okamžitému vyloučení hemoragie (ischemie se na CT v časné fázi nemusí zobrazit).",
        "MRI mozku s DWI sekvencemi (difúzně vážený obraz) – vysoce citlivá metoda pro průkaz časné ischémie a odlišení TIA.",
        "EKG (detekce fibrilace síní), sonografie karotid, echokardiografie."
      ]
    },
    quiz: [
      {
        question: "Jaká je klinická definice transitorní ischemické ataky (TIA)?",
        options: [
          "Ischemická příhoda s trvalým ochrnutím obličeje bez postižení končetin",
          "Přechodná epizoda neurologické dysfunkce způsobená ložiskovou ischémií mozku, míchy nebo sítnice, bez průkazu akutního infarktu na MRI a s plnou úpravou symptomů do 24 hodin",
          "Krvácení do subarachnoidálního prostoru trvající méně než 1 hodinu",
          "Dočasná zástava srdce provázená ztrátou vědomí"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. TIA nezanechává trvalé následky.",
          "Správně! TIA je charakterizována rychlou úpravou klinického deficitu (většinou do 1 hodiny, maximálně do 24 hodin) a absencí ložiska infarktu při zobrazení magnetickou rezonancí. Je to však varovný signál vysokého rizika brzké ischemické CMP.",
          "Nesprávně. TIA je výhradně ischemické povahy, nikoliv hemoragické.",
          "Nesprávně. TIA postihuje mozkové cévy, nikoliv přímo srdeční automatismus."
        ]
      }
    ]
  },

  // spec-2-30: Centrální a periferní paréza,

"spec-2-44": {
    richContent: {
      clinicalPearl: "Periferní paréza (léze dolního motoneuronu) se projevuje svalovou atrofií, hypotonií a hyporeflexií, zatímco centrální paréza (léze horního motoneuronu) vyvolá spasticitu a hyperreflexii.",
      definition: "Paréza je částečné ochrnutí svalstva. Centrální (spastická) paréza postihuje horní motoneuron, periferní (chabá) paréza postihuje dolní motoneuron.",
      etiology: [
        "Centrální paréza: cévní mozkové příhody, traumatické poranění mozku či míchy, roztroušená skleróza, nádory CNS.",
        "Periferní paréza: traumata periferních nervů, kompresivní syndromy (syndrom karpálního tunelu), polyneuropatie (diabetická, Guillain-Barré), amyotrofická laterální skleróza (ALS - postihuje oba motoneurony)."
      ],
      pathogenesis: [
        "Centrální paréza: poškození horního motoneuronu (pyramidové dráhy). Vede k výpadku volní hybnosti. Současně se ztrácí tlumivý vliv kůry na míšní reflexy, což vyvolá **hyperreflexii** a **spasticitu** (zvýšený svalový tonus).",
        "Periferní paréza: poškození dolního motoneuronu (v předních rozích míšních nebo v periferním nervu). Přeruší se reflexní oblouk. Sval přichází o veškeré stimuly, což vede k **hypotonii**, **areflexii** a rychlé **denervační atrofii** svalových vláken."
      ],
      clinicalManifestation: [
        "Centrální: **spastická obrna**, hyperreflexie, přítomnost patologických iritačních reflexů (Babinského příznak), klonus. Svaly neatrofují (jen mírně z nečinnosti).",
        "Periferní: **chabá obrna**, vymizení reflexů (hypo- až areflexie), těžká svalová atrofie, přítomnost **fascikulací** (jemné záškuby svalových snopců)."
      ],
      diagnostics: [
        "Klinické neurologické vyšetření: hodnocení svalové síly, tonu, šlachových reflexů a pyramidových jevů.",
        "Elektromyografie (EMG) – klíčová metoda k rozlišení neurogenní léze od myogenní a lokalizaci poškození periferního nervu.",
        "MRI mozku/míchy k detekci místa komprese či poškození pyramidové dráhy."
      ]
    },
    quiz: [
      {
        question: "Přítomnost Babinského příznaku (extenze palce s vějířovitým roztažením ostatních prstů při podráždění planty) svědčí pro:",
        options: [
          "Poškození periferního nervu dolní končetiny",
          "Poškození horního motoneuronu (pyramidové dráhy) v centrálním nervovém systému",
          "Primární svalové onemocnění (myopatii)",
          "Ztrátu citlivosti zadních míšních provazců"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. U periferní parézy je Babinského test negativní.",
          "Správně! Babinského reflex je fyziologický u novorozenců (nemají myelinizovanou pyramidovou dráhu). U dospělých je jeho přítomnost patologická a indikuje poškození pyramidové dráhy (centrální paréza), protože kůra již nedokáže tlumit tento míšní reflex.",
          "Nesprávně. Myopatie Babinského příznak nevyvolávají.",
          "Nesprávně. Babinského příznak hodnotí motorický (pyramidový) systém, nikoliv zadní provazce."
        ]
      }
    ]
  },

  // spec-2-31: Autonomní nervový systém,

"spec-2-45": {
    richContent: {
      clinicalPearl: "Diabetická autonomní neuropatie postihuje kardiovaskulární systém (ztráta variability srdeční frekvence, tichá ischemie myokardu) a GIT (diabetická gastroparéza).",
      definition: "Poruchy autonomního (vegetativního) nervového systému (dysautonomie) narušují mimovolní regulaci kardiovaskulárního, trávicího a urogenitálního traktu.",
      etiology: [
        "Diabetická autonomní neuropatie (nejčastější příčina sekundární dysautonomie).",
        "Neurodegenerativní onemocnění: Parkinsonova choroba, multisystémová atrofie (MSA).",
        "Guillain-Barré syndrom (akutní demyelinizační polyneuropatie s rizikem oběhové nestability).",
        "Amyloidóza (ukládání amyloidu v autonomních nervech)."
      ],
      pathogenesis: [
        "Vymizení sympatických vazomotorických vláken: při postavení (ortostáze) nedojde k reflexní vazokonstrikci v dolní polovině těla, což vede k městnání krve a poklesu krevního tlaku.",
        "Poškození parasympatické inervace (n. vagus): vede k chybění vagového tonu, fixované tachykardii a rigidnímu rytmu bez variability.",
        "Poškození enterického nervového systému: zpomalení evakuace žaludku a porucha střevní peristaltiky."
      ],
      clinicalManifestation: [
        "**Ortostatická hypotenze**: prudký pokles krevního tlaku při postavení doprovázený závratí, mžitkami před očima a synkopou.",
        "Kardiovaskulární: klidová tachykardie, chybění variability srdeční frekvence (fixovaný tep).",
        "Gastrointestinální: **gastroparéza** (pocit plnosti po jídle, zvracení natrávené stravy), diabetický průjem nebo zácpa.",
        "Urogenitální a sekreční: neurogenní močový měchýř (retence moči), erektilní dysfunkce, anhidróza (absence pocení s rizikem přehřátí)."
      ],
      diagnostics: [
        "Ortostatický test (Schillongův test) – měření tlaku vleže a ve stoje (pokles systoly o $\\ge 20$ mmHg potvrzuje ortostatickou hypotenzi).",
        "Vyšetření variability srdeční frekvence (HRV) při hlubokém dýchání (E/I poměr).",
        "Scintigrafická studie evakuace žaludku (diagnóza gastroparézy) a testy potních funkcí."
      ]
    },
    quiz: [
      {
        question: "Jaký patofyziologický nález na srdci je typický pro rozvinutou diabetickou autonomní neuropatii?",
        options: [
          "Extrémní bradykardie s tepovou frekvencí pod 30/min",
          "Klidová tachykardie s fixovanou srdeční frekvencí a ztrátou variability tepu",
          "Okamžitá ruptura chlopní",
          "Syndrom preexcitace s výskytem delta vlny"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Bradykardie není typickým nálezem; naopak převažuje ztráta vagového tonu tlumícího frekvenci.",
          "Správně! Poškození n. vagus (který normálně zpomaluje srdce a reguluje variabilitu tepu v závislosti na dýchání) vede k převaze sympatiku. Srdce bije rychle (klidová tachykardie) a tepová frekvence se nemění při dýchání či zátěži (fixovaný tep).",
          "Nesprávně. Neuropatie nezpůsobuje mechanickou rupturu chlopní.",
          "Nesprávně. Delta vlna je typická pro WPW syndrom (přídatná dráha), nikoliv pro autonomní neuropatii."
        ]
      }
    ]
  },

  // spec-2-32: Artróza,

"spec-2-46": {
    richContent: {
      clinicalPearl: "Osteoartróza je degenerativní kloubní onemocnění začínající degradací kloubní chrupavky a reaktivní tvorbou osteofytů na okrajích kostí, na rozdíl od revmatoidní artritidy, což je primární autoimunitní zánět synovie.",
      definition: "Osteoartróza (OA) je chronické degenerativní onemocnění kloubů charakterizované postupnou destrukcí kloubní chrupavky, sklerotizací subchondrální kosti a sekundárním zánětem synovie.",
      etiology: [
        "Mechanické přetěžování kloubů: obezita (klíčový rizikový faktor u gonartrózy), těžká manuální práce, vrcholový sport.",
        "Mikrotraumata, vrozené vývojové vady (např. dysplázie kyčelního kloubu).",
        "Pokročilý věk, ženské pohlaví (hormonální vlivy po menopauze) a genetická predispozice."
      ],
      pathogenesis: [
        "Ztráta proteoglykanů v matrix kloubní chrupavky vede k její dehydrataci, ztrátě elasticity a vzniku trhlin (fibrilace chrupavky).",
        "Eroze chrupavky odhaluje subchondrální kost. Ta reaguje na zvýšený mechanický tlak ztluštěním (subchondrální skleróza).",
        "Na okrajích kloubu vznikají kostní výrůstky (**osteofyty**) jako kompenzační reakce těla ve snaze zvětšit plochu kloubu.",
        "Uvolněné fragmenty chrupavky v kloubní dutině vyvolávají reaktivní zánět synoviální membrány (synovitida)."
      ],
      clinicalManifestation: [
        "**Startovací bolest**: bolest na začátku pohybu (po období klidu), která se po rozchození zmírňuje.",
        "Námahová bolest kloubu, která v pokročilých stadiích přechází v bolest klidovou a noční.",
        "Krátká ranní ztuhlost kloubů (do 30 minut), omezení hybnosti, drásoty (krepitus) při pohybu a deformace kloubu (např. Heberdenovy uzly na DIP kloubech rukou)."
      ],
      diagnostics: [
        "Klinické vyšetření kloubu (bolestivost, omezení hybnosti, krepitace).",
        "Rentgenový snímek kloubu – klasické RTG známky: zúžení kloubní štěrbiny (ztráta chrupavky), subchondrální skleróza, osteofyty a subchondrální pseudocysty.",
        "Vyšetření synoviální tekutiny k vyloučení zánětlivé/krystalické artritidy (tekutina u OA je čirá, vazká, s nízkým počtem buněk)."
      ]
    },
    quiz: [
      {
        question: "Jaká je primární patofyziologická změna, která iniciuje rozvoj osteoartrózy?",
        options: [
          "Bakteriální hnisavá infiltrace kloubní dutiny",
          "Degenerace a ztráta proteoglykanů v kloubní chrupavce s následnou ztrátou elasticity a vznikem trhlin",
          "Autoimunitní destrukce synoviální membrány",
          "Ukládání krystalů kyseliny močové v chrupavce"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Hnisavý zánět je typický pro septickou artritidu.",
          "Správně! Osteoartróza začíná degenerativními změnami chrupavky – dochází k poklesu syntézy proteoglykanů a narušení kolagenní sítě. Chrupavka ztrácí schopnost vázat vodu, stává se křehkou, fibriluje a postupně eroduje.",
          "Nesprávně. Autoimunitní destrukce synovie je typická pro revmatoidní artritidu.",
          "Nesprávně. Krystaly močanu sodného se ukládají u dny (dnavá artritida)."
        ]
      }
    ]
  },

  // spec-2-33: Akutní jaterní selhání, jaterní encefalopatie, hypoparatyreóza,

  "spec-2-47": {
    richContent: {
      clinicalPearl: "U akutního selhání jater vzniká jaterní encefalopatie v důsledku hromadění amoniaku (který játra nestíhají přeměnit na močovinu), což poškozuje astrocyty v mozku.",
      definition: "Akutní selhání jater (ALF) je náhlé selhání jaterních funkcí u jedince bez předchozího jaterního onemocnění, charakterizované rozvojem jaterní encefalopatie a koagulopatie do 26 týdnů od prvních symptomů.",
      etiology: [
        "Předávkování paracetamolem (nejčastější toxická příčina).",
        "Akutní virové hepatitidy (zejména HBV, HAV, HEV v těhotenství).",
        "Otravy houbami (muchomůrka zelená - amanitin).",
        "Ischemická hepatitida (šoková játra), Budd-Chiariho syndrom."
      ],
      pathogenesis: [
        "Masivní nekróza nebo apoptóza hepatocytů vede k okamžité ztrátě metabolických, syntetických a detoxikačních schopností jater.",
        "Jaterní encefalopatie: játra nedokážou přeměňovat toxický amoniak (NH3) (vznikající činností střevních bakterií) na močovinu. Amoniak prostupuje hematoencefalickou bariérou do mozku, kde je vychytáván astrocytami.",
        "V astrocytech se amoniak mění na glutamin, což zvýší intracelulární osmolalitu astrocytů a vyvolá cytotoxický edém mozku s nitrolební hypertenzí.",
        "Koagulopatie vzniká z deficitu syntézy koagulačních faktorů (zejména II, VII, IX, X)."
      ],
      clinicalManifestation: [
        "Rychle progredující ikterus (žloutenka), krvácivé stavy (hematomy, krvácení z dásní).",
        "Jaterní encefalopatie: změny chování, zmatenost, spavost rozvíjející se do kómatu, asterixis (flapping tremor - třes rukou při extenzi).",
        "Příznaky otoku mozku (hyperventilace, decerebrační křeče)."
      ],
      diagnostics: [
        "Laboratoř: extrémní elevace transamináz (AST, ALT - často > 1000 U/l), prodloužení protrombinového času (INR >= 1.5 - klíčová podmínka).",
        "Vysoká hladina amoniaku v séru.",
        "CT mozku k vyloučení edému mozku."
      ]
    },
    quiz: [
      {
        question: "Která látka je hlavním neurotoxinem odpovědným za rozvoj jaterní encefalopatie a edému mozku u akutního selhání jater?",
        options: [
          "Amoniak (NH3), který v astrocytech metabolizuje na osmoticky aktivní glutamin, což vede k jejich otoku",
          "Nekonjugovaný bilirubin ukládající se v bazálních gangliích",
          "Kreatinin a urea blokující sodíkové kanály",
          "Laktát poškozující myelinové pochvy"
        ],
        correct: 0,
        explanations: [
          "Správně! Amoniak vzniká ve střevě rozkladem bílkovin bakteriemi. Selhávající játra ho nedokážou metabolizovat v močovinovém cyklu. Amoniak v mozku reaguje s glutamátem za vzniku glutaminu v astrocytech. Hromadění glutaminu zvýší osmotický tlak v astrocytech, ty nasávají vodu a otékají, což vede k otoku mozku.",
          "Nesprávně. Bilirubin u dospělých encefalopatii a otok mozku takto nezpůsobuje (jádrový ikterus - kernikterus se vyskytuje u novorozenců).",
          "Nesprávně. Kreatinin a urea jsou markery ledvinného selhání a edém mozku přímo nezpůsobují.",
          "Nesprávně. Laktát je markerem tkáňové hypoxie, nikoli přímým spouštěčem jaterní encefalopatie."
        ]
      }
    ]
  },

  "spec-2-48": {
    richContent: {
      clinicalPearl: "Nedostatek parathormonu (např. po iatrogenním odstranění příštítných tělísek) vede k těžké hypokalcémii, která se klinicky projevuje neuromuskulární dráždivostí až tetanií.",
      definition: "Hypoparatyreóza je endokrinní porucha charakterizovaná nedostatečnou sekrecí parathormonu (PTH) z příštítných tělísek, což vede k hypokalcémii a hyperfosfatémii.",
      etiology: [
        "Iatrogenní poškození: náhodné odstranění nebo poškození cévního zásobení příštítných tělísek při operaci štítné žlázy (tyroidektomii) - nejčastější příčina.",
        "Autoimunitní destrukce (např. v rámci polyglandulárního syndromu APS-1).",
        "Genetické mutace (syndrom DiGeorge - ageneze tělísek)."
      ],
      pathogenesis: [
        "Nedostatek PTH snižuje kostní resorpci vápníku a tlumí aktivaci vitaminu D v ledvinách.",
        "Klesá také reabsorpce vápníku v distálním tubulu a současně se zvyšuje reabsorpce fosfátů v proximálním tubulu.",
        "Následkem je hypokalcémie (pokles volného Ca2+) a hyperfosfatémie.",
        "Hypokalcémie zvyšuje neuromuskulární dráždivost, protože snižuje prahový potenciál pro otevření sodíkových kanálů v nervech a svalech (potenciál se přibližuje klidovému, což usnadňuje depolarizaci)."
      ],
      clinicalManifestation: [
        "Tetanie: parestézie (brnění) kolem úst a na prstech rukou, bolestivé svalové křeče (karpopedální spasmy - 'porodnická ruka').",
        "Laryngospasmus (křeč hlasivek - život ohrožující uzávěr dýchacích cest).",
        "Pozitivní Chvostkův příznak (zášub obličejových svalů při poklepu na n. facialis) a Trousseauův příznak (karpopedální křeč po nafouknutí manžety tonometru nad systolický tlak)."
      ],
      diagnostics: [
        "Laboratoř: nízký PTH v séru současně s hypokalcémií a hyperfosfatémií.",
        "EKG: prodloužení intervalu QT (riziko arytmií typu torsades de pointes)."
      ]
    },
    quiz: [
      {
        question: "Proč vede hypokalcémie k rozvoji tetanie (zvýšené neuromuskulární dráždivosti a křečím)?",
        options: [
          "Nízká koncentrace extracelulárního vápníku usnadňuje otevírání sodíkových kanálů, což snižuje práh pro depolarizaci nervových a svalových vláken",
          "Vápník chybí pro kontraktilní aparát svalů, což vyvolá jejich ochrnutí",
          "Hypokalcémie tlumí uvolňování acetylcholinu na nervosvalové ploténce",
          "Způsobuje demyelinizaci periferních nervových drah"
        ],
        correct: 0,
        explanations: [
          "Správně! Extracelulární ionty vápníku stabilizují membránový potenciál tím, že se vážou na vnější povrch sodíkových kanálů. Pokud je vápníku málo, sodíkové kanály se otevírají mnohem snáze při menším podnětu (práh pro vznik akčního potenciálu se posouvá směrem ke klidovému potenciálu), což vede k spontánním depolarizacím a křečím (tetanii).",
          "Nesprávně. Nedostatek vápníku uvnitř svalových buněk sice teoreticky oslabuje stah, ale v krvi způsobuje dominantně tetanickou dráždivost nervů.",
          "Nesprávně. Naopak, dráždivost je extrémně zvýšena.",
          "Nesprávně. Hypokalcémie nepůsobí demyelinizaci myelinových pochev."
        ]
      }
    ]
  },

  "spec-2-49": {
    richContent: {
      clinicalPearl: "Chronická hepatitida B a C může vést k dlouhodobému zánětu a postupné nekrotizaci hepatocytů, což stimuluje jaterní hvězdicové buňky k produkci kolagenu a rozvoji jaterní cirhózy.",
      definition: "Hepatitida je zánětlivé onemocnění jaterního parenchymu, které může mít akutní (trvání do 6 měsíců) nebo chronický (trvání nad 6 měsíců) průběh, a může vyústit v cirhózu jater.",
      etiology: [
        "Virové hepatitidy: hepatotropní viry A, B, C, D, E.",
        "Neinfekční hepatitidy: toxické (alkohol, paracetamol, amanitin), autoimunitní hepatitida, NASH (nealkoholická steatohepatitida)."
      ],
      pathogenesis: [
        "Akutní virová hepatitida: virus sám o sobě obvykle nepůsobí přímo cytopatogenně. Poškození hepatocytů je způsobeno imunitní reakcí hostitele (cytotoxické CD8+ T-lymfocyty napadají infikované hepatocyty prezentující virové peptidy na HLA-I molekulách).",
        "Chronická hepatitida: dlouhodobé přetrvávání viru (HBV, HCV) vyvolává permanentní mírný zánět. Nekróza hepatocytů stimuluje fibrogenezi (aktivaci Itoových buněk), což vede k postupné přestavbě jater v cirhózu.",
        "Autoimunitní hepatitida: imunitní systém napadá hepatocyty prostřednictvím autoprotilátek."
      ],
      clinicalManifestation: [
        "Akutní fáze: prodromální stádium (únava, nauzea, nechutenství, bolesti kloubů), následované ikterickým stádiem (žloutenka, tmavá moč z bilirubinurie, acholická stolice, zvětšení jater).",
        "Chronická fáze: často asymptomatická, pouze únava, tlak v pravém podžebří. Později příznaky jaterní cirhózy a portální hypertenze."
      ],
      diagnostics: [
        "Průkaz poškození jater: elevace transamináz AST a ALT (u akutních hepatitid až stonásobky).",
        "Sérologické vyšetření specifických markerů: anti-HAV (u HAV); HBsAg, anti-HBc, HBeAg (u HBV); anti-HCV (u HCV).",
        "Detekce virové nálože pomocí PCR (stanovení HBV DNA, HCV RNA)."
      ]
    },
    quiz: [
      {
        question: "Jakým způsobem dochází k poškození jaterních buněk při akutní virové hepatitidě B?",
        options: [
          "Virus HBV se množí v buňkách a způsobuje jejich přímou lýzu (rozpad) mechanickým přetlakem",
          "Poškození je způsobeno imunitním útokem hostitele (CD8+ T-lymfocytů) na infikované hepatocyty, které na svém povrchu vystavují virové antigeny",
          "Ukládáním virového obalu v žlučových cestách a jejich ucpáním",
          "Vylučováním toxického amoniaku samotným virem"
        ],
        correct: 1,
        explanations: [
          "Nesprávně. Virus hepatitidy B není přímo cytopatogenní, nezpůsobuje přímou lýzu.",
          "Správně! Virus HBV infikuje hepatocyty, které pak na svých HLA-I receptorech prezentují virové peptidy. Imunitní systém hostitele je rozpozná a CD8+ cytotoxické T-lymfocyty vyvolají apoptózu/lýzu infikovaných jaterních buněk. Síla imunitní reakce určuje rozsah poškození a klinický obraz (případně přechod do chronicity).",
          "Nesprávně. Žlučové cesty nejsou virem ucpávány.",
          "Nesprávně. Viry amoniak neprodukují."
        ]
      }
    ]
  },

  "spec-2-50": {
    richContent: {
      clinicalPearl: "Adrenální krize je akutní život ohrožující stav vyvolaný náhlým nedostatkem kortizolu při stresu, projevující se těžkým šokem refrakterním na katecholaminy, hyponatrémií a hyperkalémií.",
      definition: "Addisonova choroba (primární insuficience kůry nadledvin) je stav způsobený destrukcí kůry nadledvin, vedoucí k deficitu glukokortikoidů, mineralokortikoidů i androgenů. Adrenální krize je akutní, život ohrožující zhoršení tohoto stavu při zátěži.",
      etiology: [
        "Autoimunitní adrenalitida (příčina až 80 % případů v rozvinutých zemích, často doprovází jiné autoimunity).",
        "Infekce: tuberkulóza nadledvin, bilaterální krvácení do nadledvin při sepsi (Waterhouse-Friderichsenův syndrom).",
        "Iatrogenní: oboustranná adrenalektomie."
      ],
      pathogenesis: [
        "Destrukce > 90 % kůry nadledvin vede k selhání sekrece hormonů.",
        "Deficit aldosteronu: dochází k poruše zpětné resorpce sodíku (Na+) a vylučování draslíku (K+) v ledvinných tubulech. Výsledkem je hyponatrémie, hyperkalémie, ztráta vody (dehydratace) a hypotenze.",
        "Deficit kortizolu: narušení glukoneogeneze (hypoglykémie), snížení citlivosti cév na katecholaminy (těžká hypotenze) a pokles sekrece žaludečních enzymů.",
        "Vysoké ACTH: chybějící negativní zpětná vazba kortizolu stimuluje hypofýzu k sekreci ACTH. Ten se tvoří z POMC, který obsahuje sekvenci MSH (melanocyty stimulující hormon), což stimuluje melanocyty a vyvolá hyperpigmentaci.",
        "Adrenální krize vzniká při stresu (infekce, trauma, operace), kdy tělo vyžaduje vysoké hladiny kortizolu, ale zničené nadledviny je nedokážou vyprodukovat, což vede k rozvoji těžkého refrakterního šoku."
      ],
      clinicalManifestation: [
        "Addisonova choroba: chronická slabost, únavnost, hubnutí, hypotenze (zejména ortostatická), gastrointestinální obtíže (nauzea, zvracení, průjmy, chuť na slané).",
        "Hyperpigmentace (bronzové zbarvení kůže, zejména v kožních rýhách, na jizvách, a grafitové skvrny na sliznici dutiny ústní).",
        "Adrenální krize: těžká hypotenze nereagující na katecholaminy (šok), kruté bolesti břicha (může simulovat náhlou příhodu břišní), zvracení, vysoká horečka, zmatenost."
      ],
      diagnostics: [
        "Stanovení hormonů: nízký ranní kortizol (pod 80 nmol/l) a vysoké ACTH v séru (u primární formy).",
        "Synacthenový test (podání syntetického ACTH nevyvolá vzestup kortizolu).",
        "Laboratoř: hyponatrémie, hyperkalémie, hypoglykémie, metabolická acidóza."
      ]
    },
    quiz: [
      {
        question: "Jaký je mechanismus vzniku hyperpigmentace (bronzové kůže a sliznic) u Addisonovy choroby?",
        options: [
          "Nedostatek kortizolu odblokuje zpětnou vazbu, což vede k nadprodukci ACTH a jeho prekurzoru POMC, který má účinky stimulující melanocyty (podobně jako MSH)",
          "Ukládání železa v kůži z důvodu hemolýzy",
          "Zvýšené vylučování melaninu ledvinami do podkoží",
          "Přímá intoxikace kůže amoniakem"
        ],
        correct: 0,
        explanations: [
          "Správně! U Addisonovy choroby chybí kortizol, což vede k odstranění negativní zpětné vazby na hypothalamus a adenohypofýzu. Dochází k extrémní stimulaci sekrece ACTH. ACTH se tvoří společně s MSH z velkého prekurzoru POMC. Samotný ACTH navíc obsahuje aminokyselinovou sekvenci shodnou s MSH, takže přímo stimuluje melanocyty k produkci kožního pigmentu.",
          "Nesprávně. Ukládání železa způsobuje hemochromatózu, nikoli Addisonovu chorobu.",
          "Nesprávně. Melanin se ledvinami nevylučuje do podkoží.",
          "Nesprávně. Amoniak nezpůsobuje hyperpigmentaci."
        ]
      }
    ]
  }
};

function getExtendedSpecial2Content(q) {
  return `
    <div class="medical-detail">
      <section>
        <h3>1. Etiologie a patofyziologický úvod</h3>
        <p>Téma <strong>${q.title}</strong> představuje důležitý patofyziologický okruh v rámci <em>${q.organSystem}</em>. Tento stav vzniká působením specifických etiologických vlivů (např. autoimunita, degenerativní změny tkání, metabolické dysbalance), které narušují normální fyziologii a regulaci.</p>
      </section>
      
      <section>
        <h3>2. Patofyziologické mechanismy</h3>
        <p>Během rozvoje tohoto stavu dochází k postupnému zapojení poškození buněčných membrán, receptorových dysfunkcí a narušení nervových či hormonálních zpětných vazeb.</p>
      </section>

      <section>
        <h3>3. Klinické projevy a diagnostika</h3>
        <p>Klinická manifestace zahrnuje specifické příznaky, které zhoršují kvalitu života pacienta. Diagnostické postupy kombinují klinické testy, laboratorní screening a moderní zobrazení (MRI, CT, sonografie).</p>
      </section>
    </div>
  `;
}

// Dynamické sloučení podrobností do globální databáze COMPLETE_QUESTIONS
// --- WAVE 3A: SPECIAL_2 (spec-2-1 až spec-2-17) ---
Object.assign(SPECIAL_2_DETAILS["spec-2-1"], {
  additionalInfo: `
    <h4>Žaludeční vs. duodenální vřed</h4>
    <ul>
      <li><strong>Duodenální vřed:</strong> častěji <em>H. pylori</em> (antrální gastritida → ↓ somatostatin → ↑ gastrin → ↑ HCl). Bolest <strong>nalačno / v noci</strong>, po jídle ustupuje.</li>
      <li><strong>Žaludeční vřed:</strong> častěji NSAID nebo porucha slizniční bariéry. Bolest typicky <strong>po jídle</strong>, vyšší riziko malignity (vždy biopsie!).</li>
    </ul>
    <p><strong>Komplikace:</strong> krvácení (nejčastější), perforace (náhlá břišní příhoda, pneumoperitoneum), penetrace a stenóza pyloru.</p>
  `,
  quiz: [
    {
      question: "Jaký je hlavní mechanismus, kterým nesteroidní antirevmatika (NSAID) poškozují sliznici žaludku?",
      options: [
        "Přímá neutralizace žaludeční kyseliny",
        "Zvýšení produkce hlenu a bikarbonátu",
        "Blokáda COX-1 s poklesem prostaglandinů",
        "Stimulace n. vagus k uvolnění inzulínu"
      ],
      correct: 2,
      explanations: [
        "Nesprávně. NSAID kyselinu neneutralizují.",
        "Nesprávně. Hlen a bikarbonát jsou protektivní složky, které NSAID naopak tlumí.",
        "Správně! Inhibice COX-1 snižuje cytoprotektivní prostaglandiny (PGE₂, PGI₂) → klesá hlen, bikarbonát i slizniční prokrvení.",
        "Nesprávně. To není mechanismus gastropatie po NSAID."
      ]
    },
    {
      question: "Která bakterie způsobuje chronickou antrální gastritidu a většinu ne-lékových duodenálních vředů?",
      type: "type-in",
      correct: ["Helicobacter pylori", "H. pylori"],
      explanation: "Helicobacter pylori produkuje ureázu (neutralizuje kyselinu v okolí), vyvolává zánět a snižuje produkci somatostatinu v antru."
    },
    {
      question: "Která komplikace vředové choroby se na RTG břicha vstoje projeví srpkem volného vzduchu pod bránicí?",
      options: [
        "Perforace vředu",
        "Chronická stenóza pyloru",
        "Povrchová eroze sliznice",
        "Chronické skryté krvácení"
      ],
      correct: 0,
      explanations: [
        "Správně! Průnik plynu z trávicí trubice do peritoneální dutiny vytváří pneumoperitoneum (srpek pod bránicí).",
        "Nesprávně. Stenóza pyloru se projevuje zvracením a dilatací žaludku.",
        "Nesprávně. Eroze nepřesahuje muscularis mucosae.",
        "Nesprávně. Okultní krvácení způsobuje sideropenickou anémii."
      ]
    }
  ]
});

Object.assign(SPECIAL_2_DETAILS["spec-2-2"], {
  additionalInfo: `
    <h4>Hlavní typy močových kamenů</h4>
    <ul>
      <li><strong>Oxalátové (nejčastější, ~75 %):</strong> RTG kontrastní, hyperkalciurie, hyperoxalurie.</li>
      <li><strong>Urátové:</strong> RTG nekontrastní (radiolucentní), kyselé pH moči (&lt; 5,5), dna, metabolický syndrom.</li>
      <li><strong>Struvitové (infekční):</strong> bakterie štěpící ureu (<em>Proteus</em>, <em>Klebsiella</em>) → <strong>alkalické pH moči</strong>, odlitkové kameny pánvičky.</li>
    </ul>
  `,
  quiz: [
    {
      question: "Který typ močových kamenů vzniká v alkalické moči při infekci bakteriemi produkujícími ureázu (např. Proteus)?",
      options: [
        "Urátové kameny",
        "Struvitové kameny",
        "Cystinové kameny",
        "Xantinové kameny"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. Urátové kameny vznikají v kyselém prostředí (pH < 5,5).",
        "Správně! Ureáza štěpí močovinu na amoniak, čímž alkalizuje moč a způsobuje precipitaci fosforečnanu hořečnato-amonného.",
        "Nesprávně. Cystinové kameny jsou důsledkem dědičné poruchy tubulárního transportu.",
        "Nesprávně. Xantinové kameny jsou vzácnou metabolickou formou."
      ]
    },
    {
      question: "Které kameny bývají na prostém RTG snímku břicha radiolucentní (neviditelné)?",
      type: "type-in",
      correct: ["urátové", "kyselina močová", "urátový"],
      explanation: "Kameny z kyseliny močové neobsahují vápník, proto jsou na klasickém RTG nekontrastní (dobře je ukáže ultrazvuk nebo CT)."
    },
    {
      question: "Proč vzniká kolikovitá bolest při zaklínění kamene v močovodu?",
      options: [
        "Pokles hydrostatického tlaku v pánvičce",
        "Roztažení pánvičky a spasmus hladké svaloviny",
        "Přímé podráždění nervových vláken v močovém měchýři",
        "Akutní ischemie kůry nadledvin"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. Tlak nad překážkou naopak výrazně stoupá.",
        "Správně! Akutní obstrukce zvyšuje tlak v dutém systému a spouští bolestivé peristaltické vlny ureteru.",
        "Nesprávně. Kolika vzniká převážně z proximálního úseku ureteru a pánvičky.",
        "Nesprávně. Nadledviny se na renální kolice nepodílejí."
      ]
    }
  ]
});

Object.assign(SPECIAL_2_DETAILS["spec-2-3"], {
  additionalInfo: `
    <h4>Život ohrožující endokrinní urgence</h4>
    <ul>
      <li><strong>Tyreotoxická krize:</strong> horečka, těžká tachykardie/AFib, agitovanost/kóma, srdeční selhání.</li>
      <li><strong>Myxedémové kóma:</strong> hypotermie, bradykardie, hypoventilace, hyponatrémie, porucha vědomí.</li>
      <li><strong>Addisonská krize:</strong> refrakterní šok, hyponatrémie, hyperkalémie, hypoglykémie (nutný okamžitý hydrokortizon!).</li>
      <li><strong>Hyperkalcemická krize &amp; feochromocytomová krize.</strong></li>
    </ul>
  `,
  ekgDemos: [
    {
      rhythmId: "hyperkalemia",
      caption: "Hyperkalémie u addisonské krize",
      badge: "Endokrinní urgence",
      note: "Deficit aldosteronu vede k retenci K⁺ a ztrátám Na⁺; hrotnaté vlny T a rozšiřování QRS vyžadují okamžitý zásah.",
      heartRate: 56
    }
  ],
  quiz: [
    {
      question: "Která iontová a metabolická kombinace je klasickým vodítkem pro akutní addisonskou krizi?",
      options: [
        "Hypernatrémie, hypokalémie a hyperglykémie",
        "Hyperkalcémie, hypofosfatémie a alkalóza",
        "Hyponatrémie, hyperkalémie a hypoglykémie",
        "Hypokalcémie, hypomagnezémie a hypertenze"
      ],
      correct: 2,
      explanations: [
        "Nesprávně. To spíše připomíná hyperkortizolismus/hyperaldosteronismus.",
        "Nesprávně. To odpovídá hyperparatyreóze.",
        "Správně! Chybí aldosteron (↓ Na⁺, ↑ K⁺) i kortizol (↓ glukoneogeneze → hypoglykémie, vazoplegie → šok).",
        "Nesprávně. Hypokalcémie patří k hypoparatyreóze."
      ]
    },
    {
      question: "Který kortikosteroid je lékem první volby v akutní léčbě addisonské krize?",
      type: "type-in",
      correct: ["hydrokortizon", "hydrocortison"],
      explanation: "Hydrokortizon má jak glukokortikoidní, tak dostatečný mineralokortikoidní účinek (nahrazuje kortizol i aldosteron)."
    },
    {
      question: "Jaký je typický obraz myxedémového kómatu u dekompenzované hypotyreózy?",
      options: [
        "Vysoká horečka, tachykardie a pocení",
        "Hypotermie, bradykardie a hypoventilace",
        "Hypertenzní krize s tremorovou aktivitou",
        "Těžká polyurie s hypernatrémií"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. To je obraz tyreotoxické krize.",
        "Správně! Těžký deficit hormonů štítné žlázy zpomaluje metabolismus, termogenezi, srdeční činnost i ventilaci.",
        "Nesprávně. Jde o příznaky nadbytku katecholaminů.",
        "Nesprávně. Myxedémové kóma provází spíše dilutivní hyponatrémie."
      ]
    }
  ]
});

Object.assign(SPECIAL_2_DETAILS["spec-2-4"], {
  additionalInfo: `
    <h4>Epidurální vs. subdurální hematom</h4>
    <ul>
      <li><strong>Epidurální:</strong> arteriální krvácení (nejčastěji <em>a. meningea media</em>), bikonvexní (čočkovitý) tvar na CT, nepřekračuje lebeční švy, klasický <strong>lucidní interval</strong>.</li>
      <li><strong>Subdurální:</strong> venózní krvácení (přemosťující žíly), srpkovitý (konkávní) tvar na CT, překračuje švy, častější u starších osob s atrofií mozku a alkoholiků.</li>
    </ul>
  `,
  quiz: [
    {
      question: "Která céva je nejčastěji zdrojem akutního epidurálního hematomu při zlomenině spánkové kosti?",
      options: [
        "Přemosťující kortikální žíly",
        "Arteria meningea media",
        "Aneurysma přední komunikanty",
        "Sinus sagittalis superior"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. Přemosťující žíly jsou typickým zdrojem subdurálního hematomu.",
        "Správně! Poranění a. meningea media vytváří vysokotlaké arteriální krvácení mezi kost a tvrdou plenu.",
        "Nesprávně. Prasknutí aneurysmatu způsobuje subarachnoidální krvácení.",
        "Nesprávně. Žilní splav není typickým zdrojem klasického temporálního epidurálního hematomu."
      ]
    },
    {
      question: "Jaký tvar má akutní subdurální hematom na CT vyšetření mozku?",
      options: [
        "Bikonvexní čočka omezená švy",
        "Kulaté ložisko v thalamu",
        "Srpkovitý útvar přesahující švy",
        "Symetrický otok obou hemisfér"
      ],
      correct: 2,
      explanations: [
        "Nesprávně. Čočkovitý (bikonvexní) tvar odpovídá epidurálnímu hematomu.",
        "Nesprávně. To je obraz parenchymového krvácení.",
        "Správně! Krev se volně šíří v subdurálním prostoru pod tvrdou plenou podél hemisféry.",
        "Nesprávně. To je difuzní edém mozku."
      ]
    },
    {
      question: "Jak se nazývá dočasné období jasného vědomí mezi úrazem a následným zhoršením u epidurálního hematomu (dvě slova)?",
      type: "type-in",
      correct: ["lucidní interval"],
      explanation: "Po přechodném otřesu může být pacient krátce při vědomí, než rostoucí arteriální hematom zvýší ICP a způsobí herniaci."
    }
  ]
});

Object.assign(SPECIAL_2_DETAILS["spec-2-5"], {
  additionalInfo: `
    <h4>Periferní vs. centrální vestibulární syndrom</h4>
    <ul>
      <li><strong>Periferní (vnitřní ucho, n. VIII):</strong> náhlé prudké rotační vertigo, horizontálně-rotační nystagmus směrem <strong>ke zdravé straně</strong>, harmonický obraz (pády k postižené straně).</li>
      <li><strong>Centrální (kmen, mozeček):</strong> mírnější/nejasné vertigo, vertikální nebo směrově se měnící nystagmus, dysharmonický nález, další kmenové či mozečkové příznaky (dysartrie, ataxie, diplopie).</li>
    </ul>
  `,
  quiz: [
    {
      question: "Který příznak je typický pro lézi mozečkové hemisféry?",
      options: [
        "Ipsilaterální intenční tremor a dysdiadochokineza",
        "Kontralaterální spastická hemiparéza",
        "Ztráta citlivosti pro bolest na tváři",
        "Vymizení zornicového fotoreflexu"
      ],
      correct: 0,
      explanations: [
        "Správně! Mozeček řídí koordinaci stejnostranné poloviny těla, takže jeho léze vyvolává ipsilaterální ataxii, dysmetrii a intenční tremor.",
        "Nesprávně. To je znak léze kortikospinální dráhy nad křížením.",
        "Nesprávně. To svědčí pro lézi n. trigeminus nebo kmene.",
        "Nesprávně. To je léze mesencefala nebo n. oculomotorius."
      ]
    },
    {
      question: "Kam směřuje rychlá složka nystagmu u akutní jednostranné periferní vestibulární léze?",
      options: [
        "Vždy vertikálně dolů",
        "K postiženému uchu",
        "Ke zdravé straně",
        "Různě podle směru pohledu"
      ],
      correct: 2,
      explanations: [
        "Nesprávně. Vertikální nystagmus ukazuje na centrální lézi.",
        "Nesprávně. Pacient padá a stáčí se k postižené straně, ale rychlá fáze nystagmu bije od ní.",
        "Správně! Relativní převaha zdravého labyrintu vytváří pomalý tah k nemocné straně a korekční rychlou fázi ke zdravé.",
        "Nesprávně. Směr měnící se podle pohledu je znakem centrálního nystagmu."
      ]
    },
    {
      question: "Jak se nazývá porucha plynulé koordinace pohybů při lézi mozečku nebo zadních provazců?",
      type: "type-in",
      correct: ["ataxie"],
      explanation: "Ataxie představuje ztrátu koordinace a rovnováhy (rozeznáváme cerebelární, vestibulární a senzorickou ataxii)."
    }
  ]
});

Object.assign(SPECIAL_2_DETAILS["spec-2-6"], {
  additionalInfo: `
    <h4>Klasifikace endokrinních poruch podle úrovně</h4>
    <ul>
      <li><strong>Primární:</strong> porucha přímo v periferní žláze (např. hypotyreóza: ↓ fT4, ↑ TSH vlivem ztráty negativní zpětné vazby).</li>
      <li><strong>Sekundární:</strong> porucha na úrovni adenohypofýzy (např. ↓ TSH → ↓ fT4).</li>
      <li><strong>Terciární:</strong> porucha na úrovni hypotalamu (např. ↓ TRH → ↓ TSH → ↓ fT4).</li>
    </ul>
  `,
  quiz: [
    {
      question: "Který laboratorní profil odpovídá primární hypotyreóze podle principu negativní zpětné vazby?",
      options: [
        "Nízký TSH a nízký fT4",
        "Vysoký TSH a vysoký fT4",
        "Vysoký TSH a nízký fT4",
        "Nízký TSH a vysoký fT4"
      ],
      correct: 2,
      explanations: [
        "Nesprávně. To je obraz centrální (sekundární/terciární) hypotyreózy.",
        "Nesprávně. To je vzácný TSH-produkující adenom hypofýzy.",
        "Správně! Při selhání štítné žlázy chybí zpětnovazebná brzda, takže hypofýza produkuje nadbytek TSH.",
        "Nesprávně. To je typický obraz primární hypertyreózy."
      ]
    },
    {
      question: "Jak se nazývá mechanismus, kterým zvýšená hladina periferního hormonu tlumí uvolňování nadřazených hormonů v hypotalamu a hypofýze (tři nebo dvě slova)?",
      type: "type-in",
      correct: ["zpětná vazba", "negativní zpětná vazba"],
      explanation: "Negativní zpětná vazba udržuje stabilní hladiny hormonů napříč osami HHT, HHA a HHG."
    },
    {
      question: "Která z těchto poruch je příkladem sekundární endokrinní insuficience?",
      options: [
        "Autoimunitní destrukce štítné žlázy",
        "Poškození hypofýzy při Sheehanově syndromu",
        "Nádor kůry nadledvin produkující kortizol",
        "Zánět pankreatu se zánikem B-buněk"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. Jde o primární poruchu periferní žlázy.",
        "Správně! Nekróza hypofýzy způsobí výpadek tropních hormonů (sekundární hypotyreóza, hypokortikalismus, hypogonadismus).",
        "Nesprávně. Jde o primární hyperfunkci.",
        "Nesprávně. Jde o primární poruchu endokrinního pankreatu."
      ]
    }
  ]
});

Object.assign(SPECIAL_2_DETAILS["spec-2-7"], {
  additionalInfo: `
    <h4>Preeklampsie – Eklampsie – HELLP</h4>
    <p>Základem patogeneze je <strong>chybná remodelace spirálních arterií placenty</strong> → placentární ischemie → uvolňování antiangiogenních faktorů (sFlt-1) → generalizovaná <strong>endoteliální dysfunkce</strong>, vazokonstrikce, hypertenze a mikroangiopatické poškození orgánů.</p>
    <p><strong>HELLP syndrom:</strong> Hemolysis, Elevated Liver enzymes, Low Platelets.</p>
  `,
  quiz: [
    {
      question: "Co je hlavní příčinou vzniku generalizované endoteliální dysfunkce a hypertenze u preeklampsie?",
      options: [
        "Deficit inzulínu během druhého trimestru",
        "Porucha remodelace spirálních arterií placenty",
        "Akutní infekce močových cest ve 30. týdnu",
        "Nedostatek železa a kyseliny listové"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. To souvisí s gestačním diabetem.",
        "Správně! Hypoperfundovaná placenta uvolňuje antiangiogenní mediátory (sFlt-1), které poškozují endotel matky.",
        "Nesprávně. Infekce močových cest není primární příčinou preeklampsie.",
        "Nesprávně. Anémie nevede k rozvoji preeklampsie."
      ]
    },
    {
      question: "Které tři složky definuje zkratka HELLP syndromu?",
      options: [
        "Hypertenze, edém, leukocytóza a proteinurie",
        "Hemolýza, zvýšené jaterní enzymy a trombocytopenie",
        "Hypoglykémie, encefalopatie a lipémie",
        "Hemateméza, eosinofilie a lymfadenopatie"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. Neodpovídá zkratce HELLP.",
        "Správně! HELLP = Hemolysis, Elevated Liver enzymes, Low Platelets — závažná forma preeklampsie.",
        "Nesprávně. Neodpovídá zkratce HELLP.",
        "Nesprávně. Neodpovídá zkratce HELLP."
      ]
    },
    {
      question: "Jak se nazývá rozvoj generalizovaných křečí u těhotné ženy s preeklampsií?",
      type: "type-in",
      correct: ["eklampsie"],
      explanation: "Eklampsie je život ohrožující komplikace preeklampsie; lékem volby k prevenci i léčbě křečí je i.v. síran hořečnatý."
    }
  ]
});

Object.assign(SPECIAL_2_DETAILS["spec-2-8"], {
  additionalInfo: `
    <h4>Tubulointersticiální nefritida (TIN) a tubulopatie</h4>
    <p>Poškození intersticia a tubulů se na rozdíl od glomerulonefritid projevuje <strong>nízkou proteinurií (&lt; 1,5 g/den)</strong>, ztrátou koncentrační schopnosti (nykturie, polyurie), sterilení leukocyturií a poruchami elektrolytů či ABR. Nejčastější příčinou akutní TIN je <strong>alergická reakce na léky</strong> (NSAID, beta-laktamy, PPI).</p>
  `,
  quiz: [
    {
      question: "Který nález je nejtypičtější pro tubulointersticiální nefritidu oproti glomerulonefritidě?",
      options: [
        "Masivní nefrotická proteinurie nad 5 g/den",
        "Dysmorfní erytrocyty s erytrocytárními válci",
        "Nízká proteinurie, leukocyturie a polyurie",
        "Náhlý vzestup cholesterolu v séru"
      ],
      correct: 2,
      explanations: [
        "Nesprávně. Masivní proteinurie svědčí pro poškození glomerulu.",
        "Nesprávně. Glomerulární hematurie je typická pro nefritický syndrom.",
        "Správně! Porucha tubulů zhoršuje koncentrační schopnost a zpětné vstřebávání malých proteinů i iontů.",
        "Nesprávně. Hyperlipidémie provází nefrotický syndrom."
      ]
    },
    {
      question: "Co bývá nejčastější příčinou akutní intersticiální nefritidy (AIN)?",
      options: [
        "Imunitně podmíněná reakce na léky",
        "Chronický nedostatek vitaminu C",
        "Izolovaná hypertenzní krize",
        "Urolitiáza bez přítomnosti infekce"
      ],
      correct: 0,
      explanations: [
        "Správně! Léková hypersenzitivita (antibiotika, NSAID, inhibitory protonové pumpy) je nejčastějším spouštěčem AIN.",
        "Nesprávně. Deficit vitaminu C způsobuje kurděje.",
        "Nesprávně. Hypertenze působí nefrosklerózu.",
        "Nesprávně. Kameny samy působí postrenální obstrukci."
      ]
    },
    {
      question: "Jak se jmenuje syndrom generalizované poruchy proximálního tubulu (glykosurie, fosfaturie, aminoacidurie, bikarbonáturie)?",
      type: "type-in",
      correct: ["Fanconiho", "Fanconiho syndrom"],
      explanation: "Fanconiho syndrom způsobuje ztrátu řady látek normálně vstřebávaných v proximálním tubulu včetně vzniku proximální RTA."
    }
  ]
});

Object.assign(SPECIAL_2_DETAILS["spec-2-9"], {
  additionalInfo: `
    <h4>Klíčové autoprotilátky u systémových autoimunitních nemocí</h4>
    <ul>
      <li><strong>Revmatoidní artritida (RA):</strong> revmatoidní faktor (RF) a <strong>anti-CCP</strong> (vyšší specificita).</li>
      <li><strong>SLE (lupus):</strong> <strong>ANA</strong> (senzitivita), <strong>anti-dsDNA</strong> a anti-Sm (specificita).</li>
      <li><strong>Systémová sklerodermie:</strong> anti-Scl-70 (difuzní), anticentromerové (limitovaná / CREST).</li>
      <li><strong>Sjögrenův syndrom:</strong> anti-SS-A (Ro), anti-SS-B (La).</li>
    </ul>
  `,
  quiz: [
    {
      question: "Které autoprotilátky mají nejvyšší specificitu pro diagnózu revmatoidní artritidy?",
      options: [
        "Anti-CCP protilátky",
        "Antinukleární protilátky (ANA)",
        "Protilátky anti-dsDNA",
        "Anticentromerové protilátky"
      ],
      correct: 0,
      explanations: [
        "Správně! Anti-CCP (proti citrulinovaným peptidům) jsou pro RA výrazně specifičtější než revmatoidní faktor.",
        "Nesprávně. ANA jsou vysoce senzitivní screening pro SLE a další kolagenózy.",
        "Nesprávně. Anti-dsDNA jsou specifické pro systémový lupus erytematodes.",
        "Nesprávně. Anticentromerové protilátky provázejí limitovanou sklerodermii."
      ]
    },
    {
      question: "Jaký imunopatologický mechanismus stojí v pozadí orgánového poškození (např. lupusové nefritidy) u SLE?",
      options: [
        "Anafylaxe zprostředkovaná IgE protilátkami",
        "Ukládání imunokomplexů a aktivace komplementu",
        "Přímý nedostatek všech B-lymfocytů",
        "Těžký deficit železa v erytrocytech"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. Jde o III. typ hypersenzitivity, ne I. typ (IgE).",
        "Správně! Cirkulující imunokomplexy se ukládají do stěn cév a glomerulů a spouštějí komplementový zánět.",
        "Nesprávně. U SLE je naopak nadměrná aktivace B-buněk s tvorbou autoprotilátek.",
        "Nesprávně. To není mechanismus lupusové nefritidy."
      ]
    },
    {
      question: "Který syndrom charakterizuje sicca komplex (xeroftalmie a xerostomie) s autoimunitním poškozením exokrinních žláz?",
      type: "type-in",
      correct: ["Sjögrenův", "Sjögrenův syndrom", "Sjogrenov"],
      explanation: "Sjögrenův syndrom poškozuje slzné a slinné žlázy lymfocytární infiltrací (typicky anti-SSA/Ro a anti-SSB/La)."
    }
  ]
});

Object.assign(SPECIAL_2_DETAILS["spec-2-10"], {
  additionalInfo: `
    <h4>Obstrukční spánková apnoe (OSA) – kaskáda následků</h4>
    <p>Opakovaný kolaps horních dýchacích cest během spánku → epizody hypoxémie a hyperkapnie → mikroprobuzení (fragmentace spánku → denní spavost) + noční sympatické výboje → <strong>sekundární hypertenze</strong>, plicní hypertenze, vyšší riziko <strong>fibrilace síní</strong> a CMP.</p>
  `,
  ekgDemos: [
    {
      rhythmId: "afib",
      caption: "Arytmické riziko u obstrukční spánkové apnoe",
      badge: "Noční hypoxie a sympatikus",
      note: "Neléčená OSA je častým modifikovatelným rizikovým faktorem rezistentní hypertenze i recidivující fibrilace síní.",
      heartRate: 108
    }
  ],
  quiz: [
    {
      question: "Proč neléčená obstrukční spánková apnoe (OSA) vede k rezistentní arteriální hypertenzi?",
      options: [
        "V noci klesá hladina všech katecholaminů na nulu",
        "Opakovaná hypoxie aktivuje sympatikus a RAAS",
        "Dochází k trvalému rozšíření periferních tepen",
        "Spánková apnoe vyvolává chronickou hypoglykémii"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. Naopak dochází k nočním sympatickým výbojům.",
        "Správně! Intermitentní hypoxie a mikroprobuzení trvale zvyšují sympatický tonus, oxidativní stres a cévní rezistenci.",
        "Nesprávně. Cévní odpor se zvyšuje.",
        "Nesprávně. Hypoglykémie není hlavní příčinou hypertenze u OSA."
      ]
    },
    {
      question: "Které vyšetření je zlatým standardem pro diagnostiku obstrukční spánkové apnoe?",
      type: "type-in",
      correct: ["polysomnografie"],
      explanation: "Polysomnografie simultánně zaznamenává EEG, EOG, EMG, dýchání, saturaci O₂ i EKG během spánku a určuje AHI index."
    },
    {
      question: "Jaký hlavní rys odlišuje centrální spánkovou apnoi od obstrukční?",
      options: [
        "U centrální chybí dechové úsilí hrudníku",
        "U obstrukční se nikdy nevyskytuje chrápání",
        "Centrální se léčí pouze operací nosní přepážky",
        "Obstrukční nikdy nesnižuje saturaci kyslíkem"
      ],
      correct: 0,
      explanations: [
        "Správně! U centrální apnoe selhává impuls z dechového centra, zatímco u obstrukční se hrudník snaží dýchat proti uzavřenému hltanu.",
        "Nesprávně. Hlasité chrápání je pro OSA velmi typické.",
        "Nesprávně. U centrální apnoe jde o regulaci v CNS (např. při srdečním selhání).",
        "Nesprávně. Obě formy vedou k desaturacím."
      ]
    }
  ]
});

Object.assign(SPECIAL_2_DETAILS["spec-2-11"], {
  additionalInfo: `
    <h4>Poruchy sluchu a zraku – základní rozlišení</h4>
    <ul>
      <li><strong>Převodní nedoslýchavost:</strong> porucha zevního/středního ucha (Weber lateralizuje do <strong>nemocného</strong> ucha).</li>
      <li><strong>Percepční (senzorineurální):</strong> porucha hlemýždě/n. VIII (Weber lateralizuje do <strong>zdravého</strong> ucha).</li>
      <li><strong>Zrakové dráhy:</strong> léze před chiazmatem → monokulární slepota; léze chiazmatu (adenom hypofýzy) → <strong>bitemporální hemianopsie</strong>; léze za chiazmatem → homonymní hemianopsie.</li>
    </ul>
  `,
  quiz: [
    {
      question: "Jaký výpadek zorného pole nejčastěji způsobuje velký adenom hypofýzy utlačující chiasma opticum?",
      options: [
        "Slepota na jednom oku",
        "Bitemporální hemianopsie",
        "Stejnostranná homonymní hemianopsie",
        "Izolovaný centrální skotom"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. Monokulární slepota vzniká lézí před chiazmatem (n. opticus).",
        "Správně! Kříží se nazální vlákna sítnice (snímající zevní/temporální pole), proto tlak ve středu chiazmatu vyřadí obě temporální poloviny.",
        "Nesprávně. Homonymní hemianopsie vzniká až při lézi za chiazmatem (tractus opticus, radiatio, kůra).",
        "Nesprávně. Centrální skotom je typický pro makulární léze nebo optickou neuritidu."
      ]
    },
    {
      question: "Do kterého ucha lateralizuje Weberova zkouška u jednostranné převodní nedoslýchavosti?",
      type: "type-in",
      correct: ["nemocného", "postiženého", "do nemocného", "do postiženého"],
      explanation: "U převodní poruchy nejsou rušeny zvuky vzdušného vedení, takže kostní vedení je na nemocné straně vnímáno hlasitěji."
    },
    {
      question: "Který akutní oftalmologický stav vzniká náhlým zvýšením nitroočního tlaku při uzávěru komorového úhlu?",
      options: [
        "Katarakta (šedý zákal)",
        "Akutní glaukomový záchvat",
        "Makulární degenerace",
        "Alergická konjunktivitida"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. Katarakta je chronické zakalení čočky.",
        "Správně! Uzávěr úhlu blokuje odtok komorové vody, způsobuje prudkou bolest, zčervenání a riziko nevratného poškození zrakového nervu.",
        "Nesprávně. Makulární degenerace nezvyšuje akutně nitrooční tlak.",
        "Nesprávně. Jde o nezávažný zánět spojivky."
      ]
    }
  ]
});

Object.assign(SPECIAL_2_DETAILS["spec-2-12"], {
  additionalInfo: `
    <h4>Základní poruchy osy hypotalamus–hypofýza–ovarium (HHO)</h4>
    <ul>
      <li><strong>Hyperprolaktinémie:</strong> prolaktin tlumí pulsatilní sekreci GnRH → anovulace, amenorea, galaktorea.</li>
      <li><strong>Syndrom polycystických ovarií (PCOS):</strong> inzulínová rezistence, nadbytek androgenů, zvýšený poměr LH/FSH, anovulace.</li>
      <li><strong>Funkční hypotalamická amenorea:</strong> stres, nadměrná fyzická zátěž, nízká tělesná hmotnost → útlum GnRH.</li>
    </ul>
  `,
  quiz: [
    {
      question: "Jakým mechanismem způsobuje prolaktinom (hyperprolaktinémie) amenoreu a neplodnost?",
      options: [
        "Přímo ničí ovariální folikuly v pánvi",
        "Tlumí pulsatilní uvolňování GnRH v hypotalamu",
        "Zvyšuje hladinu progesteronu na maximum",
        "Blokuje receptory pro štítnou žlázu"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. Prolaktin neničí samotnou tkáň ovarií.",
        "Správně! Útlum pulsatilní sekrece GnRH snižuje LH a FSH, což vede k anovulaci a sekundární amenoree.",
        "Nesprávně. Progesteron je při anovulaci nízký.",
        "Nesprávně. Nejde o blokádu receptorů pro T3/T4."
      ]
    },
    {
      question: "Který příznak definuje úplnou nepřítomnost menstruačního krvácení?",
      type: "type-in",
      correct: ["amenorea", "amenorrhoea"],
      explanation: "Rozlišujeme primární amenoreu (menstruace se nikdy nedostavila) a sekundární (vymizení po předchozích cyklech)."
    },
    {
      question: "Který endokrinní rys je charakteristický pro syndrom polycystických ovarií (PCOS)?",
      options: [
        "Těžký deficit androgenů a nízký inzulín",
        "Hyperandrogenismus a inzulínová rezistence",
        "Vymizení LH a extrémní nadbytek progesteronu",
        "Primární selhání nadledvin s hypotenzí"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. U PCOS jsou androgeny i inzulín zvýšené.",
        "Správně! Inzulínová rezistence podporuje produkci ovariálních androgenů a poruchu vyzrávání folikulů.",
        "Nesprávně. Poměr LH/FSH bývá u PCOS zvýšený.",
        "Nesprávně. Nejde o Addisonovu chorobu."
      ]
    }
  ]
});

Object.assign(SPECIAL_2_DETAILS["spec-2-13"], {
  additionalInfo: `
    <h4>Osteoporóza vs. Osteomalacie</h4>
    <ul>
      <li><strong>Osteoporóza:</strong> <strong>úbytek množství</strong> jinak normálně mineralizované kostní tkáně (porucha poměru osteoblasty vs. osteoklasty). Laboratorně jsou Ca²⁺, P i ALP normální!</li>
      <li><strong>Osteomalacie (u dětí rachitida):</strong> <strong>porucha mineralizace</strong> nově tvořeného osteoidu (nejčastěji deficit vitaminu D) → nízký Ca/P, vysoká ALP, vysoký PTH.</li>
    </ul>
  `,
  quiz: [
    {
      question: "Jaký je zásadní patofyziologický rozdíl mezi osteoporózou a osteomalacií?",
      options: [
        "U osteoporózy je narušena pouze chrupavka kloubů",
        "Osteomalacie má nedostatečnou mineralizaci osteoidu",
        "Osteoporóza vzniká výhradně z nadbytku vitaminu D",
        "Osteomalacie zvyšuje pevnost a hustotu kostí"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. Poškození kloubní chrupavky definuje artrózu.",
        "Správně! U osteoporózy klesá množství normálně mineralizované kosti, zatímco u osteomalacie zůstává osteoid nemineralizovaný (měkké kosti).",
        "Nesprávně. Nadbytek vitaminu D způsobuje hyperkalcémii, ne osteoporózu.",
        "Nesprávně. Kosti jsou naopak měkké a deformují se."
      ]
    },
    {
      question: "Jak se nazývá porucha mineralizace kosti u rostoucích dětí při deficitu vitaminu D?",
      type: "type-in",
      correct: ["rachitida", "křivice"],
      explanation: "Rachitida (křivice) je dětským ekvivalentem osteomalacie — postihuje i růstové ploténky a vede k deformitám dlouhých kostí."
    },
    {
      question: "Jaký bývá rutinní nález vápníku, fosfátů a ALP v séru u nekomplikované postmenopauzální osteoporózy?",
      options: [
        "Výrazná hypokalcémie a extrémní ALP",
        "Všechny tři hodnoty bývají v normě",
        "Těžká hyperkalcémie s nízkým PTH",
        "Vysoké fosfáty a nízká kostní ALP"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. To je obraz osteomalacie.",
        "Správně! U primární osteoporózy zůstává složení krve normální; diagnózu určuje denzitometrie (DXA).",
        "Nesprávně. To by spíše odpovídalo malignitě nebo hyperparatyreóze.",
        "Nesprávně. To neodpovídá osteoporóze."
      ]
    }
  ]
});

Object.assign(SPECIAL_2_DETAILS["spec-2-14"], {
  additionalInfo: `
    <h4>Cholecystolitiáza a její komplikace</h4>
    <p>Nejčastější jsou <strong>cholesterolové kameny</strong> (supersaturace žluči cholesterolem, hypomotilita žlučníku, nukleace). Mezi hlavní komplikace patří akutní cholecystitida, choledocholitiáza s obstrukčním ikterem, <strong>akutní cholangoitida</strong> (Charcotova triáda: horečka, bolest v pravém podžebří, ikterus) a biliární pankreatitida.</p>
  `,
  quiz: [
    {
      question: "Která trojice příznaků tvoří klasickou Charcotovu triádu akutní cholangoitidy?",
      options: [
        "Horečka, bolest v pravém podžebří a ikterus",
        "Průjem, flush a bronchospasmus",
        "Hypotenze, bradykardie a oligurie",
        "Kašel, hemoptýza a dušnost"
      ],
      correct: 0,
      explanations: [
        "Správně! Infekce nad překážkou ve žlučových cestách způsobuje septickou horečku, bolest a obstrukční žloutenku.",
        "Nesprávně. To je karcinoidový syndrom.",
        "Nesprávně. Nejde o Charcotovu triádu.",
        "Nesprávně. To jsou respirační příznaky."
      ]
    },
    {
      question: "Jak se označuje stav, při kterém žlučové kameny způsobují zánět stěny žlučníku (většinou při zaklínění v d. cysticus)?",
      type: "type-in",
      correct: ["cholecystitida", "akutní cholecystitida"],
      explanation: "Akutní cholecystitida vzniká stagnací žluči, chemickým podrážděním sliznice a následnou bakteriální superinfekcí."
    },
    {
      question: "Jaký typ žlučových kamenů je v evropské populaci nejčastější?",
      options: [
        "Čistě bilirubinové černé kameny",
        "Cholesterolové kameny",
        "Cystinové kameny",
        "Hnědé parazitární kameny"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. Pigmentové černé kameny jsou méně časté (provází chronickou hemolýzu).",
        "Správně! Cholesterolové (a smíšené) kameny tvoří kolem 80 % případů (riziko: Female, Forty, Fertile, Fat).",
        "Nesprávně. Cystinové kameny jsou typem urolitiázy.",
        "Nesprávně. Hnědé kameny jsou vzácnější a souvisejí s infekcí žlučovodů."
      ]
    }
  ]
});

Object.assign(SPECIAL_2_DETAILS["spec-2-15"], {
  additionalInfo: `
    <h4>Endokrinní funkce ledvin</h4>
    <ul>
      <li><strong>Renin:</strong> z juxtaglomerulárních buněk při poklesu perfuze nebo NaCl v macula densa → RAAS.</li>
      <li><strong>Erytropoetin (EPO):</strong> z peritubulárních intersticiálních buněk při hypoxii.</li>
      <li><strong>Kalcitriol (1,25-(OH)₂D₃):</strong> aktivace vitaminu D v proximálním tubulu pomocí 1α-hydroxylázy.</li>
    </ul>
  `,
  quiz: [
    {
      question: "Které tři hlavní endokrinní látky či hormony produkují / aktivují ledviny?",
      options: [
        "Inzulín, glukagon a somatostatin",
        "Renin, erytropoetin a kalcitriol",
        "Tiroxin, kortizol a aldosteron",
        "Prolaktin, oxytocin a vazopresin"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. Tyto hormony tvoří pankreas.",
        "Správně! Ledviny regulují TK (renin), erytropoézu (EPO) i kalciofosfátový metabolismus (kalcitriol).",
        "Nesprávně. Jde o produkty štítné žlázy a nadledvin.",
        "Nesprávně. Jde o hormony hypofýzy a hypotalamu."
      ]
    },
    {
      question: "Jaký hlavní enzym uvolňovaný z juxtaglomerulárního aparátu štěpí angiotenzinogen na angiotenzin I?",
      type: "type-in",
      correct: ["renin"],
      explanation: "Renin je startovacím enzymem systému RAAS a uvolňuje se při hypoperfuzi, sympatické stimulaci a nízké dodávce NaCl."
    },
    {
      question: "Jaký přímý klinický důsledek má ztráta tvorby kalcitriolu v selhávajících ledvinách?",
      options: [
        "Snížená resorpce vápníku ve střevě",
        "Zvýšená tvorba červených krvinek",
        "Nadměrná eliminace draslíku do moči",
        "Prudký vzestup hladiny glukózy v krvi"
      ],
      correct: 0,
      explanations: [
        "Správně! Bez aktivního vitaminu D klesá střevní vstřebávání Ca²⁺, což vyvolává hypokalcémii a sekundární hyperparatyreózu.",
        "Nesprávně. K tomu by byla potřeba nadprodukce EPO.",
        "Nesprávně. Selhávající ledviny draslík spíše zadržují.",
        "Nesprávně. Kalcitriol přímo nezvyšuje glykémii."
      ]
    }
  ]
});

Object.assign(SPECIAL_2_DETAILS["spec-2-16"], {
  additionalInfo: `
    <h4>Parkinsonova nemoc – patofyziologie bazálních ganglií</h4>
    <p>Ztráta <strong>dopaminergních neuronů v substantia nigra pars compacta</strong> s ukládáním α-synukleinu (Lewyho tělíska) → nerovnováha přímé a nepřímé dráhy → převaha inhibičního výstupu z GPi/SNr na thalamus → hypokineze.</p>
    <p>Klasická triáda: <strong>bradykineze</strong>, <strong>rigidita</strong> (ozubené kolo) a <strong>klidový tremor</strong> (+ posturální instabilita).</p>
  `,
  quiz: [
    {
      question: "Která struktura mozku podléhá primární degeneraci u Parkinsonovy nemoci?",
      options: [
        "Přední rohy míšní",
        "Substantia nigra pars compacta",
        "Hipokampální formace",
        "Kůra okcipitálního laloku"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. Přední rohy míšní postihuje např. ALS nebo poliomyelitida.",
        "Správně! Zánik dopaminergních neuronů v substantia nigra způsobuje deficit dopaminu ve striatu.",
        "Nesprávně. Hipokampus je časně postižen u Alzheimerovy choroby.",
        "Nesprávně. Okcipitální kůra zpracovává zrak."
      ]
    },
    {
      question: "Jaký hlavní neurotransmiter chybí ve striatu při Parkinsonově nemoci?",
      type: "type-in",
      correct: ["dopamin"],
      explanation: "Úbytek dopaminu narušuje rovnováhu ve prospěch acetylcholinu a tlumí motorickou iniciaci z kůry."
    },
    {
      question: "Který typ třesu je pro Parkinsonovu nemoc nejtypičtější?",
      options: [
        "Intenční třes při cíleném pohybu",
        "Klidový tremor (počítání mincí)",
        "Třes pouze při mluvení",
        "Třes dolních končetin jen vleže"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. Intenční tremor je znakem mozečkové léze.",
        "Správně! Klidový tremor o frekvenci 4–6 Hz se při cíleném pohybu typicky zmírňuje.",
        "Nesprávně. Nejde o typický znak Parkinsonovy nemoci.",
        "Nesprávně. Nejčastěji začíná asymetricky na horní končetině."
      ]
    }
  ]
});

Object.assign(SPECIAL_2_DETAILS["spec-2-17"], {
  additionalInfo: `
    <h4>Míšní šok vs. pozdní fáze transverzální míšní léze</h4>
    <ul>
      <li><strong>Akutní fáze (míšní šok):</strong> pod úrovní léze nastává <strong>chabá plegie</strong>, areflexie, ztráta citlivosti i sfinkterů (u lézí nad Th6 navíc <strong>neurogenní šok</strong>: hypotenze + bradykardie).</li>
      <li><strong>Chronická fáze:</strong> vrací se a zesilují míšní reflexy → <strong>spastická paréza/plegie</strong>, hyperreflexie, pozitivní Babinski.</li>
    </ul>
  `,
  ekgDemos: [
    {
      rhythmId: "bradykardie",
      caption: "Bradykardie u neurogenního šoku (vysoká míšní léze)",
      badge: "Ztráta sympatiku",
      note: "Při přerušení míchy nad Th4–Th6 vypadne sympatická inervace srdce i cév; neoponovaný n. vagus způsobuje bradykardii.",
      heartRate: 46
    }
  ],
  quiz: [
    {
      question: "Jaký motorický obraz nacházíme bezprostředně pod úrovní poranění během akutního míšního šoku?",
      options: [
        "Spastická plegie s výraznou hyperreflexií",
        "Chabá plegie s areflexií pod lézí",
        "Izolovaný intenční tremor horních končetin",
        "Pouze mírná slabost bez poruchy reflexů"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. Spasticita a hyperreflexie se vyvíjejí až v pozdní (chronické) fázi po odeznění míšního šoku.",
        "Správně! Náhlá ztráta sestupných usnadňujících drah přechodně vyřadí míšní reflexy.",
        "Nesprávně. To odpovídá mozečkové lézi.",
        "Nesprávně. V míšním šoku jsou reflexy vyhaslé."
      ]
    },
    {
      question: "Jak se nazývá typická porucha při jednostranném přerušení poloviny míchy (stejnostranná plegie + ztráta hlubokého čití, druhostranná ztráta bolesti a teploty)?",
      type: "type-in",
      correct: ["Brown-Séquardův", "Brown-Sequard", "Brown-Séquardův syndrom"],
      explanation: "Brown-Séquardův syndrom je klasickým obrazem hemisekce míchy odrážejícím rozdílnou úroveň křížení míšních drah."
    },
    {
      question: "Proč při vysokém poranění míchy (krční/horní hrudní úsek) hrozí neurogenní šok s bradykardií?",
      options: [
        "Přerušení sympatických drah při neoponovaném vagu",
        "Masivní vyplavení adrenalinu do krevního oběhu",
        "Zúžení koronárních arterií vlivem chladu",
        "Akutní uzávěr obou jugulárních žil"
      ],
      correct: 0,
      explanations: [
        "Správně! Ztráta sympatického tonu způsobí vazoplegii (hypotenzi) a převahu vagu (bradykardii).",
        "Nesprávně. Nadbytek adrenalinu by způsobil hypertenzi a tachykardii.",
        "Nesprávně. Není to mechanismus neurogenního šoku.",
        "Nesprávně. Není příčinou neurogenního šoku."
      ]
    }
  ]
});

// --- WAVE 3B: SPECIAL_2 (spec-2-18 až spec-2-34) ---
Object.assign(SPECIAL_2_DETAILS["spec-2-18"], {
  additionalInfo: `
    <h4>Alzheimerova choroba – neuropatologické znaky</h4>
    <ul>
      <li><strong>Extracelulární β-amyloidové (senilní) plaky.</strong></li>
      <li><strong>Intracelulární neurofibrilární klubka (hyperfosforylovaný tau protein).</strong></li>
      <li>Časný zánik cholinergních neuronů (nucleus basalis Meynerti) a atrofie hipokampu → porucha krátkodobé paměti.</li>
    </ul>
  `,
  quiz: [
    {
      question: "Které dva proteinové agregáty jsou neuropatologickým znakem Alzheimerovy choroby?",
      options: [
        "α-synuklein a prionový protein",
        "β-amyloidové plaky a tau klubka",
        "Fibrinové tromby a kyselina močová",
        "Kolagen IV a haptoglobinové komplexy"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. α-synuklein tvoří Lewyho tělíska u Parkinsonovy nemoci.",
        "Správně! Extracelulární plaky β-amyloidu a intracelulární neurofibrilární klubka hyperfosforylovaného tau vedou ke ztrátě synapsí.",
        "Nesprávně. Nejde o neuropatologický znak Alzheimerovy choroby.",
        "Nesprávně. Tyto proteiny nevytvářejí demenci."
      ]
    },
    {
      question: "Který neurotransmiter je u Alzheimerovy choroby nejvýrazněji snížen v důsledku degenerace nucleus basalis Meynerti?",
      type: "type-in",
      correct: ["acetylcholin", "ACh"],
      explanation: "Deficit acetylcholinu je cílem symptomatické terapie inhibitory acetylcholinesterázy (donepezil, rivastigmin)."
    },
    {
      question: "Která struktura mozku je u Alzheimerovy choroby postižena jako jedna z prvních (porucha ukládání nových vzpomínek)?",
      options: [
        "Prodloužená mícha",
        "Mozečkový vermis",
        "Hipokampus",
        "Corpus callosum"
      ],
      correct: 2,
      explanations: [
        "Nesprávně. Prodloužená mícha řídí vitální funkce.",
        "Nesprávně. Vermis řídí trupovou rovnováhu.",
        "Správně! Časná atrofie hipokampu a entorinální kůry vysvětluje ztrátu episodické krátkodobé paměti.",
        "Nesprávně. Nejde o primární ložisko paměťové poruchy."
      ]
    }
  ]
});

Object.assign(SPECIAL_2_DETAILS["spec-2-19"], {
  additionalInfo: `
    <h4>Hemoragické CMP – dva hlavní typy</h4>
    <ul>
      <li><strong>Intracerebrální krvácení (ICH):</strong> nejčastěji chronická hypertenze (mikroaneurysmata Charcot-Bouchardova v bazálních gangliích, putamen, pons, mozeček).</li>
      <li><strong>Subarachnoidální krvácení (SAK):</strong> nejčastěji ruptura vakovitého (berry) aneurysmatu na Willisově okruhu → „thunderclap“ bolest hlavy (nejhorší v životě), meningeální syndrom, vazospasmy.</li>
    </ul>
  `,
  quiz: [
    {
      question: "Co je nejčastější příčinou netraumatického subarachnoidálního krvácení (SAK)?",
      options: [
        "Ruptura vakovitého aneurysmatu Willisova okruhu",
        "Uzávěr karotidy aterosklerotickým plátem",
        "Chronická hypotenze při dehydrataci",
        "Deficit vitaminu B₁₂ v potravě"
      ],
      correct: 0,
      explanations: [
        "Správně! Prasknutí sakulárního aneurysmatu zaplaví likvorové prostory krví a prudce zvýší intrakraniální tlak.",
        "Nesprávně. To způsobuje ischemickou CMP.",
        "Nesprávně. Hypotenze nevede k ruptuře cév.",
        "Nesprávně. Nemá vztah k SAK."
      ]
    },
    {
      question: "Jaká je nejvýznamnější dlouhodobá příčina spontánního intracerebrálního krvácení do bazálních ganglií?",
      type: "type-in",
      correct: ["hypertenze", "arteriální hypertenze"],
      explanation: "Dlouhodobá hypertenze poškozuje stěnu malých penetrujících tepen (lipohyalinóza, mikroaneurysmata) a vede k jejich ruptuře."
    },
    {
      question: "Která nebezpečná sekundární komplikace hrozí u subarachnoidálního krvácení typicky mezi 4. a 14. dnem?",
      options: [
        "Akutní hypoglykémie z nadbytku inzulínu",
        "Arteriální vazospasmus s ischemií mozku",
        "Spontánní resorpce celé lebeční kosti",
        "Náhlý pokles krevního tlaku v plicnici"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. Nejde o typickou pozdní komplikaci SAK.",
        "Správně! Produkty rozpadu krve v subarachnoidálním prostoru dráždí tepny a vyvolávají opožděnou ischemii mozku (prevence nimodipinem).",
        "Nesprávně. K tomu nedochází.",
        "Nesprávně. Nemá souvislost se SAK."
      ]
    }
  ]
});

Object.assign(SPECIAL_2_DETAILS["spec-2-20"], {
  additionalInfo: `
    <h4>Crohnova choroba (CD) vs. Ulcerózní kolitida (UC)</h4>
    <ul>
      <li><strong>Crohnova choroba:</strong> kterýkoli úsek GIT (nejčastěji terminální ileum), <strong>segmentální</strong> (skip lesions), <strong>transmurální</strong> zánět → píštěle, stenózy, granulomy.</li>
      <li><strong>Ulcerózní kolitida:</strong> výhradně tlusté střevo od rekta proximálně, <strong>kontinuální</strong> postižení, omezené na <strong>sliznici a submukózu</strong> → krvavé průjmy, toxické megakolon.</li>
    </ul>
  `,
  quiz: [
    {
      question: "Který histopatologický rys jasně odlišuje Crohnovu chorobu od ulcerózní kolitidy?",
      options: [
        "Postižení pouze rekta bez skip lézí",
        "Zánět omezený výhradně na epitel",
        "Transmurální zánět s píštělemi a granulomy",
        "Absence jakéhokoli rizika kolorektálního karcinomu"
      ],
      correct: 2,
      explanations: [
        "Nesprávně. Kontinuální šíření od rekta je znakem ulcerózní kolitidy.",
        "Nesprávně. Povrchový slizniční zánět odpovídá ulcerózní kolitidě.",
        "Správně! Hluboký zánět celé stěny u Crohnovy choroby způsobuje vředy, striktury, píštěle a nekaseózní granulomy.",
        "Nesprávně. Dlouhodobé zánětlivé postižení u obou IBD zvyšuje riziko karcinomu."
      ]
    },
    {
      question: "Která akutní život ohrožující komplikace těžké ulcerózní kolitidy se projevuje výraznou dilatací tlustého střeva a sepsí (dvě slova)?",
      type: "type-in",
      correct: ["toxické megakolon"],
      explanation: "Toxické megakolon vzniká šířením těžkého zánětu do svalové vrstvy s paralýzou peristaltiky a hrozící perforací."
    },
    {
      question: "Který neinvazivní fekální marker spolehlivě pomáhá sledovat aktivitu střevního zánětu u IBD?",
      options: [
        "Fekální kalprotektin",
        "Albumin v moči",
        "Amyláza v séru",
        "Troponin I v krvi"
      ],
      correct: 0,
      explanations: [
        "Správně! Kalprotektin uvolňovaný neutrofily ve stolici dobře rozlišuje organický zánět (IBD) od funkčních poruch (IBS).",
        "Nesprávně. Mikroalbuminurie hodnotí poškození ledvin.",
        "Nesprávně. Amyláza je markerem pankreatitidy.",
        "Nesprávně. Troponin odráží poškození myokardu."
      ]
    }
  ]
});

Object.assign(SPECIAL_2_DETAILS["spec-2-21"], {
  additionalInfo: `
    <h4>Refluxní choroba jícnu (GERD) a dysfagie</h4>
    <p>Hlavním mechanismem GERD jsou <strong>přechodné relaxace dolního jícnového svěrače (LES)</strong> a hiátová hernie. Chronický kyselý reflux vede ke <strong>zánětu, strikturám a Barrettovu jícnu</strong> (intestinální metaplazie → riziko adenokarcinomu).</p>
  `,
  quiz: [
    {
      question: "Jaká prekancerózní změna sliznice distálního jícnu vzniká při dlouhodobé refluxní chorobě (GERD)?",
      type: "type-in",
      correct: ["Barrettův jícen", "Barrettuv jicen", "Barrettův"],
      explanation: "Barrettův jícen představuje intestinální metaplazii dlaždicového epitelu na cylindrický se zvýšeným rizikem adenokarcinomu."
    },
    {
      question: "Co je nejčastějším funkčním mechanismem gastroezofageálního refluxu?",
      options: [
        "Trvalý spasmus dolního jícnového svěrače",
        "Přechodné relaxace dolního jícnového svěrače",
        "Úplný nedostatek žaludeční kyseliny",
        "Nadměrná produkce hlenu v jícnu"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. Spasmus/nerelaxace LES je znakem achalázie.",
        "Správně! Časté neadekvátní relaxace LES umožňují návrat kyselého obsahu do jícnu.",
        "Nesprávně. Achlorhydrie nevede ke klasické kyselé ezofagitidě.",
        "Nesprávně. Hlen sliznici naopak chrání."
      ]
    },
    {
      question: "Jaký histologický děj definuje přeměnu dlaždicového epitelu jícnu na cylindrický u Barrettova jícnu?",
      options: [
        "Hypertrofie",
        "Aplazie",
        "Metaplazie",
        "Nekróza"
      ],
      correct: 2,
      explanations: [
        "Nesprávně. Hypertrofie je zvětšení objemu buněk.",
        "Nesprávně. Aplazie je nevyvinutí tkáně.",
        "Správně! Jde o adaptivní náhradu jednoho zralého epitelu jiným vlivem chronického dráždění.",
        "Nesprávně. Nekróza je buněčná smrt."
      ]
    }
  ]
});

Object.assign(SPECIAL_2_DETAILS["spec-2-22"], {
  additionalInfo: `
    <h4>Rhabdomyolýza – nebezpečná triáda a komplikace</h4>
    <p>Rozpad příčně pruhovaného svalstva (crush syndrom, dlouhá imobilizace, statiny, epileptický status) uvolňuje do krve <strong>myoglobin, CK, draslík a fosfáty</strong>. Hlavními ohroženími jsou <strong>akutní poškození ledvin (ATN)</strong> a <strong>hyperkalémie</strong> s rizikem arytmií.</p>
  `,
  ekgDemos: [
    {
      rhythmId: "hyperkalemia",
      caption: "Hyperkalémie z masivního rozpadu svalů",
      badge: "Rhabdomyolýza",
      note: "Z buněk svalů se rychle uvolňuje intracelulární draslík — nutné sledovat EKG a zahájit časnou hydrataci.",
      heartRate: 60
    }
  ],
  quiz: [
    {
      question: "Které dva život ohrožující stavy nejvíce provázejí rozsáhlou rhabdomyolýzu?",
      options: [
        "Hypokalémie a spontánní pneumotorax",
        "Hyperkalémie a akutní poškození ledvin",
        "Hypertenzní krize a osteomalacie",
        "Hypoglykémie a jaterní cirhóza"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. Draslík se ze svalů uvolňuje do krve, takže stoupá.",
        "Správně! Uvolnění K⁺ způsobuje arytmie a myoglobinurie vyvolává akutní tubulární nekrózu (AKI).",
        "Nesprávně. Nejde o typické komplikace rhabdomyolýzy.",
        "Nesprávně. Nemají souvislost s akutním rozpadem svalů."
      ]
    },
    {
      question: "Který svalový enzym výrazně stoupá (často > 5–10× nad normu) a potvrzuje rozpad svalové tkáně (zkratka)?",
      type: "type-in",
      correct: ["CK", "kreatinkináza", "kreatinfosfokináza"],
      explanation: "Kreatinkináza (CK) je nejcitlivějším laboratorním markerem rhabdomyolýzy a slouží k monitoraci jejího průběhu."
    },
    {
      question: "Proč má moč pacientů s těžkou rhabdomyolýzou tmavé červenohnědé zabarvení při nepřítomnosti erytrocytů v sedimentu?",
      options: [
        "Vylučuje se volný hemoglobin z destiček",
        "Do moči přechází uvolněný svalový myoglobin",
        "Ledviny nadměrně tvoří bilirubin",
        "Moč obsahuje vysokou hladinu glukózy"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. Destičky neobsahují hemoglobin.",
        "Správně! Pozitivní chemický test na krev (papírek) při negativním mikroskopickém nálezu erytrocytů je typický pro myoglobinurii.",
        "Nesprávně. Bilirubin nebarví test na krev.",
        "Nesprávně. Glukóza nezpůsobuje hnědé zbarvení."
      ]
    }
  ]
});

Object.assign(SPECIAL_2_DETAILS["spec-2-23"], {
  additionalInfo: `
    <h4>Horní vs. dolní krvácení do GIT (hranice: Treitzova řasa)</h4>
    <ul>
      <li><strong>Horní GIT (nad lig. Treitzi):</strong> <em>hemateméza</em> (jasná krev / kávová sedlina), <em>meléna</em> (černá dehtovitá stolice). Zdroje: vřed, jícnové varixy, Mallory-Weiss, eroze.</li>
      <li><strong>Dolní GIT (pod lig. Treitzi):</strong> <em>enteroragie / hematochezie</em> (jasně červená krev). Zdroje: divertikly, nádor, hemoroidy, IBD, angiodysplazie.</li>
    </ul>
  `,
  quiz: [
    {
      question: "Která anatomická struktura odděluje horní a dolní krvácení do gastrointestinálního traktu?",
      options: [
        "Bauhinova chlopeň",
        "Treitzova řasa (lig. Treitzi)",
        "Dolní jícnový svěrač",
        "Vaterská papila"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. Bauhinova chlopeň odděluje ileum a tračník.",
        "Správně! Ligamentum Treitzi (duodenojejunální ohyb) je klasickou anatomickou hranicí mezi horním a dolním GIT.",
        "Nesprávně. Leží až na přechodu jícnu a žaludku.",
        "Nesprávně. Jde o vyústění žlučovodu a pankreatu."
      ]
    },
    {
      question: "Jak se nazývá černá, lesklá, dehtovitá a silně zapáchající stolice vznikající natrávením krve v horním GIT?",
      type: "type-in",
      correct: ["meléna", "melena"],
      explanation: "Hemoglobin je působením žaludeční HCl a bakterií přeměněn na černý hematin."
    },
    {
      question: "Proč při masivním horním krvácení z vředu může někdy odcházet i jasně červená krev konečníkem?",
      options: [
        "Rychlý průchod velkého objemu nestihne natrávit krev",
        "Krev se vstřebává a znovu vylučuje v rektu",
        "Žaludeční kyselina se okamžitě vypne při hypotenzi",
        "Střevní bakterie mění hemoglobin zpět na jasně červený"
      ],
      correct: 0,
      explanations: [
        "Správně! Krev působí jako projímadlo a při velmi rychlé ztrátě z horního GIT se nestihne změnit na melénu.",
        "Nesprávně. Takový proces neexistuje.",
        "Nesprávně. Nejde o vypnutí žaludeční sekrece.",
        "Nesprávně. Bakterie krev naopak rozkládají."
      ]
    }
  ]
});

Object.assign(SPECIAL_2_DETAILS["spec-2-24"], {
  additionalInfo: `
    <h4>Poruchy vědomí a mozková smrt</h4>
    <ul>
      <li><strong>Kóma:</strong> nepřítomnost bdělosti i vědomého obsahu (GCS ≤ 8). Příčina: léze ARAS (mozkový kmen / thalamus) nebo difuzní poškození obou hemisfér.</li>
      <li><strong>Vegetativní stav:</strong> zachovaný cyklus spánku a bdění (funkční kmen), chybí vědomé vnímání sebe i okolí.</li>
      <li><strong>Locked-in syndrom:</strong> plné vědomí, ale kvadruplegie a anartrie (léze ventrálního pontu) — zachován vertikální pohyb očí a mrkání.</li>
      <li><strong>Smrt mozku:</strong> ireverzibilní zánik funkcí celého mozku včetně kmene.</li>
    </ul>
  `,
  quiz: [
    {
      question: "Který syndrom charakterizuje plně zachovalé vědomí při úplné kvadruplegii a neschopnosti mluvit (zachováno mrkání a vertikální pohled)?",
      type: "type-in",
      correct: ["locked-in", "locked-in syndrom", "locked in"],
      explanation: "Locked-in syndrom vzniká lézí ventrálního pontu (např. trombóza a. basilaris); retikulární formace (vědomí) zůstává neporušena."
    },
    {
      question: "Co jasně odlišuje vegetativní stav od hlubokého kómatu?",
      options: [
        "Plná schopnost plynulé řeči",
        "Přítomnost cyklu spánku a bdění",
        "Normální pohyb všech čtyř končetin",
        "Dokonalá orientace v čase a prostoru"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. Pacient ve vegetativním stavu nekomunikuje.",
        "Správně! Pacient otevírá oči a má zachovány kmenové reflexy i autonomní funkce, ale chybí vědomé prožívání.",
        "Nesprávně. Cílené volní pohyby chybí.",
        "Nesprávně. Pacient není orientovaný."
      ]
    },
    {
      question: "Která část mozku musí být poškozena nebo oboustranně odpojena, aby vzniklo kóma?",
      options: [
        "Ascendentní retikulární aktivační systém (ARAS)",
        "Pouze primární zraková kůra",
        "Jednostranná hemisféra mozečku",
        "Hlavové jádro lícního nervu"
      ],
      correct: 0,
      explanations: [
        "Správně! ARAS v kmeni a thalamu udržuje bdělost mozkové kůry.",
        "Nesprávně. Poškození zrakové kůry vede k slepotě, ne ke kómatu.",
        "Nesprávně. Mozečková léze nezpůsobuje sama o sobě kóma.",
        "Nesprávně. Jde o periferní motorické jádro."
      ]
    }
  ]
});

Object.assign(SPECIAL_2_DETAILS["spec-2-25"], {
  additionalInfo: `
    <h4>Ischemická cévní mozková příhoda (iCMP)</h4>
    <p>Kolem nevratně poškozeného <strong>jádra infarktu</strong> se nachází <strong>ischemická penumbra</strong> — hypoperfundovaná, ale dosud životaschopná tkáň, kterou lze zachránit rychlou reperfuzí (i.v. trombolýza do 4,5 h, mechanická trombektomie při uzávěru velké tepny).</p>
    <p>Hlavní příčiny: aterotrombóza (karotidy), <strong>kardioembolie</strong> (nejčastěji fibrilace síní!), lakunární infarkty (malé cévy u hypertenze).</p>
  `,
  ekgDemos: [
    {
      rhythmId: "afib",
      caption: "Fibrilace síní – hlavní zdroj kardioembolické CMP",
      badge: "Prevence CMP",
      note: "Stáza krve v oušku levé síně při AFib vytváří tromby, které embolizují do mozkových tepen. Indikace k antikoagulaci (CHA₂DS₂-VA).",
      heartRate: 112
    }
  ],
  quiz: [
    {
      question: "Jak se nazývá oblast kolem jádra mozkového infarktu, která je funkčně vyřazena, ale lze ji ještě zachránit rychlou reperfuzí?",
      type: "type-in",
      correct: ["penumbra", "ischemická penumbra"],
      explanation: "Záchrana penumbry je hlavním cílem moderní akutní léčby iCMP (trombolýza, mechanická trombektomie)."
    },
    {
      question: "Která arytmie je nejčastější příčinou kardioembolické ischemické CMP?",
      ekgConfig: { rhythmType: "afib", heartRate: 115, voltageScaling: 1.0, hasArtifacts: false },
      options: [
        "Sinusová bradykardie",
        "AV blokáda I. stupně",
        "Fibrilace síní",
        "Ojedinělá síňová extrasystola"
      ],
      correct: 2,
      explanations: [
        "Nesprávně. Sinusová bradykardie sama netvoří síňové tromby.",
        "Nesprávně. AV blok I. st. není zdrojem embolie.",
        "Správně! Neefektivní kontrakce síní vede ke stáze krve v oušku LS a vzniku trombů.",
        "Nesprávně. Izolované extrasystoly nezpůsobují kardioembolii."
      ]
    },
    {
      question: "Proč dochází v akutním stadiu ischemické CMP k uvolnění nadměrného množství glutamátu (excitotoxicita)?",
      options: [
        "Selhání ATP a iontových pump způsobí vstup Ca²⁺",
        "Stoupá hladina inzulínu v mozkomíšním moku",
        "Kyselina mléčná stimuluje růst nových axonů",
        "Hyperventilace rychle vypudí veškerý dusík"
      ],
      correct: 0,
      explanations: [
        "Správně! Energetický deficit vyvolá depolarizaci, masivní uvolnění glutamátu a toxický přísun vápníku aktivující apoptózu/nekrózu.",
        "Nesprávně. Nejde o mechanismus excitotoxicity.",
        "Nesprávně. Acidóza neurony spíše poškozuje.",
        "Nesprávně. Dusík není mediátorem ischemického poškození."
      ]
    }
  ]
});

Object.assign(SPECIAL_2_DETAILS["spec-2-26"], {
  additionalInfo: `
    <h4>Monro-Kellieho doktrína a Cushingova triáda</h4>
    <p>Lebka tvoří pevný prostor pro <strong>mozkovou tkáň, krev a likvor</strong>. Vzestup jedné složky (krvácení, edém, tumor, hydrocefalus) musí být kompenzován úbytkem jiných, jinak prudce stoupá <strong>ICP (&gt; 20 mmHg)</strong> a klesá mozkový perfuzní tlak (<strong>CPP = MAP − ICP</strong>).</p>
    <p><strong>Cushingova triáda</strong> (pozdní varovné znamení herniace): hypertenze, bradykardie a nepravidelné dýchání.</p>
  `,
  quiz: [
    {
      question: "Který vzorec vyjadřuje mozkový perfuzní tlak (CPP)?",
      options: [
        "CPP = ICP − MAP",
        "CPP = MAP − ICP",
        "CPP = MAP + ICP",
        "CPP = CVP − ICP"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. Přesný rozdíl je obráceně.",
        "Správně! Perfuzní tlak mozku je dán rozdílem středního arteriálního tlaku (MAP) a intrakraniálního tlaku (ICP).",
        "Nesprávně. Vyšší ICP perfuzi snižuje, nikoli nezvyšuje.",
        "Nesprávně. CVP není hlavním hnacím tlakem."
      ]
    },
    {
      question: "Které tři příznaky tvoří Cushingovu triádu při těžké intrakraniální hypertenzi?",
      options: [
        "Hypotenze, tachykardie a tiché ozvy",
        "Hypertenze, bradykardie a porucha dýchání",
        "Horečka, ikterus a bolest v podžebří",
        "Cyanóza, kašel a exspirační pískoty"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. To je Beckova triáda tamponády.",
        "Správně! Ischemie kmene vyvolá masivní sympatickou vazokonstrikci (hypertenzi), na kterou baroreceptory reagují bradykardií; útlak centra naruší dýchání.",
        "Nesprávně. To je Charcotova triáda cholangoitidy.",
        "Nesprávně. Jde o respirační příznaky."
      ]
    },
    {
      question: "Jak se jmenuje doktrína vyjadřující konstantní součet objemů mozku, krve a likvoru v pevné lebce?",
      type: "type-in",
      correct: ["Monro-Kellieho", "Monro-Kellie", "Monroova-Kellieho"],
      explanation: "Monro-Kellieho doktrína vysvětluje, proč i malé rozšíření expanzivního procesu rychle vyčerpá kompenzační rezervy a zvýší ICP."
    }
  ]
});

Object.assign(SPECIAL_2_DETAILS["spec-2-27"], {
  additionalInfo: `
    <h4>Důsledky chronického selhání jater (cirhózy)</h4>
    <ul>
      <li><strong>Snížená syntéza:</strong> hypoalbuminémie (otoky/ascites), koagulopatie (↑ INR).</li>
      <li><strong>Snížená detoxikace:</strong> vzestup <strong>amoniaku</strong> → jaterní encefalopatie (asterixis / flapping tremor).</li>
      <li><strong>Hepatorenální syndrom (HRS):</strong> funkční selhání ledvin při splanchnické vazodilataci a extrémní renální vazokonstrikci (ledviny jsou morfologicky zdravé!).</li>
    </ul>
  `,
  quiz: [
    {
      question: "Jaký je hlavní patofyziologický mechanismus hepatorenálního syndromu (HRS) u pokročilé cirhózy?",
      options: [
        "Akutní imunitní destrukce glomerulární membrány",
        "Splanchnická vazodilatace a renální vazokonstrikce",
        "Oboustranná obstrukce močovodů bilirubinem",
        "Přímé toxické poškození tubulů albuminem"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. Ledviny jsou u HRS histologicky téměř normální.",
        "Správně! Pokles efektivního arteriálního objemu aktivuje RAAS a sympatikus, což způsobí těžkou vazokonstrikci v ledvinách.",
        "Nesprávně. Nejde o postrenální obstrukci.",
        "Nesprávně. Albumin je při cirhóze nízký."
      ]
    },
    {
      question: "Jaká dusíkatá látka se hromadí v krvi při selhání močovinového cyklu v játrech a významně přispívá k jaterní encefalopatii?",
      type: "type-in",
      correct: ["amoniak", "NH3", "NH4+"],
      explanation: "Amoniak proniká do astrocytů v CNS, mění se na glutamin a způsobuje osmotický otok a poruchu neurotransmise."
    },
    {
      question: "Jaký nález na kůži u jaterní cirhózy souvisí s poruchou odbourávání estrogenů v játrech?",
      options: [
        "Pavoučkovité névy a palmární erytém",
        "Rozsáhlé petechie pouze na lýtkách",
        "Tmavé skvrny v podpaží (acanthosis)",
        "Typické motýlovité zarudnutí tváří"
      ],
      correct: 0,
      explanations: [
        "Správně! Relativní hyperestrogenismus u cirhózy vyvolává pavoučkovité névy, palmární erytém a gynekomastii.",
        "Nesprávně. Petechie svědčí hlavně pro trombocytopenii.",
        "Nesprávně. Acanthosis nigricans souvisí s inzulínovou rezistencí.",
        "Nesprávně. Motýlovitý exantém je znakem SLE."
      ]
    }
  ]
});

Object.assign(SPECIAL_2_DETAILS["spec-2-28"], {
  additionalInfo: `
    <h4>Chronická pankreatitida – exokrinní a endokrinní selhání</h4>
    <p>Opakovaný zánět vede k fibróze a ztrátě acinů (deficienci lipázy → <strong>steatorea</strong> a malabsorpce vitaminů <strong>A, D, E, K</strong>) i pozdní ztrátě ostrůvků (sekundární pankreatogenní diabetes typu 3c). Nejčastější příčinou je dlouhodobý abúzus <strong>alkoholu</strong>.</p>
  `,
  quiz: [
    {
      question: "Jak se označuje objemná, mastná, lesklá a obtížně splachovatelná stolice typická pro exokrinní insuficienci pankreatu?",
      type: "type-in",
      correct: ["steatorea"],
      explanation: "Steatorea vzniká při ztrátě více než 90 % sekrece pankreatické lipázy — tuky zůstávají nestrávené ve stolici."
    },
    {
      question: "Která skupina vitaminů je při chronické pankreatitidě se steatoreou nejvíce deficitní?",
      options: [
        "Vitaminy skupiny B",
        "Vitamin C a kyselina listová",
        "Vitaminy rozpustné v tucích (A, D, E, K)",
        "Výhradně vitamin B₁₂"
      ],
      correct: 2,
      explanations: [
        "Nesprávně. B vitaminy jsou rozpustné ve vodě.",
        "Nesprávně. Vitamin C nevyžaduje trávení tuků.",
        "Správně! Porucha štěpení a vstřebávání tuků brání resorpci liposolubilních vitaminů A, D, E a K.",
        "Nesprávně. Vitamin B₁₂ závisí hlavně na vnitřním faktoru žaludku."
      ]
    },
    {
      question: "Co je nejčastější příčinou chronické pankreatitidy v rozvinutých zemích?",
      options: [
        "Chronický nadměrný příjem alkoholu",
        "Krátkodobá virová gastroenteritida",
        "Nedostatek vitaminu K v potravě",
        "Akutní zánět močového měchýře"
      ],
      correct: 0,
      explanations: [
        "Správně! Alkohol způsobuje precipitaci proteinových zátek v drobných vývodech, zánět a progresivní fibrózu.",
        "Nesprávně. Virové infekce jsou vzácnou příčinou akutního, ne chronického zánětu.",
        "Nesprávně. Není příčinou pankreatitidy.",
        "Nesprávně. Nemá souvislost s pankreatem."
      ]
    }
  ]
});

Object.assign(SPECIAL_2_DETAILS["spec-2-29"], {
  additionalInfo: `
    <h4>Hypotyreóza – nejčastější příčina a projevy</h4>
    <p>Ve většině rozvinutých zemí je nejčastější příčinou primární hypotyreózy chronická autoimunitní <strong>Hashimotova tyreoiditida</strong> (anti-TPO, anti-TG). Typicky zpomaluje metabolismus: zimomřivost, únava, zácpa, přírůstek hmotnosti, suchá kůže, <strong>bradykardie</strong>, elevace cholesterolu a myxedém.</p>
  `,
  ekgDemos: [
    {
      rhythmId: "bradykardie",
      caption: "Sinusová bradykardie u hypotyreózy",
      badge: "Zpomalený metabolismus",
      note: "Nedostatek T3/T4 snižuje citlivost β-receptorů i frekvenci SA uzlu; často je přítomna i nízká voltáž QRS.",
      heartRate: 48
    }
  ],
  quiz: [
    {
      question: "Co je nejčastější příčinou primární hypotyreózy v oblastech s dostatkem jodu?",
      type: "type-in",
      correct: ["Hashimotova", "Hashimotova tyreoiditida", "Hashimoto"],
      explanation: "Hashimotova tyreoiditida je autoimunitní destrukce folikulů štítné žlázy (protilátky anti-TPO a anti-TG)."
    },
    {
      question: "Jaký srdeční rytmus a laboratorní změna lipidů typicky provázejí neléčenou hypotyreózu?",
      ekgConfig: { rhythmType: "bradykardie", heartRate: 48, voltageScaling: 0.8, hasArtifacts: false },
      options: [
        "Tachykardie a nízký cholesterol",
        "Bradykardie a hypercholesterolémie",
        "Flutter síní a hypoglykémie",
        "Komorová tachykardie a hypokalémie"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. Tachykardie a pokles cholesterolu provázejí hypertyreózu.",
        "Správně! Nedostatek hormonů štítné žlázy zpomaluje SA uzel a snižuje expresi LDL receptorů v játrech.",
        "Nesprávně. Nejde o typický nález hypotyreózy.",
        "Nesprávně. Neodpovídá hypotyreóze."
      ]
    },
    {
      question: "Jaké laboratorní hodnoty TSH a volného T4 (fT4) očekáváme u rozvinuté primární hypotyreózy?",
      options: [
        "Zvýšený TSH a snížený fT4",
        "Snížený TSH a zvýšený fT4",
        "Snížený TSH a snížený fT4",
        "Zvýšený TSH a zvýšený fT4"
      ],
      correct: 0,
      explanations: [
        "Správně! Ztráta zpětné vazby zvyšuje sekreci TSH z adenohypofýzy.",
        "Nesprávně. To je primární hypertyreóza.",
        "Nesprávně. To je centrální (sekundární) hypotyreóza.",
        "Nesprávně. To je vzácný TSH-om."
      ]
    }
  ]
});

Object.assign(SPECIAL_2_DETAILS["spec-2-30"], {
  additionalInfo: `
    <h4>Adenohypofýza vs. neurohypofýza</h4>
    <ul>
      <li><strong>Adenohypofýza:</strong> GH, ACTH, TSH, LH, FSH, prolaktin. Výpadek → panhypopituitarismus (např. poporodní nekróza – <strong>Sheehanův syndrom</strong>).</li>
      <li><strong>Neurohypofýza:</strong> uvolňuje <strong>ADH (vazopresin)</strong> a <strong>oxytocin</strong>. Deficit ADH → <strong>diabetes insipidus</strong> (polyurie, polydipsie, hypernatrémie). Nadbytek ADH → <strong>SIADH</strong> (dilutivní hyponatrémie).</li>
    </ul>
  `,
  quiz: [
    {
      question: "Který syndrom vzniká při nadměrném, neadekvátním uvolňování antidiuretického hormonu (ADH) a vede k dilutivní hyponatrémii?",
      type: "type-in",
      correct: ["SIADH"],
      explanation: "SIADH způsobuje retenci volné vody při normálním objemu tekutiny → nízká osmolalita séra, vysoká osmolalita moči."
    },
    {
      question: "Jaký je hlavní laboratorní obraz neléčeného centrálního diabetes insipidus (deficit ADH)?",
      options: [
        "Nízká osmolalita séra a tmavá moč",
        "Polyurie, zředěná moč a hypernatrémie",
        "Těžká glykosurie při hyperglykémii",
        "Oligurie a výrazná hyperkalémie"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. To odpovídá SIADH.",
        "Správně! Bez ADH nelze v sběrném kanálku vstřebávat vodu → vzniká velké množství hypotonické moči a dehydratace s ↑ Na⁺.",
        "Nesprávně. Diabetes insipidus nesouvisí s glukózou.",
        "Nesprávně. Typická je naopak polyurie."
      ]
    },
    {
      question: "Co způsobuje akromegalii u dospělých jedinců (po uzavření růstových štěrbin)?",
      options: [
        "Deficit TSH v dětství",
        "Nadbytek kortizolu z nadledvin",
        "Nadprodukce růstového hormonu (GH)",
        "Úplné vymizení oxytocinu"
      ],
      correct: 2,
      explanations: [
        "Nesprávně. Deficit TSH zpomaluje růst.",
        "Nesprávně. Nadbytek kortizolu působí Cushingův syndrom.",
        "Správně! Nejčastěji jde o adenom adenohypofýzy produkující GH → růst akrálních částí, orgánů a inzulínová rezistence přes IGF-1.",
        "Nesprávně. Oxytocin nezpůsobuje akromegalii."
      ]
    }
  ]
});

Object.assign(SPECIAL_2_DETAILS["spec-2-31"], {
  additionalInfo: `
    <h4>Patogeneze akutní pankreatitidy</h4>
    <p>Předčasná aktivace <strong>trypsinogenu na trypsin</strong> přímo v acinárních buňkách spouští <strong>autodigesci (samotrávení)</strong> pankreatu. Dvě nejčastější příčiny (~80 %): <strong>žlučové kameny (biliární)</strong> a <strong>alkohol</strong>. Závažné komplikace: nekrotizující pankreatitida, šok, ARDS, <strong>hypokalcémie</strong> (zmýdelnění vápníku s tuky).</p>
  `,
  quiz: [
    {
      question: "Které dvě příčiny dohromady vyvolávají přibližně 80 % všech případů akutní pankreatitidy?",
      options: [
        "Virová infekce a léková alergie",
        "Žlučové kameny a nadměrný alkohol",
        "Autoimunitní zánět a hyperkalémie",
        "Poranění břicha a deficit vitaminu D"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. Tyto příčiny jsou vzácné.",
        "Správně! Biliární obstrukce (Vaterská papila) a toxicita alkoholu jsou hlavními spouštěči předčasné aktivace enzymů.",
        "Nesprávně. Autoimunitní pankreatitida je vzácná.",
        "Nesprávně. Trauma způsobuje jen menší část případů."
      ]
    },
    {
      question: "Který enzym se při vzniku akutní pankreatitidy předčasně aktivuje uvnitř acinárních buněk a spouští autodigesci?",
      type: "type-in",
      correct: ["trypsin", "trypsinogen"],
      explanation: "Aktivovaný trypsin spouští kaskádu dalších pankreatických proteáz, fosfolipázy i elastázy, které ničí žlázu i okolní cévy."
    },
    {
      question: "Proč u těžké nekrotizující pankreatitidy často klesá hladina vápníku v séru (hypokalcémie)?",
      options: [
        "Vápník se váže na mastné kyseliny (zmýdelnění)",
        "Ledviny náhle ztrácejí veškerý vápník do moči",
        "Štítná žláza uvolňuje obrovské množství kalcitoninu",
        "Játra blokují vstřebávání vápníku ze žluči"
      ],
      correct: 0,
      explanations: [
        "Správně! Lipáza štěpí okolní tukovou tkáň a volné mastné kyseliny vyvazují Ca²⁺ do tukových nekróz (saponifikace).",
        "Nesprávně. To není hlavní příčinou hypokalcémie u pankreatitidy.",
        "Nesprávně. Kalcitonin zde nehraje hlavní roli.",
        "Nesprávně. Nejde o jaterní blokádu."
      ]
    }
  ]
});

Object.assign(SPECIAL_2_DETAILS["spec-2-32"], {
  additionalInfo: `
    <h4>Hypertyreóza – Graves-Basedowova choroba</h4>
    <p>Nejčastější příčinou je <strong>Graves-Basedowova nemoc</strong>: stimulační protilátky proti <strong>TSH receptoru (TRAK)</strong>. Další příčiny: toxický uzel / polynodózní struma, subakutní tyreoiditida. Srdeční důsledky: zvýšená exprese β-receptorů → <strong>sinusová tachykardie, fibrilace síní</strong> a riziko hyperkinetického srdečního selhání.</p>
  `,
  ekgDemos: [
    {
      rhythmId: "afib",
      caption: "Fibrilace síní u hypertyreózy",
      badge: "Klasická komplikace",
      note: "U každého pacienta s nově zjištěnou fibrilací síní se rutinně kontroluje TSH k vyloučení tyreotoxikózy.",
      heartRate: 132
    }
  ],
  quiz: [
    {
      question: "Jaký je imunopatologický mechanismus vzniku Graves-Basedowovy choroby?",
      options: [
        "T-lymfocyty ničí folikuly štítné žlázy",
        "Stimulační protilátky aktivují TSH receptor",
        "Ukládání amyloidu v cévách štítné žlázy",
        "Nedostatek jodu blokuje syntézu tyroxinu"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. To je mechanismus Hashimotovy tyreoiditidy (hypotyreózy).",
        "Správně! Protilátky TRAK napodobují účinek TSH a trvale stimulují štítnou žlázu i mimo zpětnou vazbu.",
        "Nesprávně. Amyloidóza způsobuje spíše hypotyreózu.",
        "Nesprávně. Deficit jodu nevede k Gravesově nemoci."
      ]
    },
    {
      question: "Kterou supraventrikulární arytmii vyvolává tyreotoxikóza nejčastěji (dvě slova)?",
      type: "type-in",
      correct: ["fibrilace síní", "fibrilaci síní", "AFib"],
      explanation: "Nadbytek T3/T4 zvyšuje citlivost myokardu na katecholaminy a zkracuje refrakterní periodu síní → vysoké riziko AFib."
    },
    {
      question: "Jaký profil TSH a volného T4 (fT4) nalézáme u primární hypertyreózy?",
      options: [
        "Nízký TSH a zvýšený fT4",
        "Vysoký TSH a snížený fT4",
        "Nízký TSH a snížený fT4",
        "Normální TSH a snížený fT4"
      ],
      correct: 0,
      explanations: [
        "Správně! Nadbytek T4/T3 zpětnovazebně silně tlumí produkci TSH v adenohypofýze.",
        "Nesprávně. To je primární hypotyreóza.",
        "Nesprávně. To je centrální hypotyreóza.",
        "Nesprávně. Neodpovídá hypertyreóze."
      ]
    }
  ]
});

Object.assign(SPECIAL_2_DETAILS["spec-2-33"], {
  additionalInfo: `
    <h4>Primární hyperparatyreóza</h4>
    <p>Nejčastěji solitární <strong>adenom příštítného tělíska</strong>. Nadbytek PTH zvyšuje resorpci kosti (osteoklasty), zpětné vstřebávání vápníku v ledvinách, vylučování fosfátů a tvorbu kalcitriolu → <strong>↑ Ca²⁺, ↓ P, ↑ PTH</strong>.</p>
    <p>Klinická mnemotechnika: <em>„stones, bones, groans, psychiatric overtones“</em> (urolitiáza, kostní bolest/fraktury, zácpa/vředy, deprese/zmatenost).</p>
  `,
  quiz: [
    {
      question: "Jaký typický biochemický nález v séru potvrzuje primární hyperparatyreózu?",
      options: [
        "Hypokalcémie, hyperfosfatémie a nízký PTH",
        "Hyperkalcémie, hypofosfatémie a vysoký PTH",
        "Hyperkalcémie a zcela potlačený PTH",
        "Hypokalcémie a výrazná hyperkalémie"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. To odpovídá hypoparatyreóze.",
        "Správně! Autonomní nadprodukce PTH zvyšuje vápník a snižuje fosfáty inhibicí jejich zpětné resorpce v proximálním tubulu.",
        "Nesprávně. Hyperkalcémie s potlačeným PTH svědčí spíše pro malignitu (PTHrP) nebo předávkování vitaminem D.",
        "Nesprávně. Neodpovídá poruše PTH."
      ]
    },
    {
      question: "Jaký je nejčastější anatomický podklad primární hyperparatyreózy?",
      type: "type-in",
      correct: ["adenom", "adenom příštítného tělíska"],
      explanation: "Přibližně 80–85 % případů primární hyperparatyreózy je způsobeno jediným benigním adenomem příštítného tělíska."
    },
    {
      question: "Jak ovlivňuje závažná hyperkalcémie délku intervalu QT na EKG?",
      options: [
        "Výrazně prodlužuje interval QT",
        "Zkracuje interval QT",
        "Způsobuje pilovité vlny F",
        "Zcela odstraňuje všechny vlny P"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. QT prodlužuje hypokalcémie, hypokalémie a hypomagnezémie.",
        "Správně! Vyšší hladina vápníku urychluje repolarizaci, což zkracuje úsek ST a interval QT.",
        "Nesprávně. Pilovité vlny jsou znakem flutteru síní.",
        "Nesprávně. Absence P vln je znakem fibrilace síní."
      ]
    }
  ]
});

Object.assign(SPECIAL_2_DETAILS["spec-2-34"], {
  additionalInfo: `
    <h4>Cushingův syndrom vs. Cushingova nemoc</h4>
    <ul>
      <li><strong>Cushingův syndrom:</strong> obecně jakýkoli chronický nadbytek glukokortikoidů (nejčastěji <strong>iatrogenní</strong> podávání kortikoidů!).</li>
      <li><strong>Cushingova nemoc:</strong> konkrétní ACTH-dependentní forma způsobená <strong>adenomem hypofýzy produkujícím ACTH</strong>.</li>
    </ul>
    <p>Projevy: centrální obezita, měsíčkovitý obličej, fialové strie, hypertenze, steroidní diabetes, osteoporóza, proximální myopatie a snadná tvorba modřin.</p>
  `,
  quiz: [
    {
      question: "Co je celkově nejčastější příčinou Cushingova syndromu v běžné klinické praxi?",
      options: [
        "Dlouhodobé podávání kortikoidů (iatrogenní)",
        "Ektoplazmatická sekrece ACTH plicním nádorem",
        "Oboustranný feochromocytom nadledvin",
        "Autoimunitní zánět celé kůry nadledvin"
      ],
      correct: 0,
      explanations: [
        "Správně! Exogenní léčba glukokortikoidy (např. u revmatických či plicních nemocí) je zdaleka nejčastější příčinou.",
        "Nesprávně. Ektopický ACTH je vzácnější endogenní příčina.",
        "Nesprávně. Feochromocytom produkuje katecholaminy, ne kortizol.",
        "Nesprávně. To způsobuje Addisonovu chorobu (deficit)."
      ]
    },
    {
      question: "Jaký hlavní příznak na kůži břicha vzniká při hyperkortizolismu v důsledku katabolismu kolagenu?",
      type: "type-in",
      correct: ["strie", "fialové strie", "lividní strie"],
      explanation: "Široké lividní (purpurové) strie vznikají ztenčením kůže a prosvítáním podkožních cév vlivem nadbytku kortizolu."
    },
    {
      question: "Co přesně označuje pojem „Cushingova nemoc“ na rozdíl od obecného Cushingova syndromu?",
      options: [
        "Adenom kůry nadledvin tvořící kortizol",
        "Adenom hypofýzy produkující ACTH",
        "Deficit aldosteronu s hyperkalémií",
        "Vrozenou absenci nadledvin u novorozence"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. To je ACTH-independentní forma Cushingova syndromu.",
        "Správně! Cushingova nemoc je vyhrazený název pro centrální (hypofyzární) nadprodukci ACTH.",
        "Nesprávně. To je deficit mineralokortikoidů.",
        "Nesprávně. To neodpovídá Cushingově nemoci."
      ]
    }
  ]
});

// --- WAVE 3C: SPECIAL_2 (spec-2-35 až spec-2-50) ---
Object.assign(SPECIAL_2_DETAILS["spec-2-35"], {
  additionalInfo: `
    <h4>Primární hyperaldosteronismus (Connův syndrom)</h4>
    <p>Nejčastěji bilaterální hyperplazie nebo jednostranný adenom zona glomerulosa kůry nadledvin. <strong>Laboratorní obraz:</strong> ↑ aldosteron, <strong>↓ (potlačený) renin</strong> → vysoký poměr ARR, <strong>hypokalémie + metabolická alkalóza</strong> a rezistentní hypertenze.</p>
  `,
  ekgDemos: [
    {
      rhythmId: "hypokalemia",
      caption: "Hypokalémie u Connova syndromu",
      badge: "Oploštění T + vlna U",
      note: "Ztráty K⁺ v distálním nefronu působí svalovou slabost a charakteristické změny na EKG se zvýšeným rizikem arytmií.",
      heartRate: 78
    }
  ],
  quiz: [
    {
      question: "Jaký je typický vztah aldosteronu a reninu u primárního hyperaldosteronismu (Connova syndromu)?",
      options: [
        "Nízký aldosteron a vysoký renin",
        "Vysoký aldosteron a potlačený renin",
        "Vysoký aldosteron a vysoký renin",
        "Nízký aldosteron a nízký renin"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. To odpovídá spíše Addisonově chorobě.",
        "Správně! Autonomní nadprodukce aldosteronu zadržuje Na⁺ a vodu, což zpětnovazebně silně tlumí sekreci reninu.",
        "Nesprávně. Vysoký renin i aldosteron provázejí sekundární hyperaldosteronismus (např. stenózu a. renalis, cirhózu).",
        "Nesprávně. To neodpovídá Connovu syndromu."
      ]
    },
    {
      question: "Která změna acidobazické rovnováhy typicky provází nadbytek aldosteronu?",
      type: "type-in",
      correct: ["metabolická alkalóza", "alkalóza"],
      explanation: "Aldosteron stimuluje sekreci H⁺ a K⁺ v interkalárních buňkách sběrného kanálku, čímž vzniká metabolická alkalóza a hypokalémie."
    },
    {
      question: "Jaká změna na EKG může upozornit na závažnou hypokalémii u Connova syndromu?",
      ekgConfig: { rhythmType: "hypokalemia", heartRate: 76, voltageScaling: 1.0, hasArtifacts: false },
      options: [
        "Oploštěná vlna T a výrazná vlna U",
        "Vysoké symetrické špičaté vlny T",
        "Výrazné zkrácení intervalu QT",
        "Konvexní elevace ST ve V1–V4"
      ],
      correct: 0,
      explanations: [
        "Správně! Hypokalémie zpomaluje repolarizaci a vyvolává oploštění/inverzi T vln s prominentní vlnou U.",
        "Nesprávně. Špičaté vlny T značí hyperkalémii.",
        "Nesprávně. Zkrácení QT je znakem hyperkalcémie.",
        "Nesprávně. Elevace ST odpovídají STEMI."
      ]
    }
  ]
});

Object.assign(SPECIAL_2_DETAILS["spec-2-36"], {
  additionalInfo: `
    <h4>Dělení ileu (střevní neprůchodnosti)</h4>
    <ul>
      <li><strong>Mechanický (obstrukční / strangulační):</strong> srůsty (nejčastější v tenkém střevě), nádor (nejčastější v tlustém střevě), kýla, volvulus. U <strong>strangulace</strong> je přerušeno i cévní zásobení → rychlá ischemie a nekróza!</li>
      <li><strong>Funkční (paralytický / spastický):</strong> zástava peristaltiky bez překážky (po operaci, peritonitida, hypokalémie, ischemie).</li>
    </ul>
  `,
  quiz: [
    {
      question: "Co je celkově nejčastější příčinou mechanického ileu tenkého střeva u dospělých?",
      options: [
        "Pooperační srůsty (adheze)",
        "Vrozená atrézie duodena",
        "Akutní hemoroidální krvácení",
        "Izolovaná celiakie"
      ],
      correct: 0,
      explanations: [
        "Správně! Intraabdominální adheze po předchozích operacích tvoří většinu mechanických uzávěrů tenkého střeva.",
        "Nesprávně. Vrozená atrézie se projeví hned po porodu.",
        "Nesprávně. Hemoroidy nezpůsobují ileus tenkého střeva.",
        "Nesprávně. Celiakie způsobuje malabsorpci, nikoli mechanický ileus."
      ]
    },
    {
      question: "Jak se označuje nebezpečný typ mechanického ileu, při kterém je kromě průsvitu střeva uzavřeno i cévní zásobení mezenteria?",
      type: "type-in",
      correct: ["strangulační", "strangulační ileus", "strangulace"],
      explanation: "Strangulační ileus rychle vede k žilní stáze, ischemii, nekróze a perforaci střevní stěny — vyžaduje urgentní chirurgický zásah."
    },
    {
      question: "Který poslechový nález na břiše je charakteristický pro rozvinutý paralytický ileus?",
      options: [
        "Bouřlivá kovově zvučná peristaltika",
        "Úplné mrtvé ticho bez šelestů",
        "Hlasitý systolický šelest nad aortou",
        "Pravidelný pískot při každém nádechu"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. Kovově zvučná („šplíchavá“) peristaltika je typická pro časný mechanický ileus.",
        "Správně! U paralytického ileu ustává koordinovaná svalová aktivita střeva, proto je břicho tiché.",
        "Nesprávně. Nejde o znak paralytického ileu.",
        "Nesprávně. Jde o respirační fenomen."
      ]
    }
  ]
});

Object.assign(SPECIAL_2_DETAILS["spec-2-37"], {
  additionalInfo: `
    <h4>MEN syndromy a Zollinger-Ellisonův syndrom</h4>
    <ul>
      <li><strong>MEN 1 (3× P):</strong> <em>Parathyroid</em> (hyperparatyreóza), <em>Pituitary</em> (adenom hypofýzy), <em>Pancreas</em> (gastrinom/inzulinom).</li>
      <li><strong>MEN 2A:</strong> medulární karcinom štítné žlázy (MTC), <strong>feochromocytom</strong>, hyperparatyreóza (mutace <strong>RET</strong>).</li>
      <li><strong>Zollinger-Ellisonův syndrom:</strong> nádor produkující <strong>gastrin (gastrinom)</strong> → masivní sekrece HCl, mnohočetné refrakterní vředy a průjmy.</li>
    </ul>
  `,
  quiz: [
    {
      question: "Která klasická triáda příznaků doprovází záchvat u pacienta s feochromocytomem?",
      options: [
        "Bolest hlavy, palpitace a pocení",
        "Horečka, ikterus a bolest v podžebří",
        "Otoky, hypotenze a oligurie",
        "Zácpa, zimomřivost a bradykardie"
      ],
      correct: 0,
      explanations: [
        "Správně! Náhlé vyplavení katecholaminů vyvolává paroxysmální hypertenzi s bolestí hlavy, bušením srdce a profuzním pocením.",
        "Nesprávně. To je Charcotova triáda cholangoitidy.",
        "Nesprávně. Neodpovídá feochromocytomu.",
        "Nesprávně. To odpovídá hypotyreóze."
      ]
    },
    {
      question: "Nadprodukce kterého hormonu způsobuje mnohočetné refrakterní žaludeční a duodenální vředy u Zollinger-Ellisonova syndromu?",
      type: "type-in",
      correct: ["gastrin", "gastrinu"],
      explanation: "Gastrinom (neuroendokrinní nádor pankreatu nebo duodena) autonomně sekretuje gastrin a vede k extrémní hypersekreci HCl."
    },
    {
      question: "Proč je při předoperační přípravě feochromocytomu nezbytné nasadit nejprve α-blokátor a až poté β-blokátor?",
      options: [
        "Samotný β-blokátor vede k neoponované α-vazokonstrikci",
        "α-blokátor zabraňuje okamžitému vzniku diabetu",
        "β-blokátory zcela blokují syntézu adrenalinu v dřeni",
        "Současné podání obou léků vyvolává teoretickou anafylaxi"
      ],
      correct: 0,
      explanations: [
        "Správně! Zablokování vazodilatačních β₂-receptorů bez předchozí α-blokády by vyvolalo extrémní hypertenzní krizi z neoponované α₁-vazokonstrikce.",
        "Nesprávně. Není to důvod pořadí léčby.",
        "Nesprávně. Syntézu blokují jiné látky (metyrosin).",
        "Nesprávně. Nejde o anafylaxi."
      ]
    }
  ]
});

Object.assign(SPECIAL_2_DETAILS["spec-2-38"], {
  additionalInfo: `
    <h4>Patofyziologie epileptického záchvatu</h4>
    <p>Záchvat vzniká v důsledku <strong>náhlé, nadměrné a synchronizované elektrické aktivity</strong> neuronální sítě — nerovnováha mezi zvýšenou excitací (<strong>glutamát</strong>, Na⁺/Ca²⁺ kanály) a oslabenou inhibicí (<strong>GABA</strong>, Cl⁻ kanály). Rozlišujeme záchvaty <strong>fokální</strong> (jedna hemisféra) a <strong>generalizované</strong> (současně obě hemisféry).</p>
  `,
  quiz: [
    {
      question: "Jaká nerovnováha neurotransmiterů stojí v základě vzniku epileptického výboje?",
      options: [
        "Převaha glutamátu nad tlumivou GABA",
        "Úplná absence sodíku v mozkomíšním moku",
        "Nadbytek serotoninu při nedostatku kyslíku",
        "Zánik všech acetylcholinových receptorů"
      ],
      correct: 0,
      explanations: [
        "Správně! Nadbytek excitačního glutamátu a oslabení inhibiční GABA vyvolávají paroxysmální depolarizační posuny.",
        "Nesprávně. Nízký sodík sice může záchvat vyvolat, ale nejde o základní neurotransmiterovou rovnováhu.",
        "Nesprávně. Neodpovídá základnímu mechanismu epilepsie.",
        "Nesprávně. To není příčinou epileptických výbojů."
      ]
    },
    {
      question: "Jak se označuje život ohrožující stav trvajícího epileptického záchvatu (nad 5 minut) nebo opakovaných záchvatů bez nabytí vědomí (dvě slova)?",
      type: "type-in",
      correct: ["status epilepticus"],
      explanation: "Status epilepticus vyžaduje okamžité přerušení benzodiazepiny i.v., protože rychle vede k excitotoxickému poškození mozku, acidóze a rhabdomyolýze."
    },
    {
      question: "Které funkční vyšetření je zásadní pro zachycení epileptiformní aktivity mozkové kůry?",
      options: [
        "Elektroencefalografie (EEG)",
        "Transtorakální echokardiografie",
        "Elektromyografie periferních nervů",
        "Denzitometrie bederní páteře"
      ],
      correct: 0,
      explanations: [
        "Správně! EEG zachycuje hroty, ostré vlny a komplexy hrot–vlna typické pro epileptické sítě.",
        "Nesprávně. Echo vyšetřuje srdce.",
        "Nesprávně. EMG vyšetřuje svaly a periferní nervy.",
        "Nesprávně. DXA měří hustotu kostí."
      ]
    }
  ]
});

Object.assign(SPECIAL_2_DETAILS["spec-2-39"], {
  additionalInfo: `
    <h4>Tři hlavní typy edému mozku</h4>
    <ul>
      <li><strong>Cytotoxický (intracelulární):</strong> selhání Na⁺/K⁺-ATPázy (<strong>ischemie, hypoxie</strong>) → voda vstupuje dovnitř buněk (glií/neuronů). Hematoencefalická bariéra je zpočátku zachována.</li>
      <li><strong>Vazogenní (extracelulární):</strong> porucha hematoencefalické bariéry (<strong>nádor, absces, trauma, zánět</strong>) → únik plazmy a proteinů do bílé hmoty.</li>
      <li><strong>Intersticiální (periventrikulární):</strong> přetlak likvoru u obstrukčního <strong>hydrocefalu</strong>.</li>
    </ul>
  `,
  quiz: [
    {
      question: "Který typ edému mozku dominuje v prvních hodinách po akutní ischemické CMP v důsledku selhání Na⁺/K⁺-ATPázy?",
      options: [
        "Cytotoxický edém",
        "Vazogenní edém",
        "Intersticiální edém",
        "Lymfatický edém"
      ],
      correct: 0,
      explanations: [
        "Správně! Deficit ATP zastaví iontové pumpy → Na⁺ a voda se hromadí přímo uvnitř neuronů a astrocytů.",
        "Nesprávně. Vazogenní edém je typický pro tumory a abscesy (porucha BBB).",
        "Nesprávně. Intersticiální edém provází obstrukční hydrocefalus.",
        "Nesprávně. Nejde o hlavní typ mozkového edému."
      ]
    },
    {
      question: "Jaký typ mozkového edému je nejtypičtější pro mozkový nádor nebo absces s poruchou hematoencefalické bariéry?",
      type: "type-in",
      correct: ["vazogenní", "vazogenní edém"],
      explanation: "Porušená hematoencefalická bariéra propouští plazmatické proteiny a vodu do extracelulárního prostoru; dobře reaguje na kortikoidy."
    },
    {
      question: "Které osmoticky aktivní diuretikum se akutně používá k rychlému snížení intrakraniálního tlaku při edému mozku?",
      options: [
        "Manitol",
        "Inzulín",
        "Metformin",
        "Warfarin"
      ],
      correct: 0,
      explanations: [
        "Správně! Manitol (nebo hypertonický NaCl) vytváří osmotický gradient a přesouvá vodu z mozkového intersticia zpět do cév.",
        "Nesprávně. Inzulín snižuje glykémii.",
        "Nesprávně. Metformin je perorální antidiabetikum.",
        "Nesprávně. Warfarin je antikoagulans."
      ]
    }
  ]
});

Object.assign(SPECIAL_2_DETAILS["spec-2-40"], {
  additionalInfo: `
    <h4>Diabetes mellitus 1. typu vs. 2. typu</h4>
    <ul>
      <li><strong>DM 1. typu:</strong> autoimunitní destrukce β-buněk pankreatu (protilátky anti-GAD, anti-IA2, anti-ZnT8) → <strong>absolutní deficit inzulínu</strong>, riziko ketoacidózy (DKA), nízký C-peptid.</li>
      <li><strong>DM 2. typu:</strong> kombinace <strong>inzulínové rezistence</strong> (játra, sval, tuk) a postupného vyčerpávání sekrece β-buněk; silná vazba na obezitu a metabolický syndrom.</li>
    </ul>
  `,
  quiz: [
    {
      question: "Který laboratorní parametr nejlépe odráží vlastní endogenní sekreci inzulínu z β-buněk pankreatu?",
      type: "type-in",
      correct: ["C-peptid", "C peptid"],
      explanation: "C-peptid se štěpí z proinzulínu v ekvimolárním množství s inzulínem, ale není ovlivněn podaným exogenním inzulínem."
    },
    {
      question: "Co je primární patofyziologickou příčinou rozvoje diabetu mellitu 1. typu?",
      options: [
        "Těžká periferní rezistence svalů na glukagon",
        "Autoimunitní destrukce β-buněk Langerhansových ostrůvků",
        "Chronická nadprodukce somatostatinu v žaludku",
        "Zvýšená citlivost tukové tkáně k inzulínu"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. Nejde o hlavní mechanismus DM1.",
        "Správně! T-buněčně zprostředkovaná autoimunita (anti-GAD, anti-IA2) vede k absolutnímu nedostatku inzulínu.",
        "Nesprávně. Somatostatin ze žaludku neničí β-buňky.",
        "Nesprávně. Tuková tkáň je při DM2 spíše rezistentní."
      ]
    },
    {
      question: "Která hodnota glykovaného hemoglobinu (HbA₁c) v jednotkách IFCC odpovídá diagnostickému prahu pro diabetes mellitus?",
      options: [
        "≥ 28 mmol/mol",
        "≥ 38 mmol/mol",
        "≥ 48 mmol/mol",
        "≥ 88 mmol/mol"
      ],
      correct: 2,
      explanations: [
        "Nesprávně. 28 mmol/mol je hluboko v normě.",
        "Nesprávně. 38 mmol/mol je normální hodnota (prediabetes je 39–47 mmol/mol).",
        "Správně! Hranice diabetu je HbA₁c ≥ 48 mmol/mol (6,5 % podle DCCT).",
        "Nesprávně. 88 mmol/mol už svědčí pro velmi špatnou kompenzaci."
      ]
    }
  ]
});

Object.assign(SPECIAL_2_DETAILS["spec-2-41"], {
  additionalInfo: `
    <h4>DKA (ketoacidóza) vs. HHS (hyperosmolární syndrom)</h4>
    <ul>
      <li><strong>DKA (častěji DM1):</strong> absolutní deficit inzulínu → lipolýza a ketogeneze → <strong>metabolická acidóza se zvýšeným anion gapem</strong> (pH &lt; 7,3), Kussmaulovo dýchání, acetonový zápach.</li>
      <li><strong>HHS (častěji starší DM2):</strong> minimální zbytkový inzulín brání ketóze, ale nebrání extrémní <strong>hyperglykémii (&gt; 33 mmol/l)</strong> a těžké dehydrataci / hyperosmolalitě (&gt; 320 mOsm/kg).</li>
    </ul>
  `,
  ekgDemos: [
    {
      rhythmId: "hyperkalemia",
      caption: "Pseudohyperkalémie/shift K⁺ při DKA",
      badge: "Pozor na léčbu inzulínem!",
      note: "Acidóza a nedostatek inzulínu přesouvají K⁺ ven z buněk (sérum bývá vysoké), i když je celkový tělesný K⁺ snížený. Inzulín K⁺ rychle vrátí do buněk!",
      heartRate: 106
    }
  ],
  quiz: [
    {
      question: "Proč při léčbě diabetické ketoacidózy (DKA) inzulínem hrozí nebezpečná hypokalémie, přestože vstupní hladina K⁺ v séru může být zvýšená?",
      ekgConfig: { rhythmType: "hyperkalemia", heartRate: 108, voltageScaling: 1.0, hasArtifacts: false },
      options: [
        "Inzulín a úprava acidózy ženou K⁺ zpět do buněk",
        "Inzulín přímo rozkládá draslík v krevní plazmě",
        "Kyslík z infuzí sráží draslík v ledvinách",
        "Ketolátky se mění na čistý chlorid sodný"
      ],
      correct: 0,
      explanations: [
        "Správně! Celková zásoba K⁺ v těle je kvůli osmotické diuréze vyčerpaná; jakmile inzulín přesune K⁺ intracelulárně, sérová hladina prudce klesá.",
        "Nesprávně. Chemický prvek nelze rozložit.",
        "Nesprávně. Neexistuje takový mechanismus.",
        "Nesprávně. To je nesmyslný děj."
      ]
    },
    {
      question: "Jak se nazývá hluboké, pravidelné a usilovné dýchání kompenzující metabolickou acidózu u diabetické ketoacidózy?",
      type: "type-in",
      correct: ["Kussmaulovo", "Kussmaulovo dýchání", "Kussmaul"],
      explanation: "Kussmaulovo dýchání snižuje PaCO₂ vydechováním oxidu uhličitého a snaží se tak zmírnit pokles pH krve."
    },
    {
      question: "Který rys nejlépe odlišuje hyperosmolární hyperglykemický syndrom (HHS) od DKA?",
      options: [
        "Přítomnost masivního množství ketolátek v krvi",
        "Extrémní hyperglykémie bez významné ketoacidózy",
        "Nízká osmolalita séra pod 260 mOsm/kg",
        "Výhradní výskyt u malých dětí s DM1"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. Těžká ketoacidóza je znakem DKA.",
        "Správně! Malé množství zbytkového inzulínu u HHS stačí potlačit ketogenezi, ale nezabrání extrémní glykémii a osmotické dehydrataci.",
        "Nesprávně. Osmolalita je u HHS výrazně zvýšená (> 320 mOsm/kg).",
        "Nesprávně. HHS typicky postihuje starší pacienty s DM2."
      ]
    }
  ]
});

Object.assign(SPECIAL_2_DETAILS["spec-2-42"], {
  additionalInfo: `
    <h4>Roztroušená skleróza (RS) – klíčové znaky</h4>
    <p>Autoimunitní <strong>demyelinizace výhradně v CNS</strong> (oligodendrocyty), diseminovaná v <strong>čase i prostoru</strong>. Typické projevy: retrobulbární optická neuritida (bolest oka + porucha barevného vidění), citlivostní poruchy, slabost, ataxie. V likvoru nacházíme <strong>oligoklonální pásy IgG</strong> (intratékální syntéza).</p>
  `,
  quiz: [
    {
      question: "Který nález v mozkomíšním moku je nejtypičtější pro roztroušenou sklerózu (RS)?",
      options: [
        "Tisíce neutrofilů a velmi nízká glukóza",
        "Oligoklonální pásy IgG při intratékální syntéze",
        "Vysoké množství krevního bilirubinu",
        "Přítomnost gramnegativních diplokoků"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. To je obraz hnisavé bakteriální meningitidy.",
        "Správně! Izoelektrická fokusace odhaluje oligoklonální pásy IgG přítomné v likvoru, nikoli v séru.",
        "Nesprávně. Xantochromie/bilirubin značí proběhlé subarachnoidální krvácení.",
        "Nesprávně. To odpovídá meningokokové meningitidě."
      ]
    },
    {
      question: "Které gliové buňky tvoří myelin v centrálním nervovém systému a jsou cílem autoimunitního útoku u RS?",
      type: "type-in",
      correct: ["oligodendrocyty", "oligodendrocyt"],
      explanation: "Na rozdíl od periferního nervstva (Schwannovy buňky) zajišťují myelinizaci v CNS oligodendrocyty."
    },
    {
      question: "Proč se při zvýšení tělesné teploty (horká koupel, horečka) u pacientů s RS dočasně zhoršují příznaky (Uhthoffův fenomén)?",
      options: [
        "Teplo zhoršuje vedení vzruchu demyelinizovaným axonem",
        "Zvýšená teplota vyvolává akutní krvácení do mozku",
        "Dochází k okamžitému zničení mozkových tepen",
        "Horko spouští úplnou zástavu tvorby likvoru"
      ],
      correct: 0,
      explanations: [
        "Správně! Vyšší teplota zkracuje otevření sodíkových kanálů a zvyšuje riziko bloku vedení v poškozených axonech.",
        "Nesprávně. Nedochází ke krvácení.",
        "Nesprávně. Nejde o vaskulární destrukci.",
        "Nesprávně. Tvorba likvoru tímto způsobem nekončí."
      ]
    }
  ]
});

Object.assign(SPECIAL_2_DETAILS["spec-2-43"], {
  additionalInfo: `
    <h4>CMP vs. TIA</h4>
    <ul>
      <li><strong>Tranzitorní ischemická ataka (TIA):</strong> přechodný neurologický deficit z fokální ischemie bez průkazu akutního infarktu na zobrazování (obvykle odezní do 1 hodiny). Je to <strong>urgentní varování</strong> před velkou CMP!</li>
      <li><strong>Zásadní první krok v diagnostice akutní CMP:</strong> nekontrastní <strong>CT mozku</strong> k vyloučení krvácení před podáním trombolýzy.</li>
    </ul>
  `,
  quiz: [
    {
      question: "Co je nezbytným prvním zobrazovacím vyšetřením u pacienta s podezřením na akutní cévní mozkovou příhodu?",
      options: [
        "Nekontrastní CT mozku (vyloučení krvácení)",
        "RTG lebky ve dvou projekcích",
        "Ultrazvuk břišních orgánů",
        "Koronarografie na katetrizačním sále"
      ],
      correct: 0,
      explanations: [
        "Správně! Klinicky nelze spolehlivě odlišit ischemii od krvácení; CT okamžitě vyloučí hemoragii před podáním trombolýzy.",
        "Nesprávně. RTG lebky neukáže parenchym ani krvácení.",
        "Nesprávně. Není to první krok při CMP.",
        "Nesprávně. Koronarografie hodnotí srdeční tepny."
      ]
    },
    {
      question: "Jaká třípísmenná zkratka označuje přechodný neurologický deficit z mozkové ischemie bez trvalého infarktu tkáně?",
      type: "type-in",
      correct: ["TIA"],
      explanation: "TIA (tranzitorní ischemická ataka) vyžaduje stejně urgentní vyšetření příčiny (karotidy, AFib) jako dokonaná CMP."
    },
    {
      question: "Jaký je hlavní podíl ischemických oproti hemoragickým CMP v dospělé populaci?",
      options: [
        "Přibližně 80–85 % je ischemických",
        "Přibližně 90 % je hemoragických",
        "Přesně polovina na polovinu",
        "Ischemické tvoří méně než 10 %"
      ],
      correct: 0,
      explanations: [
        "Správně! Většina CMP (~80–85 %) je ischemických, zbývajících ~15–20 % tvoří krvácení (ICH a SAK).",
        "Nesprávně. Hemoragické tvoří menší část.",
        "Nesprávně. Nejsou rozděleny rovným dílem.",
        "Nesprávně. Ischemické výrazně převažují."
      ]
    }
  ]
});

Object.assign(SPECIAL_2_DETAILS["spec-2-44"], {
  additionalInfo: `
    <h4>Centrální vs. Periferní paréza (horní vs. dolní motoneuron)</h4>
    <ul>
      <li><strong>Centrální (horní motoneuron):</strong> hypertonie (<strong>spasticita</strong>), <strong>hyperreflexie</strong>, přítomné pyramidové jevy (<strong>Babinski +</strong>), bez fascikulací a časných atrofií.</li>
      <li><strong>Periferní (dolní motoneuron):</strong> hypotonie (<strong>chabá paréza</strong>), <strong>hypo-/areflexie</strong>, časné výrazné <strong>atrofie</strong> a <strong>fascikulace</strong>, Babinski negativní.</li>
    </ul>
  `,
  quiz: [
    {
      question: "Který soubor nálezů jednoznačně svědčí pro lézi dolního (periferního) motoneuronu?",
      options: [
        "Spasticita, hyperreflexie a Babinski pozitivní",
        "Chabá paréza, areflexie, atrofie a fascikulace",
        "Rigidita typu ozubeného kola a klidový třes",
        "Intenční třes a výrazná ataxie při chůzi"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. To je obraz centrální léze (horního motoneuronu).",
        "Správně! Ztráta přímé inervace svalu ruší míšní reflexy, snižuje tonus a způsobuje denervační atrofii s fascikulacemi.",
        "Nesprávně. To odpovídá parkinsonskému syndromu.",
        "Nesprávně. To je mozečkový syndrom."
      ]
    },
    {
      question: "Jak se jmenuje nejznámější patologický pyramidový reflex na plosce nohy svědčící pro centrální parézu (extenze palce)?",
      type: "type-in",
      correct: ["Babinski", "Babinského", "Babinského příznak"],
      explanation: "Pozitivní Babinského reflex (dorzální flexe palce a roztažení prstů) je znakem poškození kortikospinální dráhy."
    },
    {
      question: "Proč u centrální (supranukleární) parézy nevznikají časné výrazné svalové atrofie?",
      options: [
        "Sval zůstává troficky řízen intaktním dolním motoneuronem",
        "Centrální nervový systém produkuje dvojnásobek inzulínu",
        "Poškození kůry zvyšuje přívod krve do všech svalů",
        "Spastické svaly ztrácejí veškerá nervová zakončení"
      ],
      correct: 0,
      explanations: [
        "Správně! Intaktní alfa-motoneuron v předním rohu míšním udržuje základní trofiku svalu (časem vzniká jen lehká atrofie z nečinnosti).",
        "Nesprávně. Nejde o hormonální efekt.",
        "Nesprávně. Není příčinou zachované svalové hmoty.",
        "Nesprávně. Nervová zakončení zůstávají zachována."
      ]
    }
  ]
});

Object.assign(SPECIAL_2_DETAILS["spec-2-45"], {
  additionalInfo: `
    <h4>Sympatikus vs. Parasympatikus – rychlý přehled</h4>
    <p><strong>Sympatikus (fight or flight):</strong> mydriáza, tachykardie, bronchodilatace, útlum peristaltiky, glykogenolýza. <strong>Parasympatikus (rest and digest):</strong> mióza, bradykardie, bronchokonstrikce, zvýšená peristaltika a sekrece žláz.</p>
    <p><strong>Hornerův syndrom</strong> (léze krčního sympatiku): <em>ptóza, mióza, enoftalmus/anhidróza</em>.</p>
  `,
  quiz: [
    {
      question: "Která klasická trojice očních příznaků charakterizuje Hornerův syndrom při lézi sympatiku?",
      options: [
        "Mydriáza, exoftalmus a tachykardie",
        "Ptóza, mióza a anhidróza obličeje",
        "Diplopie, strabismus a fotofobie",
        "Nystagmus, katarakta a blefarospasmus"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. To spíše odpovídá hypertyreóze nebo aktivaci sympatiku.",
        "Správně! Výpadek sympatické inervace způsobí pokles víčka (ptózu), zúžení zornice (miózu) a poruchu pocení stejnostranné poloviny obličeje.",
        "Nesprávně. Neodpovídá Hornerovu syndromu.",
        "Nesprávně. Neodpovídá Hornerovu syndromu."
      ]
    },
    {
      question: "Který hlavní mediátor uvolňují postgangliová vlákna parasympatiku na cílových orgánech?",
      type: "type-in",
      correct: ["acetylcholin", "ACh"],
      explanation: "Acetylcholin působí přes muskarinové receptory (M) a vyvolává např. bradykardii, bronchokonstrikci a zvýšenou motilitu GIT."
    },
    {
      question: "Co je nejčastějším důsledkem těžké diabetické autonomní neuropatie v kardiovaskulárním systému?",
      options: [
        "Klidová tachykardie a ortostatická hypotenze",
        "Izolovaná plicní hypertenze bez příčiny",
        "Náhlý vznik arteriálního aneurysmatu",
        "Výrazný vzestup ejekční frakce nad 85 %"
      ],
      correct: 0,
      explanations: [
        "Správně! Časná ztráta vagové kontroly zvyšuje klidový tep a porucha sympatické vazokonstrikce vyvolává ortostatickou hypotenzi.",
        "Nesprávně. Není typickým důsledkem neuropatie.",
        "Nesprávně. Aneurysma nesouvisí s autonomní neuropatií.",
        "Nesprávně. EF není takto ovlivněna."
      ]
    }
  ]
});

Object.assign(SPECIAL_2_DETAILS["spec-2-46"], {
  additionalInfo: `
    <h4>Osteoartróza – degenerativní kloubní onemocnění</h4>
    <p>Nerovnováha mezi mechanickou zátěží a regenerací kloubní chrupavky → degradace proteoglykanů a kolagenu II → <strong>zúžení kloubní štěrbiny</strong>, <strong>subchondrální skleróza</strong>, kostní cysty a <strong>osteofyty</strong>. Na rozdíl od revmatoidní artritidy je ranní ztuhlost krátká (&lt; 30 min) a bolest je <strong>námahová</strong> (v klidu ustupuje).</p>
  `,
  quiz: [
    {
      question: "Který soubor RTG znaků je klasicky přítomen u pokročilé osteoartrózy?",
      options: [
        "Symetrické eroze a periartikulární osteoporóza",
        "Zúžení štěrbiny, skleróza, cysty a osteofyty",
        "Úplná kalcifikace celé dlouhé kosti",
        "Náhlá resorpce všech obratlových těl"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. Eroze a periartikulární osteoporóza patří k revmatoidní artritidě.",
        "Správně! Klasická čtveřice degenerativních změn odráží úbytek chrupavky a přestavbu okolní kosti.",
        "Nesprávně. Není znakem artrózy.",
        "Nesprávně. Neodpovídá osteoartróze."
      ]
    },
    {
      question: "Jak se nazývají okrajové kostní výrůstky vznikající v důsledku přestavby kloubu u osteoartrózy?",
      type: "type-in",
      correct: ["osteofyty", "osteofyt"],
      explanation: "Osteofyty zvětšují zatíženou plochu kloubu, ale zároveň omezují jeho hybnost a mohou dráždit okolní měkké tkáně."
    },
    {
      question: "Jaká charakteristika bolesti a ranní ztuhlosti pomáhá odlišit artrózu od zánětlivé revmatoidní artritidy?",
      options: [
        "Ranní ztuhlost do 30 min a zátěžová bolest",
        "Ranní ztuhlost nad 2 hodiny a noční bolest",
        "Vysoká horečka se symetrickým otokem prstů",
        "Výrazné zlepšení bolesti při běhu"
      ],
      correct: 0,
      explanations: [
        "Správně! Mechanická (námahová) bolest a krátká startovací ztuhlost do 30 minut jsou typické pro degenerativní artrózu.",
        "Nesprávně. Dlouhá ranní ztuhlost a klidová/noční bolest svědčí pro zánět (RA).",
        "Nesprávně. Systémové příznaky k prosté artróze nepatří.",
        "Nesprávně. Velká zátěž bolest u artrózy naopak zhoršuje."
      ]
    }
  ]
});

Object.assign(SPECIAL_2_DETAILS["spec-2-47"], {
  additionalInfo: `
    <h4>Akutní selhání jater (ALF)</h4>
    <p>Rychlá nekróza hepatocytů u pacienta <strong>bez předchozí cirhózy</strong> definovaná kombinací <strong>koagulopatie (INR ≥ 1,5)</strong> a <strong>jaterní encefalopatie</strong>. Nejčastější polékovou příčinou je předávkování <strong>paracetamolem</strong> (toxický metabolit NAPQI vyčerpává glutathion; antidotum: <strong>N-acetylcystein</strong>).</p>
  `,
  quiz: [
    {
      question: "Které specifické antidotum doplňuje zásoby glutathionu při otravě paracetamolem?",
      type: "type-in",
      correct: ["N-acetylcystein", "NAC", "acetylcystein"],
      explanation: "N-acetylcystein neutralizuje toxický metabolit paracetamolu NAPQI a brání rozsáhlé centrilobulární nekróze jater."
    },
    {
      question: "Které dvě klíčové podmínky definují syndrom akutního selhání jater (ALF) u pacienta bez předchozí cirhózy?",
      options: [
        "Elevace ALT a zvýšený cholesterol",
        "Koagulopatie (INR ≥ 1,5) a encefalopatie",
        "Těžká hyperglykémie a leukocytóza",
        "Pouze izolovaný ikterus bez poruchy vědomí"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. Vysoká ALT sama o sobě ukazuje jen na nekrózu, ne na funkční selhání.",
        "Správně! Selhání syntézy faktorů (INR ≥ 1,5) a detoxikace (encefalopatie) definují život ohrožující ALF.",
        "Nesprávně. Při selhání jater hrozí naopak hypoglykémie.",
        "Nesprávně. Bez encefalopatie jde o akutní poškození jater, nikoli plně rozvinuté ALF."
      ]
    },
    {
      question: "Proč u těžkého akutního selhání jater hrozí smrt na edém mozku?",
      options: [
        "Amoniak se v astrocytech mění na osmotický glutamin",
        "Játra začnou produkovat nadbytek antidiuretického hormonu",
        "Krevní tlak v hlavě klesá pod 20 mmHg",
        "Dochází k rychlému uzavření obou karotid"
      ],
      correct: 0,
      explanations: [
        "Správně! Akutní vzestup amoniaku vede k otoku astrocytů, rychlému růstu intrakraniálního tlaku a riziku herniace.",
        "Nesprávně. ADH produkují neurony v hypotalamu.",
        "Nesprávně. Nejde o primární příčinu edému mozku u ALF.",
        "Nesprávně. Karotidy se u ALF neuzavírají."
      ]
    }
  ]
});

Object.assign(SPECIAL_2_DETAILS["spec-2-48"], {
  additionalInfo: `
    <h4>Hypoparatyreóza a hypokalcemická tetanie</h4>
    <p>Nejčastější příčinou je <strong>iatrogenní poškození/odstranění příštítných tělísek po operaci štítné žlázy</strong>. Obraz: <strong>↓ PTH, ↓ Ca²⁺, ↑ P</strong>, neuromuskulární dráždivost (parestezie, <strong>Chvostkův</strong> a <strong>Trousseauův příznak</strong>, laryngospasmus) a <strong>prodloužení intervalu QT</strong> na EKG.</p>
  `,
  ekgDemos: [
    {
      rhythmId: "qt_prolongation",
      caption: "Prodloužení QT intervalu u hypokalcémie",
      badge: "Hypoparatyreóza",
      note: "Nízká hladina ionizovaného vápníku prodlužuje fázi 2 (plateau) akčního potenciálu, a tím prodlužuje úsek ST i interval QT.",
      heartRate: 68
    }
  ],
  quiz: [
    {
      question: "Co je nejčastější příčinou získané hypoparatyreózy v dospělosti?",
      options: [
        "Poškození tělísek při operaci štítné žlázy",
        "Dlouhodobý nadbytek vitaminu D v potravě",
        "Chronická arteriální hypertenze",
        "Vysoký příjem mléčných výrobků"
      ],
      correct: 0,
      explanations: [
        "Správně! Tyreoidektomie je nejčastější příčinou přechodné či trvalé hypoparatyreózy.",
        "Nesprávně. Nadbytek vitaminu D vede k hyperkalcémii.",
        "Nesprávně. Nemá souvislost s hypoparatyreózou.",
        "Nesprávně. Příjem vápníku nezpůsobuje hypoparatyreózu."
      ]
    },
    {
      question: "Jaký hlavní příznak na obličeji vyvoláme poklepem na n. facialis před uchem při latentní hypokalcemické tetanii?",
      type: "type-in",
      correct: ["Chvostkův", "Chvostkův příznak", "Chvostek"],
      explanation: "Chvostkův příznak (záškub mimických svalů) odráží zvýšenou nervosvalovou dráždivost způsobenou sníženým ionizovaným vápníkem."
    },
    {
      question: "Jakou změnu vidíme na EKG při výrazné hypokalcémii?",
      ekgConfig: { rhythmType: "qt_prolongation", heartRate: 66, voltageScaling: 1.0, hasArtifacts: false },
      options: [
        "Prodloužení intervalu QT (delší úsek ST)",
        "Výrazné zkrácení intervalu QT",
        "Pilovité síňové vlny F v poměru 3:1",
        "Hluboké patologické Q vlny ve V1–V4"
      ],
      correct: 0,
      explanations: [
        "Správně! Hypokalcémie prodlužuje plateau fázi repolarizace a riziko polymorfních komorových arytmií.",
        "Nesprávně. Zkrácení QT vyvolává hyperkalcémie.",
        "Nesprávně. To je flutter síní.",
        "Nesprávně. Patologické Q svědčí pro jizvu po infarktu."
      ]
    }
  ]
});

Object.assign(SPECIAL_2_DETAILS["spec-2-49"], {
  additionalInfo: `
    <h4>Přehled virových hepatitid (A–E)</h4>
    <ul>
      <li><strong>HAV a HEV:</strong> fekálně-orální přenos, obvykle <strong>akutní</strong> bez přechodu do chronicity (HEV je nebezpečná u těhotných!).</li>
      <li><strong>HBV, HCV, HDV:</strong> parenterální/sexuální přenos, riziko přechodu do <strong>chronické hepatitidy, cirhózy a hepatocelulárního karcinomu (HCC)</strong>.</li>
    </ul>
  `,
  quiz: [
    {
      question: "Které dva typy virových hepatitid se přenášejí fekálně-orální cestou a typicky nepřecházejí do chronicity?",
      options: [
        "Hepatitida B a C",
        "Hepatitida A a E",
        "Hepatitida B a D",
        "Hepatitida C a D"
      ],
      correct: 1,
      explanations: [
        "Nesprávně. HBV i HCV jsou krví přenosné s vysokým rizikem chronicity (hlavně HCV).",
        "Správně! HAV a HEV se přenášejí kontaminovanou vodou či potravou a probíhají většinou akutně.",
        "Nesprávně. HBV i HDV se přenášejí parenterálně.",
        "Nesprávně. HCV i HDV jsou chronické krví přenosné viry."
      ]
    },
    {
      question: "Který typ hepatitidy vyžaduje pro svou replikaci současnou přítomnost viru hepatitidy B (HBV)?",
      type: "type-in",
      correct: ["HDV", "hepatitida D", "delta", "D"],
      explanation: "Virus hepatitidy D (delta) je defektní RNA virus, který potřebuje obalový antigen HBsAg viru HBV."
    },
    {
      question: "Proč u akutní virové hepatitidy výrazně stoupají sérové hladiny aminotransferáz (ALT, AST)?",
      options: [
        "Dochází k akutnímu rozpadu a nekróze hepatocytů",
        "Ledviny zastavují vylučování všech bílkovin",
        "Žlučové kameny přímo vyrábějí tyto enzymy",
        "Srdce uvolňuje ALT jako marker tachykardie"
      ],
      correct: 0,
      explanations: [
        "Správně! Cytolýza hepatocytů zprostředkovaná cytotoxickými T-lymfocyty uvolňuje intracelulární ALT a AST do oběhu.",
        "Nesprávně. ALT a AST nevypovídají primárně o ledvinách.",
        "Nesprávně. Enzymy pocházejí z poškozených jaterních buněk.",
        "Nesprávně. ALT je výrazně specifičtější pro játra."
      ]
    }
  ]
});

Object.assign(SPECIAL_2_DETAILS["spec-2-50"], {
  additionalInfo: `
    <h4>Primární vs. sekundární adrenokortikální insuficience</h4>
    <ul>
      <li><strong>Primární (Addisonova choroba):</strong> destrukce kůry nadledvin (nejčastěji autoimunitní) → chybí <strong>kortizol i aldosteron</strong>, vysoký ACTH způsobuje <strong>hyperpigmentaci</strong> kůže a sliznic.</li>
      <li><strong>Sekundární:</strong> deficit ACTH (hypofýza / náhlé vysazení dlouhodobých kortikoidů) → chybí jen kortizol (RAAS/aldosteron bývá zachován!), <strong>bez hyperpigmentace</strong>.</li>
    </ul>
  `,
  ekgDemos: [
    {
      rhythmId: "hyperkalemia",
      caption: "Hyperkalémie u Addisonovy choroby",
      badge: "Deficit aldosteronu",
      note: "Ztráta účinku aldosteronu způsobuje retenci K⁺ a ztráty Na⁺; v krizi hrozí arytmie a refrakterní hypotenze.",
      heartRate: 54
    }
  ],
  quiz: [
    {
      question: "Proč u primární adrenokortikální insuficience (Addisonovy choroby) vzniká typická hyperpigmentace kůže a sliznic?",
      options: [
        "Vysoký ACTH (a MSH z POMC) stimuluje melanocyty",
        "Nadbytek kortizolu ukládá bilirubin do epidermis",
        "Nízký aldosteron přímo mění hemoglobin na melanin",
        "Hypoglykémie aktivuje krevní destičky v kapilárách"
      ],
      correct: 0,
      explanations: [
        "Správně! Ztráta negativní zpětné vazby zvyšuje štěpení proopiomelanokortinu (POMC) na ACTH a MSH, které stimulují pigmentaci.",
        "Nesprávně. Kortizol je při Addisonově chorobě naopak nízký.",
        "Nesprávně. Takový proces neexistuje.",
        "Nesprávně. Nejde o účinek destiček."
      ]
    },
    {
      question: "Který klinický projev jasně odlišuje primární adrenální insuficienci od sekundární (z vysazení kortikoidů)?",
      type: "type-in",
      correct: ["hyperpigmentace", "pigmentace"],
      explanation: "U sekundární insuficience je ACTH nízký, proto nedochází k hyperpigmentaci a většinou ani k těžké hyperkalémii."
    },
    {
      question: "Jaká je nejčastější příčina akutní sekundární insuficience nadledvin v běžné medicíně?",
      options: [
        "Náhlé vysazení dlouhodobé léčby kortikoidy",
        "Autoimunitní zánět štítné žlázy",
        "Akutní virová hepatitida A",
        "Krátkodobé užívání antibiotik"
      ],
      correct: 0,
      explanations: [
        "Správně! Exogenní kortikoidy tlumí osu HHA; po jejich náhlém vysazení atrofovaná kůra nestačí rychle obnovit tvorbu kortizolu.",
        "Nesprávně. To způsobuje hypotyreózu.",
        "Nesprávně. Hepatitida A nezpůsobuje sekundární insuficienci nadledvin.",
        "Nesprávně. Neodpovídá patogenezi."
      ]
    }
  ]
});

function mergeSpecial2Details() {
  const completeList = window.COMPLETE_QUESTIONS || [];
  
  completeList.forEach(q => {
    if (q.category === "Speciální II.") {
      const rich = SPECIAL_2_DETAILS[q.id];
      if (rich) {
        if (rich.detailContent) {
          q.detailContent = rich.detailContent;
        } else if (rich.richContent) {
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
        }
        q.additionalInfo = rich.additionalInfo || "";
        q.ekgDemos = Array.isArray(rich.ekgDemos) ? rich.ekgDemos : [];
        q.quiz = rich.quiz;
      } else {
        q.detailContent = getExtendedSpecial2Content(q);
        q.quiz = [
          {
            question: `Který z následujících procesů je typický pro patofyziologii tématu "${q.title}"?`,
            options: [
              `Porucha regulace a homeostázy v systému: ${q.organSystem}`,
              "Okamžité srážení krevní plazmy na gel",
              "Nadprodukce inzulínu s rozvojem těžké hyperglykémie",
              "Úplné vymizení myelinových pochev na všech nervech do 5 sekund"
            ],
            correct: 0,
            explanations: [
              `Správně! Hlavní patofyziologický rys leží v poruše homeostatických funkcí v rámci ${q.organSystem}.`,
              "Nesprávně. Srážení plazmy na gel takto nenastává.",
              "Nesprávně. Nadbytek inzulínu vede k hypoglykémii, nikoli hyperglykémii.",
              "Nesprávně. Demyelinizace je postupný a ložiskový proces."
            ]
          }
        ];
      }
    }
  });
}

// Spustíme sloučení
mergeSpecial2Details();
window.SPECIAL_2_DETAILS = SPECIAL_2_DETAILS;
