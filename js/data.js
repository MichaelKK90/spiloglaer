// ==========================================================================
// spiloglær.dk — Game Catalog, Custom SVG Art & Help Content (Danish)
// ==========================================================================

export const SUBJECTS = ['Alle', 'Matematik', 'Dansk', 'Natur/Teknik', 'Engelsk', 'Logik'];

export const HERO_ILLUSTRATION_SVG = `
<svg viewBox="0 0 460 360" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Illustration af glade elever der lærer og spiller sammen">
  <!-- Soft Nordic backdrop blobs -->
  <circle cx="235" cy="180" r="145" fill="#D1FAE5" opacity="0.72"/>
  <circle cx="330" cy="115" r="78" fill="#FEF3C7" opacity="0.85"/>
  <circle cx="130" cy="245" r="72" fill="#DBEAFE" opacity="0.85"/>

  <!-- Floating educational icons -->
  <g transform="translate(54 58)">
    <rect width="58" height="58" rx="16" fill="#FFFFFF" stroke="#BAE6FD" stroke-width="2.5"/>
    <text x="29" y="37" text-anchor="middle" font-family="Nunito, sans-serif" font-weight="900" font-size="22" fill="#0284C7">2+3</text>
  </g>
  <g transform="translate(346 46)">
    <rect width="58" height="58" rx="16" fill="#FFFFFF" stroke="#FECDD3" stroke-width="2.5"/>
    <text x="29" y="37" text-anchor="middle" font-family="Nunito, sans-serif" font-weight="900" font-size="22" fill="#E11D48">ABC</text>
  </g>
  <g transform="translate(362 238)">
    <rect width="54" height="54" rx="15" fill="#FFFFFF" stroke="#BBF7D0" stroke-width="2.5"/>
    <path d="M27 14C20 20 18 28 22 35C25 39 30 39 33 35C37 28 35 20 27 14Z" fill="#10B981"/>
    <path d="M27 21V39" stroke="#065F46" stroke-width="2.2" stroke-linecap="round"/>
  </g>

  <!-- Central desk / shared tablet -->
  <rect x="92" y="236" width="276" height="20" rx="10" fill="#0F766E"/>
  <rect x="166" y="182" width="128" height="60" rx="12" fill="#1E293B"/>
  <rect x="174" y="189" width="112" height="44" rx="7" fill="#38BDF8"/>
  <!-- Mini game shapes on screen -->
  <circle cx="204" cy="211" r="11" fill="#FDE047"/>
  <rect x="224" y="200" width="22" height="22" rx="5" fill="#4ADE80"/>
  <path d="M258 222L269 200L280 222H258Z" fill="#FB7185"/>

  <!-- Kid 1 (left) -->
  <circle cx="152" cy="148" r="30" fill="#FDBA74"/>
  <!-- Hair -->
  <path d="M122 145C122 123 137 112 154 112C171 112 182 125 182 144C172 136 159 133 142 135C133 136 126 140 122 145Z" fill="#78350F"/>
  <!-- Eyes & smile -->
  <circle cx="143" cy="150" r="3" fill="#1E293B"/>
  <circle cx="161" cy="150" r="3" fill="#1E293B"/>
  <path d="M145 160C149 165 156 165 160 160" stroke="#9A3412" stroke-width="2.6" stroke-linecap="round"/>
  <!-- Sweater -->
  <path d="M116 236C116 200 130 184 152 184C174 184 188 200 188 236H116Z" fill="#F59E0B"/>

  <!-- Kid 2 (right) -->
  <circle cx="308" cy="142" r="31" fill="#FED7AA"/>
  <!-- Curly hair -->
  <circle cx="286" cy="126" r="14" fill="#1E293B"/>
  <circle cx="308" cy="116" r="16" fill="#1E293B"/>
  <circle cx="329" cy="126" r="14" fill="#1E293B"/>
  <!-- Glasses -->
  <circle cx="297" cy="144" r="8" stroke="#0F766E" stroke-width="2.4" fill="#FFFFFF" fill-opacity="0.35"/>
  <circle cx="319" cy="144" r="8" stroke="#0F766E" stroke-width="2.4" fill="#FFFFFF" fill-opacity="0.35"/>
  <line x1="305" y1="144" x2="311" y2="144" stroke="#0F766E" stroke-width="2.4"/>
  <circle cx="297" cy="144" r="2.6" fill="#1E293B"/>
  <circle cx="319" cy="144" r="2.6" fill="#1E293B"/>
  <path d="M301 157C305 161 312 161 316 157" stroke="#9A3412" stroke-width="2.6" stroke-linecap="round"/>
  <!-- Sweater -->
  <path d="M270 236C270 198 286 180 308 180C330 180 346 198 346 236H270Z" fill="#6366F1"/>

  <!-- Sparkles -->
  <path d="M230 62L234 72L244 76L234 80L230 90L226 80L216 76L226 72L230 62Z" fill="#FBBF24"/>
  <circle cx="96" cy="166" r="6" fill="#34D399"/>
  <circle cx="386" cy="158" r="7" fill="#60A5FA"/>
</svg>
`;

