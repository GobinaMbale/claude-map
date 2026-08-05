#!/usr/bin/env node
// claude-map — fichier autonome généré par build.mjs. NE PAS ÉDITER À LA MAIN.
// Source : src/ (multi-fichiers). Régénérer : node build.mjs

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFile } from 'node:child_process';

globalThis.__CLAUDE_MAP_ASSETS = {"styles.css":":root{\n  --bg:#f6f7fb; --panel:#ffffff; --ink:#1f2430; --muted:#6b7280; --border:#e5e7eb;\n  --chip:#f1f3f9; --shadow:0 1px 3px rgba(16,24,40,.08),0 1px 2px rgba(16,24,40,.04);\n  --accent:#6366f1;\n}\n:root[data-theme=\"dark\"]{\n  --bg:#0f1117; --panel:#171a21; --ink:#e7e9ee; --muted:#9aa2b1; --border:#262b36;\n  --chip:#1e222c; --shadow:0 1px 2px rgba(0,0,0,.4);\n}\n@media (prefers-color-scheme:dark){\n  :root:not([data-theme=\"light\"]){\n    --bg:#0f1117; --panel:#171a21; --ink:#e7e9ee; --muted:#9aa2b1; --border:#262b36;\n    --chip:#1e222c; --shadow:0 1px 2px rgba(0,0,0,.4);\n  }\n}\n*{box-sizing:border-box}\nbody{margin:0;background:var(--bg);color:var(--ink);\n  font-family:\"Plus Jakarta Sans\",system-ui,-apple-system,Segoe UI,Roboto,sans-serif;line-height:1.5}\na{color:var(--accent)}\n.wrap{max-width:1180px;margin:0 auto;padding:24px}\nheader.top{display:flex;flex-wrap:wrap;gap:16px;align-items:center;justify-content:space-between;margin-bottom:8px}\n.title h1{margin:0;font-size:22px;font-weight:800;letter-spacing:-.02em}\n.title .sub{color:var(--muted);font-size:13px;margin-top:2px}\n.title code{background:var(--chip);padding:1px 6px;border-radius:6px;font-size:12px}\n.btn{border:1px solid var(--border);background:var(--panel);color:var(--ink);\n  border-radius:10px;padding:8px 12px;font-size:13px;cursor:pointer}\n.btn:hover{border-color:var(--accent)}\n.grid-kpi{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:12px;margin:18px 0}\n.kpi{background:var(--panel);border:1px solid var(--border);border-radius:14px;padding:14px 16px;box-shadow:var(--shadow)}\n.kpi .n{font-size:26px;font-weight:800;line-height:1}\n.kpi .l{color:var(--muted);font-size:12px;margin-top:6px;display:flex;align-items:center;gap:6px}\n.dot{width:9px;height:9px;border-radius:50%;display:inline-block}\n.panel{background:var(--panel);border:1px solid var(--border);border-radius:16px;padding:18px;box-shadow:var(--shadow);margin:16px 0}\n.panel h2{margin:0 0 12px;font-size:15px;font-weight:700;display:flex;align-items:center;gap:8px}\n/* Histogramme */\n.bars{display:flex;flex-direction:column;gap:10px}\n.bar-row{display:grid;grid-template-columns:110px 1fr 40px;align-items:center;gap:12px}\n.bar-row .name{font-size:13px;font-weight:600;display:flex;align-items:center;gap:6px}\n.bar-track{background:var(--chip);border-radius:8px;height:22px;overflow:hidden}\n.bar-fill{height:100%;border-radius:8px;transition:width .5s ease}\n.bar-val{font-size:13px;font-weight:700;text-align:right;color:var(--muted)}\n/* Toolbar */\n.toolbar{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin:8px 0 16px;position:sticky;top:0;\n  background:var(--bg);padding:10px 0;z-index:5}\n.search{flex:1;min-width:200px;display:flex;align-items:center;gap:8px;background:var(--panel);\n  border:1px solid var(--border);border-radius:10px;padding:8px 12px}\n.search input{border:0;outline:0;background:transparent;color:var(--ink);width:100%;font-size:14px}\n.chips{display:flex;flex-wrap:wrap;gap:8px}\n.chip{border:1px solid var(--border);background:var(--panel);border-radius:999px;padding:6px 12px;\n  font-size:13px;cursor:pointer;display:flex;align-items:center;gap:6px;user-select:none}\n.chip.active{color:#fff;border-color:transparent}\n/* Cards */\n.cat-block{margin:22px 0}\n.cat-head{display:flex;align-items:center;gap:10px;margin:0 0 12px}\n.cat-head .h{font-size:16px;font-weight:800}\n.cat-head .d{color:var(--muted);font-size:12.5px}\n.cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:14px}\n.card{background:var(--panel);border:1px solid var(--border);border-left-width:4px;border-radius:14px;\n  padding:14px 16px;box-shadow:var(--shadow)}\n.card .cname{font-weight:700;font-size:14.5px;display:flex;align-items:center;gap:8px;word-break:break-word}\n.card .cdesc{color:var(--muted);font-size:13px;margin:8px 0}\n.card .cpath{font-size:11.5px;color:var(--muted);font-family:ui-monospace,Menlo,Consolas,monospace;word-break:break-all}\n.tags{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}\n.tag{background:var(--chip);border-radius:6px;padding:2px 8px;font-size:11px;color:var(--muted)}\n.tag b{color:var(--ink);font-weight:600}\n.outline{margin:8px 0 0;padding-left:0;list-style:none;font-size:12px;color:var(--muted)}\n.outline li{padding:1px 0}\n.empty{color:var(--muted);font-size:13px;font-style:italic;padding:6px 0}\n/* Arbre */\n.tree,.tree ul{list-style:none;margin:0;padding-left:16px}\n.tree>li{padding-left:0}\n.tree li{position:relative;font-size:13px;padding:2px 0}\n.tree .d{cursor:pointer;font-weight:600}\n.tree .d::before{content:\"▸ \";color:var(--muted)}\n.tree .d.open::before{content:\"▾ \"}\n.tree .f{color:var(--muted);font-family:ui-monospace,Menlo,Consolas,monospace}\n.tree .f::before{content:\"• \";color:var(--border)}\n.hidden{display:none !important}\n/* Bouton détails sur les cartes */\n.card-actions{margin-top:12px;display:flex;justify-content:flex-end}\n.details-btn{border:1px solid var(--border);background:var(--chip);color:var(--ink);\n  border-radius:8px;padding:6px 12px;font-size:12.5px;font-weight:600;cursor:pointer;display:flex;align-items:center;gap:6px}\n.details-btn:hover{border-color:var(--accent);color:var(--accent)}\n/* Modale de détail */\n.overlay{position:fixed;inset:0;background:rgba(15,17,23,.55);backdrop-filter:blur(2px);\n  display:flex;align-items:center;justify-content:center;padding:20px;z-index:50}\n.modal{background:var(--panel);border:1px solid var(--border);border-radius:16px;\n  width:min(900px,100%);max-height:88vh;display:flex;flex-direction:column;box-shadow:0 20px 60px rgba(0,0,0,.35)}\n.modal-head{display:flex;align-items:flex-start;gap:12px;justify-content:space-between;\n  padding:18px 20px;border-bottom:1px solid var(--border)}\n.modal-head .mtitle{font-size:17px;font-weight:800;display:flex;align-items:center;gap:10px}\n.modal-head .mbadge{font-size:11px;font-weight:700;color:#fff;border-radius:999px;padding:3px 10px}\n.modal-head .mpath{font-size:11.5px;color:var(--muted);font-family:ui-monospace,Menlo,Consolas,monospace;margin-top:4px;word-break:break-all}\n.modal-close{border:1px solid var(--border);background:var(--chip);color:var(--ink);\n  border-radius:8px;width:32px;height:32px;font-size:16px;cursor:pointer;flex:0 0 auto}\n.modal-close:hover{border-color:var(--accent);color:var(--accent)}\n.modal-meta{display:flex;flex-wrap:wrap;gap:6px;padding:12px 20px 0}\n.modal-body{padding:8px 20px 20px;overflow:auto}\n/* Rendu Markdown lisible */\n.md{font-size:14px;line-height:1.65;color:var(--ink);word-wrap:break-word}\n.md h1,.md h2,.md h3{line-height:1.3;margin:18px 0 8px;font-weight:800}\n.md h1{font-size:20px}.md h2{font-size:17px;border-bottom:1px solid var(--border);padding-bottom:4px}\n.md h3{font-size:15px}\n.md p{margin:8px 0}\n.md ul,.md ol{margin:8px 0;padding-left:22px}\n.md li{margin:3px 0}\n.md code{background:var(--chip);border-radius:5px;padding:1px 6px;font-size:12.5px;\n  font-family:ui-monospace,Menlo,Consolas,monospace}\n.md pre{background:var(--chip);border:1px solid var(--border);border-radius:10px;padding:12px 14px;\n  overflow:auto;margin:10px 0}\n.md pre code{background:none;padding:0;font-size:12.5px;line-height:1.5;display:block}\n.md blockquote{border-left:3px solid var(--accent);margin:10px 0;padding:2px 14px;color:var(--muted)}\n.md a{color:var(--accent);word-break:break-all}\n.md hr{border:0;border-top:1px solid var(--border);margin:16px 0}\n.md table{border-collapse:collapse;margin:12px 0;display:block;overflow-x:auto;max-width:100%}\n.md th,.md td{border:1px solid var(--border);padding:6px 10px;font-size:13px;text-align:left}\n.md th{background:var(--chip);font-weight:700}\n.md strong{font-weight:700}\n/* Graphe : infobulle (équivalent aria-label) + outils + plein écran */\n.graph-tip{position:fixed;z-index:70;pointer-events:none;background:var(--ink);color:var(--bg);\n  font-size:12px;line-height:1.35;padding:7px 10px;border-radius:8px;max-width:340px;box-shadow:0 8px 24px rgba(0,0,0,.35)}\n.graph-tip .tname{font-weight:700}\n.graph-tip .tsub{opacity:.75;font-size:11px;font-family:ui-monospace,Menlo,Consolas,monospace;word-break:break-all;margin-top:2px}\n.gtools{display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end;margin:0 0 8px}\n.gtools .btn{padding:6px 10px;font-size:12.5px}\n.panel.fullscreen{position:fixed;inset:10px;margin:0;z-index:60;display:flex;flex-direction:column;overflow:auto}\nfooter{color:var(--muted);font-size:12px;text-align:center;margin:26px 0 8px}\n","app.js":"(function(){\n  var root = document.getElementById('app');\n  var state = { q:'', cat:'all' };\n\n  function el(tag, cls, txt){ var e=document.createElement(tag); if(cls) e.className=cls; if(txt!=null) e.textContent=txt; return e; }\n  function catByKey(k){ for(var i=0;i<DATA.categories.length;i++){ if(DATA.categories[i].key===k) return DATA.categories[i]; } return null; }\n\n  function render(){\n    root.innerHTML='';\n    var wrap = el('div','wrap');\n\n    // Header\n    var head = el('header','top');\n    var titleBox = el('div','title');\n    var h1 = el('h1'); h1.textContent='Carte .claude — '+DATA.project;\n    var sub = el('div','sub'); sub.innerHTML='Dossier <code>'+DATA.claudeDir+'</code> · '+DATA.total+' éléments · généré le '+new Date(DATA.generatedAt).toLocaleString();\n    titleBox.appendChild(h1); titleBox.appendChild(sub);\n    var themeBtn = el('button','btn','◐ Thème');\n    themeBtn.onclick = toggleTheme;\n    head.appendChild(titleBox); head.appendChild(themeBtn);\n    wrap.appendChild(head);\n\n    // KPI\n    var kpis = el('div','grid-kpi');\n    DATA.categories.forEach(function(c){\n      var k = el('div','kpi');\n      var n = el('div','n'); n.textContent=c.items.length;\n      var l = el('div','l');\n      var dot = el('span','dot'); dot.style.background=c.color;\n      l.appendChild(dot); l.appendChild(document.createTextNode(c.icon+' '+c.label));\n      k.appendChild(n); k.appendChild(l);\n      k.style.cursor='pointer';\n      k.onclick=function(){ state.cat=c.key; render(); document.getElementById('cards-zone').scrollIntoView({behavior:'smooth'}); };\n      kpis.appendChild(k);\n    });\n    wrap.appendChild(kpis);\n\n    // Histogramme\n    var histPanel = el('div','panel');\n    histPanel.appendChild(headingEl('📊 Répartition des éléments'));\n    var bars = el('div','bars');\n    var max = Math.max(1, Math.max.apply(null, DATA.categories.map(function(c){return c.items.length;})));\n    DATA.categories.forEach(function(c){\n      var row = el('div','bar-row');\n      var name = el('div','name');\n      var dot = el('span','dot'); dot.style.background=c.color;\n      name.appendChild(dot); name.appendChild(document.createTextNode(c.icon+' '+c.label));\n      var track = el('div','bar-track');\n      var fill = el('div','bar-fill');\n      fill.style.width = (c.items.length/max*100)+'%';\n      fill.style.background=c.color;\n      track.appendChild(fill);\n      var val = el('div','bar-val', String(c.items.length));\n      row.appendChild(name); row.appendChild(track); row.appendChild(val);\n      bars.appendChild(row);\n    });\n    histPanel.appendChild(bars);\n    wrap.appendChild(histPanel);\n\n    // Graphe relationnel\n    wrap.appendChild(buildGraphPanel());\n\n    // Toolbar (recherche + filtres)\n    var toolbar = el('div','toolbar');\n    var search = el('div','search');\n    search.appendChild(document.createTextNode('🔎'));\n    var input = el('input'); input.type='search'; input.placeholder='Rechercher un skill, une commande, une règle…'; input.value=state.q;\n    input.oninput=function(){ state.q=input.value.toLowerCase(); renderCards(); };\n    search.appendChild(input);\n    toolbar.appendChild(search);\n    var chips = el('div','chips');\n    chips.appendChild(makeChip('all','Tous', '#6366f1', DATA.total));\n    DATA.categories.forEach(function(c){ chips.appendChild(makeChip(c.key, c.icon+' '+c.label, c.color, c.items.length)); });\n    toolbar.appendChild(chips);\n    wrap.appendChild(toolbar);\n\n    // Zone cartes\n    var cardsZone = el('div'); cardsZone.id='cards-zone';\n    wrap.appendChild(cardsZone);\n\n    // Arbre\n    var treePanel = el('div','panel');\n    treePanel.appendChild(headingEl('🌳 Arborescence du dossier .claude/'));\n    treePanel.appendChild(renderTree(DATA.tree));\n    wrap.appendChild(treePanel);\n\n    var foot = el('footer'); foot.textContent='Généré par claude-map · page autoportante, aucune connexion requise.';\n    wrap.appendChild(foot);\n\n    root.appendChild(wrap);\n    renderCards();\n    initGraph();\n  }\n\n  function headingEl(t){ var h=el('h2'); h.textContent=t; return h; }\n\n  function makeChip(key,label,color,count){\n    var c = el('div','chip'+(state.cat===key?' active':''));\n    if(state.cat===key) c.style.background=color;\n    c.textContent=label+' ('+count+')';\n    c.onclick=function(){ state.cat=key; render(); };\n    return c;\n  }\n\n  function matches(item, q){\n    if(!q) return true;\n    var hay = (item.name+' '+item.description+' '+(item.invoke||'')+' '+(item.path||'')).toLowerCase();\n    return hay.indexOf(q)!==-1;\n  }\n\n  function renderCards(){\n    var zone = document.getElementById('cards-zone');\n    if(!zone) return;\n    zone.innerHTML='';\n    var cats = state.cat==='all' ? DATA.categories : [catByKey(state.cat)];\n    var anything=false;\n    cats.forEach(function(c){\n      if(!c) return;\n      var visible = c.items.filter(function(it){ return matches(it, state.q); });\n      if(!visible.length) return;\n      anything=true;\n      var block = el('div','cat-block');\n      var ch = el('div','cat-head');\n      var hd = el('div');\n      var h = el('div','h'); h.textContent=c.icon+' '+c.label+' ('+visible.length+')';\n      var d = el('div','d'); d.textContent=c.desc;\n      hd.appendChild(h); hd.appendChild(d);\n      ch.appendChild(hd);\n      block.appendChild(ch);\n      var cards = el('div','cards');\n      visible.forEach(function(it){ cards.appendChild(renderCard(it,c)); });\n      block.appendChild(cards);\n      zone.appendChild(block);\n    });\n    if(!anything){ var e=el('div','empty','Aucun élément ne correspond à la recherche.'); zone.appendChild(e); }\n  }\n\n  function renderCard(it,c){\n    var card = el('div','card');\n    card.style.borderLeftColor=c.color;\n    var name = el('div','cname');\n    var dot=el('span','dot'); dot.style.background=c.color;\n    name.appendChild(dot); name.appendChild(document.createTextNode(it.name));\n    card.appendChild(name);\n    var desc = el('div','cdesc', it.description);\n    card.appendChild(desc);\n    if(it.meta && it.meta.length){\n      var tags = el('div','tags');\n      it.meta.forEach(function(m){\n        var t = el('span','tag'); t.innerHTML='<b>'+esc(m.k)+'</b> '+esc(m.v);\n        tags.appendChild(t);\n      });\n      card.appendChild(tags);\n    }\n    if(it.outline && it.outline.length){\n      var ul = el('ul','outline');\n      it.outline.slice(0,10).forEach(function(o){\n        var li=el('li'); li.textContent='§ '+o.text; li.style.paddingLeft=((o.level-1)*10)+'px';\n        ul.appendChild(li);\n      });\n      card.appendChild(ul);\n    }\n    var p = el('div','cpath', it.path||'');\n    card.appendChild(p);\n    if(it.content){\n      var actions = el('div','card-actions');\n      var btn = el('button','details-btn');\n      btn.innerHTML='📖 Détails';\n      btn.onclick=function(){ openDetail(it,c); };\n      actions.appendChild(btn);\n      card.appendChild(actions);\n    }\n    return card;\n  }\n\n  // ----- Vue détail (modale + rendu Markdown) -------------------------------\n  function openDetail(it,c){\n    var overlay = el('div','overlay');\n    var modal = el('div','modal');\n\n    var head = el('div','modal-head');\n    var left = el('div');\n    var title = el('div','mtitle');\n    var badge = el('span','mbadge'); badge.textContent=c.icon+' '+c.label; badge.style.background=c.color;\n    title.appendChild(badge); title.appendChild(document.createTextNode(it.name));\n    left.appendChild(title);\n    if(it.path){ var mp=el('div','mpath', it.path); left.appendChild(mp); }\n    var close = el('button','modal-close'); close.textContent='✕'; close.title='Fermer (Échap)';\n    close.onclick=closeDetail;\n    head.appendChild(left); head.appendChild(close);\n    modal.appendChild(head);\n\n    if(it.meta && it.meta.length){\n      var meta = el('div','modal-meta');\n      it.meta.forEach(function(m){ var t=el('span','tag'); t.innerHTML='<b>'+esc(m.k)+'</b> '+esc(m.v); meta.appendChild(t); });\n      modal.appendChild(meta);\n    }\n\n    var body = el('div','modal-body');\n    var md = el('div','md');\n    md.innerHTML = renderMarkdown(it.content);\n    body.appendChild(md);\n    modal.appendChild(body);\n\n    overlay.appendChild(modal);\n    overlay.onclick=function(ev){ if(ev.target===overlay) closeDetail(); };\n    document.body.appendChild(overlay);\n    document.body.style.overflow='hidden';\n    document.addEventListener('keydown', escClose);\n    window.__overlay = overlay;\n  }\n  function closeDetail(){\n    if(window.__overlay){ window.__overlay.remove(); window.__overlay=null; }\n    document.body.style.overflow='';\n    document.removeEventListener('keydown', escClose);\n  }\n  function escClose(ev){ if(ev.key==='Escape') closeDetail(); }\n\n  // Rendu Markdown minimal, sûr (échappe le HTML puis applique les motifs)\n  function renderMarkdown(src){\n    var lines = String(src).replace(/\\r\\n/g,'\\n').split('\\n');\n    var out=[], i=0;\n    function inline(t){\n      t = esc(t);\n      // code inline (avant le reste pour protéger le contenu)\n      var codes=[]; t = t.replace(/`([^`]+)`/g, function(m,p){ codes.push(p); return '\\u0000'+(codes.length-1)+'\\u0000'; });\n      t = t.replace(/\\*\\*([^*]+)\\*\\*/g,'<strong>$1</strong>');\n      t = t.replace(/(^|[^*])\\*([^*]+)\\*/g,'$1<em>$2</em>');\n      t = t.replace(/\\[([^\\]]+)\\]\\(([^)\\s]+)\\)/g, function(m,txt,url){\n        var safe=/^(https?:|mailto:|#|\\.|\\/|[\\w.-]+\\/)/.test(url)?url:'#';\n        return '<a href=\"'+safe+'\" target=\"_blank\" rel=\"noopener\">'+txt+'</a>';\n      });\n      t = t.replace(/\\u0000(\\d+)\\u0000/g, function(m,n){ return '<code>'+codes[+n]+'</code>'; });\n      return t;\n    }\n    while(i<lines.length){\n      var line=lines[i];\n      // bloc de code\n      var fence=line.match(/^```(\\w*)/);\n      if(fence){\n        var buf=[]; i++;\n        while(i<lines.length && !/^```/.test(lines[i])){ buf.push(esc(lines[i])); i++; }\n        i++;\n        out.push('<pre><code>'+buf.join('\\n')+'</code></pre>');\n        continue;\n      }\n      // titres\n      var h=line.match(/^(#{1,6})\\s+(.*)$/);\n      if(h){ var lvl=Math.min(h[1].length,3); out.push('<h'+lvl+'>'+inline(h[2])+'</h'+lvl+'>'); i++; continue; }\n      // séparateur\n      if(/^(---|\\*\\*\\*|___)\\s*$/.test(line)){ out.push('<hr>'); i++; continue; }\n      // citation\n      if(/^>\\s?/.test(line)){\n        var q=[]; while(i<lines.length && /^>\\s?/.test(lines[i])){ q.push(inline(lines[i].replace(/^>\\s?/,''))); i++; }\n        out.push('<blockquote>'+q.join('<br>')+'</blockquote>'); continue;\n      }\n      // tableau\n      if(/^\\|.*\\|\\s*$/.test(line) && i+1<lines.length && /^\\|?\\s*:?-{2,}/.test(lines[i+1])){\n        var rows=[]; var header=splitRow(lines[i]); i+=2;\n        while(i<lines.length && /^\\|.*\\|\\s*$/.test(lines[i])){ rows.push(splitRow(lines[i])); i++; }\n        var th='<tr>'+header.map(function(c){return '<th>'+inline(c)+'</th>';}).join('')+'</tr>';\n        var tb=rows.map(function(r){return '<tr>'+r.map(function(c){return '<td>'+inline(c)+'</td>';}).join('')+'</tr>';}).join('');\n        out.push('<table><thead>'+th+'</thead><tbody>'+tb+'</tbody></table>'); continue;\n      }\n      // listes\n      if(/^\\s*([-*+]|\\d+\\.)\\s+/.test(line)){\n        var ordered=/^\\s*\\d+\\.\\s+/.test(line);\n        var items=[];\n        while(i<lines.length && /^\\s*([-*+]|\\d+\\.)\\s+/.test(lines[i])){\n          items.push('<li>'+inline(lines[i].replace(/^\\s*([-*+]|\\d+\\.)\\s+/,''))+'</li>'); i++;\n        }\n        out.push((ordered?'<ol>':'<ul>')+items.join('')+(ordered?'</ol>':'</ul>')); continue;\n      }\n      // ligne vide\n      if(/^\\s*$/.test(line)){ i++; continue; }\n      // paragraphe (regroupe les lignes contiguës)\n      var para=[inline(line)]; i++;\n      while(i<lines.length && !/^\\s*$/.test(lines[i]) && !/^(#{1,6}\\s|>\\s?|```|\\s*([-*+]|\\d+\\.)\\s|\\|)/.test(lines[i]) && !/^(---|\\*\\*\\*|___)\\s*$/.test(lines[i])){\n        para.push(inline(lines[i])); i++;\n      }\n      out.push('<p>'+para.join('<br>')+'</p>');\n    }\n    return out.join('\\n');\n  }\n  function splitRow(line){\n    return line.replace(/^\\||\\|\\s*$/g,'').split('|').map(function(s){return s.trim();});\n  }\n\n  function renderTree(node){\n    var ul = el('ul','tree');\n    ul.appendChild(treeNode(node,true));\n    return ul;\n  }\n  function treeNode(node, openTop){\n    var li = el('li');\n    if(node.type==='dir'){\n      var label = el('span','d'+(openTop?' open':''));\n      label.textContent=node.name+'/';\n      li.appendChild(label);\n      var childUl = el('ul');\n      if(!openTop) childUl.className='hidden';\n      (node.children||[]).forEach(function(ch){ childUl.appendChild(treeNode(ch,false)); });\n      li.appendChild(childUl);\n      label.onclick=function(){\n        childUl.classList.toggle('hidden');\n        label.classList.toggle('open');\n      };\n    } else {\n      var f = el('span','f', node.name);\n      li.appendChild(f);\n    }\n    return li;\n  }\n\n  function esc(s){ return String(s).replace(/[&<>\"]/g,function(ch){return {'&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;'}[ch];}); }\n\n  function toggleTheme(){\n    var cur = document.documentElement.getAttribute('data-theme');\n    var next = cur==='dark' ? 'light' : (cur==='light' ? 'dark' : (matchMedia('(prefers-color-scheme: dark)').matches ? 'light' : 'dark'));\n    document.documentElement.setAttribute('data-theme', next);\n    try{ localStorage.setItem('claude-map-theme', next); }catch(e){}\n  }\n  try{ var saved=localStorage.getItem('claude-map-theme'); if(saved) document.documentElement.setAttribute('data-theme',saved); }catch(e){}\n\n  // ----- Graphe relationnel (force-directed, canvas, sans dépendance) -------\n  var graphState = { show:{ ref:true, tool:true }, view:'network' };\n  var graphApi = null;\n\n  function buildGraphPanel(){\n    var panel = el('div','panel');\n    panel.appendChild(headingEl('🕸️ Graphe relationnel'));\n    var hint = el('div');\n    hint.style.color='var(--muted)'; hint.style.fontSize='12.5px'; hint.style.margin='0 0 12px';\n    hint.textContent = graphState.view==='mcd'\n      ? 'Vue MCD (Merise) : chaque élément est une entité (en-tête coloré + attributs), chaque lien une association avec son verbe et ses cardinalités (0,n / 1,1) calculées sur les liens réels. Disposition figée — déplacez une entité à la souris, ou cliquez « Réorganiser ».'\n      : 'Liens réels : références Markdown entre fichiers, [[wiki]] et outils autorisés (allowed-tools). La disposition est figée — survolez un nœud pour isoler ses voisins, déplacez-le à la souris (il reste en place), ou cliquez « Réorganiser ».';\n    panel.appendChild(hint);\n\n    var g = DATA.graph || { nodes:[], edges:[] };\n    if(!g.nodes.length){\n      var em = el('div','empty','Aucun élément à relier.');\n      panel.appendChild(em); return panel;\n    }\n\n    // Contrôles : bascule de vue + filtres d'arêtes + bouton réorganiser\n    var ctr = el('div');\n    ctr.style.display='flex'; ctr.style.flexWrap='wrap'; ctr.style.gap='12px';\n    ctr.style.alignItems='center'; ctr.style.marginBottom='10px';\n\n    // Segmented : Réseau / MCD\n    var seg = el('div');\n    seg.style.display='inline-flex'; seg.style.border='1px solid var(--border)'; seg.style.borderRadius='10px'; seg.style.overflow='hidden';\n    [['network','🕸️ Réseau'],['mcd','🗂️ MCD']].forEach(function(v){\n      var b = el('button', null, v[1]);\n      b.style.border='0'; b.style.padding='7px 12px'; b.style.fontSize='13px'; b.style.cursor='pointer';\n      var active = graphState.view===v[0];\n      b.style.background = active ? 'var(--accent)' : 'var(--panel)';\n      b.style.color = active ? '#fff' : 'var(--ink)';\n      b.onclick=function(){ if(graphState.view!==v[0]){ graphState.view=v[0]; render(); document.getElementById('rel-graph').scrollIntoView({behavior:'smooth',block:'nearest'}); } };\n      seg.appendChild(b);\n    });\n    ctr.appendChild(seg);\n\n    var nRef = g.edges.filter(function(e){return e.type==='ref';}).length;\n    var nTool = g.edges.filter(function(e){return e.type==='tool';}).length;\n    ctr.appendChild(edgeToggle('ref','Références ('+nRef+')','#94a3b8', false));\n    ctr.appendChild(edgeToggle('tool','Outils ('+nTool+')','#f97316', true));\n    var reorg = el('button','btn','↻ Réorganiser');\n    reorg.onclick=function(){ initGraph(true); };\n    ctr.appendChild(reorg);\n    panel.appendChild(ctr);\n\n    // Légende catégories\n    var leg = el('div');\n    leg.style.display='flex'; leg.style.flexWrap='wrap'; leg.style.gap='12px'; leg.style.margin='0 0 10px';\n    var cats = {};\n    g.nodes.forEach(function(n){ cats[n.cat]=n.color; });\n    Object.keys(cats).forEach(function(k){\n      var label = k==='tool' ? 'outil' : (catByKey(k)? catByKey(k).label : k);\n      var it = el('span'); it.style.display='inline-flex'; it.style.alignItems='center'; it.style.gap='6px'; it.style.fontSize='12px'; it.style.color='var(--muted)';\n      var d = el('span','dot'); d.style.background=cats[k];\n      it.appendChild(d); it.appendChild(document.createTextNode(label));\n      leg.appendChild(it);\n    });\n    panel.appendChild(leg);\n\n    // Outils d'affichage : zoom, ajuster, plein écran\n    var gt = el('div','gtools');\n    function gbtn(txt,title,fn){ var b=el('button','btn',txt); b.title=title; b.onclick=fn; return b; }\n    gt.appendChild(gbtn('－','Dézoomer',function(){ if(graphApi) graphApi.zoomBy(1/1.2); }));\n    gt.appendChild(gbtn('＋','Zoomer',function(){ if(graphApi) graphApi.zoomBy(1.2); }));\n    gt.appendChild(gbtn('⤢ Ajuster','Tout afficher',function(){ if(graphApi) graphApi.fit(); }));\n    var fsBtn = gbtn('⛶ Plein écran','Basculer le plein écran',null);\n    fsBtn.onclick=function(){\n      var full = panel.classList.toggle('fullscreen');\n      fsBtn.textContent = full ? '✕ Quitter' : '⛶ Plein écran';\n      var cv = document.getElementById('rel-graph');\n      if(cv){ cv.style.height = full ? Math.max(320, window.innerHeight-150)+'px'\n                                     : (graphState.view==='mcd' ? '580px' : '480px'); }\n      if(graphApi){ graphApi.resize(); graphApi.fit(); }\n    };\n    gt.appendChild(fsBtn);\n    panel.appendChild(gt);\n\n    var box = el('div');\n    box.style.position='relative';\n    var canvas = document.createElement('canvas');\n    canvas.id='rel-graph';\n    canvas.style.width='100%'; canvas.style.height=(graphState.view==='mcd'?'580px':'480px');\n    canvas.style.display='block'; canvas.style.cursor='grab';\n    canvas.style.borderRadius='12px'; canvas.style.background='var(--chip)';\n    box.appendChild(canvas);\n    panel.appendChild(box);\n    return panel;\n  }\n\n  function edgeToggle(type,label,color,dashed){\n    var lab = el('label');\n    lab.style.display='inline-flex'; lab.style.alignItems='center'; lab.style.gap='6px';\n    lab.style.fontSize='13px'; lab.style.cursor='pointer';\n    var cb = el('input'); cb.type='checkbox'; cb.checked=graphState.show[type];\n    cb.onchange=function(){ graphState.show[type]=cb.checked; initGraph(); };\n    var sw = el('span'); sw.style.width='18px'; sw.style.height='0'; sw.style.borderTop=(dashed?'2px dashed ':'2px solid ')+color;\n    lab.appendChild(cb); lab.appendChild(sw); lab.appendChild(document.createTextNode(label));\n    return lab;\n  }\n\n  function initGraph(reheat){\n    if(graphApi){ graphApi.stop(); graphApi=null; }\n    var canvas = document.getElementById('rel-graph');\n    if(!canvas) return;\n    var g = DATA.graph || { nodes:[], edges:[] };\n    if(!g.nodes.length) return;\n    graphApi = runForceGraph(canvas, g, reheat);\n    graphApi.fit();\n  }\n\n  // Graphe STABLE : la disposition est calculée une fois (hors écran) puis figée.\n  // Aucune animation continue → pas de tremblement. On peut déplacer un nœud à la\n  // main (il reste où on le lâche) ; « Réorganiser » recalcule une disposition.\n  function runForceGraph(canvas, g, reheat){\n    var dpr = Math.max(1, window.devicePixelRatio||1);\n    var ctx = canvas.getContext('2d');\n    var W = canvas.clientWidth || 600, H = canvas.clientHeight || 480;\n    function resize(){ W=canvas.clientWidth||600; H=canvas.clientHeight||480; canvas.width=Math.round(W*dpr); canvas.height=Math.round(H*dpr); ctx.setTransform(dpr,0,0,dpr,0,0); }\n    resize();\n\n    var N = g.nodes.length;\n    var seed = reheat ? Math.random()*Math.PI*2 : 0;\n    var nodes = g.nodes.map(function(n,i){\n      var a = seed + i/N*Math.PI*2, r = Math.min(W,H)/3;\n      return { id:n.id, label:n.label, cat:n.cat, color:n.color,\n        x:W/2+Math.cos(a)*r, y:H/2+Math.sin(a)*r, fixed:false };\n    });\n    var idx = {}; nodes.forEach(function(n){ idx[n.id]=n; });\n    var edges = g.edges.map(function(e){ return { s:idx[e.s], t:idx[e.t], type:e.type }; })\n                       .filter(function(e){ return e.s && e.t; });\n    var neigh = {};\n    edges.forEach(function(e){\n      (neigh[e.s.id]=neigh[e.s.id]||{})[e.t.id]=1;\n      (neigh[e.t.id]=neigh[e.t.id]||{})[e.s.id]=1;\n    });\n\n    var k = 0.55 * Math.sqrt((W*H)/(N+1));\n    var hoverId = null, dragging = null, panning = false, panLast = null;\n    var MCD = graphState.view==='mcd';\n    var cam = { scale:1, ox:0, oy:0 };\n\n    // Infobulle (équivalent aria-label pour un canvas)\n    var tip = document.createElement('div'); tip.className='graph-tip'; tip.style.display='none';\n    document.body.appendChild(tip);\n    function showTip(n, ev){\n      var sub = n.cat==='tool' ? 'Outil autorisé' : n.id;\n      tip.innerHTML = '<div class=\"tname\">'+esc(n.label)+'</div><div class=\"tsub\">'+esc(sub)+'</div>';\n      tip.style.display='block';\n      var x=ev.clientX+14, y=ev.clientY+16;\n      if(x+tip.offsetWidth > window.innerWidth-8) x=ev.clientX-tip.offsetWidth-14;\n      if(y+tip.offsetHeight > window.innerHeight-8) y=ev.clientY-tip.offsetHeight-16;\n      tip.style.left=x+'px'; tip.style.top=y+'px';\n    }\n    function hideTip(){ tip.style.display='none'; }\n    function toWorld(sx,sy){ return { x:(sx-cam.ox)/cam.scale, y:(sy-cam.oy)/cam.scale }; }\n\n    // Couleurs du thème (canvas ne lit pas les variables CSS)\n    var cs = getComputedStyle(document.documentElement);\n    function cvar(name,def){ var v=cs.getPropertyValue(name); return (v&&v.trim())||def; }\n    var COL = { panel:cvar('--panel','#ffffff'), border:cvar('--border','#e5e7eb'),\n                ink:cvar('--ink','#1f2430'), muted:cvar('--muted','#6b7280') };\n\n    var catLabel = {}; DATA.categories.forEach(function(c){ catLabel[c.key]=c.label; });\n    function shortCat(cat){ return cat==='tool' ? 'Outil' : (catLabel[cat]||cat); }\n    function baseName(p){ return p ? String(p).split('/').pop() : ''; }\n    function clipTxt(s,m){ s=String(s); return s.length>m ? s.slice(0,m-1)+'…' : s; }\n    function verb(type){ return type==='tool' ? 'utilise' : 'référence'; }\n    function sideCard(type,side){\n      var deg={}, mx=0;\n      edges.forEach(function(e){ if(e.type!==type) return; var key=e[side].id; deg[key]=(deg[key]||0)+1; });\n      for(var kk in deg) mx=Math.max(mx,deg[kk]);\n      return '0,'+(mx>1?'n':'1');\n    }\n\n    // Géométrie des entités (mode MCD)\n    function layoutBoxes(){\n      nodes.forEach(function(n){\n        n.attr = n.cat==='tool' ? 'outil autorisé' : baseName(n.id);\n        ctx.font='bold 12px system-ui,sans-serif'; var w1=ctx.measureText(clipTxt(n.label,26)).width;\n        ctx.font='10.5px system-ui,sans-serif'; var w2=ctx.measureText(clipTxt(n.attr,30)).width;\n        ctx.font='10px system-ui,sans-serif'; var w3=ctx.measureText(shortCat(n.cat).toUpperCase()).width;\n        n.w = Math.max(124, Math.min(232, Math.ceil(Math.max(w1,w2,w3)+22)));\n        n.h = 62;\n      });\n    }\n\n    function step(temp){\n      var disp = {}; nodes.forEach(function(n){ disp[n.id]={x:0,y:0}; });\n      for(var i=0;i<N;i++){\n        for(var j=i+1;j<N;j++){\n          var a=nodes[i], b=nodes[j];\n          var dx=a.x-b.x, dy=a.y-b.y;\n          var d=Math.sqrt(dx*dx+dy*dy)||0.01;\n          var f=(k*k)/d, ux=dx/d, uy=dy/d;\n          disp[a.id].x+=ux*f; disp[a.id].y+=uy*f;\n          disp[b.id].x-=ux*f; disp[b.id].y-=uy*f;\n        }\n      }\n      edges.forEach(function(e){\n        var dx=e.s.x-e.t.x, dy=e.s.y-e.t.y;\n        var d=Math.sqrt(dx*dx+dy*dy)||0.01;\n        var f=(d*d)/k, ux=dx/d, uy=dy/d;\n        disp[e.s.id].x-=ux*f; disp[e.s.id].y-=uy*f;\n        disp[e.t.id].x+=ux*f; disp[e.t.id].y+=uy*f;\n      });\n      nodes.forEach(function(n){\n        if(n.fixed) return;\n        disp[n.id].x += (W/2-n.x)*0.02;\n        disp[n.id].y += (H/2-n.y)*0.02;\n        var dd=disp[n.id];\n        var dl=Math.sqrt(dd.x*dd.x+dd.y*dd.y)||0.01;\n        n.x += (dd.x/dl)*Math.min(dl,temp);\n        n.y += (dd.y/dl)*Math.min(dl,temp);\n      });\n      clampAll();\n    }\n    function halfX(n){ return MCD ? n.w/2+4 : 24; }\n    function halfY(n){ return MCD ? n.h/2+4 : 24; }\n    function clampAll(){ nodes.forEach(function(n){ n.x=Math.max(halfX(n),Math.min(W-halfX(n),n.x)); n.y=Math.max(halfY(n),Math.min(H-halfY(n),n.y)); }); }\n    // Convergence hors écran (une seule fois), puis on fige.\n    function settle(){\n      var temp=W/8;\n      for(var s=0;s<320;s++){ step(temp); temp=Math.max(0.5, temp*0.97); }\n    }\n    // Séparation des entités (évite le chevauchement des boîtes en MCD)\n    function separate(){\n      for(var it=0; it<70; it++){\n        var moved=false;\n        for(var i=0;i<N;i++) for(var j=i+1;j<N;j++){\n          var a=nodes[i], b=nodes[j];\n          var dx=b.x-a.x, dy=b.y-a.y, pad=16;\n          var ox=(a.w+b.w)/2+pad-Math.abs(dx);\n          var oy=(a.h+b.h)/2+pad-Math.abs(dy);\n          if(ox>0 && oy>0){\n            moved=true;\n            if(ox<oy){ var sgn=(dx<0?-1:1), s=ox/2; if(!a.fixed)a.x-=sgn*s; if(!b.fixed)b.x+=sgn*s; }\n            else { var sgn2=(dy<0?-1:1), s2=oy/2; if(!a.fixed)a.y-=sgn2*s2; if(!b.fixed)b.y+=sgn2*s2; }\n          }\n        }\n        clampAll();\n        if(!moved) break;\n      }\n    }\n\n    // ---- primitives de dessin ----\n    function roundRectPath(x,y,w,h,r){\n      ctx.beginPath(); ctx.moveTo(x+r,y);\n      ctx.arcTo(x+w,y, x+w,y+h, r); ctx.arcTo(x+w,y+h, x,y+h, r);\n      ctx.arcTo(x,y+h, x,y, r); ctx.arcTo(x,y, x+w,y, r); ctx.closePath();\n    }\n    function roundTopPath(x,y,w,h,r){\n      ctx.beginPath(); ctx.moveTo(x,y+h);\n      ctx.lineTo(x,y+r); ctx.arcTo(x,y, x+r,y, r);\n      ctx.lineTo(x+w-r,y); ctx.arcTo(x+w,y, x+w,y+r, r);\n      ctx.lineTo(x+w,y+h); ctx.closePath();\n    }\n    function clipRect(box,tx,ty){\n      var dx=tx-box.x, dy=ty-box.y, hw=box.w/2, hh=box.h/2;\n      var tX = dx!==0? hw/Math.abs(dx): Infinity;\n      var tY = dy!==0? hh/Math.abs(dy): Infinity;\n      var t=Math.min(tX,tY);\n      return { x:box.x+dx*t, y:box.y+dy*t };\n    }\n\n    function drawNetwork(){\n      edges.filter(function(e){ return graphState.show[e.type]; }).forEach(function(e){\n        var hot = hoverId && (e.s.id===hoverId || e.t.id===hoverId);\n        ctx.beginPath();\n        ctx.moveTo(e.s.x,e.s.y); ctx.lineTo(e.t.x,e.t.y);\n        ctx.lineWidth = hot?2:1;\n        ctx.setLineDash(e.type==='tool'?[4,3]:[]);\n        ctx.strokeStyle = hot ? 'rgba(99,102,241,.9)' : (e.type==='tool' ? 'rgba(249,115,116,.5)' : 'rgba(148,163,184,.5)');\n        ctx.stroke();\n      });\n      ctx.setLineDash([]);\n      nodes.forEach(function(n){\n        var dim = hoverId && n.id!==hoverId && !(neigh[hoverId]&&neigh[hoverId][n.id]);\n        var r = n.cat==='tool' ? 6 : 8;\n        ctx.globalAlpha = dim?0.2:1;\n        ctx.beginPath(); ctx.arc(n.x,n.y,r,0,Math.PI*2);\n        ctx.fillStyle=n.color; ctx.fill();\n        ctx.lineWidth=1.5; ctx.strokeStyle='rgba(255,255,255,.7)'; ctx.stroke();\n        if(N<=40 || !dim){\n          var txt = clipTxt(n.label,22);\n          ctx.font='11px system-ui,sans-serif';\n          ctx.textAlign='left'; ctx.textBaseline='middle';\n          ctx.fillStyle = COL.ink;\n          ctx.globalAlpha = dim?0.25:0.95;\n          ctx.fillText(txt, n.x+r+4, n.y);\n        }\n        ctx.globalAlpha=1;\n      });\n    }\n\n    function pill(x,y,txt,accent){\n      ctx.font='10.5px system-ui,sans-serif'; ctx.textAlign='center'; ctx.textBaseline='middle';\n      var w=ctx.measureText(txt).width+14;\n      roundRectPath(x-w/2,y-9,w,18,9);\n      ctx.fillStyle = accent?'rgba(99,102,241,.14)':COL.panel;\n      ctx.strokeStyle = accent?'rgba(99,102,241,.9)':COL.border; ctx.lineWidth=1; ctx.fill(); ctx.stroke();\n      ctx.fillStyle = accent?'#6366f1':COL.ink; ctx.fillText(txt,x,y);\n    }\n    function cardTag(pFrom,pTo,txt){\n      var dx=pTo.x-pFrom.x, dy=pTo.y-pFrom.y, d=Math.sqrt(dx*dx+dy*dy)||1;\n      var x=pFrom.x+dx/d*17, y=pFrom.y+dy/d*17;\n      ctx.font='9.5px system-ui,sans-serif'; ctx.textAlign='center'; ctx.textBaseline='middle';\n      var w=ctx.measureText(txt).width+8;\n      roundRectPath(x-w/2,y-8,w,15,4);\n      ctx.fillStyle=COL.panel; ctx.strokeStyle=COL.border; ctx.lineWidth=1; ctx.fill(); ctx.stroke();\n      ctx.fillStyle=COL.muted; ctx.fillText(txt,x,y);\n    }\n    function drawBox(n){\n      var dim = hoverId && n.id!==hoverId && !(neigh[hoverId]&&neigh[hoverId][n.id]);\n      var focus = hoverId===n.id;\n      ctx.globalAlpha = dim?0.35:1;\n      var x=n.x-n.w/2, y=n.y-n.h/2;\n      roundRectPath(x,y,n.w,n.h,10); ctx.fillStyle=COL.panel; ctx.fill();\n      roundTopPath(x,y,n.w,20,10); ctx.fillStyle=n.color; ctx.fill();\n      roundRectPath(x,y,n.w,n.h,10); ctx.lineWidth=focus?2:1; ctx.strokeStyle=focus?n.color:COL.border; ctx.stroke();\n      ctx.textAlign='left'; ctx.textBaseline='middle';\n      ctx.fillStyle='#ffffff'; ctx.font='bold 10px system-ui,sans-serif';\n      ctx.fillText(shortCat(n.cat).toUpperCase(), x+10, y+10);\n      ctx.fillStyle=COL.ink; ctx.font='bold 12px system-ui,sans-serif';\n      ctx.fillText(clipTxt(n.label,26), x+10, y+33);\n      ctx.fillStyle=COL.muted; ctx.font='10.5px system-ui,sans-serif';\n      ctx.fillText(clipTxt(n.attr,30), x+10, y+49);\n      ctx.globalAlpha=1;\n    }\n    function drawMCD(){\n      edges.filter(function(e){ return graphState.show[e.type]; }).forEach(function(e){\n        var hot = hoverId && (e.s.id===hoverId || e.t.id===hoverId);\n        var p1=clipRect(e.s, e.t.x, e.t.y), p2=clipRect(e.t, e.s.x, e.s.y);\n        ctx.beginPath(); ctx.moveTo(p1.x,p1.y); ctx.lineTo(p2.x,p2.y);\n        ctx.lineWidth=hot?2:1.2;\n        ctx.setLineDash(e.type==='tool'?[5,4]:[]);\n        ctx.strokeStyle=hot?'rgba(99,102,241,.95)':(e.type==='tool'?'rgba(249,115,116,.6)':'rgba(148,163,184,.6)');\n        ctx.stroke(); ctx.setLineDash([]);\n        cardTag(p1,p2, sideCard(e.type,'s'));\n        cardTag(p2,p1, sideCard(e.type,'t'));\n        pill((p1.x+p2.x)/2,(p1.y+p2.y)/2, verb(e.type), hot);\n      });\n      nodes.forEach(drawBox);\n    }\n\n    function draw(){\n      ctx.setTransform(dpr,0,0,dpr,0,0);\n      ctx.clearRect(0,0,W,H);\n      ctx.setTransform(dpr*cam.scale,0,0,dpr*cam.scale, dpr*cam.ox, dpr*cam.oy);\n      if(MCD) drawMCD(); else drawNetwork();\n    }\n\n    // Recadre pour tout afficher (utile si beaucoup d'entités)\n    function fit(){\n      var minX=1e9,minY=1e9,maxX=-1e9,maxY=-1e9;\n      nodes.forEach(function(n){\n        var hw=MCD?n.w/2:12, hh=MCD?n.h/2:12;\n        minX=Math.min(minX,n.x-hw); maxX=Math.max(maxX,n.x+hw);\n        minY=Math.min(minY,n.y-hh); maxY=Math.max(maxY,n.y+hh);\n      });\n      var bw=Math.max(1,maxX-minX), bh=Math.max(1,maxY-minY), m=28;\n      var s=Math.min((W-m*2)/bw,(H-m*2)/bh);\n      cam.scale=Math.max(0.4, Math.min(s, 1.6));\n      cam.ox=W/2-((minX+maxX)/2)*cam.scale;\n      cam.oy=H/2-((minY+maxY)/2)*cam.scale;\n      draw();\n    }\n    function zoomAt(sx,sy,factor){\n      var w=toWorld(sx,sy);\n      cam.scale=Math.max(0.4, Math.min(3.5, cam.scale*factor));\n      cam.ox=sx-w.x*cam.scale; cam.oy=sy-w.y*cam.scale; draw();\n    }\n    function zoomBy(factor){ zoomAt(W/2,H/2,factor); }\n\n    if(MCD) layoutBoxes();\n    settle();\n    if(MCD) separate();\n    draw();\n\n    // interactions (redessin ponctuel uniquement, jamais de boucle continue)\n    function posOf(ev){ var rect=canvas.getBoundingClientRect(); return { x:ev.clientX-rect.left, y:ev.clientY-rect.top }; }\n    function pick(p){\n      if(MCD){\n        var hit=null;\n        nodes.forEach(function(n){ if(Math.abs(p.x-n.x)<=n.w/2 && Math.abs(p.y-n.y)<=n.h/2) hit=n; });\n        return hit;\n      }\n      var best=null, bd=1e9;\n      nodes.forEach(function(n){ var dx=n.x-p.x, dy=n.y-p.y, d=dx*dx+dy*dy; if(d<bd){bd=d;best=n;} });\n      return (best && bd < (18*18)) ? best : null;\n    }\n    function onMove(ev){\n      var p=posOf(ev);\n      if(dragging){\n        var w=toWorld(p.x,p.y);\n        dragging.x=Math.max(halfX(dragging),Math.min(W-halfX(dragging),w.x));\n        dragging.y=Math.max(halfY(dragging),Math.min(H-halfY(dragging),w.y));\n        hoverId=dragging.id; draw(); showTip(dragging,ev); return;\n      }\n      if(panning){ cam.ox += (ev.clientX-panLast.x); cam.oy += (ev.clientY-panLast.y); panLast={x:ev.clientX,y:ev.clientY}; hideTip(); draw(); return; }\n      var n=pick(toWorld(p.x,p.y)); var newHover=n?n.id:null;\n      canvas.style.cursor = n?'grab':(cam.scale!==1||cam.ox!==0||cam.oy!==0?'move':'default');\n      if(n){ showTip(n,ev); } else { hideTip(); }\n      if(newHover!==hoverId){ hoverId=newHover; draw(); }\n    }\n    function onDown(ev){\n      var p=posOf(ev); var n=pick(toWorld(p.x,p.y));\n      if(n){ dragging=n; n.fixed=true; canvas.style.cursor='grabbing'; }\n      else { panning=true; panLast={x:ev.clientX,y:ev.clientY}; canvas.style.cursor='grabbing'; }\n    }\n    function onUp(){ dragging=null; panning=false; canvas.style.cursor='grab'; }  // les nœuds restent figés où on les lâche\n    function onLeave(){ hideTip(); }\n    function onWheel(ev){ ev.preventDefault(); var r=canvas.getBoundingClientRect(); zoomAt(ev.clientX-r.left, ev.clientY-r.top, ev.deltaY<0?1.12:1/1.12); }\n    canvas.addEventListener('mousemove',onMove);\n    canvas.addEventListener('mousedown',onDown);\n    canvas.addEventListener('mouseleave',onLeave);\n    canvas.addEventListener('wheel',onWheel,{passive:false});\n    window.addEventListener('mouseup',onUp);\n    var rt=null;\n    var onResize=function(){ if(rt) clearTimeout(rt); rt=setTimeout(function(){ resize(); clampAll(); draw(); }, 150); };\n    window.addEventListener('resize',onResize);\n\n    return {\n      stop: function(){\n        canvas.removeEventListener('mousemove',onMove);\n        canvas.removeEventListener('mousedown',onDown);\n        canvas.removeEventListener('mouseleave',onLeave);\n        canvas.removeEventListener('wheel',onWheel);\n        window.removeEventListener('mouseup',onUp);\n        window.removeEventListener('resize',onResize);\n        if(rt) clearTimeout(rt);\n        if(tip && tip.parentNode) tip.parentNode.removeChild(tip);\n      },\n      resize: function(){ resize(); clampAll(); draw(); },\n      fit: fit,\n      zoomBy: zoomBy\n    };\n  }\n\n  render();\n})();\n"};

