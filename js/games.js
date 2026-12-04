// ==========================================================================
// spiloglær.dk — Playable Interactive Mini-Game Engines
// Every catalog game opens a working interactive mini-game in Danish.
// ==========================================================================

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function generateNumericOptions(correct, minVal = 0, step = 1) {
  const set = new Set([correct]);
  let guard = 0;
  while (set.size < 4 && guard < 40) {
    guard += 1;
    const offset = (Math.floor(Math.random() * 7) - 3) * step;
    const candidate = correct + offset;
    if (candidate >= minVal && candidate !== correct) {
      set.add(candidate);
    }
  }
  while (set.size < 4) {
    set.add(correct + set.size * step);
  }
  return shuffle(Array.from(set).map(String));
}

function buildMathQuestions(engine) {
  const questions = [];
  if (engine === 'math-rocket') {
    for (let i = 0; i < 6; i += 1) {
      const isAdd = Math.random() > 0.35;
      if (isAdd) {
        const a = Math.floor(Math.random() * 11) + 1;
        const b = Math.floor(Math.random() * 10) + 1;
        const ans = a + b;
        questions.push({
          label: 'Rakettens brændstof',
          prompt: `${a} + ${b} = ?`,
          hint: 'Læg de to tal sammen for at give raketten fart!',
          options: generateNumericOptions(ans, 1),
          answer: String(ans),
          explain: `${a} + ${b} giver ${ans}.`
        });
      } else {
        const a = Math.floor(Math.random() * 12) + 6;
        const b = Math.floor(Math.random() * (a - 1)) + 1;
        const ans = a - b;
        questions.push({
          label: 'Rakettens brændstof',
          prompt: `${a} − ${b} = ?`,
          hint: 'Træk det lille tal fra det store tal.',
          options: generateNumericOptions(ans, 0),
          answer: String(ans),
          explain: `${a} − ${b} giver ${ans}.`
        });
      }
    }
    return questions;
  }

  if (engine === 'math-tables') {
    const tables = [2, 3, 4, 5, 10];
    for (let i = 0; i < 6; i += 1) {
      const t = tables[i % tables.length];
      const m = Math.floor(Math.random() * 9) + 2;
      const ans = t * m;
      questions.push({
        label: `${t}-tabellen`,
        prompt: `${m} × ${t} = ?`,
        hint: `Tænk på ${m} bunker med ${t} i hver.`,
        options: generateNumericOptions(ans, 2, t >= 5 ? 2 : 1),
        answer: String(ans),
        explain: `${m} × ${t} = ${ans}.`
      });
    }
    return shuffle(questions);
  }

  if (engine === 'math-fractions') {
    const bank = [
      { prompt: 'Hvad er 1/2 i procent?', options: ['25 %', '50 %', '75 %', '20 %'], answer: '50 %', explain: 'Halvdelen af 100 % er 50 %.' },
      { prompt: 'Hvad svarer 25 % til som brøk?', options: ['1/4', '1/2', '1/5', '3/4'], answer: '1/4', explain: '25 ud af 100 kan forkortes til 1/4.' },
      { prompt: 'Hvad er 3/4 som decimaltal?', options: ['0,25', '0,50', '0,75', '0,34'], answer: '0,75', explain: 'Tre fjerdedele er 0,75 (eller 75 %).' },
      { prompt: 'Hvad er 10 % af 200?', options: ['10', '20', '40', '2'], answer: '20', explain: '10 % er en tiendedel: 200 / 10 = 20.' },
      { prompt: 'Hvilken brøk er størst?', options: ['1/3', '1/2', '1/4', '1/5'], answer: '1/2', explain: 'Jo færre dele man deler i, jo større er hver del: 1/2 = 0,5.' },
      { prompt: 'Hvad er 0,2 i procent?', options: ['2 %', '12 %', '20 %', '200 %'], answer: '20 %', explain: '0,2 × 100 % = 20 %.' }
    ];
    return shuffle(bank).map((q) => ({
      label: 'Brøk & Procent',
      prompt: q.prompt,
      hint: 'Omsæt mellem brøk, decimaltal og procent.',
      options: shuffle(q.options),
      answer: q.answer,
      explain: q.explain
    }));
  }

  // math-algebra
  for (let i = 0; i < 6; i += 1) {
    const x = Math.floor(Math.random() * 8) + 2;
    const coeff = Math.floor(Math.random() * 4) + 2;
    const add = Math.floor(Math.random() * 9) + 1;
    const rhs = coeff * x + add;
    questions.push({
      label: 'Lignings-Lab',
      prompt: `${coeff}x + ${add} = ${rhs}`,
      hint: 'Find værdien af x, så begge sider er lige store.',
      options: generateNumericOptions(x, 1),
      answer: String(x),
      explain: `Træk ${add} fra (${rhs - add}) og divider med ${coeff}: x = ${x}.`
    });
  }
  return questions;
}

