(function () {
  const button = document.querySelector('.search-button');
  const panel = document.querySelector('.search-panel');
  const input = document.querySelector('.search-input');
  const results = document.querySelector('.search-results');
  let entries = [];

  if (!button || !panel || !input || !results) return;

  button.addEventListener('click', async function () {
    const isOpen = !panel.hidden;
    panel.hidden = isOpen;
    button.setAttribute('aria-expanded', String(!isOpen));
    if (isOpen) return;
    input.focus();
    if (entries.length) return;
    const response = await fetch('/search.json');
    entries = await response.json();
  });

  input.addEventListener('input', function () {
    const query = input.value.trim().toLowerCase();
    if (!query) {
      results.innerHTML = '';
      return;
    }
    const matches = entries.filter(function (entry) {
      return (entry.title + ' ' + entry.content).toLowerCase().includes(query);
    }).slice(0, 10);
    results.innerHTML = matches.map(function (entry) {
      return '<a class="search-result" href="' + entry.url + '"><strong>' + entry.title + '</strong><span>' + entry.content.slice(0, 120) + '</span></a>';
    }).join('') || '<p class="search-empty">No results</p>';
  });
})();
