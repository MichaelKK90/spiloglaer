// === HOLDER LIV I BROWSERENS OPLÆSNING PÅ ALLE ENHEDER ===
(function () {
  if (!('speechSynthesis' in window)) return;
  const synth = window.speechSynthesis;

  // Gem aktiv oplæsning globalt, så browseren ikke sletter den i baggrunden
  window._aktivOplaesning = [];

  const originalSpeak = synth.speak.bind(synth);
  synth.speak = function (utterance) {
    // Væk talesyntesen hvis den er frosset
    if (synth.paused) {
      synth.resume();
    }

    // Beskyt utterance mod browserens oprydning (garbage collection)
    window._aktivOplaesning.push(utterance);
    const rydOp = () => {
      window._aktivOplaesning = window._aktivOplaesning.filter(u => u !== utterance);
    };
    utterance.addEventListener('end', rydOp);
    utterance.addEventListener('error', () => {
      rydOp();
      synth.cancel();
    });

    // Sikkerhedsnet: hvis browseren hænger efter 6 sekunder, nulstil køen
    setTimeout(() => {
      if (synth.speaking && !synth.paused) {
        // Alt ok, den taler stadig
      } else if (synth.paused) {
        synth.resume();
      }
    }, 6000);

    originalSpeak(utterance);
  };

  // Væk talesyntesen automatisk, når eleven trykker på skærmen eller vender tilbage til fanen
  document.addEventListener('pointerdown', () => {
    if (synth.paused) synth.resume();
  }, { passive: true });

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && synth.paused) {
      synth.resume();
    }
  });

  // Løbende puls hver 5. sekund, der forhindrer Chrome i at fryse talekøen
  setInterval(() => {
    if (synth.speaking) {
      synth.pause();
      synth.resume();
    }
  }, 5000);
})();
