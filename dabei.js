// Zeigt die Zahl der Angemeldeten aus counter.json (wird täglich vom Google-Apps-Script aktualisiert).
(function () {
  var el = document.getElementById('dabei');
  if (!el || !window.fetch) return;
  var MIN = 10; // erst ab dieser Zahl anzeigen
  fetch('counter.json', { cache: 'no-store' })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (d) {
      if (!d || typeof d.count !== 'number' || d.count < MIN) return;
      el.innerHTML = '<b>' + d.count.toLocaleString('de-DE') + '</b> Nachbarinnen und Nachbarn sind schon dabei.';
      el.hidden = false;
    })
    .catch(function () {});
})();