// ===== lib/util.mjs =====
// util.mjs — helpers purs (FS, parsing frontmatter/Markdown, chemins).
// Aucune dépendance, aucun état global : tout ce qui dépend du projet reçoit
// `projectRoot` en argument.




// ----- FS -----------------------------------------------------------------
function isDir(p) { try { return fs.statSync(p).isDirectory(); } catch { return false; } }
function isFile(p) { try { return fs.statSync(p).isFile(); } catch { return false; } }
function read(p) { try { return fs.readFileSync(p, 'utf8'); } catch { return ''; } }
function listDir(p) { try { return fs.readdirSync(p).sort(); } catch { return []; } }
function relFrom(projectRoot, p) { return path.relative(projectRoot, p).split(path.sep).join('/'); }
function normPath(p) { return path.resolve(p).replace(/\\/g, '/').toLowerCase(); }

function walkMd(dir, cb) {
  for (const name of listDir(dir)) {
    const p = path.join(dir, name);
    if (isDir(p)) walkMd(p, cb);
    else if (name.endsWith('.md')) cb(p);
  }
}

// ----- Frontmatter YAML (sous-ensemble : key: value, listes [a,b]) ---------
function parseFrontmatter(content) {
  if (!content.startsWith('---')) return { data: {}, body: content };
  const end = content.indexOf('\n---', 3);
  if (end === -1) return { data: {}, body: content };
  const raw = content.slice(3, end).replace(/^\r?\n/, '');
  const body = content.slice(content.indexOf('\n', end + 1) + 1);
  const data = {};
  for (const line of raw.split(/\r?\n/)) {
    const m = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (!m) continue;
    data[m[1]] = parseYamlValue(m[2]);
  }
  return { data, body };
}
function parseYamlValue(v) {
  v = v.trim();
  if (v === '') return '';
  if (v.startsWith('[') && v.endsWith(']')) {
    return v.slice(1, -1).split(',').map((s) => stripQuotes(s.trim())).filter(Boolean);
  }
  return stripQuotes(v);
}
function stripQuotes(s) {
  if ((s.startsWith('"') && s.endsWith('"')) || (s.startsWith("'") && s.endsWith("'"))) {
    return s.slice(1, -1);
  }
  return s;
}

