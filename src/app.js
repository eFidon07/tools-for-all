{
const $ = (s, e = document) => e.querySelector(s), form = $('form[data-tool]');
if (form) {
  const id = form.dataset.tool, key = 'oya:' + (form.dataset.key || id), out = $('#out'), spec = JSON.parse($('#spec').textContent);
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const num = v => { const n = parseFloat(String(v).replace(/[^0-9.]/g, '')); return isFinite(n) ? n : 0; };
  const N = v => '₦' + Math.round(v).toLocaleString('en-NG');
  const M = (c, v) => c + v.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const lines = v => String(v).split('\n').map(s => s.trim()).filter(Boolean);
  const day = v => v ? new Date(v + 'T12:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) : '';
  const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const big = (label, v, sub) => `<p class="big"><span>${label}</span><strong>${v}</strong>${sub ? `<small>${sub}</small>` : ''}</p>`;
  const list = a => `<dl>${a.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
  const bars = a => { const m = Math.max(...a.map(x => x[1]), 1e-9); return `<div class="bars">${a.map(([k, v, t]) => `<div><span>${k}</span><span>${t}</span><i style="width:${v / m * 100}%"></i></div>`).join('')}</div>`; };
  const table = (head, rows) => `<table><thead><tr>${head.map(x => `<th>${x}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table>`;

  const show = {
    paye(v) {
      const r = Calc.paye(v), m = x => N(x / 12);
      const names = ['First ₦800,000', 'Next ₦2.2m', 'Next ₦9m', 'Next ₦13m', 'Next ₦25m', 'Above ₦50m'];
      return big('Take-home pay each month', m(r.net), r.exempt ? 'No PAYE at or below the minimum wage.' : `${N(r.net)} a year`) +
        list([['Gross salary', m(r.gross)], ['PAYE tax', m(r.tax)], ['Pension', m(r.pension)], ...(v.nhf ? [['Housing fund', m(r.nhf)]] : []), ...(v.other ? [['Insurance', m(v.other)]] : []), ['Tax as a share of gross', (r.gross ? r.tax / r.gross * 100 : 0).toFixed(1) + '%']]) +
        (form.dataset.key ? '' : `<h3>Where the yearly tax comes from</h3>` + bars(r.bands.map((b, i) => [`${names[i]} at ${b.rate}%`, b.tax, N(b.tax)]).filter((_, i) => r.bands[i].part > 0)) + `<p>Taxable income is ${N(r.taxable)} after ${N(r.relief)} rent relief.</p>`);
    },
    rent(v) { const r = Calc.rent(v); return big('Total to move in', N(r.total), `Save ${N(r.monthly)} a month to get there`) + bars([['Rent', r.base, N(r.base)], ['Agency', r.agency, N(r.agency)], ['Legal', r.legal, N(r.legal)], ['Caution deposit', v.caution, N(v.caution)], ['Service charge', v.service, N(v.service)]]) + list([['Still to save', N(r.need)], ['Cost to renew each year', N(r.renewal)]]); },
    loan(v) {
      const r = Calc.loan(v), rows = r.rows;
      return big('Monthly repayment', N(r.pay), `${N(r.total)} repaid in total`) + list([['Interest', N(r.interest)], ['Upfront fees', N(r.fees)], ['Same rate, reducing balance', N(r.reducing) + ' a month'], ['Same rate, flat', N(r.flat) + ' a month']]) +
        `<details><summary>Month by month</summary>${table(['Month', 'Interest', 'Principal', 'Still owed'], rows.map(x => [x.k, N(x.int), N(x.principal), N(x.bal)]))}</details>`;
    },
    duty(v) { const r = Calc.duty(v); return big('Estimated charges', N(r.total), `Landed cost ${N(r.landed)}`) + bars([['Import duty', r.duty, N(r.duty)], ...(r.levy ? [['Extra levy', r.levy, N(r.levy)]] : []), ['VAT', r.vat, N(r.vat)], ['Surcharge', r.surcharge, N(r.surcharge)], ['FOB levy', r.ciss, N(r.ciss)], ['ECOWAS levy', r.etls, N(r.etls)]]) + list([['CIF value', N(r.cif)]]); },
    rate(v) { const r = Calc.rate(v), c = esc(v.cur); return big('Charge at least', M(c, r.hourly) + ' an hour', `${M(c, r.daily)} for a full day of client work`) + list([['Bill each year', M(c, r.need)], ['Bill each month', M(c, r.monthly)], ['Working weeks', r.weeks], ['Billable hours a year', Math.round(r.hours).toLocaleString('en-US')]]); },
    cgpa(v) { const r = Calc.cgpa(v); return big('Your CGPA', r.cgpa.toFixed(2), r.cls) + list([['GPA this semester', r.gpa.toFixed(2)], ['Points this semester', r.pts], ['Units this semester', r.units], ['Total units', r.all]]); },
    jamb(v) { const r = Calc.jamb(v); return big('Your aggregate', r.total.toFixed(2), r.weights === 100 ? 'out of 100' : `The shares add up to ${r.weights}%. They should add up to 100%.`) + bars([['JAMB', r.j, r.j.toFixed(2)], ['Post-UTME', r.p, r.p.toFixed(2)], ...(v.wo ? [["O'level", r.o, r.o.toFixed(2)]] : [])]); },
    invoice(v) {
      const r = Calc.invoice(v), c = v.cur, br = s => lines(s).map(esc).join('<br>');
      return `<h2>Invoice</h2><p>${esc(v.no)}${v.date ? '<br>Issued ' + day(v.date) : ''}${v.due ? '<br>Due ' + day(v.due) : ''}</p><div class="two"><p><b>From</b><br>${br(v.from)}</p><p><b>Bill to</b><br>${br(v.to)}</p></div>` +
        table(['Item', 'Qty', 'Price', 'Total'], v.rows.map(x => [esc(x.desc), x.qty, M(c, x.price), M(c, x.qty * x.price)])) +
        list([['Subtotal', M(c, r.sub)], ...(r.off ? [['Discount', '-' + M(c, r.off)]] : []), ...(r.vat ? [[`Tax (${v.vat}%)`, M(c, r.vat)]] : []), ...(v.paid ? [['Already paid', '-' + M(c, v.paid)]] : []), ['<b>Amount due</b>', `<b>${M(c, r.due)}</b>`]]) + `<p>${br(v.notes)}</p>`;
    },
    contract(v) {
      const a = esc(v.freelancer) || 'the freelancer', b = esc(v.client) || 'the client', s = [
        ['The parties', `This agreement is between ${a} ("the Freelancer") and ${b} ("the Client")${v.date ? `. It starts on ${day(v.date)}` : ''}.`],
        ['The work', `The Freelancer will deliver: ${esc(v.work)}`],
        ['Timing', `${v.end ? `Delivery is due by ${day(v.end)}.` : 'The parties will agree a delivery date in writing.'} If the Client is late with content, access or feedback, the date moves by the same number of days.`],
        ['Fee and payment', `The total fee is ${esc(v.fee)}. ${v.deposit ? `${Math.min(100, v.deposit)}% is due before work starts${v.deposit < 100 ? ', and the rest on delivery' : ''}.` : 'It is due on delivery.'} Each invoice is payable within ${v.days} days. The Freelancer may pause work while an invoice is overdue.`],
        ['Changes', `The fee covers ${v.revisions} round${v.revisions === 1 ? '' : 's'} of changes to the agreed work. Anything beyond that, or outside the work described above, will be quoted and agreed in writing first.`],
        ['Ownership', 'The Freelancer owns the work until the full fee is paid. Ownership of the final deliverables then passes to the Client. The Freelancer may show the finished work in a portfolio unless the Client objects in writing.'],
        ['Confidentiality', 'Each party will keep private information received from the other confidential and use it only for this work.'],
        ['Ending the agreement', `Either party may end this agreement with ${v.notice} days of written notice. The Client will pay for all work done up to that date.`],
        ['Governing law', `This agreement is governed by the laws of ${esc(v.law)}. The parties will first try to settle any dispute by talking in good faith.`]];
      return `<h2>Freelance service agreement</h2><ol>${s.map(([h, t]) => `<li><b>${h}.</b> ${t}</li>`).join('')}</ol><div class="two sign"><p>Freelancer signature and date</p><p>Client signature and date</p></div>`;
    },
    cv(v) {
      return `<h2>${esc(v.name)}</h2><p>${esc(v.title)}<br>${esc(v.contact)}</p>` + (v.summary ? `<h3>Summary</h3><p>${esc(v.summary)}</p>` : '') +
        (v.rows.length ? '<h3>Experience</h3>' + v.rows.map(r => `<p><b>${esc(r.role)}</b>${r.org ? ', ' + esc(r.org) : ''}${r.when ? `<br>${esc(r.when)}` : ''}</p><ul>${lines(r.did).map(x => `<li>${esc(x)}</li>`).join('')}</ul>`).join('') : '') +
        (v.skills ? `<h3>Skills</h3><p>${esc(v.skills)}</p>` : '') + (v.edu ? `<h3>Education</h3>${lines(v.edu).map(x => `<p>${esc(x)}</p>`).join('')}` : '');
    }
  };

  const box = $('#rows'); let count = 0;
  const addRow = (vals = []) => {
    const k = count++, d = document.createElement('div'); d.className = 'row ' + id;
    d.innerHTML = spec.rows.cols.map(([c, label, t], i) => { const n = `r${k}-${c}`, x = esc(vals[i] ?? '');
      const el = t === 'area' ? `<textarea id="${n}" data-c="${c}" rows="3">${x}</textarea>` : t === 'grade' ? `<select id="${n}" data-c="${c}">${[...'ABCDEF'].map(g => `<option${g === (vals[i] || 'A') ? ' selected' : ''}>${g}</option>`).join('')}</select>` : `<input id="${n}" data-c="${c}" data-t="${t}" ${t === 'num' ? 'inputmode="decimal"' : ''} value="${x}">`;
      return `<label for="${n}" class="c-${c}">${label}${el}</label>`; }).join('') + `<button type="button" class="del" aria-label="Remove this row">Remove</button>`;
    box.append(d); return d;
  };
  const rowVals = raw => box ? [...box.children].map(d => { const o = {}; for (const e of d.querySelectorAll('[data-c]')) o[e.dataset.c] = !raw && e.dataset.t === 'num' ? num(e.value) : e.value; return o; }) : [];
  const read = () => {
    const v = {}; for (const f of spec.fields) { const e = form.elements[f[0]], t = f[4] || 'num'; v[f[0]] = !e ? f[2] : t === 'check' ? e.checked : t === 'num' ? num(e.value) : e.value; }
    v.rows = rowVals(); return v;
  };
  const draw = () => { out.innerHTML = show[id](read()); };
  const save = () => { try { const f = {}; for (const s of spec.fields) { const e = form.elements[s[0]]; if (e) f[s[0]] = s[4] === 'check' ? e.checked : e.value; } localStorage.setItem(key, JSON.stringify({ f, r: rowVals(1) })); } catch {} };
  const fill = (f, rows) => {
    for (const s of spec.fields) { const e = form.elements[s[0]]; if (!e || f[s[0]] === undefined) continue; if (s[4] === 'check') e.checked = f[s[0]]; else e.value = (s[4] || 'num') === 'num' ? tidy(f[s[0]]) : f[s[0]]; }
    if (box) { box.innerHTML = ''; rows.forEach(addRow); }
  };
  const tidy = v => num(v).toLocaleString('en-US', { maximumFractionDigits: 4 });
  const defaults = () => {
    const f = Object.fromEntries(spec.fields.map(s => [s[0], s[2]])), t = new Date(), w = new Date(t); w.setDate(w.getDate() + (id === 'invoice' ? 7 : 28));
    for (const s of spec.fields) if (s[4] === 'date') f[s[0]] = iso(s[0] === 'date' ? t : w);
    fill(f, spec.rows ? spec.rows.data : []);
  };
  defaults();
  try { const s = JSON.parse(localStorage.getItem(key)); if (s) fill(s.f, (s.r || []).map(o => spec.rows.cols.map(c => o[c[0]]))); } catch {}
  draw();
  const change = () => { draw(); save(); };
  form.addEventListener('input', change); form.addEventListener('change', change);
  form.addEventListener('submit', e => e.preventDefault());
  form.addEventListener('focusout', e => { if (e.target.matches('[data-t=num]')) e.target.value = tidy(e.target.value); });
  form.addEventListener('click', e => {
    if (e.target.matches('.del')) { e.target.closest('.row').remove(); change(); }
    if (e.target.matches('#add')) { addRow().querySelector('input').focus(); change(); }
    if (e.target.matches('#reset')) { try { localStorage.removeItem(key); } catch {} defaults(); draw(); }
    if (e.target.matches('#clear')) { fill(Object.fromEntries(spec.fields.filter(s => typeof s[4] !== 'object').map(s => [s[0], s[4] === 'check' ? false : (s[4] || 'num') === 'num' ? 0 : ''])), []); if (box) addRow(); change(); }
  });
  const copy = $('#copy'), print = $('#print');
  if (copy) copy.onclick = async () => { try { await navigator.clipboard.writeText(out.innerText); copy.textContent = 'Copied'; } catch { copy.textContent = 'Select the text to copy it'; } setTimeout(() => copy.textContent = 'Copy text', 2000); };
  if (print) { print.hidden = self !== top; print.onclick = () => window.print(); }
}
}