function createThumbSvg({ bg1, bg2, accent, shapeMarkup }) {
  return `
    <svg viewBox="0 0 360 200" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="g-${accent.replace('#', '')}" x1="0" y1="0" x2="360" y2="200" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="${bg1}"/>
          <stop offset="100%" stop-color="${bg2}"/>
        </linearGradient>
      </defs>
      <rect width="360" height="200" fill="url(#g-${accent.replace('#', '')})"/>
      <circle cx="315" cy="40" r="62" fill="#FFFFFF" opacity="0.18"/>
      <circle cx="48" cy="175" r="56" fill="#FFFFFF" opacity="0.16"/>
      ${shapeMarkup}
    </svg>
  `;
}

export const GAMES = [
  // =========================================================================
  // FOR DE SMÅ (0.-3. klasse)
  // =========================================================================
  {
    id: 'tal-raketten',
    title: 'Tal-Raketten',
    audience: 'small',
    audienceLabel: '0.-3. kl.',
    subject: 'Matematik',
    grade: '0.-2. klasse',
    duration: '10 min',
    featured: true,
    engine: 'math-rocket',
    description: 'Hjælp den lille rumraket op til månen ved at løse sjove plus- og minusstykker i dit eget tempo.',
    thumbnail: createThumbSvg({
      bg1: '#0284C7',
      bg2: '#38BDF8',
      accent: '#0284C7',
      shapeMarkup: `
        <circle cx="275" cy="58" r="24" fill="#FEF08A"/>
        <circle cx="268" cy="52" r="4" fill="#FACC15"/>
        <circle cx="284" cy="64" r="5" fill="#FACC15"/>
        <path d="M165 44C185 68 195 96 195 130H135C135 96 145 68 165 44Z" fill="#FFFFFF"/>
        <path d="M165 44C176 58 183 72 187 86H143C147 72 154 58 165 44Z" fill="#F43F5E"/>
        <circle cx="165" cy="105" r="13" fill="#38BDF8" stroke="#0F172A" stroke-width="3"/>
        <path d="M135 112L116 138H135V112Z" fill="#FB923C"/>
        <path d="M195 112L214 138H195V112Z" fill="#FB923C"/>
        <path d="M150 130L165 166L180 130H150Z" fill="#FDE047"/>
        <text x="68" y="88" font-family="Nunito, sans-serif" font-weight="900" font-size="24" fill="#FFFFFF">4 + 5</text>
      `
    })
  },
  {
    id: 'ord-mesteren',
    title: 'Ord-Mesteren',
    audience: 'small',
    audienceLabel: '0.-3. kl.',
    subject: 'Dansk',
    grade: '1.-3. klasse',
    duration: '10 min',
    featured: true,
    engine: 'dansk-small',
    description: 'Træn danske hverdagsord, bogstavlyde og stavning med sjove ledetråde og hurtig feedback.',
    thumbnail: createThumbSvg({
      bg1: '#E11D48',
      bg2: '#FB7185',
      accent: '#E11D48',
      shapeMarkup: `
        <rect x="64" y="54" width="66" height="72" rx="14" fill="#FFFFFF"/>
        <rect x="147" y="42" width="66" height="72" rx="14" fill="#FEF3C7"/>
        <rect x="230" y="60" width="66" height="72" rx="14" fill="#FFFFFF"/>
        <text x="97" y="102" text-anchor="middle" font-family="Nunito, sans-serif" font-weight="900" font-size="34" fill="#E11D48">S</text>
        <text x="180" y="90" text-anchor="middle" font-family="Nunito, sans-serif" font-weight="900" font-size="34" fill="#D97706">O</text>
        <text x="263" y="108" text-anchor="middle" font-family="Nunito, sans-serif" font-weight="900" font-size="34" fill="#E11D48">L</text>
        <path d="M90 154H270" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round" opacity="0.6"/>
      `
    })
  },
  {
    id: 'tabeller-paa-tur',
    title: 'Tabeller på Tur',
    audience: 'small',
    audienceLabel: '0.-3. kl.',
    subject: 'Matematik',
    grade: '2.-3. klasse',
    duration: '12 min',
    featured: false,
    engine: 'math-tables',
    description: 'Gå på skovtur med ræven og øv 2-, 3-, 4-, 5- og 10-tabellen gennem små regneudfordringer.',
    thumbnail: createThumbSvg({
      bg1: '#0D9488',
      bg2: '#2DD4BF',
      accent: '#0D9488',
      shapeMarkup: `
        <path d="M84 150L116 66L148 150H84Z" fill="#065F46"/>
        <path d="M126 150L154 84L182 150H126Z" fill="#047857"/>
        <rect x="200" y="62" width="96" height="66" rx="16" fill="#FFFFFF"/>
        <text x="248" y="106" text-anchor="middle" font-family="Nunito, sans-serif" font-weight="900" font-size="28" fill="#0F766E">3 × 5</text>
        <rect x="60" y="150" width="240" height="14" rx="7" fill="#A7F3D0"/>
      `
    })
  },
  {
    id: 'skovens-dyr',
    title: 'Skovens Dyr & Årstider',
    audience: 'small',
    audienceLabel: '0.-3. kl.',
    subject: 'Natur/Teknik',
    grade: '0.-3. klasse',
    duration: '8 min',
    featured: true,
    engine: 'science-small',
    description: 'Gæt dyrene i den danske skov, find ud af hvad de spiser, og lær om de fire årstider.',
    thumbnail: createThumbSvg({
      bg1: '#15803D',
      bg2: '#4ADE80',
      accent: '#15803D',
      shapeMarkup: `
        <circle cx="180" cy="104" r="46" fill="#DCFCE7"/>
        <path d="M180 68C160 84 154 108 164 128C173 141 187 141 196 128C206 108 200 84 180 68Z" fill="#16A34A"/>
        <path d="M180 86V138" stroke="#ECFDF5" stroke-width="3.5" stroke-linecap="round"/>
        <circle cx="96" cy="78" r="18" fill="#FEF08A"/>
        <circle cx="268" cy="132" r="20" fill="#FFFFFF" opacity="0.85"/>
      `
    })
  },
  {
    id: 'min-foerste-engelsk',
    title: 'ABC & Dyre-Engelsk',
    audience: 'small',
    audienceLabel: '0.-3. kl.',
    subject: 'Engelsk',
    grade: '1.-3. klasse',
    duration: '10 min',
    featured: false,
    engine: 'pairs-small',
    description: 'Vend kort og par de danske og engelske ord for dyr, farver og hverdagsting på spilbrættet.',
    thumbnail: createThumbSvg({
      bg1: '#D97706',
      bg2: '#FBBF24',
      accent: '#D97706',
      shapeMarkup: `
        <rect x="78" y="54" width="92" height="92" rx="18" fill="#FFFFFF"/>
        <rect x="190" y="54" width="92" height="92" rx="18" fill="#FEF3C7"/>
        <text x="124" y="108" text-anchor="middle" font-family="Nunito, sans-serif" font-weight="900" font-size="24" fill="#B45309">Hund</text>
        <text x="236" y="108" text-anchor="middle" font-family="Nunito, sans-serif" font-weight="900" font-size="24" fill="#D97706">Dog</text>
      `
    })
  },
  {
    id: 'moenster-detektiven',
    title: 'Mønster-Detektiven',
    audience: 'small',
    audienceLabel: '0.-3. kl.',
    subject: 'Logik',
    grade: '0.-3. klasse',
    duration: '10 min',
    featured: false,
    engine: 'logic-small',
    description: 'Brug dit detektivøje! Find ud af hvilken form, farve eller tal der mangler i rækken.',
    thumbnail: createThumbSvg({
      bg1: '#6D28D9',
      bg2: '#A78BFA',
      accent: '#6D28D9',
      shapeMarkup: `
        <circle cx="94" cy="100" r="24" fill="#FDE047"/>
        <rect x="138" y="76" width="48" height="48" rx="10" fill="#34D399"/>
        <circle cx="226" cy="100" r="24" fill="#FDE047"/>
        <rect x="266" y="76" width="48" height="48" rx="10" fill="#FFFFFF" stroke="#DDD6FE" stroke-width="3" stroke-dasharray="6 4"/>
        <text x="290" y="109" text-anchor="middle" font-family="Nunito, sans-serif" font-weight="900" font-size="24" fill="#6D28D9">?</text>
      `
    })
  },

  // =========================================================================
  // FOR DE STORE (4.-9. klasse)
  // =========================================================================
  {
    id: 'broek-fabrikken',
    title: 'Brøk- & Procentfabrikken',
    audience: 'large',
    audienceLabel: '4.-9. kl.',
    subject: 'Matematik',
    grade: '5.-7. klasse',
    duration: '15 min',
    featured: true,
    engine: 'math-fractions',
    description: 'Omsæt lynhurtigt mellem brøker, decimaltal og procenter, og hold fabrikken kørende uden fejl.',
    thumbnail: createThumbSvg({
      bg1: '#1D4ED8',
      bg2: '#60A5FA',
      accent: '#1D4ED8',
      shapeMarkup: `
        <circle cx="118" cy="100" r="46" fill="#FFFFFF"/>
        <path d="M118 100V54A46 46 0 0 1 164 100H118Z" fill="#F59E0B"/>
        <rect x="196" y="64" width="104" height="72" rx="16" fill="#FFFFFF"/>
        <text x="248" y="110" text-anchor="middle" font-family="Nunito, sans-serif" font-weight="900" font-size="28" fill="#1D4ED8">25%</text>
      `
    })
  },
  {
    id: 'komma-jagt',
    title: 'Komma- & Nutids-r Jagten',
    audience: 'large',
    audienceLabel: '4.-9. kl.',
    subject: 'Dansk',
    grade: '5.-9. klasse',
    duration: '12 min',
    featured: true,
    engine: 'dansk-large',
    description: 'Bliv skarp på nutids-r, sammensatte ord, kommaer og svære staveord gennem hurtige sætningstests.',
    thumbnail: createThumbSvg({
      bg1: '#BE123C',
      bg2: '#F43F5E',
      accent: '#BE123C',
      shapeMarkup: `
        <rect x="64" y="48" width="232" height="104" rx="18" fill="#FFFFFF"/>
        <text x="180" y="96" text-anchor="middle" font-family="Nunito, sans-serif" font-weight="900" font-size="24" fill="#1E293B">cykler / cykle</text>
        <rect x="104" y="112" width="152" height="14" rx="7" fill="#FFE4E6"/>
        <circle cx="280" cy="144" r="18" fill="#FDE047"/>
        <text x="280" y="151" text-anchor="middle" font-family="Nunito, sans-serif" font-weight="900" font-size="22" fill="#9A3412">,</text>
      `
    })
  },
  {
    id: 'lignings-lab',
    title: 'Lignings-Lab',
    audience: 'large',
    audienceLabel: '4.-9. kl.',
    subject: 'Matematik',
    grade: '7.-9. klasse',
    duration: '15 min',
    featured: false,
    engine: 'math-algebra',
    description: 'Træn algebra i laboratoriet! Isoler x, løs førstegradsligninger og slå din egen stime-rekord.',
    thumbnail: createThumbSvg({
      bg1: '#0369A1',
      bg2: '#22D3EE',
      accent: '#0369A1',
      shapeMarkup: `
        <rect x="70" y="56" width="220" height="88" rx="18" fill="#0F172A" opacity="0.88"/>
        <text x="180" y="110" text-anchor="middle" font-family="Nunito, sans-serif" font-weight="900" font-size="28" fill="#38BDF8">2x + 4 = 14</text>
      `
    })
  },
  {
    id: 'klima-kredsloeb',
    title: 'Klima & Kredsløb',
    audience: 'large',
    audienceLabel: '4.-9. kl.',
    subject: 'Natur/Teknik',
    grade: '4.-8. klasse',
    duration: '12 min',
    featured: false,
    engine: 'science-large',
    description: 'Test din viden om vedvarende energi, vandets kredsløb, fotosyntese og jordens klima.',
    thumbnail: createThumbSvg({
      bg1: '#047857',
      bg2: '#10B981',
      accent: '#047857',
      shapeMarkup: `
        <circle cx="180" cy="100" r="52" fill="#38BDF8"/>
        <path d="M150 82C162 74 180 78 186 92C190 100 176 112 162 110C150 108 144 92 150 82Z" fill="#4ADE80"/>
        <path d="M196 106C208 100 220 110 218 122C214 134 198 136 190 126C184 118 188 110 196 106Z" fill="#4ADE80"/>
        <circle cx="272" cy="58" r="18" fill="#FDE047"/>
      `
    })
  },
  {
    id: 'english-vocab-duel',
    title: 'English Vocab Match',
    audience: 'large',
    audienceLabel: '4.-9. kl.',
    subject: 'Engelsk',
    grade: '4.-8. klasse',
    duration: '12 min',
    featured: true,
    engine: 'pairs-large',
    description: 'Par engelske ord og vendinger med deres danske oversættelse på tid – perfekt til ordforrådstræning.',
    thumbnail: createThumbSvg({
      bg1: '#B45309',
      bg2: '#F59E0B',
      accent: '#B45309',
      shapeMarkup: `
        <rect x="64" y="56" width="106" height="88" rx="16" fill="#FFFFFF"/>
        <rect x="190" y="56" width="106" height="88" rx="16" fill="#FEF3C7"/>
        <text x="117" y="106" text-anchor="middle" font-family="Nunito, sans-serif" font-weight="900" font-size="20" fill="#B45309">Curious</text>
        <text x="243" y="106" text-anchor="middle" font-family="Nunito, sans-serif" font-weight="900" font-size="20" fill="#92400E">Nysgerrig</text>
      `
    })
  },
  {
    id: 'kode-logik',
    title: 'Klog på Kode & Sekvenser',
    audience: 'large',
    audienceLabel: '4.-9. kl.',
    subject: 'Logik',
    grade: '4.-9. klasse',
    duration: '15 min',
    featured: false,
    engine: 'logic-large',
    description: 'Tænk som en programmør! Knæk matematiske talfølger, logiske udsagn og binære tal.',
    thumbnail: createThumbSvg({
      bg1: '#4C1D95',
      bg2: '#8B5CF6',
      accent: '#4C1D95',
      shapeMarkup: `
        <rect x="74" y="56" width="212" height="88" rx="16" fill="#1E1B4B"/>
        <text x="180" y="96" text-anchor="middle" font-family="monospace" font-weight="700" font-size="22" fill="#34D399">1, 1, 2, 3, 5, ?</text>
        <text x="180" y="124" text-anchor="middle" font-family="monospace" font-weight="700" font-size="14" fill="#A78BFA">01001011 • LOGIK</text>
      `
    })
  }
];