// ----- Extraction Markdown (titres / paragraphe / liens) -------------------
function firstHeading(body) {
  const m = body.match(/^#\s+(.+)$/m);
  return m ? m[1].trim() : null;
}
function firstParagraph(body) {
  for (const l of body.split(/\r?\n/)) {
    const t = l.trim();
    if (!t) continue;
    if (t.startsWith('#') || t.startsWith('>') || t.startsWith('---') || t.startsWith('|')) continue;
    return t.replace(/[*`_]/g, '').slice(0, 300);
  }
  return '';
}
function headings(body, max = 12) {
  const out = [];
  const re = /^(#{1,3})\s+(.+)$/gm;
  let m;
  while ((m = re.exec(body)) && out.length < max) {
    out.push({ level: m[1].length, text: m[2].trim().replace(/[*`_]/g, '') });
  }
  return out;
}
function findLinks(body) {
  const links = new Set();
  const wiki = /\[\[([a-z0-9-]+)\]\]/gi;
  let m;
  while ((m = wiki.exec(body))) links.add(m[1]);
  return [...links];
}

// ----- Métadonnées de carte + bornage du contenu détaillé ------------------
function buildMeta(obj) {
  const out = [];
  for (const [k, v] of Object.entries(obj)) {
    if (v === null || v === undefined || v === '' || (Array.isArray(v) && !v.length)) continue;
    out.push({ k, v: Array.isArray(v) ? v.join(', ') : String(v) });
  }
  return out;
}