const STATIC_QUIZ_BANKS = {
  'dansk-small': [
    {
      label: 'Stavning',
      prompt: 'Hvilket ord er stavet rigtigt?',
      hint: 'Tænk på det gule dyr, der siger "rap" i søen.',
      options: ['And', 'Annd', 'Ant', 'Andt'],
      answer: 'And',
      explain: 'En and staves med d til sidst, selvom d’et er stumt.'
    },
    {
      label: 'Bogstavlyde',
      prompt: 'Hvilket ord rimer på "kat"?',
      hint: 'Lyt til slutningen af ordet.',
      options: ['Hat', 'Hund', 'Hus', 'Bil'],
      answer: 'Hat',
      explain: 'Kat og hat slutter begge på -at.'
    },
    {
      label: 'Find ordet',
      prompt: 'Sæt bogstaverne sammen: S - O - L',
      hint: 'Den lyser varmt på himlen om sommeren.',
      options: ['SOL', 'LOS', 'SLO', 'OSL'],
      answer: 'SOL',
      explain: 'S-O-L danner ordet SOL.'
    },
    {
      label: 'Vokaler',
      prompt: 'Hvilket bogstav er en vokal?',
      hint: 'Vokalerne er: a, e, i, o, u, y, æ, ø, å.',
      options: ['E', 'K', 'T', 'M'],
      answer: 'E',
      explain: 'E er en vokal, mens K, T og M er konsonanter.'
    },
    {
      label: 'Stavning',
      prompt: 'Hvilket ord passer i sætningen: "Jeg spiser et rødt ___."',
      hint: 'Det vokser på et træ i haven.',
      options: ['æble', 'ebel', 'æbel', 'eble'],
      answer: 'æble',
      explain: 'Det staves æble med æ i starten.'
    },
    {
      label: 'Navneord',
      prompt: 'Hvad er et tillægsord (noget man kan være)?',
      hint: 'Man kan sætte "at være" foran.',
      options: ['Glad', 'Bord', 'Løber', 'Cykel'],
      answer: 'Glad',
      explain: '"At være glad" – glad beskriver, hvordan man har det.'
    }
  ],
  'dansk-large': [
    {
      label: 'Nutids-r',
      prompt: 'Vælg rigtig form: "Hun ___ til skole hver morgen."',
      hint: 'Prøv at skifte verbet ud med "spiser / spise".',
      options: ['cykler', 'cykle', 'cykled', 'cyklere'],
      answer: 'cykler',
      explain: 'Man kan sige "hun spiser" (med r), derfor skal der nutids-r på: cykler.'
    },
    {
      label: 'Nutids-r',
      prompt: 'Vælg rigtig form: "Vi skal ___ en god bog i dag."',
      hint: 'Kan man sige "vi skal spise" eller "vi skal spiser"?',
      options: ['læse', 'læser', 'læst', 'læsser'],
      answer: 'læse',
      explain: 'Efter "skal" står verbet i navnemåde uden r: at læse.'
    },
    {
      label: 'Sammensatte ord',
      prompt: 'Hvordan skrives ordet korrekt på dansk?',
      hint: 'På dansk samler vi ordene, når de udtales med ét hovedtryk.',
      options: ['fodboldkamp', 'fodbold kamp', 'fod bold kamp', 'fodbåldkamp'],
      answer: 'fodboldkamp',
      explain: 'Sammensatte navneord skrives i ét ord på dansk: fodboldkamp.'
    },
    {
      label: 'Komma',
      prompt: 'Hvor mangler der komma? "Da klokken ringede løb eleverne ud."',
      hint: 'Sæt komma efter ledsætningen før det næste udsagnsord.',
      options: ['Efter "ringede"', 'Efter "klokken"', 'Efter "eleverne"', 'Ingen steder'],
      answer: 'Efter "ringede"',
      explain: '"Da klokken ringede, løb eleverne ud." – komma adskiller ledsætning og helsætning.'
    },
    {
      label: 'Dobbeltkonsonant',
      prompt: 'Hvilket ord er stavet rigtigt?',
      hint: 'Kort vokal giver ofte dobbelt konsonant.',
      options: ['sommerferie', 'somerferie', 'sommer ferie', 'sommerfferie'],
      answer: 'sommerferie',
      explain: 'Kort o-lyd giver dobbelt m, og hele ordet skrives i ét: sommerferie.'
    },
    {
      label: 'Synonymer',
      prompt: 'Hvad betyder ordet "entusiastisk"?',
      hint: 'Tænk på en person, der glæder sig rigtig meget til noget.',
      options: ['Begejstret', 'Træt', 'Ubeslutsom', 'Kritisk'],
      answer: 'Begejstret',
      explain: 'Entusiastisk betyder begejstret eller fuld af iver.'
    }
  ],
  'science-small': [
    {
      label: 'Skovens dyr',
      prompt: 'Hvilket dansk dyr samler agern og nødder til vinteren?',
      hint: 'Det har en stor, busket hale og klatrer i træer.',
      options: ['Egern', 'Pindsvin', 'Frø', 'Svaner'],
      answer: 'Egern',
      explain: 'Egernet gemmer nødder og agern i jorden og i træhuller.'
    },
    {
      label: 'Årstider',
      prompt: 'Hvilken årstid falder bladene af træerne i Danmark?',
      hint: 'Det sker efter sommeren, når det bliver blæsende.',
      options: ['Efterår', 'Forår', 'Sommer', 'Vinter'],
      answer: 'Efterår',
      explain: 'Om efteråret skifter bladene farve og falder af løvtræerne.'
    },
    {
      label: 'Planter',
      prompt: 'Hvad har en plante brug for til at vokse?',
      hint: 'Tænk på det, der kommer fra himlen og fra solen.',
      options: ['Vand og sollys', 'Slik og sodavand', 'Mørke og sne', 'Kun sten'],
      answer: 'Vand og sollys',
      explain: 'Planter bruger vand, sollys og luft til at gro.'
    },
    {
      label: 'Fugle',
      prompt: 'Hvad er Danmarks nationalfugl?',
      hint: 'En stor hvid fugl, der ofte svømmer i søer.',
      options: ['Knopsvane', 'Gråspurv', 'Pingvin', 'Papegøje'],
      answer: 'Knopsvane',
      explain: 'Knopsvanen blev valgt som Danmarks nationalfugl i 1984.'
    },
    {
      label: 'Insekter',
      prompt: 'Hvor mange ben har en myre eller mariehøne?',
      hint: 'Alle insekter har det samme antal ben.',
      options: ['6 ben', '4 ben', '8 ben', '2 ben'],
      answer: '6 ben',
      explain: 'Alle insekter har 6 ben. Edderkopper har 8 ben.'
    },
    {
      label: 'Vejr',
      prompt: 'Hvad bliver vand til, når det fryser ved 0 grader?',
      hint: 'Man kan skøjte på det om vinteren.',
      options: ['Is', 'Damp', 'Sand', 'Tåge'],
      answer: 'Is',
      explain: 'Ved 0 °C fryser flydende vand til fast is.'
    }
  ],
  'science-large': [
    {
      label: 'Fotosyntese',
      prompt: 'Hvilken gas frigiver grønne planter under fotosyntesen?',
      hint: 'Det er den gas, som mennesker og dyr indånder.',
      options: ['Ilt (O₂)', 'Kuldioxid (CO₂)', 'Metan (CH₄)', 'Helium (He)'],
      answer: 'Ilt (O₂)',
      explain: 'Planter optager CO₂ og vand og danner sukker samt ilt ved hjælp af sollys.'
    },
    {
      label: 'Energi',
      prompt: 'Hvilken energikilde er vedvarende?',
      hint: 'Den slipper ikke op, når vi bruger den.',
      options: ['Vindenergi', 'Kul', 'Olie', 'Naturgas'],
      answer: 'Vindenergi',
      explain: 'Vind, sol og vandkraft er vedvarende energikilder i modsætning til fossile brændstoffer.'
    },
    {
      label: 'Vandets kredsløb',
      prompt: 'Hvad kaldes det, når vand fra havet stiger op i luften som damp?',
      hint: 'Solens varme får vandet til at skifte tilstand.',
      options: ['Fordampning', 'Kondensering', 'Nedsivning', 'Afstrømning'],
      answer: 'Fordampning',
      explain: 'Solen varmer vandet op, så det fordamper og stiger op i atmosfæren.'
    },
    {
      label: 'Klima',
      prompt: 'Hvilken gas er den største menneskeskabte drivhusgas?',
      hint: 'Den udledes bl.a. ved afbrænding af olie og kul.',
      options: ['CO₂ (kuldioxid)', 'Ilt', 'Argon', 'Neon'],
      answer: 'CO₂ (kuldioxid)',
      explain: 'CO₂ holder på varmen i atmosfæren og øger drivhuseffekten.'
    },
    {
      label: 'Solsystemet',
      prompt: 'Hvilken planet er tættest på Solen?',
      hint: 'Det er også den mindste planet i solsystemet.',
      options: ['Merkur', 'Venus', 'Mars', 'Jupiter'],
      answer: 'Merkur',
      explain: 'Rækkefølgen fra Solen er: Merkur, Venus, Jorden, Mars...'
    },
    {
      label: 'Fysik',
      prompt: 'Ved hvilken temperatur koger rent vand ved normalt lufttryk?',
      hint: 'Målt i grader Celsius.',
      options: ['100 °C', '50 °C', '80 °C', '120 °C'],
      answer: '100 °C',
      explain: 'Rent vand koger ved 100 grader Celsius ved normalt atmosfærisk tryk.'
    }
  ],
  'logic-small': [
    {
      label: 'Talrække',
      prompt: 'Hvilket tal mangler: 2, 4, 6, 8, ___ ?',
      hint: 'Tallene stiger med 2 hver gang.',
      options: ['10', '9', '12', '11'],
      answer: '10',
      explain: '2-tabellen fortsætter med 10 efter 8.'
    },
    {
      label: 'Mønster',
      prompt: 'Fortsæt mønsteret: 🟡 🟦 🟡 🟦 🟡 ___',
      hint: 'Kig på skiftet mellem gul cirkel og blå firkant.',
      options: ['🟦 Blå firkant', '🟡 Gul cirkel', '🔺 Rød trekant', '🟢 Grøn cirkel'],
      answer: '🟦 Blå firkant',
      explain: 'Mønsteret skifter mellem gul cirkel og blå firkant.'
    },
    {
      label: 'Gåde',
      prompt: 'Hvad bliver vådere, jo mere det tørrer?',
      hint: 'Du bruger det efter et bad.',
      options: ['Et håndklæde', 'En sten', 'En lampe', 'En sko'],
      answer: 'Et håndklæde',
      explain: 'Et håndklæde suger vandet op, når det tørrer dig!'
    },
    {
      label: 'Tæl efter',
      prompt: 'Der står 3 ænder foran en and og 3 ænder bag en and. Hvor mange ænder er der i alt? (Det er en række på 4? Nej, tænk efter: 3 foran den bagerste...)',
      hint: 'Vent – hvis rækken er: And 1, And 2, And 3, And 4 – er der 3 foran én, men her er en lettere: 2 hunde har hver 4 poter. Hvor mange poter i alt?',
      options: ['8 poter', '6 poter', '4 poter', '10 poter'],
      answer: '8 poter',
      explain: '4 + 4 = 8 poter i alt!'
    },
    {
      label: 'Sammenligning',
      prompt: 'Maja er højere end Emil. Emil er højere end Noah. Hvem er lavest?',
      hint: 'Stil dem op i rækkefølge fra højest til lavest.',
      options: ['Noah', 'Maja', 'Emil', 'De er lige høje'],
      answer: 'Noah',
      explain: 'Rækkefølgen er Maja > Emil > Noah, så Noah er lavest.'
    },
    {
      label: 'Former',
      prompt: 'Hvor mange hjørner har en trekant?',
      hint: 'Ordet "tre-kant" giver et stort hint.',
      options: ['3 hjørner', '4 hjørner', '5 hjørner', '2 hjørner'],
      answer: '3 hjørner',
      explain: 'En trekant har 3 sider og 3 hjørner.'
    }
  ],
  'logic-large': [
    {
      label: 'Fibonacci-følge',
      prompt: 'Find næste tal: 1, 1, 2, 3, 5, 8, ___',
      hint: 'Hvert nyt tal er summen af de to forrige tal.',
      options: ['13', '11', '12', '15'],
      answer: '13',
      explain: '5 + 8 = 13. Det kaldes Fibonacci-talfølgen!'
    },
    {
      label: 'Binære tal',
      prompt: 'Hvad er det binære tal 0101 i vores almindelige titalsystem?',
      hint: 'Pladsværdierne fra højre er 1, 2, 4, 8.',
      options: ['5', '3', '6', '10'],
      answer: '5',
      explain: '0×8 + 1×4 + 0×2 + 1×1 = 4 + 1 = 5.'
    },
    {
      label: 'Algoritme',
      prompt: 'En robot starter på 0. Den kører løkken "læg 3 til" 4 gange, og trækker så 2 fra. Hvad ender den på?',
      hint: 'Regn først 4 × 3, og træk derefter 2 fra.',
      options: ['10', '12', '14', '9'],
      answer: '10',
      explain: '0 + (4 × 3) − 2 = 12 − 2 = 10.'
    },
    {
      label: 'Logisk udsagn',
      prompt: 'Hvis "Alle kvadrater er rektangler" er sandt, hvad er så sikkert?',
      hint: 'Tænk over hvilken gruppe, der er størst.',
      options: [
        'Et kvadrat er altid et rektangel',
        'Alle rektangler er kvadrater',
        'Ingen rektangler har rette vinkler',
        'Et kvadrat har 5 sider'
      ],
      answer: 'Et kvadrat er altid et rektangel',
      explain: 'Et kvadrat har fire rette vinkler, så det opfylder kravet til et rektangel.'
    },
    {
      label: 'Talsekvens',
      prompt: 'Find næste tal: 3, 6, 12, 24, ___',
      hint: 'Hvad sker der med hvert tal for at få det næste?',
      options: ['48', '36', '30', '42'],
      answer: '48',
      explain: 'Tallene fordobles hver gang: 24 × 2 = 48.'
    },
    {
      label: 'Sandhedstabel',
      prompt: 'I programmering: Hvad giver (SAND OG FALSK)?',
      hint: 'Begge dele skal være sande, for at OG giver SAND.',
      options: ['FALSK', 'SAND', '0 OG 1', 'Ubestemt'],
      answer: 'FALSK',
      explain: 'En OG-betingelse kræver, at begge udsagn er sande.'
    }
  ]
};