export const HELP_GUIDES = [
  {
    title: 'På iPad, tablet og Chromebook',
    points: [
      'Åbn spiloglær.dk i Safari eller Chrome – der skal ikke installeres nogen app.',
      'Alle spil er designet med store trykvenlige knapper til touchskærm.',
      'Tryk på "Fuld skærm" inde i et spil for at få ro og fokus uden forstyrrelser.'
    ]
  },
  {
    title: 'Sådan finder du det rigtige spil',
    points: [
      'Vælg "For de små" (0.-3. klasse) eller "For de store" (4.-9. klasse) i topmenuen.',
      'Brug søgefeltet til at skrive et emne, f.eks. "brøk", "komma" eller "dyr".',
      'Klik på de farvede fag-knapper (Matematik, Dansk m.fl.) for at filtrere på ét fag.'
    ]
  },
  {
    title: 'Tips til lærere og forældre',
    points: [
      'Helt uden login: Eleverne kan komme i gang på 5 sekunder uden kodeord.',
      'Brug spillene til stationsundervisning, makkerarbejde eller på klassens smartboard.',
      'Hvert spil varer typisk 8–15 minutter, så det passer godt til korte øvepas derhjemme.'
    ]
  }
];

export const HELP_FAQS = [
  {
    q: 'Skal eleverne oprette en bruger eller logge ind for at spille?',
    a: 'Nej, aldrig. Alle spil på spiloglær.dk er 100 % gratis og åbne uden login, e-mail eller brugerprofiler. Man klikker bare på "Spil" og er i gang med det samme.'
  },
  {
    q: 'Virker spillene både på iPad, mobil og almindelig computer?',
    a: 'Ja! Portalen tilpasser sig automatisk skærmstørrelsen, uanset om I bruger iPad i klassen, Chromebook, bærbar computer eller telefon.'
  },
  {
    q: 'Hvordan skifter jeg mellem lyst og mørkt tema?',
    a: 'Øverst til højre i menuen finder du tema-knappen med et måne- eller sol-ikon. Dit valg bliver gemt automatisk på enheden, så siden husker det næste gang.'
  },
  {
    q: 'Hvordan bruger jeg fuld skærm under et spil?',
    a: 'Når du har åbnet et spil, kan du klikke på knappen "Fuld skærm" øverst til højre i spilvinduet. Du kan altid vende tilbage ved at trykke på knappen igen eller taste Esc på tastaturet.'
  },
  {
    q: 'Indsamler spiloglær.dk persondata om børn?',
    a: 'Nej. Der er hverken reklamer, tracking-cookies eller brugerkonti. Vi gemmer kun dit valg af lyst eller mørkt tema lokalt i din egen browser.'
  }
];
