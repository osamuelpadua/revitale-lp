/* WhatsApp: cada página pode ter número e mensagem próprios em <body data-whatsapp="" data-wa-default="">.
   Número da clínica: troque o número aqui (só dígitos, com 55 e DDD). Vazio = os botões levam para a seção de contato. */
window.REVITALE = { whatsapp: '5598988808081', mensagem: 'Olá! Vim pelo site da Revitale e gostaria de agendar uma avaliação.' };
(function () {
  var cfg = window.REVITALE;
  var body = document.body.dataset;
  var num = (body.whatsapp || cfg.whatsapp || '').replace(/\D/g, '');
  var padrao = body.waDefault || cfg.mensagem;
  if (!num) return;
  document.querySelectorAll('[data-wa]').forEach(function (a) {
    var msg = a.getAttribute('data-wa-msg') || padrao;
    a.href = 'https://wa.me/' + num + '?text=' + encodeURIComponent(msg);
    a.target = '_blank';
    a.rel = 'noopener';
  });
  var label = document.querySelector('[data-wa-label]');
  if (label) {
    var d = num.slice(2);
    label.textContent = '(' + d.slice(0, 2) + ') ' + d.slice(2, d.length - 4) + '-' + d.slice(-4) + ' · WhatsApp';
  }
})();