const MAX_CONTENT_CHARS = 120000;
function clip(text) {
  const t = (text || '').trim();
  if (t.length <= MAX_CONTENT_CHARS) return t;
  return t.slice(0, MAX_CONTENT_CHARS) + '\n\n… (contenu tronqué pour l\'affichage)';
}

// ===== lib/scan.mjs =====
// scan.mjs — extraction des éléments d'un dossier .claude/ par catégorie.
// Responsabilité unique : lire le disque et produire des objets d'éléments
// (nom, description, chemin, méta, contenu complet). Aucune notion de rendu.




// ctx = { claudeDir, projectRoot }
function scanAll(ctx) {
  return {
    skills: scanSkills(ctx),
    commands: scanCommands(ctx),
    agents: scanAgents(ctx),
    rules: scanRules(ctx),
    memory: scanMemory(ctx),
    hooks: scanHooks(ctx),
  };
}

function scanSkills({ claudeDir, projectRoot }) {
  const base = path.join(claudeDir, 'skills');
  if (!isDir(base)) return [];
  const items = [];
  for (const name of listDir(base)) {
    const dir = path.join(base, name);
    if (!isDir(dir)) continue;
    const skillFile = path.join(dir, 'SKILL.md');
    if (!isFile(skillFile)) continue;
    const { data, body } = parseFrontmatter(read(skillFile));
    const extra = listDir(dir).filter((f) => f !== 'SKILL.md');
    items.push({
      name: data.name || name,
      description: data.description || firstParagraph(body) || 'Aucune description.',
      path: relFrom(projectRoot, skillFile),
      meta: buildMeta({ 'fichiers joints': extra.length ? extra.join(', ') : null }),
      links: findLinks(body),
      content: clip(body),
    });
  }
  return items;
}