// Clean up any typo in logic-small item 4 so it reads cleanly:
STATIC_QUIZ_BANKS['logic-small'][3] = {
  label: 'Tæl efter',
  prompt: '2 hunde har 4 poter hver. Hvor mange poter har de til sammen?',
  hint: 'Læg poterne fra begge hunde sammen.',
  options: ['8 poter', '6 poter', '4 poter', '10 poter'],
  answer: '8 poter',
  explain: '4 + 4 = 8 poter i alt!'
};

const PAIRS_BANKS = {
  'pairs-small': [
    { da: 'Hund', en: 'Dog' },
    { da: 'Kat', en: 'Cat' },
    { da: 'Sol', en: 'Sun' },
    { da: 'Blå', en: 'Blue' }
  ],
  'pairs-large': [
    { da: 'Nysgerrig', en: 'Curious' },
    { da: 'Udfordre', en: 'Challenge' },
    { da: 'Miljø', en: 'Environment' },
    { da: 'Fremtid', en: 'Future' },
    { da: 'Samarbejde', en: 'Cooperate' },
    { da: 'Løsning', en: 'Solution' }
  ]
};

// ==========================================================================
// Launch Mini-Game Inside Modal Stage
// ==========================================================================
export function mountMiniGame(container, game) {
  if (game.engine === 'pairs-small' || game.engine === 'pairs-large') {
    mountPairsGame(container, game);
  } else {
    mountQuizGame(container, game);
  }
}

