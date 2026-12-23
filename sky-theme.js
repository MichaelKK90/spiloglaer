(function () {
  // Indsæt gemt tema med det samme
  if (localStorage.getItem('theme') === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
  }

  // Indsæt himmel-HTML hvis den ikke allerede findes på siden
  if (!document.querySelector('.sky-backdrop')) {
    const backdrop = document.createElement('div');
    backdrop.className = 'sky-backdrop';
    backdrop.setAttribute('aria-hidden', 'true');
    backdrop.innerHTML = `
      <div class="day-scene">
        <div class="sun"></div>
        <div class="cloud cloud-1"></div>
        <div class="cloud cloud-2"></div>
        <div class="cloud cloud-3"></div>
      </div>
      <div class="night-scene" id="sharedNightScene">
        <div class="moon"></div>
      </div>
    `;
    document.body.prepend(backdrop);

    const nightScene = document.getElementById('sharedNightScene');
    for (let i = 0; i < 45; i++) {
      const star = document.createElement('div');
      star.className = 'star' + (i % 5 === 0 ? ' big' : '');
      star.style.top = (Math.random() * 88) + '%';
      star.style.left = (Math.random() * 98) + '%';
      star.style.animationDelay = (Math.random() * 4).toFixed(2) + 's';
      star.style.animationDuration = (2.4 + Math.random() * 2.5).toFixed(2) + 's';
      nightScene.appendChild(star);
    }
  }
})();