function scanCommands({ claudeDir, projectRoot }) {
  const base = path.join(claudeDir, 'commands');
  if (!isDir(base)) return [];
  const items = [];
  walkMd(base, (file) => {
    const { data, body } = parseFrontmatter(read(file));
    const relFromBase = path.relative(base, file).split(path.sep).join('/');
    const invoke = '/' + relFromBase.replace(/\.md$/, '').replace(/\//g, ':');
    items.push({
      name: data.name || invoke,
      invoke,
      description: data.description || firstParagraph(body) || 'Aucune description.',
      path: relFrom(projectRoot, file),
      meta: buildMeta({
        'commande': invoke,
        'outils autorisés': data['allowed-tools'],
        'catégorie': data.category,
        'tags': Array.isArray(data.tags) ? data.tags.join(', ') : data.tags,
      }),
      links: findLinks(body),
      content: clip(body),
    });
  });
  return items;
}

function scanAgents({ claudeDir, projectRoot }) {
  const base = path.join(claudeDir, 'agents');
  if (!isDir(base)) return [];
  const items = [];
  for (const f of listDir(base)) {
    if (!f.endsWith('.md')) continue;
    const file = path.join(base, f);
    const { data, body } = parseFrontmatter(read(file));
    items.push({
      name: data.name || f.replace(/\.md$/, ''),
      description: data.description || firstParagraph(body) || 'Aucune description.',
      path: relFrom(projectRoot, file),
      meta: buildMeta({ 'modèle': data.model, 'outils': data.tools }),
      links: findLinks(body),
      content: clip(body),
    });
  }
  return items;
}

function scanRules({ claudeDir, projectRoot }) {
  const base = path.join(claudeDir, 'rules');
  if (!isDir(base)) return [];
  const items = [];
  for (const f of listDir(base)) {
    if (!f.endsWith('.md')) continue;
    const file = path.join(base, f);
    const body = read(file);
    const hs = headings(body);
    items.push({
      name: firstHeading(body) || f.replace(/\.md$/, ''),
      description: firstParagraph(body) || 'Règle de projet (convention).',
      path: relFrom(projectRoot, file),
      meta: buildMeta({ 'sections': hs.length }),
      outline: hs.slice(1),
      links: findLinks(body),
      content: clip(body),
    });
  }
  return items;
}

function scanMemory({ projectRoot }) {
  const items = [];
  const file = path.join(projectRoot, 'CLAUDE.md');
  if (isFile(file)) {
    const body = read(file);
    const hs = headings(body, 30);
    items.push({
      name: 'CLAUDE.md',
      description: firstParagraph(body) || 'Instructions projet chargées à chaque session.',
      path: relFrom(projectRoot, file),
      meta: buildMeta({ 'sections': hs.length }),
      outline: hs,
      links: [],
      content: clip(body),
    });
  }
  return items;
}

function scanHooks({ claudeDir, projectRoot }) {
  const items = [];
  for (const f of ['settings.json', 'settings.local.json']) {
    const file = path.join(claudeDir, f);
    if (!isFile(file)) continue;
    let json = null;
    try { json = JSON.parse(read(file)); } catch { /* JSON invalide */ }
    const hookEvents = json && json.hooks ? Object.keys(json.hooks) : [];
    const permAllow = json && json.permissions && json.permissions.allow ? json.permissions.allow.length : 0;
    items.push({
      name: f,
      description: json
        ? (hookEvents.length ? ('Hooks: ' + hookEvents.join(', ') + '. ') : 'Aucun hook. ') +
          (permAllow ? (permAllow + ' permission(s) autorisée(s).') : '')
        : 'Fichier de réglages illisible (JSON invalide).',
      path: relFrom(projectRoot, file),
      meta: buildMeta({ 'événements hooks': hookEvents.join(', ') || null, 'permissions allow': permAllow || null }),
      links: [],
      content: clip('```json\n' + (json ? JSON.stringify(json, null, 2) : read(file)) + '\n```'),
    });
  }
  return items;
}

// ===== lib/graph.mjs =====
// graph.mjs — construction du graphe relationnel (nœuds + arêtes).
// Responsabilité unique : dériver les liens réels entre éléments.
// 100 % générique : aucun nom de fichier codé en dur.
//   - liens Markdown résolus entre fichiers connus  → arête « ref »
//   - références [[wiki]]                            → arête « ref »
//   - outils allowed-tools                           → arête « tool »




// categories = [{ key, color, items:[{ path, name, ... }] }, ...]
function buildGraph(categories, projectRoot) {
  const nodes = [];
  const edges = [];
  const seen = new Set();
  const byPath = new Map();  // chemin absolu normalisé -> id
  const bySlug = new Map();  // slug / nom -> id
  const tools = new Map();

  // 1) Un nœud par élément
  for (const c of categories) {
    for (const it of c.items) {
      const id = it.path;
      nodes.push({ id, label: it.name, cat: c.key, color: c.color });
      byPath.set(normPath(path.resolve(projectRoot, it.path)), id);
      const base = path.basename(it.path).replace(/\.[^.]+$/, '').toLowerCase();
      if (!bySlug.has(base)) bySlug.set(base, id);
      const nm = String(it.name).toLowerCase();
      if (!bySlug.has(nm)) bySlug.set(nm, id);
    }
  }

  const addEdge = (s, t, type) => {
    if (!s || !t || s === t) return;
    const key = s + '|' + t + '|' + type;
    if (seen.has(key)) return;
    seen.add(key);
    edges.push({ s, t, type });
  };

  // 2) Arêtes depuis le contenu réel de chaque fichier
  for (const c of categories) {
    for (const it of c.items) {
      const abs = path.resolve(projectRoot, it.path);
      const content = read(abs);
      const { data, body } = parseFrontmatter(content);
      const text = body || content;

      let m;
      const linkRe = /\]\(([^)\s]+)\)/g;
      while ((m = linkRe.exec(text))) {
        let tgt = m[1].split('#')[0].trim();
        if (!tgt || /^(https?:|mailto:|tel:|#)/i.test(tgt)) continue;
        const found = byPath.get(normPath(path.resolve(path.dirname(abs), tgt)));
        if (found) addEdge(it.path, found, 'ref');
      }

      const wikiRe = /\[\[([a-z0-9_-]+)\]\]/gi;
      while ((m = wikiRe.exec(text))) {
        const found = bySlug.get(m[1].toLowerCase());
        if (found) addEdge(it.path, found, 'ref');
      }

      let at = data['allowed-tools'];
      if (at) {
        if (!Array.isArray(at)) at = [at];
        for (const raw of at) {
          const toolName = String(raw).split('(')[0].trim();
          if (!toolName) continue;
          const tid = 'tool:' + toolName;
          if (!tools.has(tid)) { tools.set(tid, true); nodes.push({ id: tid, label: toolName, cat: 'tool', color: '#f97316' }); }
          addEdge(it.path, tid, 'tool');
        }
      }
    }
  }

  return { nodes, edges };
}

// ===== lib/model.mjs =====
// model.mjs — assemble le modèle de données consommé par la page HTML.
// Responsabilité unique : orchestrer scan + graphe + arbre en un objet unique.






// Métadonnées d'affichage des catégories (ordre, icône, couleur, libellé).
const CATEGORIES = [
  { key: 'skills',   label: 'Skills',    icon: '🧩', color: '#6366f1', desc: 'Procédures packagées (SKILL.md) que Claude peut suivre.' },
  { key: 'commands', label: 'Commandes', icon: '⌘',  color: '#0ea5e9', desc: 'Slash-commandes déclenchables (/nom).' },
  { key: 'agents',   label: 'Agents',    icon: '🤖', color: '#8b5cf6', desc: 'Sous-agents spécialisés avec leurs propres outils.' },
  { key: 'rules',    label: 'Règles',    icon: '📏', color: '#10b981', desc: 'Conventions projet (non standard — pointées depuis CLAUDE.md).' },
  { key: 'memory',   label: 'Mémoire',   icon: '🧠', color: '#f59e0b', desc: 'Instructions chargées à chaque session (CLAUDE.md).' },
  { key: 'hooks',    label: 'Réglages',  icon: '⚙️', color: '#64748b', desc: 'settings.json : hooks, permissions, environnement.' },
];

function buildTree(dir) {
  const node = { name: path.basename(dir), type: 'dir', children: [] };
  for (const name of listDir(dir)) {
    const p = path.join(dir, name);
    if (isDir(p)) node.children.push(buildTree(p));
    else node.children.push({ name, type: 'file' });
  }
  return node;
}

// ctx = { claudeDir, projectRoot }
function buildModel(ctx) {
  const scanned = scanAll(ctx);
  const categories = CATEGORIES.map((c) => ({ ...c, items: scanned[c.key] || [] }));

  return {
    project: path.basename(ctx.projectRoot),
    claudeDir: relFrom(ctx.projectRoot, ctx.claudeDir) || '.claude',
    generatedAt: new Date().toISOString(),
    categories,
    tree: buildTree(ctx.claudeDir),
    graph: buildGraph(categories, ctx.projectRoot),
    total: categories.reduce((n, c) => n + c.items.length, 0),
  };
}

// ===== lib/render.mjs =====
// render.mjs — produit la page HTML autoportante finale.
// Responsabilité unique : templating. Lit les assets (styles.css, app.js),
// les inline avec le modèle sérialisé pour un fichier 100 % autonome.





// En mode multi-fichiers on lit les assets sur le disque. Le bundle autonome
// (build.mjs) injecte globalThis.__CLAUDE_MAP_ASSETS et court-circuite le disque.
const INLINE = globalThis.__CLAUDE_MAP_ASSETS || null;
const HERE = path.dirname(fileURLToPath(import.meta.url));
const asset = (name) => (INLINE ? INLINE[name] : fs.readFileSync(path.join(HERE, 'assets', name), 'utf8'));

function escapeHtml(s) {
  return String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
}

function renderHtml(model) {
  const css = asset('styles.css');
  const js = asset('app.js');
  // On échappe `<` dans le JSON pour ne pas fermer prématurément la balise <script>.
  const dataJson = JSON.stringify(model).replace(/</g, '\\u003c');

  return '<!doctype html>\n<html lang="fr">\n<head>\n<meta charset="utf-8">\n' +
    '<meta name="viewport" content="width=device-width, initial-scale=1">\n' +
    '<title>Carte .claude — ' + escapeHtml(model.project) + '</title>\n' +
    '<style>\n' + css + '\n</style>\n</head>\n<body>\n' +
    '<div id="app"></div>\n' +
    '<script>const DATA = ' + dataJson + ';</script>\n' +
    '<script>\n' + js + '\n</script>\n</body>\n</html>\n';
}

// ===== claude-map.mjs =====
// claude-map — Génère une carte HTML autoportante d'un dossier .claude/
//
// Portable : Node >= 16, aucune dépendance (fs/path natifs uniquement).
// Fonctionne sur N'IMPORTE QUEL projet possédant un .claude/.
//
// Usage :
//   node claude-map.mjs [chemin] [-o sortie.html] [--open]
//     chemin  : racine d'un projet, OU un dossier .claude/ directement (défaut: .)
//     -o      : fichier HTML de sortie (défaut: <chemin>/claude-map.report.html)
//     --open  : tente d'ouvrir le rapport dans le navigateur
//
// Ce fichier n'est qu'un orchestrateur : la logique vit dans ./lib/*
//   util.mjs   → helpers FS / parsing         scan.mjs  → extraction par catégorie
//   graph.mjs  → relations (nœuds/arêtes)      model.mjs → assemblage du modèle
//   render.mjs → templating HTML + assets      lib/assets/{styles.css, app.js}








// ----- Arguments -----------------------------------------------------------
function parseArgs(argv) {
  const opts = { inputPath: '.', outPath: null, openAfter: false };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '-o' || a === '--out') opts.outPath = argv[++i];
    else if (a === '--open') opts.openAfter = true;
    else if (a === '-h' || a === '--help') { printHelp(); process.exit(0); }
    else if (!a.startsWith('-')) opts.inputPath = a;
  }
  return opts;
}
function printHelp() {
  console.log('claude-map — carte HTML d\'un dossier .claude/');
  console.log('  node claude-map.mjs [chemin] [-o sortie.html] [--open]');
}

