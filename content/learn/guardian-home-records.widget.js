(function () {
  var sheet = document.getElementById('sheet'), btn = document.getElementById('sheet-copy'), status = document.getElementById('sheet-status');
  if (!navigator.clipboard) return; // the text can still be selected by hand
  btn.hidden = false;
  btn.addEventListener('click', function () {
    navigator.clipboard.writeText(sheet.textContent).then(function () {
      status.textContent = 'Copied. Paste it into your notes or a document.';
      if (typeof gtag === 'function') gtag('event', 'guardian_sheet_copied');
    }, function () {
      status.textContent = 'Copying was blocked. Select the text and copy it by hand.';
    });
  });
})();
