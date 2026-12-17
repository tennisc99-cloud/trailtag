{
const o = (window.UTM_CONFIG || {}).operator || {};
for (const el of document.querySelectorAll('[data-c]')) { const v = String(o[el.dataset.c] || (el.dataset.c === 'web' ? o.hoster : '') || '').trim(); el.textContent = v || el.dataset.m; if (!v && el.dataset.m) el.className = 'miss' }
for (const el of [document.getElementById('mail'), ...document.querySelectorAll('.mail')]) { const v = String(o.email || '').trim(); el.textContent = v || 'E-Mail ergänzen'; if (v) el.href = 'mailto:' + v; else el.classList.add('miss') }
}