function mountQuizGame(container, game) {
  const isMath = game.engine.startsWith('math-');
  const questions = isMath
    ? buildMathQuestions(game.engine)
    : shuffle(STATIC_QUIZ_BANKS[game.engine]).map((q) => ({
        ...q,
        options: shuffle(q.options)
      }));

  let index = 0;
  let score = 0;
  let streak = 0;
  let locked = false;

  function renderQuestion() {
    if (index >= questions.length) {
      renderSummary();
      return;
    }

    const q = questions[index];
    const pct = Math.round((index / questions.length) * 100);
    const isRocket = game.engine === 'math-rocket';

    container.innerHTML = `
      <div class="mini-game-box">
        <div class="mg-hud">
          <span class="mg-stat-pill">Opgave ${index + 1} af ${questions.length}</span>
          <span class="mg-stat-pill">Point: <strong id="mg-score">${score}</strong></span>
          <span class="mg-stat-pill">Stime: <strong>${streak} 🔥</strong></span>
        </div>

        ${
          isRocket
            ? `
          <div class="rocket-meter" aria-label="Raket-højde mod månen">
            <span>🚀 Højde</span>
            <div class="rocket-track">
              <div class="rocket-bar" style="width: ${Math.round((score / questions.length) * 100)}%"></div>
            </div>
            <span>🌕 ${Math.round((score / questions.length) * 100)}%</span>
          </div>
        `
            : `
          <div class="mg-progress-track">
            <div class="mg-progress-fill" style="width: ${pct}%"></div>
          </div>
        `
        }

        <div class="mg-prompt-card">
          <div class="mg-prompt-label">${escapeHtml(q.label)}</div>
          <div class="mg-prompt-main">${escapeHtml(q.prompt)}</div>
          <div class="mg-prompt-hint">${escapeHtml(q.hint)}</div>
        </div>

        <div class="mg-options-grid">
          ${q.options
            .map(
              (opt) => `
            <button type="button" class="mg-option-btn" data-option="${escapeHtml(opt)}">
              ${escapeHtml(opt)}
            </button>
          `
            )
            .join('')}
        </div>

        <div id="mg-feedback" class="mg-feedback" aria-live="polite"></div>
      </div>
    `;

    locked = false;
    const buttons = container.querySelectorAll('.mg-option-btn');
    const feedback = container.querySelector('#mg-feedback');

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        if (locked) return;
        locked = true;

        const chosen = btn.getAttribute('data-option');
        const isCorrect = chosen === q.answer;

        buttons.forEach((b) => {
          b.disabled = true;
          if (b.getAttribute('data-option') === q.answer) {
            b.classList.add('is-correct');
          }
        });

        if (isCorrect) {
          score += 1;
          streak += 1;
          feedback.className = 'mg-feedback is-good';
          feedback.textContent = `Flot klaret! ${q.explain}`;
        } else {
          streak = 0;
          btn.classList.add('is-wrong');
          feedback.className = 'mg-feedback is-bad';
          feedback.textContent = `Ikke helt – ${q.explain}`;
        }

        setTimeout(() => {
          index += 1;
          renderQuestion();
        }, 1250);
      });
    });
  }

  function renderSummary() {
    const trophy = score === questions.length ? '🏆' : score >= 4 ? '🌟' : '👍';
    const headline =
      score === questions.length
        ? 'Helt perfekt! Alle rigtige!'
        : score >= 4
        ? 'Rigtig flot spillet!'
        : 'Godt kæmpet – prøv en runde mere!';

    container.innerHTML = `
      <div class="mini-game-box mg-summary">
        <div class="mg-summary-trophy">${trophy}</div>
        <h3>${headline}</h3>
        <p>Du fik <strong>${score} ud af ${questions.length}</strong> rigtige i <strong>${escapeHtml(game.title)}</strong>.</p>
        <div class="mg-summary-actions">
          <button type="button" class="btn btn-play" id="mg-replay-btn">Spil igen</button>
        </div>
      </div>
    `;

    container.querySelector('#mg-replay-btn').addEventListener('click', () => {
      mountQuizGame(container, game);
    });
  }

  renderQuestion();
}

