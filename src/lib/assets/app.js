(function(){
  var root = document.getElementById('app');
  var state = { q:'', cat:'all' };

  function el(tag, cls, txt){ var e=document.createElement(tag); if(cls) e.className=cls; if(txt!=null) e.textContent=txt; return e; }
  function catByKey(k){ for(var i=0;i<DATA.categories.length;i++){ if(DATA.categories[i].key===k) return DATA.categories[i]; } return null; }

  function render(){
    root.innerHTML='';
    var wrap = el('div','wrap');

    // Header
    var head = el('header','top');
    var titleBox = el('div','title');
    var h1 = el('h1'); h1.textContent='Carte .claude — '+DATA.project;
    var sub = el('div','sub'); sub.innerHTML='Dossier <code>'+DATA.claudeDir+'</code> · '+DATA.total+' éléments · généré le '+new Date(DATA.generatedAt).toLocaleString();
    titleBox.appendChild(h1); titleBox.appendChild(sub);
    var themeBtn = el('button','btn','◐ Thème');
    themeBtn.onclick = toggleTheme;
    head.appendChild(titleBox); head.appendChild(themeBtn);
    wrap.appendChild(head);

    // KPI
    var kpis = el('div','grid-kpi');
    DATA.categories.forEach(function(c){
      var k = el('div','kpi');
      var n = el('div','n'); n.textContent=c.items.length;
      var l = el('div','l');
      var dot = el('span','dot'); dot.style.background=c.color;
      l.appendChild(dot); l.appendChild(document.createTextNode(c.icon+' '+c.label));
      k.appendChild(n); k.appendChild(l);
      k.style.cursor='pointer';
      k.onclick=function(){ state.cat=c.key; render(); document.getElementById('cards-zone').scrollIntoView({behavior:'smooth'}); };
      kpis.appendChild(k);
    });
    wrap.appendChild(kpis);

    // Histogramme
    var histPanel = el('div','panel');
    histPanel.appendChild(headingEl('📊 Répartition des éléments'));
    var bars = el('div','bars');
    var max = Math.max(1, Math.max.apply(null, DATA.categories.map(function(c){return c.items.length;})));
    DATA.categories.forEach(function(c){
      var row = el('div','bar-row');
      var name = el('div','name');
      var dot = el('span','dot'); dot.style.background=c.color;
      name.appendChild(dot); name.appendChild(document.createTextNode(c.icon+' '+c.label));
      var track = el('div','bar-track');
      var fill = el('div','bar-fill');
      fill.style.width = (c.items.length/max*100)+'%';
      fill.style.background=c.color;
      track.appendChild(fill);
      var val = el('div','bar-val', String(c.items.length));
      row.appendChild(name); row.appendChild(track); row.appendChild(val);
      bars.appendChild(row);
    });
    histPanel.appendChild(bars);
    wrap.appendChild(histPanel);

    // Graphe relationnel
    wrap.appendChild(buildGraphPanel());

    // Toolbar (recherche + filtres)
    var toolbar = el('div','toolbar');
    var search = el('div','search');
    search.appendChild(document.createTextNode('🔎'));
    var input = el('input'); input.type='search'; input.placeholder='Rechercher un skill, une commande, une règle…'; input.value=state.q;
    input.oninput=function(){ state.q=input.value.toLowerCase(); renderCards(); };
    search.appendChild(input);
    toolbar.appendChild(search);
    var chips = el('div','chips');
    chips.appendChild(makeChip('all','Tous', '#6366f1', DATA.total));
    DATA.categories.forEach(function(c){ chips.appendChild(makeChip(c.key, c.icon+' '+c.label, c.color, c.items.length)); });
    toolbar.appendChild(chips);
    wrap.appendChild(toolbar);

    // Zone cartes
    var cardsZone = el('div'); cardsZone.id='cards-zone';
    wrap.appendChild(cardsZone);

    // Arbre
    var treePanel = el('div','panel');
    treePanel.appendChild(headingEl('🌳 Arborescence du dossier .claude/'));
    treePanel.appendChild(renderTree(DATA.tree));
    wrap.appendChild(treePanel);

    var foot = el('footer'); foot.textContent='Généré par claude-map · page autoportante, aucune connexion requise.';
    wrap.appendChild(foot);

    root.appendChild(wrap);
    renderCards();
    initGraph();
  }

  function headingEl(t){ var h=el('h2'); h.textContent=t; return h; }

  function makeChip(key,label,color,count){
    var c = el('div','chip'+(state.cat===key?' active':''));
    if(state.cat===key) c.style.background=color;
    c.textContent=label+' ('+count+')';
    c.onclick=function(){ state.cat=key; render(); };
    return c;
  }

  function matches(item, q){
    if(!q) return true;
    var hay = (item.name+' '+item.description+' '+(item.invoke||'')+' '+(item.path||'')).toLowerCase();
    return hay.indexOf(q)!==-1;
  }

  function renderCards(){
    var zone = document.getElementById('cards-zone');
    if(!zone) return;
    zone.innerHTML='';
    var cats = state.cat==='all' ? DATA.categories : [catByKey(state.cat)];
    var anything=false;
    cats.forEach(function(c){
      if(!c) return;
      var visible = c.items.filter(function(it){ return matches(it, state.q); });
      if(!visible.length) return;
      anything=true;
      var block = el('div','cat-block');
      var ch = el('div','cat-head');
      var hd = el('div');
      var h = el('div','h'); h.textContent=c.icon+' '+c.label+' ('+visible.length+')';
      var d = el('div','d'); d.textContent=c.desc;
      hd.appendChild(h); hd.appendChild(d);
      ch.appendChild(hd);
      block.appendChild(ch);
      var cards = el('div','cards');
      visible.forEach(function(it){ cards.appendChild(renderCard(it,c)); });
      block.appendChild(cards);
      zone.appendChild(block);
    });
    if(!anything){ var e=el('div','empty','Aucun élément ne correspond à la recherche.'); zone.appendChild(e); }
  }

  function renderCard(it,c){
    var card = el('div','card');
    card.style.borderLeftColor=c.color;
    var name = el('div','cname');
    var dot=el('span','dot'); dot.style.background=c.color;
    name.appendChild(dot); name.appendChild(document.createTextNode(it.name));
    card.appendChild(name);
    var desc = el('div','cdesc', it.description);
    card.appendChild(desc);
    if(it.meta && it.meta.length){
      var tags = el('div','tags');
      it.meta.forEach(function(m){
        var t = el('span','tag'); t.innerHTML='<b>'+esc(m.k)+'</b> '+esc(m.v);
        tags.appendChild(t);
      });
      card.appendChild(tags);
    }
    if(it.outline && it.outline.length){
      var ul = el('ul','outline');
      it.outline.slice(0,10).forEach(function(o){
        var li=el('li'); li.textContent='§ '+o.text; li.style.paddingLeft=((o.level-1)*10)+'px';
        ul.appendChild(li);
      });
      card.appendChild(ul);
    }
    var p = el('div','cpath', it.path||'');
    card.appendChild(p);
    if(it.content){
      var actions = el('div','card-actions');
      var btn = el('button','details-btn');
      btn.innerHTML='📖 Détails';
      btn.onclick=function(){ openDetail(it,c); };
      actions.appendChild(btn);
      card.appendChild(actions);
    }
    return card;
  }

  // ----- Vue détail (modale + rendu Markdown) -------------------------------
  function openDetail(it,c){
    var overlay = el('div','overlay');
    var modal = el('div','modal');

    var head = el('div','modal-head');
    var left = el('div');
    var title = el('div','mtitle');
    var badge = el('span','mbadge'); badge.textContent=c.icon+' '+c.label; badge.style.background=c.color;
    title.appendChild(badge); title.appendChild(document.createTextNode(it.name));
    left.appendChild(title);
    if(it.path){ var mp=el('div','mpath', it.path); left.appendChild(mp); }
    var close = el('button','modal-close'); close.textContent='✕'; close.title='Fermer (Échap)';
    close.onclick=closeDetail;
    head.appendChild(left); head.appendChild(close);
    modal.appendChild(head);

    if(it.meta && it.meta.length){
      var meta = el('div','modal-meta');
      it.meta.forEach(function(m){ var t=el('span','tag'); t.innerHTML='<b>'+esc(m.k)+'</b> '+esc(m.v); meta.appendChild(t); });
      modal.appendChild(meta);
    }

    var body = el('div','modal-body');
    var md = el('div','md');
    md.innerHTML = renderMarkdown(it.content);
    body.appendChild(md);
    modal.appendChild(body);

    overlay.appendChild(modal);
    overlay.onclick=function(ev){ if(ev.target===overlay) closeDetail(); };
    document.body.appendChild(overlay);
    document.body.style.overflow='hidden';
    document.addEventListener('keydown', escClose);
    window.__overlay = overlay;
  }
  function closeDetail(){
    if(window.__overlay){ window.__overlay.remove(); window.__overlay=null; }
    document.body.style.overflow='';
    document.removeEventListener('keydown', escClose);
  }
  function escClose(ev){ if(ev.key==='Escape') closeDetail(); }

  // Rendu Markdown minimal, sûr (échappe le HTML puis applique les motifs)
  function renderMarkdown(src){
    var lines = String(src).replace(/\r\n/g,'\n').split('\n');
    var out=[], i=0;
    function inline(t){
      t = esc(t);
      // code inline (avant le reste pour protéger le contenu)
      var codes=[]; t = t.replace(/`([^`]+)`/g, function(m,p){ codes.push(p); return '\u0000'+(codes.length-1)+'\u0000'; });
      t = t.replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>');
      t = t.replace(/(^|[^*])\*([^*]+)\*/g,'$1<em>$2</em>');
      t = t.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, function(m,txt,url){
        var safe=/^(https?:|mailto:|#|\.|\/|[\w.-]+\/)/.test(url)?url:'#';
        return '<a href="'+safe+'" target="_blank" rel="noopener">'+txt+'</a>';
      });
      t = t.replace(/\u0000(\d+)\u0000/g, function(m,n){ return '<code>'+codes[+n]+'</code>'; });
      return t;
    }
    while(i<lines.length){
      var line=lines[i];
      // bloc de code
      var fence=line.match(/^```(\w*)/);
      if(fence){
        var buf=[]; i++;
        while(i<lines.length && !/^```/.test(lines[i])){ buf.push(esc(lines[i])); i++; }
        i++;
        out.push('<pre><code>'+buf.join('\n')+'</code></pre>');
        continue;
      }
      // titres
      var h=line.match(/^(#{1,6})\s+(.*)$/);
      if(h){ var lvl=Math.min(h[1].length,3); out.push('<h'+lvl+'>'+inline(h[2])+'</h'+lvl+'>'); i++; continue; }
      // séparateur
      if(/^(---|\*\*\*|___)\s*$/.test(line)){ out.push('<hr>'); i++; continue; }
      // citation
      if(/^>\s?/.test(line)){
        var q=[]; while(i<lines.length && /^>\s?/.test(lines[i])){ q.push(inline(lines[i].replace(/^>\s?/,''))); i++; }
        out.push('<blockquote>'+q.join('<br>')+'</blockquote>'); continue;
      }
      // tableau
      if(/^\|.*\|\s*$/.test(line) && i+1<lines.length && /^\|?\s*:?-{2,}/.test(lines[i+1])){
        var rows=[]; var header=splitRow(lines[i]); i+=2;
        while(i<lines.length && /^\|.*\|\s*$/.test(lines[i])){ rows.push(splitRow(lines[i])); i++; }
        var th='<tr>'+header.map(function(c){return '<th>'+inline(c)+'</th>';}).join('')+'</tr>';
        var tb=rows.map(function(r){return '<tr>'+r.map(function(c){return '<td>'+inline(c)+'</td>';}).join('')+'</tr>';}).join('');
        out.push('<table><thead>'+th+'</thead><tbody>'+tb+'</tbody></table>'); continue;
      }
      // listes
      if(/^\s*([-*+]|\d+\.)\s+/.test(line)){
        var ordered=/^\s*\d+\.\s+/.test(line);
        var items=[];
        while(i<lines.length && /^\s*([-*+]|\d+\.)\s+/.test(lines[i])){
          items.push('<li>'+inline(lines[i].replace(/^\s*([-*+]|\d+\.)\s+/,''))+'</li>'); i++;
        }
        out.push((ordered?'<ol>':'<ul>')+items.join('')+(ordered?'</ol>':'</ul>')); continue;
      }
      // ligne vide
      if(/^\s*$/.test(line)){ i++; continue; }
      // paragraphe (regroupe les lignes contiguës)
      var para=[inline(line)]; i++;
      while(i<lines.length && !/^\s*$/.test(lines[i]) && !/^(#{1,6}\s|>\s?|```|\s*([-*+]|\d+\.)\s|\|)/.test(lines[i]) && !/^(---|\*\*\*|___)\s*$/.test(lines[i])){
        para.push(inline(lines[i])); i++;
      }
      out.push('<p>'+para.join('<br>')+'</p>');
    }
    return out.join('\n');
  }
  function splitRow(line){
    return line.replace(/^\||\|\s*$/g,'').split('|').map(function(s){return s.trim();});
  }

  function renderTree(node){
    var ul = el('ul','tree');
    ul.appendChild(treeNode(node,true));
    return ul;
  }
  function treeNode(node, openTop){
    var li = el('li');
    if(node.type==='dir'){
      var label = el('span','d'+(openTop?' open':''));
      label.textContent=node.name+'/';
      li.appendChild(label);
      var childUl = el('ul');
      if(!openTop) childUl.className='hidden';
      (node.children||[]).forEach(function(ch){ childUl.appendChild(treeNode(ch,false)); });
      li.appendChild(childUl);
      label.onclick=function(){
        childUl.classList.toggle('hidden');
        label.classList.toggle('open');
      };
    } else {
      var f = el('span','f', node.name);
      li.appendChild(f);
    }
    return li;
  }

  function esc(s){ return String(s).replace(/[&<>"]/g,function(ch){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[ch];}); }

  function toggleTheme(){
    var cur = document.documentElement.getAttribute('data-theme');
    var next = cur==='dark' ? 'light' : (cur==='light' ? 'dark' : (matchMedia('(prefers-color-scheme: dark)').matches ? 'light' : 'dark'));
    document.documentElement.setAttribute('data-theme', next);
    try{ localStorage.setItem('claude-map-theme', next); }catch(e){}
  }
  try{ var saved=localStorage.getItem('claude-map-theme'); if(saved) document.documentElement.setAttribute('data-theme',saved); }catch(e){}

  // ----- Graphe relationnel (force-directed, canvas, sans dépendance) -------
  var graphState = { show:{ ref:true, tool:true }, view:'network' };
  var graphApi = null;

  function buildGraphPanel(){
    var panel = el('div','panel');
    panel.appendChild(headingEl('🕸️ Graphe relationnel'));
    var hint = el('div');
    hint.style.color='var(--muted)'; hint.style.fontSize='12.5px'; hint.style.margin='0 0 12px';
    hint.textContent = graphState.view==='mcd'
      ? 'Vue MCD (Merise) : chaque élément est une entité (en-tête coloré + attributs), chaque lien une association avec son verbe et ses cardinalités (0,n / 1,1) calculées sur les liens réels. Disposition figée — déplacez une entité à la souris, ou cliquez « Réorganiser ».'
      : 'Liens réels : références Markdown entre fichiers, [[wiki]] et outils autorisés (allowed-tools). La disposition est figée — survolez un nœud pour isoler ses voisins, déplacez-le à la souris (il reste en place), ou cliquez « Réorganiser ».';
    panel.appendChild(hint);

    var g = DATA.graph || { nodes:[], edges:[] };
    if(!g.nodes.length){
      var em = el('div','empty','Aucun élément à relier.');
      panel.appendChild(em); return panel;
    }

    // Contrôles : bascule de vue + filtres d'arêtes + bouton réorganiser
    var ctr = el('div');
    ctr.style.display='flex'; ctr.style.flexWrap='wrap'; ctr.style.gap='12px';
    ctr.style.alignItems='center'; ctr.style.marginBottom='10px';

    // Segmented : Réseau / MCD
    var seg = el('div');
    seg.style.display='inline-flex'; seg.style.border='1px solid var(--border)'; seg.style.borderRadius='10px'; seg.style.overflow='hidden';
    [['network','🕸️ Réseau'],['mcd','🗂️ MCD']].forEach(function(v){
      var b = el('button', null, v[1]);
      b.style.border='0'; b.style.padding='7px 12px'; b.style.fontSize='13px'; b.style.cursor='pointer';
      var active = graphState.view===v[0];
      b.style.background = active ? 'var(--accent)' : 'var(--panel)';
      b.style.color = active ? '#fff' : 'var(--ink)';
      b.onclick=function(){ if(graphState.view!==v[0]){ graphState.view=v[0]; render(); document.getElementById('rel-graph').scrollIntoView({behavior:'smooth',block:'nearest'}); } };
      seg.appendChild(b);
    });
    ctr.appendChild(seg);

    var nRef = g.edges.filter(function(e){return e.type==='ref';}).length;
    var nTool = g.edges.filter(function(e){return e.type==='tool';}).length;
    ctr.appendChild(edgeToggle('ref','Références ('+nRef+')','#94a3b8', false));
    ctr.appendChild(edgeToggle('tool','Outils ('+nTool+')','#f97316', true));
    var reorg = el('button','btn','↻ Réorganiser');
    reorg.onclick=function(){ initGraph(true); };
    ctr.appendChild(reorg);
    panel.appendChild(ctr);

    // Légende catégories
    var leg = el('div');
    leg.style.display='flex'; leg.style.flexWrap='wrap'; leg.style.gap='12px'; leg.style.margin='0 0 10px';
    var cats = {};
    g.nodes.forEach(function(n){ cats[n.cat]=n.color; });
    Object.keys(cats).forEach(function(k){
      var label = k==='tool' ? 'outil' : (catByKey(k)? catByKey(k).label : k);
      var it = el('span'); it.style.display='inline-flex'; it.style.alignItems='center'; it.style.gap='6px'; it.style.fontSize='12px'; it.style.color='var(--muted)';
      var d = el('span','dot'); d.style.background=cats[k];
      it.appendChild(d); it.appendChild(document.createTextNode(label));
      leg.appendChild(it);
    });
    panel.appendChild(leg);

    // Outils d'affichage : zoom, ajuster, plein écran
    var gt = el('div','gtools');
    function gbtn(txt,title,fn){ var b=el('button','btn',txt); b.title=title; b.onclick=fn; return b; }
    gt.appendChild(gbtn('－','Dézoomer',function(){ if(graphApi) graphApi.zoomBy(1/1.2); }));
    gt.appendChild(gbtn('＋','Zoomer',function(){ if(graphApi) graphApi.zoomBy(1.2); }));
    gt.appendChild(gbtn('⤢ Ajuster','Tout afficher',function(){ if(graphApi) graphApi.fit(); }));
    var fsBtn = gbtn('⛶ Plein écran','Basculer le plein écran',null);
    fsBtn.onclick=function(){
      var full = panel.classList.toggle('fullscreen');
      fsBtn.textContent = full ? '✕ Quitter' : '⛶ Plein écran';
      var cv = document.getElementById('rel-graph');
      if(cv){ cv.style.height = full ? Math.max(320, window.innerHeight-150)+'px'
                                     : (graphState.view==='mcd' ? '580px' : '480px'); }
      if(graphApi){ graphApi.resize(); graphApi.fit(); }
    };
    gt.appendChild(fsBtn);
    panel.appendChild(gt);

    var box = el('div');
    box.style.position='relative';
    var canvas = document.createElement('canvas');
    canvas.id='rel-graph';
    canvas.style.width='100%'; canvas.style.height=(graphState.view==='mcd'?'580px':'480px');
    canvas.style.display='block'; canvas.style.cursor='grab';
    canvas.style.borderRadius='12px'; canvas.style.background='var(--chip)';
    box.appendChild(canvas);
    panel.appendChild(box);
    return panel;
  }

  function edgeToggle(type,label,color,dashed){
    var lab = el('label');
    lab.style.display='inline-flex'; lab.style.alignItems='center'; lab.style.gap='6px';
    lab.style.fontSize='13px'; lab.style.cursor='pointer';
    var cb = el('input'); cb.type='checkbox'; cb.checked=graphState.show[type];
    cb.onchange=function(){ graphState.show[type]=cb.checked; initGraph(); };
    var sw = el('span'); sw.style.width='18px'; sw.style.height='0'; sw.style.borderTop=(dashed?'2px dashed ':'2px solid ')+color;
    lab.appendChild(cb); lab.appendChild(sw); lab.appendChild(document.createTextNode(label));
    return lab;
  }

  function initGraph(reheat){
    if(graphApi){ graphApi.stop(); graphApi=null; }
    var canvas = document.getElementById('rel-graph');
    if(!canvas) return;
    var g = DATA.graph || { nodes:[], edges:[] };
    if(!g.nodes.length) return;
    graphApi = runForceGraph(canvas, g, reheat);
    graphApi.fit();
  }

  // Graphe STABLE : la disposition est calculée une fois (hors écran) puis figée.
  // Aucune animation continue → pas de tremblement. On peut déplacer un nœud à la
  // main (il reste où on le lâche) ; « Réorganiser » recalcule une disposition.
  function runForceGraph(canvas, g, reheat){
    var dpr = Math.max(1, window.devicePixelRatio||1);
    var ctx = canvas.getContext('2d');
    var W = canvas.clientWidth || 600, H = canvas.clientHeight || 480;
    function resize(){ W=canvas.clientWidth||600; H=canvas.clientHeight||480; canvas.width=Math.round(W*dpr); canvas.height=Math.round(H*dpr); ctx.setTransform(dpr,0,0,dpr,0,0); }
    resize();

    var N = g.nodes.length;
    var seed = reheat ? Math.random()*Math.PI*2 : 0;
    var nodes = g.nodes.map(function(n,i){
      var a = seed + i/N*Math.PI*2, r = Math.min(W,H)/3;
      return { id:n.id, label:n.label, cat:n.cat, color:n.color,
        x:W/2+Math.cos(a)*r, y:H/2+Math.sin(a)*r, fixed:false };
    });
    var idx = {}; nodes.forEach(function(n){ idx[n.id]=n; });
    var edges = g.edges.map(function(e){ return { s:idx[e.s], t:idx[e.t], type:e.type }; })
                       .filter(function(e){ return e.s && e.t; });
    var neigh = {};
    edges.forEach(function(e){
      (neigh[e.s.id]=neigh[e.s.id]||{})[e.t.id]=1;
      (neigh[e.t.id]=neigh[e.t.id]||{})[e.s.id]=1;
    });

    var k = 0.55 * Math.sqrt((W*H)/(N+1));
    var hoverId = null, dragging = null, panning = false, panLast = null;
    var MCD = graphState.view==='mcd';
    var cam = { scale:1, ox:0, oy:0 };

    // Infobulle (équivalent aria-label pour un canvas)
    var tip = document.createElement('div'); tip.className='graph-tip'; tip.style.display='none';
    document.body.appendChild(tip);
    function showTip(n, ev){
      var sub = n.cat==='tool' ? 'Outil autorisé' : n.id;
      tip.innerHTML = '<div class="tname">'+esc(n.label)+'</div><div class="tsub">'+esc(sub)+'</div>';
      tip.style.display='block';
      var x=ev.clientX+14, y=ev.clientY+16;
      if(x+tip.offsetWidth > window.innerWidth-8) x=ev.clientX-tip.offsetWidth-14;
      if(y+tip.offsetHeight > window.innerHeight-8) y=ev.clientY-tip.offsetHeight-16;
      tip.style.left=x+'px'; tip.style.top=y+'px';
    }
    function hideTip(){ tip.style.display='none'; }
    function toWorld(sx,sy){ return { x:(sx-cam.ox)/cam.scale, y:(sy-cam.oy)/cam.scale }; }

    // Couleurs du thème (canvas ne lit pas les variables CSS)
    var cs = getComputedStyle(document.documentElement);
    function cvar(name,def){ var v=cs.getPropertyValue(name); return (v&&v.trim())||def; }
    var COL = { panel:cvar('--panel','#ffffff'), border:cvar('--border','#e5e7eb'),
                ink:cvar('--ink','#1f2430'), muted:cvar('--muted','#6b7280') };

    var catLabel = {}; DATA.categories.forEach(function(c){ catLabel[c.key]=c.label; });
    function shortCat(cat){ return cat==='tool' ? 'Outil' : (catLabel[cat]||cat); }
    function baseName(p){ return p ? String(p).split('/').pop() : ''; }
    function clipTxt(s,m){ s=String(s); return s.length>m ? s.slice(0,m-1)+'…' : s; }
    function verb(type){ return type==='tool' ? 'utilise' : 'référence'; }
    function sideCard(type,side){
      var deg={}, mx=0;
      edges.forEach(function(e){ if(e.type!==type) return; var key=e[side].id; deg[key]=(deg[key]||0)+1; });
      for(var kk in deg) mx=Math.max(mx,deg[kk]);
      return '0,'+(mx>1?'n':'1');
    }

    // Géométrie des entités (mode MCD)
    function layoutBoxes(){
      nodes.forEach(function(n){
        n.attr = n.cat==='tool' ? 'outil autorisé' : baseName(n.id);
        ctx.font='bold 12px system-ui,sans-serif'; var w1=ctx.measureText(clipTxt(n.label,26)).width;
        ctx.font='10.5px system-ui,sans-serif'; var w2=ctx.measureText(clipTxt(n.attr,30)).width;
        ctx.font='10px system-ui,sans-serif'; var w3=ctx.measureText(shortCat(n.cat).toUpperCase()).width;
        n.w = Math.max(124, Math.min(232, Math.ceil(Math.max(w1,w2,w3)+22)));
        n.h = 62;
      });
    }

    function step(temp){
      var disp = {}; nodes.forEach(function(n){ disp[n.id]={x:0,y:0}; });
      for(var i=0;i<N;i++){
        for(var j=i+1;j<N;j++){
          var a=nodes[i], b=nodes[j];
          var dx=a.x-b.x, dy=a.y-b.y;
          var d=Math.sqrt(dx*dx+dy*dy)||0.01;
          var f=(k*k)/d, ux=dx/d, uy=dy/d;
          disp[a.id].x+=ux*f; disp[a.id].y+=uy*f;
          disp[b.id].x-=ux*f; disp[b.id].y-=uy*f;
        }
      }
      edges.forEach(function(e){
        var dx=e.s.x-e.t.x, dy=e.s.y-e.t.y;
        var d=Math.sqrt(dx*dx+dy*dy)||0.01;
        var f=(d*d)/k, ux=dx/d, uy=dy/d;
        disp[e.s.id].x-=ux*f; disp[e.s.id].y-=uy*f;
        disp[e.t.id].x+=ux*f; disp[e.t.id].y+=uy*f;
      });
      nodes.forEach(function(n){
        if(n.fixed) return;
        disp[n.id].x += (W/2-n.x)*0.02;
        disp[n.id].y += (H/2-n.y)*0.02;
        var dd=disp[n.id];
        var dl=Math.sqrt(dd.x*dd.x+dd.y*dd.y)||0.01;
        n.x += (dd.x/dl)*Math.min(dl,temp);
        n.y += (dd.y/dl)*Math.min(dl,temp);
      });
      clampAll();
    }
    function halfX(n){ return MCD ? n.w/2+4 : 24; }
    function halfY(n){ return MCD ? n.h/2+4 : 24; }
    function clampAll(){ nodes.forEach(function(n){ n.x=Math.max(halfX(n),Math.min(W-halfX(n),n.x)); n.y=Math.max(halfY(n),Math.min(H-halfY(n),n.y)); }); }
    // Convergence hors écran (une seule fois), puis on fige.
    function settle(){
      var temp=W/8;
      for(var s=0;s<320;s++){ step(temp); temp=Math.max(0.5, temp*0.97); }
    }
    // Séparation des entités (évite le chevauchement des boîtes en MCD)
    function separate(){
      for(var it=0; it<70; it++){
        var moved=false;
        for(var i=0;i<N;i++) for(var j=i+1;j<N;j++){
          var a=nodes[i], b=nodes[j];
          var dx=b.x-a.x, dy=b.y-a.y, pad=16;
          var ox=(a.w+b.w)/2+pad-Math.abs(dx);
          var oy=(a.h+b.h)/2+pad-Math.abs(dy);
          if(ox>0 && oy>0){
            moved=true;
            if(ox<oy){ var sgn=(dx<0?-1:1), s=ox/2; if(!a.fixed)a.x-=sgn*s; if(!b.fixed)b.x+=sgn*s; }
            else { var sgn2=(dy<0?-1:1), s2=oy/2; if(!a.fixed)a.y-=sgn2*s2; if(!b.fixed)b.y+=sgn2*s2; }
          }
        }
        clampAll();
        if(!moved) break;
      }
    }

    // ---- primitives de dessin ----
    function roundRectPath(x,y,w,h,r){
      ctx.beginPath(); ctx.moveTo(x+r,y);
      ctx.arcTo(x+w,y, x+w,y+h, r); ctx.arcTo(x+w,y+h, x,y+h, r);
      ctx.arcTo(x,y+h, x,y, r); ctx.arcTo(x,y, x+w,y, r); ctx.closePath();
    }
    function roundTopPath(x,y,w,h,r){
      ctx.beginPath(); ctx.moveTo(x,y+h);
      ctx.lineTo(x,y+r); ctx.arcTo(x,y, x+r,y, r);
      ctx.lineTo(x+w-r,y); ctx.arcTo(x+w,y, x+w,y+r, r);
      ctx.lineTo(x+w,y+h); ctx.closePath();
    }
    function clipRect(box,tx,ty){
      var dx=tx-box.x, dy=ty-box.y, hw=box.w/2, hh=box.h/2;
      var tX = dx!==0? hw/Math.abs(dx): Infinity;
      var tY = dy!==0? hh/Math.abs(dy): Infinity;
      var t=Math.min(tX,tY);
      return { x:box.x+dx*t, y:box.y+dy*t };
    }

    function drawNetwork(){
      edges.filter(function(e){ return graphState.show[e.type]; }).forEach(function(e){
        var hot = hoverId && (e.s.id===hoverId || e.t.id===hoverId);
        ctx.beginPath();
        ctx.moveTo(e.s.x,e.s.y); ctx.lineTo(e.t.x,e.t.y);
        ctx.lineWidth = hot?2:1;
        ctx.setLineDash(e.type==='tool'?[4,3]:[]);
        ctx.strokeStyle = hot ? 'rgba(99,102,241,.9)' : (e.type==='tool' ? 'rgba(249,115,116,.5)' : 'rgba(148,163,184,.5)');
        ctx.stroke();
      });
      ctx.setLineDash([]);
      nodes.forEach(function(n){
        var dim = hoverId && n.id!==hoverId && !(neigh[hoverId]&&neigh[hoverId][n.id]);
        var r = n.cat==='tool' ? 6 : 8;
        ctx.globalAlpha = dim?0.2:1;
        ctx.beginPath(); ctx.arc(n.x,n.y,r,0,Math.PI*2);
        ctx.fillStyle=n.color; ctx.fill();
        ctx.lineWidth=1.5; ctx.strokeStyle='rgba(255,255,255,.7)'; ctx.stroke();
        if(N<=40 || !dim){
          var txt = clipTxt(n.label,22);
          ctx.font='11px system-ui,sans-serif';
          ctx.textAlign='left'; ctx.textBaseline='middle';
          ctx.fillStyle = COL.ink;
          ctx.globalAlpha = dim?0.25:0.95;
          ctx.fillText(txt, n.x+r+4, n.y);
        }
        ctx.globalAlpha=1;
      });
    }

    function pill(x,y,txt,accent){
      ctx.font='10.5px system-ui,sans-serif'; ctx.textAlign='center'; ctx.textBaseline='middle';
      var w=ctx.measureText(txt).width+14;
      roundRectPath(x-w/2,y-9,w,18,9);
      ctx.fillStyle = accent?'rgba(99,102,241,.14)':COL.panel;
      ctx.strokeStyle = accent?'rgba(99,102,241,.9)':COL.border; ctx.lineWidth=1; ctx.fill(); ctx.stroke();
      ctx.fillStyle = accent?'#6366f1':COL.ink; ctx.fillText(txt,x,y);
    }
    function cardTag(pFrom,pTo,txt){
      var dx=pTo.x-pFrom.x, dy=pTo.y-pFrom.y, d=Math.sqrt(dx*dx+dy*dy)||1;
      var x=pFrom.x+dx/d*17, y=pFrom.y+dy/d*17;
      ctx.font='9.5px system-ui,sans-serif'; ctx.textAlign='center'; ctx.textBaseline='middle';
      var w=ctx.measureText(txt).width+8;
      roundRectPath(x-w/2,y-8,w,15,4);
      ctx.fillStyle=COL.panel; ctx.strokeStyle=COL.border; ctx.lineWidth=1; ctx.fill(); ctx.stroke();
      ctx.fillStyle=COL.muted; ctx.fillText(txt,x,y);
    }
    function drawBox(n){
      var dim = hoverId && n.id!==hoverId && !(neigh[hoverId]&&neigh[hoverId][n.id]);
      var focus = hoverId===n.id;
      ctx.globalAlpha = dim?0.35:1;
      var x=n.x-n.w/2, y=n.y-n.h/2;
      roundRectPath(x,y,n.w,n.h,10); ctx.fillStyle=COL.panel; ctx.fill();
      roundTopPath(x,y,n.w,20,10); ctx.fillStyle=n.color; ctx.fill();
      roundRectPath(x,y,n.w,n.h,10); ctx.lineWidth=focus?2:1; ctx.strokeStyle=focus?n.color:COL.border; ctx.stroke();
      ctx.textAlign='left'; ctx.textBaseline='middle';
      ctx.fillStyle='#ffffff'; ctx.font='bold 10px system-ui,sans-serif';
      ctx.fillText(shortCat(n.cat).toUpperCase(), x+10, y+10);
      ctx.fillStyle=COL.ink; ctx.font='bold 12px system-ui,sans-serif';
      ctx.fillText(clipTxt(n.label,26), x+10, y+33);
      ctx.fillStyle=COL.muted; ctx.font='10.5px system-ui,sans-serif';
      ctx.fillText(clipTxt(n.attr,30), x+10, y+49);
      ctx.globalAlpha=1;
    }
    function drawMCD(){
      edges.filter(function(e){ return graphState.show[e.type]; }).forEach(function(e){
        var hot = hoverId && (e.s.id===hoverId || e.t.id===hoverId);
        var p1=clipRect(e.s, e.t.x, e.t.y), p2=clipRect(e.t, e.s.x, e.s.y);
        ctx.beginPath(); ctx.moveTo(p1.x,p1.y); ctx.lineTo(p2.x,p2.y);
        ctx.lineWidth=hot?2:1.2;
        ctx.setLineDash(e.type==='tool'?[5,4]:[]);
        ctx.strokeStyle=hot?'rgba(99,102,241,.95)':(e.type==='tool'?'rgba(249,115,116,.6)':'rgba(148,163,184,.6)');
        ctx.stroke(); ctx.setLineDash([]);
        cardTag(p1,p2, sideCard(e.type,'s'));
        cardTag(p2,p1, sideCard(e.type,'t'));
        pill((p1.x+p2.x)/2,(p1.y+p2.y)/2, verb(e.type), hot);
      });
      nodes.forEach(drawBox);
    }

    function draw(){
      ctx.setTransform(dpr,0,0,dpr,0,0);
      ctx.clearRect(0,0,W,H);
      ctx.setTransform(dpr*cam.scale,0,0,dpr*cam.scale, dpr*cam.ox, dpr*cam.oy);
      if(MCD) drawMCD(); else drawNetwork();
    }

    // Recadre pour tout afficher (utile si beaucoup d'entités)
    function fit(){
      var minX=1e9,minY=1e9,maxX=-1e9,maxY=-1e9;
      nodes.forEach(function(n){
        var hw=MCD?n.w/2:12, hh=MCD?n.h/2:12;
        minX=Math.min(minX,n.x-hw); maxX=Math.max(maxX,n.x+hw);
        minY=Math.min(minY,n.y-hh); maxY=Math.max(maxY,n.y+hh);
      });
      var bw=Math.max(1,maxX-minX), bh=Math.max(1,maxY-minY), m=28;
      var s=Math.min((W-m*2)/bw,(H-m*2)/bh);
      cam.scale=Math.max(0.4, Math.min(s, 1.6));
      cam.ox=W/2-((minX+maxX)/2)*cam.scale;
      cam.oy=H/2-((minY+maxY)/2)*cam.scale;
      draw();
    }
    function zoomAt(sx,sy,factor){
      var w=toWorld(sx,sy);
      cam.scale=Math.max(0.4, Math.min(3.5, cam.scale*factor));
      cam.ox=sx-w.x*cam.scale; cam.oy=sy-w.y*cam.scale; draw();
    }
    function zoomBy(factor){ zoomAt(W/2,H/2,factor); }

    if(MCD) layoutBoxes();
    settle();
    if(MCD) separate();
    draw();

    // interactions (redessin ponctuel uniquement, jamais de boucle continue)
    function posOf(ev){ var rect=canvas.getBoundingClientRect(); return { x:ev.clientX-rect.left, y:ev.clientY-rect.top }; }
    function pick(p){
      if(MCD){
        var hit=null;
        nodes.forEach(function(n){ if(Math.abs(p.x-n.x)<=n.w/2 && Math.abs(p.y-n.y)<=n.h/2) hit=n; });
        return hit;
      }
      var best=null, bd=1e9;
      nodes.forEach(function(n){ var dx=n.x-p.x, dy=n.y-p.y, d=dx*dx+dy*dy; if(d<bd){bd=d;best=n;} });
      return (best && bd < (18*18)) ? best : null;
    }
    function onMove(ev){
      var p=posOf(ev);
      if(dragging){
        var w=toWorld(p.x,p.y);
        dragging.x=Math.max(halfX(dragging),Math.min(W-halfX(dragging),w.x));
        dragging.y=Math.max(halfY(dragging),Math.min(H-halfY(dragging),w.y));
        hoverId=dragging.id; draw(); showTip(dragging,ev); return;
      }
      if(panning){ cam.ox += (ev.clientX-panLast.x); cam.oy += (ev.clientY-panLast.y); panLast={x:ev.clientX,y:ev.clientY}; hideTip(); draw(); return; }
      var n=pick(toWorld(p.x,p.y)); var newHover=n?n.id:null;
      canvas.style.cursor = n?'grab':(cam.scale!==1||cam.ox!==0||cam.oy!==0?'move':'default');
      if(n){ showTip(n,ev); } else { hideTip(); }
      if(newHover!==hoverId){ hoverId=newHover; draw(); }
    }
    function onDown(ev){
      var p=posOf(ev); var n=pick(toWorld(p.x,p.y));
      if(n){ dragging=n; n.fixed=true; canvas.style.cursor='grabbing'; }
      else { panning=true; panLast={x:ev.clientX,y:ev.clientY}; canvas.style.cursor='grabbing'; }
    }
    function onUp(){ dragging=null; panning=false; canvas.style.cursor='grab'; }  // les nœuds restent figés où on les lâche
    function onLeave(){ hideTip(); }
    function onWheel(ev){ ev.preventDefault(); var r=canvas.getBoundingClientRect(); zoomAt(ev.clientX-r.left, ev.clientY-r.top, ev.deltaY<0?1.12:1/1.12); }
    canvas.addEventListener('mousemove',onMove);
    canvas.addEventListener('mousedown',onDown);
    canvas.addEventListener('mouseleave',onLeave);
    canvas.addEventListener('wheel',onWheel,{passive:false});
    window.addEventListener('mouseup',onUp);
    var rt=null;
    var onResize=function(){ if(rt) clearTimeout(rt); rt=setTimeout(function(){ resize(); clampAll(); draw(); }, 150); };
    window.addEventListener('resize',onResize);

    return {
      stop: function(){
        canvas.removeEventListener('mousemove',onMove);
        canvas.removeEventListener('mousedown',onDown);
        canvas.removeEventListener('mouseleave',onLeave);
        canvas.removeEventListener('wheel',onWheel);
        window.removeEventListener('mouseup',onUp);
        window.removeEventListener('resize',onResize);
        if(rt) clearTimeout(rt);
        if(tip && tip.parentNode) tip.parentNode.removeChild(tip);
      },
      resize: function(){ resize(); clampAll(); draw(); },
      fit: fit,
      zoomBy: zoomBy
    };
  }

  render();
})();
