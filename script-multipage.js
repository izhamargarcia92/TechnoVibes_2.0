(function(){
  document.querySelectorAll('a[href^="#"]').forEach(function(a){
    a.addEventListener('click', function(ev){
      ev.preventDefault();
      var id = this.getAttribute('href').slice(1);
      if (!id) { window.location.href = this.getAttribute('href'); return; }
      var el = document.getElementById(id);
      if (el) el.scrollIntoView({behavior:'smooth', block:'start'});
    });
  });
  try {
    var host = window.location.href;
    if (!host.startsWith('file:') && !host.includes('localhost')) {
      var q = document.getElementById('qr-img');
      if (q) q.src = 'https://chart.googleapis.com/chart?chs=260x260&cht=qr&chl=' + encodeURIComponent(host) + '&chld=L|1';
    }
  } catch(e){console.warn(e)}
})();