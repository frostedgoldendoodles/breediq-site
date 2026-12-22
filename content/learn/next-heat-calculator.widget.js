(function () {
  var DAY = 864e5;
  function parse(iso) { var p = iso.split('-').map(Number); return Date.UTC(p[0], p[1] - 1, p[2]); }
  // Same day N months on, held to the last day of a shorter month.
  function addMonths(t, n) {
    var d = new Date(t), last = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + n + 1, 0)).getUTCDate();
    return Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + n, Math.min(d.getUTCDate(), last));
  }
  // heats: [{ date: 'YYYY-MM-DD', litter: bool }] in any order. Times are UTC midnights.
  // One heat uses the published 5-12 month range (Concannon 2011). Otherwise only her own gaps count.
  function nextHeat(heats) {
    var seen = {}, list = [];
    heats.forEach(function (h) {
      var t = parse(h.date);
      if (seen[t]) { seen[t].litter = seen[t].litter || h.litter; return; }
      list.push(seen[t] = { t: t, litter: h.litter });
    });
    list.sort(function (a, b) { return a.t - b.t; });
    var last = list[list.length - 1], gaps = list.slice(1).map(function (h, i) {
      return { from: list[i].t, to: h.t, days: Math.round((h.t - list[i].t) / DAY), litter: list[i].litter };
    });
    var out = { gaps: gaps, afterLitter: last.litter };
    if (!gaps.length) {
      out.start = addMonths(last.t, 5); out.end = addMonths(last.t, 12);
      out.common = [addMonths(last.t, 6), addMonths(last.t, 7)];
      return out;
    }
    var days = gaps.map(function (g) { return g.days; });
    var min = Math.min.apply(null, days), max = Math.max.apply(null, days);
    out.start = last.t + min * DAY; out.end = last.t + max * DAY;
    out.average = Math.round((last.t - list[0].t) / DAY / gaps.length);
    // Prompts to re-check the dates, not medical cutoffs.
    out.checkShort = min < 90;
    out.checkLong = gaps.length > 1 && max >= 1.8 * min;
    return out;
  }
  if (typeof module !== 'undefined') { module.exports = nextHeat; return; }

  var form = document.getElementById('heat'), rows = document.getElementById('heat-rows'), out = document.getElementById('heat-out');
  var fmt = new Intl.DateTimeFormat('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
  function show(t) { return fmt.format(new Date(t)); }
  function add(parent, tag, text, cls) {
    var el = document.createElement(tag);
    if (text) el.textContent = text;
    if (cls) el.className = cls;
    parent.appendChild(el);
    return el;
  }
  var now = new Date(), today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  function limit() { rows.querySelectorAll('[type=date]').forEach(function (i) { i.max = new Date(today).toISOString().slice(0, 10); }); }
  limit();

  document.getElementById('heat-add').addEventListener('click', function () {
    var row = rows.children[0].cloneNode(true), input = row.querySelector('[type=date]');
    input.value = ''; input.required = false; row.querySelector('[type=checkbox]').checked = false;
    input.setAttribute('aria-label', 'First day of heat ' + (rows.children.length + 1));
    rows.appendChild(row);
    input.focus();
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var heats = Array.from(rows.children).map(function (r) {
      return { date: r.querySelector('[type=date]').value, litter: r.querySelector('[type=checkbox]').checked };
    }).filter(function (h) { return h.date; });
    var r = nextHeat(heats), n = r.gaps.length;
    out.textContent = '';
    add(out, 'p', r.start === r.end ? 'Around ' + show(r.start) : show(r.start) + ' to ' + show(r.end), 'text-2xl font-bold text-slate-100');
    if (!n) add(out, 'p', 'This is the general range for dogs, 5 to 12 months. Most common is 6 to 7 months: ' + show(r.common[0]) + ' to ' + show(r.common[1]) + '. Add an earlier heat to use her own pattern.');
    else if (n === 1) add(out, 'p', 'This repeats her one known gap of ' + r.gaps[0].days + ' days. One gap is not a pattern yet, so start watching well before this date.');
    else add(out, 'p', 'This window runs from her shortest gap to her longest. Her average is ' + r.average + ' days. She can still fall outside it, so start watching early.');
    if (r.end < today) add(out, 'p', 'This has already passed. Check whether a heat was missed or not written down. If you are sure she has not been in heat since, mention it to your vet.', 'font-semibold text-slate-100');
    else if (r.start <= today) add(out, 'p', 'You are inside this window now.', 'font-semibold text-slate-100');
    if (r.checkShort) add(out, 'p', 'Two of these dates are less than 90 days apart. Check that they are not the same heat or a typing slip.');
    if (r.checkLong) add(out, 'p', 'Her longest gap is close to twice her shortest, or more. A heat may be missing from your list.');
    if (r.afterLitter) add(out, 'p', 'Her last heat led to a litter. In one study the next heat came later after a pregnancy, but others found no real difference. Allow extra time.');
    if (n) {
      var table = add(out, 'table'), head = add(add(table, 'thead'), 'tr'), body = add(table, 'tbody');
      ['From', 'To', 'Gap'].forEach(function (h) { add(head, 'th', h).scope = 'col'; });
      r.gaps.forEach(function (g) {
        var tr = add(body, 'tr');
        add(tr, 'td', show(g.from)); add(tr, 'td', show(g.to));
        add(tr, 'td', g.days + ' days' + (g.litter ? ', after a litter' : ''));
      });
    }
    if (typeof gtag === 'function') gtag('event', 'next_heat_calculated', { method: n > 1 ? 'pattern' : n ? 'one_gap' : 'general_range' });
  });
})();