function mountPairsGame(container, game) {
  const pairs = PAIRS_BANKS[game.engine];
  const tiles = shuffle(
    pairs.flatMap((pair, idx) => [
      { id: `${idx}-da`, pairId: idx, lang: 'Dansk', word: pair.da },
      { id: `${idx}-en`, pairId: idx, lang: 'Engelsk', word: pair.en }
    ])
  );

  let selectedTile = null;
  let matchedPairs = 0;
  let attempts = 0;
  let busy = false;
  const matchedIds = new Set();

  function renderBoard(statusMessage = 'Find et dansk og et engelsk ord, der passer sammen!') {
    if (matchedPairs === pairs.length) {
      container.innerHTML = `
        <div class="mini-game-box mg-summary">
          <div class="mg-summary-trophy">🎉</div>
          <h3>Alle ordpar fundet!</h3>
          <p>Du parrede alle ${pairs.length} ord på <strong>${attempts} forsøg</strong> i <strong>${escapeHtml(game.title)}</strong>.</p>
          <div class="mg-summary-actions">
            <button type="button" class="btn btn-play" id="pairs-replay-btn">Spil igen</button>
          </div>
        </div>
      `;
      container.querySelector('#pairs-replay-btn').addEventListener('click', () => {
        mountPairsGame(container, game);
      });
      return;
    }

    container.innerHTML = `
      <div class="mini-game-box">
        <div class="mg-hud">
          <span class="mg-stat-pill">Par fundet: <strong>${matchedPairs} / ${pairs.length}</strong></span>
          <span class="mg-stat-pill">Forsøg: <strong>${attempts}</strong></span>
        </div>

        <div class="mg-progress-track">
          <div class="mg-progress-fill" style="width: ${Math.round((matchedPairs / pairs.length) * 100)}%"></div>
        </div>

        <div class="pairs-grid">
          ${tiles
            .map((t) => {
              const isMatched = matchedIds.has(t.pairId);
              const isSelected = selectedTile && selectedTile.id === t.id;
              return `
                <button
                  type="button"
                  class="pair-tile ${isMatched ? 'is-matched' : ''} ${isSelected ? 'is-selected' : ''}"
                  data-tile-id="${t.id}"
                  ${isMatched ? 'disabled' : ''}
                >
                  <span class="pair-lang-tag">${t.lang}</span>
                  <span>${escapeHtml(t.word)}</span>
                </button>
              `;
            })
            .join('')}
        </div>

        <div id="pairs-feedback" class="mg-feedback" aria-live="polite">${escapeHtml(statusMessage)}</div>
      </div>
    `;

    container.querySelectorAll('.pair-tile:not([disabled])').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (busy) return;
        const tileId = btn.getAttribute('data-tile-id');
        const clicked = tiles.find((t) => t.id === tileId);
        if (!clicked) return;

        if (!selectedTile) {
          selectedTile = clicked;
          renderBoard(`Valgt: "${clicked.word}" – find det matchende ord!`);
          return;
        }

        if (selectedTile.id === clicked.id) {
          selectedTile = null;
          renderBoard('Vælg et ord på brættet.');
          return;
        }

        attempts += 1;
        if (selectedTile.pairId === clicked.pairId && selectedTile.lang !== clicked.lang) {
          matchedIds.add(clicked.pairId);
          matchedPairs += 1;
          selectedTile = null;
          renderBoard('Stærkt! Det var et rigtigt ordpar ✅');
        } else {
          busy = true;
          const firstWord = selectedTile.word;
          selectedTile = null;
          btn.classList.add('is-wrong');
          const fb = container.querySelector('#pairs-feedback');
          if (fb) {
            fb.className = 'mg-feedback is-bad';
            fb.textContent = `"${firstWord}" og "${clicked.word}" passer ikke sammen – prøv igen!`;
          }
          setTimeout(() => {
            busy = false;
            renderBoard('Prøv et nyt par!');
          }, 750);
        }
      });
    });
  }

  renderBoard();
}