// ----- Résolution des chemins : accepte un projet OU un .claude/ direct -----
function resolvePaths(inputPath, outPath) {
  const resolved = path.resolve(inputPath);
  let claudeDir, projectRoot;
  if (path.basename(resolved) === '.claude' && isDir(resolved)) {
    claudeDir = resolved;
    projectRoot = path.dirname(resolved);
  } else {
    claudeDir = path.join(resolved, '.claude');
    projectRoot = resolved;
  }
  if (!isDir(claudeDir)) {
    console.error('Erreur : aucun dossier .claude/ trouvé à ' + claudeDir);
    process.exit(1);
  }
  return { claudeDir, projectRoot, outPath: outPath || path.join(projectRoot, 'claude-map.report.html') };
}

function openInBrowser(file) {
  const platform = process.platform;
  const cmd = platform === 'win32' ? 'cmd' : (platform === 'darwin' ? 'open' : 'xdg-open');
  const args = platform === 'win32' ? ['/c', 'start', '', file] : [file];
  execFile(cmd, args, () => {});
}

// ----- Point d'entrée ------------------------------------------------------
function main() {
  const { inputPath, outPath, openAfter } = parseArgs(process.argv.slice(2));
  const ctx = resolvePaths(inputPath, outPath);

  const model = buildModel(ctx);
  fs.writeFileSync(ctx.outPath, renderHtml(model), 'utf8');

  console.log('✔ Carte générée : ' + ctx.outPath);
  console.log('  ' + model.total + ' éléments · ' +
    model.categories.map((c) => c.items.length + ' ' + c.label.toLowerCase()).join(' · '));

  if (openAfter) openInBrowser(ctx.outPath);
}

main();
