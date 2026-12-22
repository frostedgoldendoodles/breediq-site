(function () {
  // Days from the given date: [earliest, likely, latest].
  // Breeding: AKC 58-72, midpoint 63. Ovulation: 63, give or take 2.
  var WINDOWS = { breeding: [58, 63, 72], ovulation: [61, 63, 65] };
  function dueDates(iso, kind) {
    var p = iso.split('-').map(Number);
    return WINDOWS[kind].map(function (n) { return new Date(Date.UTC(p[0], p[1] - 1, p[2] + n)); });
  }
  if (typeof module !== 'undefined') { module.exports = dueDates; return; }
  var fmt = new Intl.DateTimeFormat('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
  document.getElementById('due').addEventListener('submit', function (e) {
    e.preventDefault();
    var f = e.target, d = dueDates(f.date.value, f.kind.value).map(function (x) { return fmt.format(x); });
    var out = document.getElementById('due-out');
    out.innerHTML = '<p class="text-2xl font-bold text-slate-100"></p><p></p><p></p>';
    out.children[0].textContent = 'Around ' + d[1];
    out.children[1].textContent = 'Normal window: ' + d[0] + ' to ' + d[2] + '.';
    out.children[2].textContent = 'Have your whelping area and supplies ready before ' + d[0] + '.';
    if (typeof gtag === 'function') gtag('event', 'due_date_calculated', { method: f.kind.value });
  });
})();
