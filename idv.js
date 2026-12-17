/* idv.js — Portal 0.10.0: a parte de PROJETOS (identidade visual). Carregado pela página só para quem vê essa parte.
 * Desenho aprovado no canvas "Portal do cliente · Projetos de identidade visual" (16/12): Processo numa página, Entrega com uma tela
 * por seção (Cores, Tipografia, 01 Logos, 02 Grafismos, 03 Aplicações, Manual), a peça como página de produto, azul do formulário.
 * 0.11.0: Etapas, Entrega liberada pelo Sarau e a versão editável (rascunho → Mandar para o cliente). */
window.PortalIdv = function (A) {
  'use strict';
  var S = A.S, esc = A.esc;
  var st = document.createElement('style');
  st.textContent = [
    '.cla .idv{--acc:#2E6E8C;--acc-soft:#E6F2F8;--acc-fg:#1F4E66;--acc-l:#B9D7E5;--acc-t:#fff}.esc .idv{--acc:#BFE4F3;--acc-soft:#1D2A30;--acc-fg:#BFE4F3;--acc-l:#4F7080;--acc-t:#13232A}',
    '.idv .selo{background:#BFE4F3;color:#5A5751}.esc .idv .selo{background:#9FCFE3;color:#2F2E2B}.idv .selo svg{fill:currentColor}.iv-ni b{width:18px;flex:none;font-weight:500;font-size:12.5px;color:var(--faint);text-align:center}.iv-ni[aria-current=page] b{color:var(--fg)}',
    '.idv .bp{background:var(--acc);border-color:var(--acc);color:var(--acc-t);border-radius:10px}.idv .b{border-radius:10px}',
    '.iv-m{flex:1;min-height:0;overflow:auto}.iv-pg{padding:36px 40px 64px}',
    '.iv-pr{max-width:760px;display:flex;flex-direction:column;gap:22px;min-width:0}.iv-pr h1{margin:0;font-size:28px;font-weight:600;letter-spacing:-.02em;line-height:1.15}.iv-pr p{margin:0}',
    '.iv-ol{list-style:none;margin:0;padding:0}.iv-li{display:grid;grid-template-columns:24px minmax(0,1fr);column-gap:16px}',
    '.iv-mk{display:flex;flex-direction:column;align-items:center}.iv-mk i{width:24px;height:24px;border-radius:50%;box-sizing:border-box;display:flex;align-items:center;justify-content:center;font-style:normal;font-size:11px;flex:none;border:1px solid var(--line3);color:var(--faint)}',
    '.iv-mk i.f{background:var(--acc-soft);border-color:var(--acc-l);color:var(--acc-fg)}.iv-mk i.a{background:var(--acc);border-color:var(--acc);color:var(--acc-t)}.iv-mk s{flex:1;width:1px;background:var(--line3);text-decoration:none}',
    '.iv-et{display:flex;flex-direction:column;gap:6px;padding-bottom:18px;min-width:0}.iv-eh{display:flex;align-items:baseline;gap:10px;min-height:24px;flex-wrap:wrap}.iv-et b{font-size:15.5px;font-weight:600}.iv-st{font-size:13px;color:var(--grn)}.iv-st.a{color:var(--acc-fg)}.iv-dt{font-size:13px;color:var(--faint)}.iv-tx{font-size:13.5px;line-height:1.5;color:var(--muted);max-width:62ch}.iv-li.d .iv-et b{color:var(--muted)}' +
    '.iv-rd{display:flex;gap:8px;flex-wrap:wrap;margin-top:2px}.iv-r{display:inline-flex;align-items:baseline;gap:6px;height:30px;align-items:center;padding:0 11px;border-radius:8px;border:1px solid var(--line3);font-size:13px;color:var(--muted);text-decoration:none}.iv-r b{font-size:13px;color:var(--fg)}a.iv-r:hover{border-color:var(--acc-l)}.iv-r.ok{background:var(--acc-soft);border-color:var(--acc-l);color:var(--acc-fg)}.iv-bt1{align-self:flex-start;margin-top:2px}',
    '.iv-ap{display:flex;gap:10px;flex-wrap:wrap;margin-top:2px}.iv-ap a{display:flex;align-items:center;gap:10px;max-width:280px;padding:4px 12px 4px 4px;border:1px solid var(--line3);border-radius:10px;color:inherit;text-decoration:none;font-size:13px}.iv-ap a span:last-child{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.iv-ap a:hover{border-color:var(--acc-l)}.iv-ap img,.iv-ph{width:64px;height:36px;flex:none;object-fit:cover;border-radius:6px;background:var(--chip);display:block}' +
    /* edição e barra do Sarau */
    '.iv-eb{display:flex;align-items:center;gap:16px;flex-wrap:wrap;padding:8px 40px;border-bottom:1px solid var(--line);font-size:13px;color:var(--muted);background:var(--acc-soft)}.iv-eb-m{color:var(--fg)}.iv-eb-l{color:var(--muted)}.iv-eb-b{margin-left:auto;display:flex;gap:8px}.iv-eb .b{min-height:32px;height:32px;padding:0 14px;font-size:13px}' +
    '.iv-inp{width:100%;box-sizing:border-box;height:34px;padding:0 10px;border:1px solid var(--line3);border-radius:8px;background:var(--bg);color:var(--fg);font:inherit;font-size:14px}.iv-inp:focus{outline:2px solid var(--acc);outline-offset:1px;border-color:transparent}.iv-ta{height:auto;padding:8px 10px;line-height:1.45;resize:vertical;font-size:13.5px}.iv-ee{display:grid;grid-template-columns:minmax(0,1fr) 190px;gap:8px}' +
    '.iv-ctl{display:flex;gap:4px}.iv-ctl button{width:30px;height:30px;display:inline-flex;align-items:center;justify-content:center;border:1px solid var(--line3);border-radius:8px;background:none;color:var(--muted);cursor:pointer;padding:0}.iv-ctl button:hover{color:var(--fg);border-color:var(--acc-l)}.iv-ctl button[aria-pressed=true]{background:var(--acc-soft);color:var(--acc-fg);border-color:var(--acc-l)}' +
    '.iv-oc>*:not(.iv-ctl){opacity:.45}.iv-el{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:8px}.iv-el li{display:grid;grid-template-columns:auto minmax(0,320px) auto;gap:8px;align-items:center}.iv-ed .iv-lc,.iv-ed .iv-ca{cursor:default}.iv-ed .iv-lb{border:0;cursor:pointer;width:100%}' +
    '.iv-gira{display:inline-flex;animation:ivg 1s linear infinite}@keyframes ivg{to{transform:rotate(360deg)}}@media (prefers-reduced-motion:reduce){.iv-gira{animation-duration:3s}}.iv-ni[disabled]{cursor:progress;opacity:1;color:var(--fg)}' +
    /* topo: a marca na coluna do menu, as abas na coluna do conteúdo; selo e avatar do mesmo tamanho, com contraste no escuro */
    '.idv .top .lock{min-width:220px}.idv .lock b{font-size:14px;font-weight:600}.idv .lock .av{width:28px!important;height:28px!important;flex-basis:28px}.esc .idv .lock .av{background:#3A3733!important;color:#F3F0EA!important}.cla .idv .lock .av{box-shadow:0 0 0 2px var(--bg),inset 0 0 0 1px rgba(0,0,0,.08)}',
    '.iv-g{display:grid;grid-template-columns:224px minmax(0,1fr);gap:40px}.iv-lado .iv-lido{margin-top:4px}.iv-nav{position:sticky;top:0;align-self:start;display:flex;flex-direction:column;gap:2px;font-size:14px}',
    '.iv-ni{display:flex;gap:12px;align-items:center;padding:8px 10px;margin:0 -10px;border:0;border-radius:8px;background:none;color:var(--muted);font:inherit;font-size:14px;text-align:left;cursor:pointer;text-decoration:none}.iv-ni:hover{background:var(--hover)}.iv-ni[aria-current=page]{background:var(--acc-soft);color:var(--fg)}',
    '.iv-ni svg{flex:none}.iv-ni span{flex:1}.iv-ni small{color:var(--faint);font-size:12.5px}.iv-sep{border-top:1px solid var(--line3);margin:12px 0 10px}.iv-lido{font-size:12px;color:var(--faint);margin-top:10px;line-height:1.5}',
    '.iv-sec{display:flex;flex-direction:column;gap:18px;min-width:0}.iv-h{display:flex;align-items:baseline;gap:14px;flex-wrap:wrap}.iv-h small{color:var(--faint);font-size:14px}.iv-h h2{margin:0;font-size:28px;font-weight:600;letter-spacing:-.02em}.iv-h a{margin-left:auto;font-size:13.5px;color:var(--acc-fg);text-decoration:none}',
    '.iv-c2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.iv-cg{height:190px;border-radius:12px;padding:18px;box-sizing:border-box;display:flex;flex-direction:column;justify-content:flex-end;gap:4px}.iv-cg b{font-size:18px;font-weight:600}.iv-cg span{font-size:12.5px;opacity:.85}',
    '.iv-c5{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:12px}.iv-cp{display:flex;flex-direction:column;gap:6px;font-size:12px;color:var(--muted);line-height:1.5}.iv-cp i{height:80px;border-radius:10px;box-shadow:inset 0 0 0 1px rgba(128,128,128,.18)}.iv-cp b{color:var(--fg);font-size:13.5px;font-weight:600}',
    '.iv-tl{list-style:none;margin:0;padding:0}.iv-tl li{display:grid;grid-template-columns:220px minmax(0,1fr) auto;gap:16px;align-items:center;padding:12px 0;border-top:1px solid var(--line3)}.iv-tl b{font-size:15px;font-weight:600}.iv-tl span{font-size:13.5px;color:var(--muted)}.iv-tl a{font-size:13.5px;color:var(--acc-fg);text-decoration:none}',
    '.iv-lg{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:24px;align-items:start}.iv-gp{display:flex;flex-direction:column;gap:10px}.iv-gp+.iv-gp{margin-top:22px}.iv-gh{display:flex;align-items:baseline;gap:10px;border-bottom:1px solid var(--line3);padding-bottom:6px}.iv-gh h3{margin:0;font-size:15px;font-weight:600}.iv-gh small{font-size:12.5px;color:var(--faint)}',
    '.iv-g3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}.iv-lc{display:flex;flex-direction:column;gap:6px;padding:0;border:0;background:none;color:inherit;font:inherit;font-size:13px;text-align:left;cursor:pointer}',
    '.iv-lb{height:150px;border-radius:12px;display:flex;align-items:center;justify-content:center;padding:18px;box-sizing:border-box}.iv-lb img{max-width:100%;max-height:100%;object-fit:contain}.iv-lc[aria-pressed=true] .iv-lb,.iv-lb[aria-pressed=true]{box-shadow:0 0 0 2px var(--bg),0 0 0 4px var(--acc)}',
    '.iv-as{position:sticky;top:0;margin-top:38px;display:flex;flex-direction:column;gap:12px;background:var(--card);border:1px solid var(--line3);border-radius:14px;padding:14px}.iv-dots{display:flex;gap:8px;flex-wrap:wrap}.iv-dot{width:26px;height:26px;border-radius:50%;border:0;cursor:pointer;box-shadow:inset 0 0 0 1px rgba(128,128,128,.3)}.iv-dot[aria-pressed=true]{box-shadow:0 0 0 2px var(--card),0 0 0 4px var(--acc)}',
    '.iv-ar{display:flex;flex-direction:column;gap:4px;padding-top:10px;border-top:1px solid var(--line3);font-size:13.5px}.iv-ar b{font-weight:600}.iv-ar span{display:flex;gap:14px}.iv-ar a{color:var(--acc-fg);text-decoration:none}.iv-ar em{font-style:normal;color:var(--faint)}',
    '.iv-ch{display:flex;gap:6px;flex-wrap:wrap}.iv-chip{height:32px;padding:0 12px;border-radius:8px;border:1px solid var(--line3);background:none;color:var(--fg);font:inherit;font-size:13px;cursor:pointer}.iv-chip[aria-pressed=true]{background:var(--acc-soft);border-color:var(--acc-l)}',
    '.iv-g6{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:12px}.iv-g6 span{aspect-ratio:1;border-radius:10px;background:#F6F4F1;display:flex;align-items:center;justify-content:center;padding:12px;box-sizing:border-box}.iv-g6 img{max-width:100%;max-height:100%}.iv-nota{font-size:13.5px;color:var(--muted)}.iv-nota a{color:var(--acc-fg);text-decoration:none}',
    '.iv-cat{margin:8px 0 0;font-size:15px;font-weight:600;color:var(--muted)}.iv-ac{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px}.iv-ca{display:flex;flex-direction:column;gap:6px;padding:0;border:0;background:none;color:inherit;font:inherit;text-align:left;cursor:pointer}',
    '.iv-ca i{display:flex;align-items:center;justify-content:center;aspect-ratio:4/3;border-radius:12px;overflow:hidden;background:var(--chip);font-style:normal;font-size:13px;color:var(--faint)}.iv-ca img{width:100%;height:100%;object-fit:cover;display:block}.iv-ca b{font-weight:500;font-size:15px}.iv-ca small{font-size:13px;color:var(--faint)}',
    '.iv-pc{padding:24px 40px 40px;display:flex;flex-direction:column;gap:16px}.iv-bc{display:flex;gap:12px;align-items:center;font-size:13.5px}.iv-bc button{padding:0;border:0;background:none;color:var(--acc-fg);font:inherit;cursor:pointer}.iv-bc span{color:var(--faint)}',
    '.iv-pg2{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);gap:40px;align-items:start}.iv-fr{height:min(560px,calc(100vh - 230px));min-height:320px;border-radius:16px;overflow:hidden;background:var(--chip);display:flex;align-items:center;justify-content:center;color:var(--faint);font-size:14px}.iv-fr img{width:100%;height:100%;object-fit:contain;display:block}',
    '.iv-mi{display:flex;gap:8px;margin-top:12px}.iv-mi button{width:84px;height:60px;padding:0;border:0;border-radius:8px;overflow:hidden;cursor:pointer;background:var(--chip)}.iv-mi button[aria-pressed=true]{box-shadow:0 0 0 2px var(--bg),0 0 0 4px var(--acc)}.iv-mi img{width:100%;height:100%;object-fit:cover}',
    '.iv-in{display:flex;flex-direction:column;gap:16px;min-width:0}.iv-tag{align-self:flex-start;font-size:12px;padding:3px 9px;border-radius:6px;background:var(--acc-soft);color:var(--acc-fg)}.iv-in h1{margin:0;font-size:30px;font-weight:600;letter-spacing:-.02em}',
    '.iv-dl{margin:0;display:grid;grid-template-columns:110px minmax(0,1fr);font-size:14px}.iv-dl dt{color:var(--muted);padding:10px 0;border-top:1px solid var(--line3)}.iv-dl dd{margin:0;padding:10px 0;border-top:1px solid var(--line3);line-height:1.5}.iv-bt{display:flex;gap:10px;flex-wrap:wrap}',
    '.iv-mw{position:relative;border-radius:12px;overflow:hidden;background:var(--chip)}.iv-man{display:block;width:100%;height:calc(100dvh - var(--iv-mt,240px) - 24px);min-height:420px;border:0}' +
    '.iv-mw:fullscreen{border-radius:0;background:#000}.iv-mw:fullscreen .iv-man{height:100vh;min-height:0}.iv-h .iv-tc{margin-left:auto;display:inline-flex;align-items:center;gap:6px;background:none;border:0;color:inherit;font:inherit;font-size:13.5px;color:var(--acc-fg);cursor:pointer;padding:0}.iv-h .iv-tc+a{margin-left:0}.iv-h .iv-tc:hover{text-decoration:underline}.iv-vz{padding:60px 0;color:var(--muted);font-size:14px}',
    '@media (max-width:860px){.iv-pg,.iv-pc{padding:18px 16px 110px}.iv-g{grid-template-columns:1fr;gap:16px}.iv-nav{position:static;flex-direction:row;overflow:auto;gap:4px}.iv-ni{margin:0;white-space:nowrap}.iv-ni small,.iv-sep,.iv-lido{display:none}',
    '.iv-c5{grid-template-columns:repeat(3,minmax(0,1fr))}.iv-lg,.iv-pg2,.iv-c2{grid-template-columns:1fr}.iv-as{position:static;margin:0}.iv-g3,.iv-ac,.iv-ap{grid-template-columns:repeat(2,minmax(0,1fr))}.iv-g6{grid-template-columns:repeat(3,minmax(0,1fr))}.iv-tl li{grid-template-columns:1fr}.iv-eb{padding:8px 16px}.iv-eb-b{margin-left:0}.iv-ee{grid-template-columns:1fr}.iv-lado{display:none}.idv .top .lock{min-width:0}}'
  ].join('');
  document.head.appendChild(st);

  var I = function (d) { return '<svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>'; };
  var IC = { conceito: I('<path d="M5 6.5h4v4H6.5L5.5 14M11.5 6.5h4v4H13l-1 3.5"/>'), cores: I('<circle cx="10" cy="10" r="6.5"/><path d="M10 3.5a6.5 6.5 0 0 1 0 13z" fill="currentColor"/>'),
    tipografia: I('<path d="M3.5 15l3.5-10 3.5 10M4.8 11.5h4.4M13 15V9.5M13 11.2c0-1 1-1.7 2-1.7s2 .7 2 2V15"/>'), logos: I('<path d="M10 3.5l6.5 6.5-6.5 6.5-6.5-6.5z"/><circle cx="10" cy="10" r="2"/>'),
    grafismos: I('<path d="M3 12.5c1.8-4.5 3.6-4.5 4.8 0s3.2 4.5 4.8 0 3.2-4.5 4.4-1.5"/>'), aplicacoes: I('<rect x="3.5" y="6.5" width="9" height="10" rx="1.5"/><path d="M7 4h8a1.5 1.5 0 0 1 1.5 1.5V13"/>'),
    manual: I('<path d="M3.5 4.5h4.5a2 2 0 0 1 2 2v10a1.5 1.5 0 0 0-1.5-1.5h-5zM16.5 4.5H12a2 2 0 0 0-2 2v10a1.5 1.5 0 0 1 1.5-1.5h5z"/>'), drive: I('<path d="M3.5 6a1 1 0 0 1 1-1H8l1.5 2h6a1 1 0 0 1 1 1v6.5a1 1 0 0 1-1 1h-11a1 1 0 0 1-1-1z"/>'),
    ler: I('<path d="M16 10a6 6 0 1 1-1.8-4.3M16 4v3.5h-3.5"/>') };
  var NOMES = { cores: 'Cores', tipografia: 'Tipografia', logos: 'Logos', grafismos: 'Grafismos', aplicacoes: 'Aplicações', manual: 'Manual da marca' }, NUM = { logos: '01', grafismos: '02', aplicacoes: '03' };
  var U = { sec: '', peca: '', img: 0, lf: 0, lc: 0, col: 0, filtro: '', carregando: false, erro: '' };

  function carregar(fresco) {
    if (U.carregando) return; U.carregando = true; U.erro = '';
    A.chamar('idv', { token: A.ler(A.K.tok), fresco: !!fresco }).then(function (r) {
      U.carregando = false;
      if (r.ok) { S.idvD = r.idv; U.aj = null; if (fresco) A.toast('Lido agora no Drive.'); }
      else if (!A.sessaoCaiu(r)) U.erro = r.mensagem || 'Não deu para ler agora.';
      A.desenhar();
    });
  }
  /* 0.10.3: as imagens do Drive vêm pelo servidor (o navegador não manda o login do Google para outro site) */
  var IMG = S.ivImg = S.ivImg || {}, FILA = [], INDO = {}, VAZIO = 'data:image/gif;base64,R0lGODlhAQABAAAAACw=';
  function idDe(u) { var m = String(u || '').match(/thumbnail\?id=([A-Za-z0-9_-]+)/); return m ? m[1] : ''; }
  function src(u) { var id = idDe(u); if (!id) return u; if (IMG[id]) return IMG[id]; if (!INDO[id] && FILA.indexOf(id) === -1) FILA.push(id); return VAZIO; }
  function buscarImgs() {
    if (!FILA.length) return; var ids = FILA.splice(0, 12); ids.forEach(function (id) { INDO[id] = 1; });
    A.chamar('idvImg', { token: A.ler(A.K.tok), ids: ids }).then(function (r) { ids.forEach(function (id) { delete INDO[id]; IMG[id] = (r.ok && r.imgs && r.imgs[id]) || IMG[id] || VAZIO; }); if (r.ok) A.desenhar(); setTimeout(buscarImgs, 0); });
  }
  function hm(ms) { var d = new Date(ms); return ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2); }
  function casca(corpo) { return '<div class="app idv' + (U.ed ? ' iv-ed' : '') + '">' + A.topo() + (S.idvD ? vBarra(S.idvD) : '') + '<main class="iv-m" id="rolar">' + corpo + '</main>' + A.baixo() + '</div>'; }
  function lendo() { return '<div class="iv-pg"><div class="vazio" style="min-height:50vh"><b style="font-size:17px">' + (U.erro ? 'Não deu para abrir' : 'Lendo o Drive…') + '</b><span class="muted">' + esc(U.erro || 'Na primeira vez pode levar alguns segundos.') + '</span>' + (U.erro ? '<button type="button" class="b" data-a="idvler">Tentar de novo</button>' : '') + '</div></div>'; }

  // ------------------------------------------------ Etapas (0.11.0: numa tela só, alinhada com a coluna da Entrega; rodadas da Cria)
  function lado(D, extra) {
    var sar = S.d && S.d.sarau;
    return '<aside class="iv-nav iv-lado"><span class="faint" style="font-size:12.5px;margin-bottom:8px">' + esc((D.projeto && D.projeto.nome) || 'Projeto') + '</span>' + (extra || '') +
      (sar ? lerBtn(D) : '') + '</aside>';
  }
  /* 0.11.0: "Ler o Drive de novo" mostra que está lendo (o ícone gira, o texto muda e o botão espera) */
  function lerBtn(D) {
    return '<button type="button" class="iv-ni" data-a="idvler"' + (U.carregando ? ' disabled aria-busy="true"' : '') + '>' + (U.carregando ? '<span class="iv-gira">' + IC.ler + '</span><span>Lendo o Drive…</span>' : IC.ler + '<span>Ler o Drive de novo</span>') + '</button>' +
      '<span class="iv-lido" role="status">' + (U.carregando ? 'Pode levar alguns segundos.' : 'Lido às ' + hm(D.lido) + (D.dadosDe ? '. Dados: ' + esc(D.dadosDe) : '') + (D.avisos && D.avisos.length ? '. ' + esc(D.avisos.join(' ')) : '')) + '</span>';
  }
  function entregaAberta(D) { return (S.d && S.d.sarau) || !!(D.ajustes && D.ajustes.liberada); }
  function rodadas(e) {
    var r = e.rodadas || []; if (!r.length) return '';
    return '<div class="iv-rd">' + r.map(function (x) {
      var tx = x.resultado === 'aprovada' ? 'aprovada' + (x.resposta ? ' em ' + x.resposta : '') : x.resultado === 'ajustes' ? 'pediu ajustes' + (x.resposta ? ' em ' + x.resposta : '') : (x.enviada ? 'apresentada em ' + x.enviada : 'em preparo');
      var corpo = '<b>' + esc(x.versao) + '</b><span>' + esc(tx) + '</span>';
      return x.link ? '<a class="iv-r' + (x.resultado === 'aprovada' ? ' ok' : '') + '" href="' + esc(x.link) + '" target="_blank" rel="noopener">' + corpo + '</a>' : '<span class="iv-r' + (x.resultado === 'aprovada' ? ' ok' : '') + '">' + corpo + '</span>';
    }).join('') + '</div>';
  }
  function vProcesso(D) {
    var pr = D.processo || [], ag = pr.filter(function (e) { return e.estado === 'agora'; })[0], ent = pr.filter(function (e) { return e.id === 'entrega'; })[0], ed = U.ed, lib = entregaAberta(D);
    var titulo = ent && ent.estado === 'feita' ? 'A marca está entregue' : (ag ? 'Seu projeto está em ' + ag.nome.toLowerCase() : 'Seu projeto');
    var lista = '<ol class="iv-ol">' + pr.map(function (e, i) {
      var mk = e.estado === 'feita' ? '<i class="f" aria-label="feita">✓</i>' : e.estado === 'agora' ? '<i class="a" aria-label="agora">●</i>' : '<i aria-label="depois">' + (i + 1) + '</i>';
      var extra = '';
      if (e.id === 'apresentacao' && e.estado !== 'depois') { extra += rodadas(e); if ((D.apresentacoes || []).length) extra += '<div class="iv-ap">' + D.apresentacoes.map(function (a) { return '<a href="' + esc(a.link) + '" target="_blank" rel="noopener" title="' + esc(a.nome) + '">' + (a.img ? '<img src="' + esc(src(a.img)) + '" alt="">' : '<span class="iv-ph"></span>') + '<span>' + esc(a.nome) + '</span></a>'; }).join('') + '</div>'; }
      if (e.id === 'formulario' && e.link) extra += '<a class="b bp iv-bt1" href="' + esc(e.link) + '" target="_blank" rel="noopener">Responder o formulário</a>';
      if (e.id === 'entrega' && e.estado !== 'depois' && lib) extra += '<button type="button" class="b iv-bt1" data-a="idvsec" data-v="">Ver a entrega</button>';
      var cab = ed ? '<div class="iv-ee"><input class="iv-inp" data-ive="' + esc(e.id) + '|nome" value="' + esc(e.nome) + '" aria-label="Nome da etapa" maxlength="60"><input class="iv-inp iv-inp-d" data-ive="' + esc(e.id) + '|data" value="' + esc(e.data || '') + '" placeholder="Data (ex.: até 20/01)" aria-label="Data da etapa" maxlength="60"></div>'
        : '<div class="iv-eh"><b>' + esc(e.nome) + '</b>' + (e.status ? '<span class="iv-st' + (e.estado === 'agora' ? ' a' : '') + '">' + esc(e.status) + '</span>' : '') + (e.data ? '<span class="iv-dt">' + esc(e.data) + '</span>' : '') + '</div>';
      var tx = ed ? '<textarea class="iv-inp iv-ta" data-ive="' + esc(e.id) + '|texto" rows="2" aria-label="Texto da etapa" maxlength="400">' + esc(e.texto) + '</textarea>' : '<p class="iv-tx">' + esc(e.texto) + '</p>';
      return '<li class="iv-li' + (e.estado === 'depois' ? ' d' : '') + '"><div class="iv-mk">' + mk + (i < pr.length - 1 ? '<s></s>' : '') + '</div><div class="iv-et">' + cab + tx + extra + '</div></li>';
    }).join('') + '</ol>';
    return '<div class="iv-pg"><div class="iv-g">' + lado(D) + '<div class="iv-pr"><h1>' + esc(titulo) + '</h1>' + lista + '</div></div></div>';
  }

  // ------------------------------------------------ Entrega
  function secoesDe(D) {
    var l = [];
    if ((D.cores || []).length) l.push('cores'); if ((D.fontes || []).length) l.push('tipografia');
    if (D.logos && (D.logos.grupos || []).length) l.push('logos'); if (D.grafismos && (D.grafismos.colecoes || []).length) l.push('grafismos');
    if (D.aplicacoes && (D.aplicacoes.pecas || []).length) l.push('aplicacoes');
    return l;
  }
  function cab(id, pasta) { return '<div class="iv-h">' + (NUM[id] ? '<small>' + NUM[id] + '</small>' : '') + '<h2>' + NOMES[id] + '</h2>' + (pasta ? '<a href="' + esc(pasta) + '" target="_blank" rel="noopener">Pasta no Drive ↗</a>' : '') + '</div>'; }
  function claro(h) { var n = parseInt(String(h || '#000000').slice(1), 16); return ((n >> 16) * 299 + ((n >> 8) & 255) * 587 + (n & 255) * 114) / 1000 > 150; }
  function vCores(D) {
    var cs = D.cores, g = cs.slice(0, 2), p = cs.slice(2);
    return '<section class="iv-sec">' + cab('cores') + '<div class="iv-c2">' + g.map(function (c) { return '<div class="iv-cg" style="background:' + esc(c.hex) + ';color:' + (claro(c.hex) ? '#1A1210' : '#FFFFFF') + '"><b>' + esc(c.nome) + '</b><span>' + esc([c.hex, c.cmyk ? 'CMYK ' + c.cmyk : '', c.pantone ? 'Pantone ' + c.pantone : ''].filter(Boolean).join('   ')) + '</span></div>'; }).join('') + '</div>' +
      (p.length ? '<div class="iv-c5">' + p.map(function (c) { return '<div class="iv-cp"><i style="background:' + esc(c.hex) + '"></i><b>' + esc(c.nome) + '</b><span>' + esc(c.hex) + (c.cmyk ? '<br>CMYK ' + esc(c.cmyk) : '') + '<br>' + (c.pantone ? 'Pantone ' + esc(c.pantone) : 'Sem Pantone') + '</span></div>'; }).join('') + '</div>' : '') + '</section>';
  }
  function vTipo(D) {
    return '<section class="iv-sec">' + cab('tipografia') + '<ul class="iv-tl">' + D.fontes.map(function (f) { return '<li><b>' + esc(f.nome) + '</b><span>' + esc(f.uso) + (f.caixa ? ', ' + esc(f.caixa.toLowerCase()) : '') + '</span>' + (f.link ? '<a href="' + esc(f.link) + '" target="_blank" rel="noopener">' + esc(f.botao) + '</a>' : '<span>' + esc(f.licenca) + '</span>') + '</li>'; }).join('') + '</ul></section>';
  }
  function fundoDe(c) { return c.hex && claro(c.hex) ? '#2B2927' : '#F3F0EA'; }
  function vLogos(D) {
    var L = D.logos, flat = []; L.grupos.forEach(function (g) { g.itens.forEach(function (it) { flat.push(it); }); });
    var lf = Math.min(U.lf, flat.length - 1), sel = flat[lf], lc = Math.min(U.lc, sel.cores.length - 1), cor = sel.cores[lc], k = 0;
    var capa = function (it) { var c = it.cores.filter(function (x) { return x.hex && !claro(x.hex); })[0] || it.cores[0]; return c; };
    return '<section class="iv-sec">' + cab('logos', L.pasta) + '<div class="iv-lg"><div>' + L.grupos.map(function (g) {
      return '<div class="iv-gp"><div class="iv-gh"><h3>' + esc(g.nome) + '</h3><small>' + (g.itens.length === 1 ? '1 logo' : g.itens.length + ' logos') + '</small></div><div class="iv-g3">' + g.itens.map(function (it) { var i = k++, c = capa(it);
        if (U.ed) return '<div class="iv-lc' + (it.oculto ? ' iv-oc' : '') + '"><button type="button" class="iv-lb" data-a="idvlogo" data-v="' + i + '" aria-pressed="' + (i === lf) + '" aria-label="Ver ' + esc(it.nome) + '" style="background:' + fundoDe(c) + '"><img src="' + esc(src(c.img)) + '" alt=""></button>' + campoNome(it) + ctl('logos', it, g.nome === 'Principal') + '</div>';
        return '<button type="button" class="iv-lc" data-a="idvlogo" data-v="' + i + '" aria-pressed="' + (i === lf) + '"><span class="iv-lb" style="background:' + fundoDe(c) + '"><img src="' + esc(src(c.img)) + '" alt=""></span>' + esc(it.nome) + '</button>'; }).join('') + '</div></div>';
    }).join('') + '</div><aside class="iv-as"><div class="iv-lb" style="background:' + fundoDe(cor) + '"><img src="' + esc(src(cor.img)) + '" alt="' + esc(sel.nome + ' em ' + cor.cor) + '"></div>' +
      (sel.cores.length > 1 ? '<div class="iv-dots" role="group" aria-label="Cor do logo">' + sel.cores.map(function (c, i) { return '<button type="button" class="iv-dot" data-a="idvcor" data-v="' + i + '" aria-pressed="' + (i === lc) + '" aria-label="' + esc(c.cor) + '" title="' + esc(c.cor) + '" style="background:' + esc(c.hex || '#888') + '"></button>'; }).join('') + '</div>' : '') +
      '<div style="display:flex;flex-direction:column;gap:2px"><b style="font-weight:600;font-size:15px">' + esc(sel.nome) + '</b><span class="faint" style="font-size:12.5px">' + esc(cor.cor) + (sel.minimo ? '. Mínimo de ' + esc(sel.minimo) : '') + '</span></div>' +
      '<div class="iv-ar"><b>Para telas</b><span>' + (sel.png ? '<a href="' + esc(sel.png) + '" target="_blank" rel="noopener">PNG</a>' : '') + (sel.svg ? '<a href="' + esc(sel.svg) + '" target="_blank" rel="noopener">SVG</a>' : '') + (!sel.png && !sel.svg ? '<em>na pasta do Drive</em>' : '') + '</span></div>' +
      '<div class="iv-ar"><b>Para impressão</b><span>' + (sel.cmyk ? '<a href="' + esc(sel.cmyk) + '" target="_blank" rel="noopener">PDF CMYK</a>' : '') + (sel.pantone ? '<a href="' + esc(sel.pantone) + '" target="_blank" rel="noopener">PDF Pantone</a>' : '') + (!sel.cmyk && !sel.pantone ? '<em>na pasta do Drive</em>' : '') + '</span></div></aside></div></section>';
  }
  function vGraf(D) {
    var G = D.grafismos, ci = Math.min(U.col, G.colecoes.length - 1), c = G.colecoes[ci];
    if (U.ed) return '<section class="iv-sec">' + cab('grafismos', G.pasta) + '<ul class="iv-el">' + G.colecoes.map(function (x, i) { return '<li class="' + (x.oculto ? 'iv-oc' : '') + '"><button type="button" class="iv-chip" data-a="idvcol" data-v="' + i + '" aria-pressed="' + (i === ci) + '">Ver</button>' + campoNome(x) + ctl('grafismos', x) + '</li>'; }).join('') + '</ul>' +
      '<div class="iv-g6">' + c.imgs.map(function (u) { return '<span><img src="' + esc(src(u)) + '" alt=""></span>'; }).join('') + '</div></section>';
    return '<section class="iv-sec">' + cab('grafismos', G.pasta) + (G.colecoes.length > 1 ? '<div class="iv-ch" role="group" aria-label="Coleções">' + G.colecoes.map(function (x, i) { return '<button type="button" class="iv-chip" data-a="idvcol" data-v="' + i + '" aria-pressed="' + (i === ci) + '">' + esc(x.nome) + '</button>'; }).join('') + '</div>' : '') +
      '<div class="iv-g6">' + c.imgs.map(function (u) { return '<span><img src="' + esc(src(u)) + '" alt=""></span>'; }).join('') + '</div>' +
      '<span class="iv-nota">' + esc(c.nome) + (c.cores.length ? ' em ' + c.cores.length + (c.cores.length === 1 ? ' cor' : ' cores') : '') + '. <a href="' + esc(c.pasta) + '" target="_blank" rel="noopener">Abrir no Drive</a></span></section>';
  }
  function tipoTx(p) { return p.tipo === 'fisica' ? 'Física' : p.tipo === 'ambas' ? 'Física e digital' : 'Digital'; }
  function vApl(D) {
    var Ap = D.aplicacoes, cats = Ap.cats, f = cats.indexOf(U.filtro) >= 0 ? U.filtro : '';
    var card = function (p) { if (U.ed) return '<div class="iv-ca' + (p.oculto ? ' iv-oc' : '') + '"><i>' + (p.imgs.length ? '<img src="' + esc(src(p.imgs[0])) + '" alt="">' : esc(p.nome)) + '</i>' + campoNome(p) + ctl('aplicacoes', p) + '</div>';
      return '<button type="button" class="iv-ca" data-a="idvpeca" data-v="' + esc(p.id) + '"><i>' + (p.imgs.length ? '<img src="' + esc(src(p.imgs[0])) + '" alt="">' : esc(p.nome)) + '</i><b>' + esc(p.nome) + '</b><small>' + tipoTx(p) + '</small></button>'; };
    var blocos = (f ? [f] : cats).map(function (c) { var ps = Ap.pecas.filter(function (p) { return p.categoria === c; }); return ps.length ? (!f ? '<h3 class="iv-cat">' + esc(c) + '</h3>' : '') + '<div class="iv-ac">' + ps.map(card).join('') + '</div>' : ''; }).join('');
    return '<section class="iv-sec">' + cab('aplicacoes', Ap.pasta) + (cats.length > 1 ? '<div class="iv-ch" role="group" aria-label="Categorias"><button type="button" class="iv-chip" data-a="idvfiltro" data-v="" aria-pressed="' + !f + '">Todas</button>' + cats.map(function (c) { return '<button type="button" class="iv-chip" data-a="idvfiltro" data-v="' + esc(c) + '" aria-pressed="' + (c === f) + '">' + esc(c) + '</button>'; }).join('') + '</div>' : '') + blocos + '</section>';
  }
  function vManual(D) {
    var m = D.manual; if (!m) return '<section class="iv-sec">' + cab('manual') + '<p class="iv-vz">O manual ainda não está na pasta da entrega.</p></section>';
    return '<section class="iv-sec"><div class="iv-h"><h2>Manual da marca</h2>' + (document.fullscreenEnabled ? '<button type="button" class="iv-tc" data-a="idvtela">Tela cheia</button>' : '') + '<a href="' + esc(m.link) + '" target="_blank" rel="noopener">Abrir no Drive ↗</a></div><div class="iv-mw" id="iv-mw"><iframe class="iv-man" src="' + esc(m.previa) + '" title="Manual da marca" allow="autoplay; fullscreen" allowfullscreen></iframe></div></section>';
  }
  function vEntrega(D) {
    var ss = secoesDe(D), sec = U.sec === 'manual' || ss.indexOf(U.sec) >= 0 ? U.sec : (ss[0] || 'manual');
    var nav = '<nav class="iv-nav" aria-label="Seções da entrega"><span class="faint" style="font-size:12.5px;margin-bottom:8px">Entrega final</span>' + ss.map(function (id) { return '<button type="button" class="iv-ni" data-a="idvsec" data-v="' + id + '"' + (id === sec ? ' aria-current="page"' : '') + '>' + (NUM[id] ? '<b>' + NUM[id] + '</b>' : IC[id]) + '<span>' + NOMES[id] + '</span></button>'; }).join('') +
      '<div class="iv-sep"></div><button type="button" class="iv-ni" data-a="idvsec" data-v="manual"' + (sec === 'manual' ? ' aria-current="page"' : '') + '>' + IC.manual + '<span>Manual da marca</span></button>' + (D.pastaIdv ? '<a class="iv-ni" href="' + esc(D.pastaIdv) + '" target="_blank" rel="noopener">' + IC.drive + '<span>Abrir tudo no Drive</span></a>' : '') +
      (S.d && S.d.sarau ? lerBtn(D) : '') + '</nav>';
    var V = { cores: vCores, tipografia: vTipo, logos: vLogos, grafismos: vGraf, aplicacoes: vApl, manual: vManual };
    return '<div class="iv-pg"><div class="iv-g">' + nav + '<div style="min-width:0">' + V[sec](D) + '</div></div></div>';
  }
  function vPeca(D) {
    var p = (D.aplicacoes.pecas || []).filter(function (x) { return x.id === U.peca; })[0]; if (!p) return vEntrega(D);
    var img = p.imgs[Math.min(U.img, p.imgs.length - 1)] || '', fis = p.tipo !== 'digital';
    var specs = p.specs.slice(); if (p.entregar && !p.specs.some(function (s) { return /entreg|formato/i.test(s[0]); })) specs.push(['Entregue em', p.entregar]);
    return '<div class="iv-pc"><div class="iv-bc"><button type="button" data-a="idvsec" data-v="aplicacoes">‹ Aplicações</button><span>03 Aplicações, ' + esc(p.categoria) + '</span></div><div class="iv-pg2"><section style="min-width:0"><div class="iv-fr">' + (img ? '<img src="' + esc(src(img)) + '" alt="' + esc(p.nome) + '">' : '<span>Sem imagem ainda</span>') + '</div>' +
      (p.imgs.length > 1 ? '<div class="iv-mi">' + p.imgs.map(function (u, i) { return '<button type="button" data-a="idvimg" data-v="' + i + '" aria-pressed="' + (i === U.img) + '" aria-label="Imagem ' + (i + 1) + '"><img src="' + esc(src(u)) + '" alt=""></button>'; }).join('') + '</div>' : '') + '</section>' +
      '<section class="iv-in"><span class="iv-tag">' + tipoTx(p) + '</span><h1>' + esc(p.nome) + '</h1>' + (specs.length ? '<dl class="iv-dl">' + specs.map(function (s) { return '<dt>' + esc(s[0]) + '</dt><dd>' + esc(s[1]) + '</dd>'; }).join('') + '</dl>' : '') +
      '<div class="iv-bt">' + (p.canva ? (p.linkCanva ? '<a class="b bp" href="' + esc(p.linkCanva) + '" target="_blank" rel="noopener">Abrir no Canva</a>' : '<span class="iv-nota">' + (S.d && S.d.sarau ? 'Falta o Link editável desta peça no painel de Projetos.' : 'O link do Canva chega com a entrega.') + '</span>') : p.pasta ? (fis ? '<button type="button" class="b bp" data-a="idvcopiar" data-v="' + esc(p.pasta) + '">Copiar o link para a gráfica</button>' : '') + '<a class="b' + (fis ? '' : ' bp') + '" href="' + esc(p.pasta) + '" target="_blank" rel="noopener">Abrir no Drive</a>' : '<span class="iv-nota">A pasta desta peça ainda não está na entrega.</span>') + '</div>' +
      (fis && p.pasta ? '<p class="iv-nota" style="margin:0;line-height:1.55">O link abre a pasta no Drive, com os arquivos' + (p.ficha ? ' e a ficha técnica com as medidas' : '') + '.</p>' : '') + '</section></div></div>';
  }

  // ------------------------------------------------ 0.11.0: a versão editável do Sarau (rascunho → mandar para o cliente)
  function semOcultos(D) {
    var d = Object.assign({}, D), f = function (l) { return (l || []).filter(function (x) { return !x.oculto; }); };
    if (D.logos) d.logos = Object.assign({}, D.logos, { grupos: D.logos.grupos.map(function (g) { return { nome: g.nome, itens: f(g.itens) }; }).filter(function (g) { return g.itens.length; }) });
    if (D.grafismos) d.grafismos = Object.assign({}, D.grafismos, { colecoes: f(D.grafismos.colecoes) });
    if (D.aplicacoes) d.aplicacoes = Object.assign({}, D.aplicacoes, { pecas: f(D.aplicacoes.pecas) });
    return d;
  }
  function ajAtual() {
    if (!U.aj) { var e = (S.idvD && S.idvD.ajustes && S.idvD.ajustes.editado) || {}; U.aj = JSON.parse(JSON.stringify({ etapas: e.etapas || {}, ocultos: e.ocultos || {}, nomes: e.nomes || {}, ordem: e.ordem || {}, principal: e.principal || '' })); }
    return U.aj;
  }
  var tSalvar = 0;
  function salvar(ja) {
    clearTimeout(tSalvar); U.salv = 'salvando'; barra();
    tSalvar = setTimeout(function () {
      var env = JSON.parse(JSON.stringify(ajAtual()));
      A.chamar('idvSalvar', { token: A.ler(A.K.tok), ajustes: env }).then(function (r) {
        if (r.ok) { S.idvD = r.idv; U.salv = 'ok'; } else if (!A.sessaoCaiu(r)) { U.salv = 'erro'; A.toast(r.mensagem || 'Não deu para guardar. Tente de novo.'); }
        redesenhar();
      });
    }, ja ? 0 : 500);
  }
  /* redesenha sem perder o campo em que a pessoa está escrevendo */
  function redesenhar() {
    var a = document.activeElement, k = a && (a.getAttribute('data-ive') || a.getAttribute('data-ivn')), at = a && a.getAttribute('data-ive') ? 'data-ive' : 'data-ivn', ini = a && a.selectionStart, fim = a && a.selectionEnd;
    A.desenhar();
    if (k) { var n = document.querySelector('[' + at + '="' + k.replace(/"/g, '\\"') + '"]'); if (n) { n.focus(); try { n.setSelectionRange(ini, fim); } catch (e) {} } }
  }
  function barra() { var b = document.getElementById('iv-eb'); if (b && S.idvD) b.outerHTML = vBarra(S.idvD); }
  function vBarra(D) {
    if (!(S.d && S.d.sarau)) return '';
    var aj = D.ajustes || {}, pend = aj.pendente, msg;
    if (U.salv === 'salvando') msg = 'Guardando…';
    else if (U.salv === 'erro') msg = 'Não deu para guardar a última mudança.';
    else if (pend) msg = 'Mudanças guardadas. O cliente ainda não vê.';
    else if (aj.mandadoEm) msg = 'O cliente vê o que foi mandado em ' + dma(aj.mandadoEm) + '.';
    else msg = U.ed ? 'Mude nomes, datas, ordem e o que aparece. Tudo fica guardado aqui até você mandar.' : 'O cliente vê o que está no Drive.';
    var lib = aj.liberada ? '' : '<span class="iv-eb-l">Entrega escondida do cliente: libere na aba Portal do painel de Projetos.</span>';
    return '<div class="iv-eb" id="iv-eb" role="status"><span class="iv-eb-m">' + esc(msg) + '</span>' + lib + '<span class="iv-eb-b">' +
      (pend ? '<button type="button" class="b" data-a="idvdescartar">Descartar mudanças</button><button type="button" class="b bp" data-a="idvmandar">Mandar para o cliente</button>' : '') +
      '<button type="button" class="b' + (U.ed ? ' bp' : '') + '" data-a="idvedit" aria-pressed="' + !!U.ed + '">' + (U.ed ? 'Concluir edição' : 'Editar') + '</button></span></div>';
  }
  function dma(ms) { var d = new Date(ms); return ('0' + d.getDate()).slice(-2) + '/' + ('0' + (d.getMonth() + 1)).slice(-2) + ' às ' + hm(ms); }
  var SETA_C = I('<path d="M10 15V5M5.5 9.5 10 5l4.5 4.5"/>'), SETA_B = I('<path d="M10 5v10M5.5 10.5 10 15l4.5-4.5"/>'), OLHO = I('<path d="M2.5 10s2.8-5 7.5-5 7.5 5 7.5 5-2.8 5-7.5 5-7.5-5-7.5-5z"/><circle cx="10" cy="10" r="2.2"/>'), OLHO_X = I('<path d="M2.5 10s2.8-5 7.5-5 7.5 5 7.5 5-2.8 5-7.5 5-7.5-5-7.5-5zM4 16 16 4"/>'), ESTRELA = I('<path d="m10 3.5 2 4.3 4.6.5-3.4 3.1 1 4.6L10 13.7 5.8 16l1-4.6-3.4-3.1 4.6-.5z"/>');
  function ctl(sec, it, prin) {
    var k = esc(it.k), v = sec + '|' + k;
    return '<span class="iv-ctl"><button type="button" data-a="idvmov" data-v="' + v + '|-1" aria-label="Para cima" title="Para cima">' + SETA_C + '</button><button type="button" data-a="idvmov" data-v="' + v + '|1" aria-label="Para baixo" title="Para baixo">' + SETA_B + '</button>' +
      '<button type="button" data-a="idvolho" data-v="' + k + '" aria-pressed="' + !!it.oculto + '" title="' + (it.oculto ? 'Escondido do cliente. Mostrar' : 'Esconder do cliente') + '" aria-label="' + (it.oculto ? 'Mostrar para o cliente' : 'Esconder do cliente') + '">' + (it.oculto ? OLHO_X : OLHO) + '</button>' +
      (sec === 'logos' ? '<button type="button" data-a="idvprin" data-v="' + k + '" aria-pressed="' + !!prin + '" title="' + (prin ? 'É o principal' : 'Tornar o principal') + '" aria-label="Logo principal">' + ESTRELA + '</button>' : '') + '</span>';
  }
  function campoNome(it) { return '<input class="iv-inp" data-ivn="' + esc(it.k) + '" value="' + esc(it.nome) + '" placeholder="' + esc(it.orig || '') + '" aria-label="Nome que o cliente vê" maxlength="80">'; }
  function chaves(sec) {
    var D = S.idvD; if (sec === 'logos') { var l = []; D.logos.grupos.forEach(function (g) { g.itens.forEach(function (x) { l.push(x.k); }); }); return l; }
    return (sec === 'grafismos' ? D.grafismos.colecoes : D.aplicacoes.pecas).map(function (x) { return x.k; });
  }
  function mover(v) {
    var p = String(v).split('|'), sec = p[0], d = +p[p.length - 1], k = p.slice(1, -1).join('|'), l = chaves(sec), i = l.indexOf(k), j = i + d;
    if (i < 0 || j < 0 || j >= l.length) return; l.splice(j, 0, l.splice(i, 1)[0]); ajAtual().ordem[sec] = l; salvar(true);
  }
  function campo(el) {
    var aj = ajAtual(), v = String(el.value || '').trim();
    if (el.hasAttribute('data-ive')) { var p = el.getAttribute('data-ive').split('|'), e = aj.etapas[p[0]] || (aj.etapas[p[0]] = {}); e[p[1]] = v; }
    else { var k = el.getAttribute('data-ivn'); if (!v || v === el.getAttribute('placeholder')) delete aj.nomes[k]; else aj.nomes[k] = v; }
    salvar();
  }
  if (!S.ivEdOuve) { S.ivEdOuve = 1; document.addEventListener('change', function (ev) { var t = ev.target; if (t && t.closest && t.closest('.idv') && (t.hasAttribute('data-ive') || t.hasAttribute('data-ivn'))) campo(t); }); }

  // ------------------------------------------------ navegação (com a setinha do navegador)
  function estado() { return { tela: S.tela, sec: U.sec, peca: U.peca }; }
  function aplicar(r) { S.tela = r.tela; U.sec = r.sec || ''; U.peca = r.peca || ''; U.img = 0; S.pop = ''; A.desenhar(); var m = document.getElementById('rolar'); if (m) m.scrollTop = 0; }
  function ir(r) { var a = estado(), b = { tela: r.tela || S.tela, sec: r.sec != null ? r.sec : (r.tela && r.tela !== S.tela ? '' : U.sec), peca: r.peca || '' };
    if (b.tela === 'idve' && b.peca) b.tela = 'idvq';
    if (a.tela === b.tela && a.sec === b.sec && a.peca === b.peca) return;
    try { if (!(history.state && history.state.pc === 'idv')) history.replaceState({ pc: 'idv', r: a }, ''); history.pushState({ pc: 'idv', r: b }, ''); } catch (e) {}
    aplicar(b); }
  function voltar(h) {
    if (h && h.pc === 'idv' && h.r) { aplicar(h.r); return true; }
    if (/^idv/.test(S.tela) && S.d && S.d.soIdv) { aplicar({ tela: 'idvp' }); return true; }
    return false;
  }

  /* 0.10.5: o manual vai até o fim da tela (sem a sensação de caixa esmagada) */
  function alturaManual() { var w = document.getElementById('iv-mw'); if (w) w.style.setProperty('--iv-mt', Math.max(0, Math.round(w.getBoundingClientRect().top + window.scrollY)) + 'px'); }
  window.addEventListener('resize', alturaManual);

  window.PortalIdv = {
    tela: function (q) {
      var D = S.idvD; if (!D) { carregar(false); return casca(lendo()); } if (!U.ed) D = semOcultos(D); if (q !== 'p' && !entregaAberta(D)) q = 'p';
      var h = casca(q === 'p' ? vProcesso(D) : q === 'q' ? vPeca(D) : vEntrega(D)); if (FILA.length) setTimeout(buscarImgs, 0); setTimeout(alturaManual, 0); return h;
    },
    acao: function (a, v) {
      if (a === 'idvler') { if (!U.carregando) { carregar(true); A.desenhar(); } }
      else if (a === 'idvedit') { U.ed = !U.ed; if (U.ed) ajAtual(); A.desenhar(); }
      else if (a === 'idvmov') mover(v);
      else if (a === 'idvolho') { var o = ajAtual().ocultos; if (o[v]) delete o[v]; else o[v] = 1; salvar(true); }
      else if (a === 'idvprin') { var aj = ajAtual(); aj.principal = aj.principal === v ? '' : v; salvar(true); }
      else if (a === 'idvmandar' || a === 'idvdescartar') { U.salv = 'salvando'; barra(); A.chamar(a === 'idvmandar' ? 'idvMandar' : 'idvDescartar', { token: A.ler(A.K.tok) }).then(function (r) { U.salv = ''; if (r.ok) { S.idvD = r.idv; U.aj = null; A.toast(a === 'idvmandar' ? 'Mandado para o cliente.' : 'Mudanças descartadas.'); } else if (!A.sessaoCaiu(r)) A.toast(r.mensagem || 'Não deu agora. Tente de novo.'); A.desenhar(); }); }
      else if (a === 'idvtela') { var w = document.getElementById('iv-mw'); if (w && w.requestFullscreen) w.requestFullscreen().catch(function () {}); }
      else if (a === 'idvsec') ir({ tela: 'idve', sec: v });
      else if (a === 'idvpeca') ir({ tela: 'idve', sec: 'aplicacoes', peca: v });
      else if (a === 'idvlogo') { U.lf = +v || 0; U.lc = 0; A.desenhar(); }
      else if (a === 'idvcor') { U.lc = +v || 0; A.desenhar(); }
      else if (a === 'idvcol') { U.col = +v || 0; A.desenhar(); }
      else if (a === 'idvfiltro') { U.filtro = v || ''; A.desenhar(); }
      else if (a === 'idvimg') { U.img = +v || 0; A.desenhar(); }
      else if (a === 'idvcopiar') { var ok = function () { A.toast('Link copiado. Mande para a gráfica.'); }; try { navigator.clipboard.writeText(v).then(ok, function () { window.prompt('Copie o link:', v); }); } catch (e) { window.prompt('Copie o link:', v); } }
    },
    ir: ir, voltar: voltar
  };
};
