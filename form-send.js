/* Emails the demo and contact forms to the logee inbox through FormSubmit (formsubmit.co).
   The first submission from the live site triggers an activation email to this address;
   nothing is delivered until the link in it is clicked. */
var FORM_ENDPOINT = 'https://formsubmit.co/ajax/admin@logee.ai';

function sendForm(form, successEl, fields) {
  var btn = form.querySelector('button[type="submit"]'), label = btn.textContent;
  var err = form.querySelector('.send-error');
  if (err) err.remove();
  if (btn.disabled) return;
  btn.disabled = true;
  btn.textContent = 'Sending…';
  var stop = new AbortController(), timer = setTimeout(function () { stop.abort(); }, 20000);

  fetch(FORM_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
    body: JSON.stringify(fields),
    signal: stop.signal
  }).then(function (r) {
    return r.json().then(function (d) {
      if (!r.ok || String(d.success) !== 'true') throw new Error(d.message || 'Not sent');
    });
  }).then(function () {
    form.style.display = 'none';
    successEl.classList.add('show');
  }).catch(function () {
    /* keep what they typed, and offer the same message as a normal email */
    var body = Object.keys(fields).filter(function (k) { return k[0] !== '_' && fields[k]; })
      .map(function (k) { return k + ': ' + fields[k]; }).join('\n');
    var p = document.createElement('p'), a = document.createElement('a');
    p.className = 'send-error';
    p.setAttribute('role', 'alert');
    p.style.cssText = 'margin:14px 0 0;color:#b92d1c;font-weight:600;text-align:center';
    a.href = 'mailto:admin@logee.ai?subject=' + encodeURIComponent(fields._subject) + '&body=' + encodeURIComponent(body);
    a.textContent = 'email it to admin@logee.ai';
    p.append('That didn’t send. Please try again, or ', a, '.');
    btn.after(p);
  }).finally(function () {
    clearTimeout(timer);
    btn.disabled = false;
    btn.textContent = label;
  });
}
