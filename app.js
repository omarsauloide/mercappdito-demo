/* ---------- Componentes ---------- */
const tagHTML = (t,btn) => `<span class="tag t-${t} ${btn?'tagbtn':''}" ${btn?`data-a="tag" data-v="${t}" role="button" tabindex="0"`:''}>#${t}</span>`;
function cardHTML(p){
  const q = S.bag[p.id];
  return `<article class="card ${p.on?'':'off'}">
    <button data-a="detail" data-v="${p.id}" style="display:contents" aria-label="Ver ${esc(p.name)}">
      <div class="ph" style="background:${p.bg}">${pic(p)}</div>
    </button>
    ${q?`<span class="in-bag num">${qtyLabel(p,q)}</span>`:''}
    <div class="tags">${p.on ? p.tags.slice(0,2).map(t=>tagHTML(t)).join('') : tagHTML('Agotado')}</div>
    <h3>${esc(p.name)}</h3>
    <div class="unit">${UNITS[p.unit]}${p.eq?` · ${esc(p.eq)}`:''}</div>
    <div class="row"><span class="price num">${money(p.price)}</span>
      <button class="add" data-a="add" data-v="${p.id}" ${p.on?'':'disabled'} aria-label="Agregar ${esc(p.name)} a la bolsa">${I.plus}</button></div>
  </article>`;
}
function navHTML(){
  const r = S.role, v = V.view;
  const item = (view,icon,label,arg) => `<button class="${v===view && (arg==null||V.arg===arg)?'act':''}" data-a="go" data-v="${view}" ${arg?`data-arg="${arg}"`:''}>${I[icon]}<span>${label}</span></button>`;
  const atab = (k,icon,label) => `<button class="${v==='admin'&&V.adminTab===k?'act':''}" data-a="atabnav" data-v="${k}">${I[icon]}<span>${label}</span></button>`;
  return `<div class="nav-head nylon">
      <div class="logo"><span class="plate">${bagSVG(1)}</span>Merc<b>app</b>dito</div>
      ${S.user ? `<p>¡Hola, ${esc(S.user.name.split(' ')[0])}! Tus datos ya están guardados.</p>` : `<p>Regístrate para pedir más rápido y repetir tu mandado.</p><button class="pill-btn" data-a="go" data-v="registro">Crear cuenta</button>`}
    </div>
    <div class="nav-label">Ver como (demostración)</div>
    <div class="roles">${[['cliente','Cliente'],['repartidor','Repartidor'],['admin','Admin']].map(([k,l])=>`<button class="${r===k?'act':''}" data-a="role" data-v="${k}">${l}</button>`).join('')}</div>
    ${r==='cliente'?`<div class="nav-label">Barra de la bolsa</div>
    <div class="roles">${[['huacal','Huacal'],['azul','Nylon azul']].map(([k,l])=>`<button class="${S.bagStyle===k?'act':''}" data-a="bagstyle" data-v="${k}">${l}</button>`).join('')}</div>`:''}
    <nav class="nav">
    ${r==='cliente' ? `
      ${item('inicio','home','Inicio')}
      ${item('productos','basket','Productos')}
      <div class="subcats">${CATS.map(c=>`<button data-a="go" data-v="categoria" data-arg="${c.id}" ${v==='categoria'&&V.arg===c.id?'style="background:var(--rosa-suave);color:var(--rosa)"':''}>${c.name}</button>`).join('')}</div>
      ${item('pedidos','orders','Mis pedidos')}
      ${item('zonas','map','Zonas donde trabajamos')}
      ${item('contacto','chat','Contacto')}
      ${item('privacidad','shield','Aviso de privacidad')}` :
     r==='repartidor' ? `${item('repartidor','orders','Mis entregas')}${item('zonas','map','Zonas')}` :
      `${atab('resumen','chart','Resumen de ventas')}${atab('pedidos','orders','Pedidos')}${atab('precios','basket','Precios del día')}${atab('productos','card','Productos y fotos')}${atab('equipo','user','Repartidores')}${item('zonas','map','Zonas y códigos postales')}`}
    </nav>
    <div class="nav-foot"><b>Del mercado a tu puerta</b>Cuernavaca, Morelos</div>`;
}
function bagbarHTML(){
  if (S.role!=='cliente' || ['checkout','pago','seguimiento'].includes(V.view)) return '';
  const items = bagItems(); const n = items.length;
  const level = Math.min(1, n/8);
  const hu = S.bagStyle!=='azul';
  return `<button class="bagbtn ${hu?'huacal':'nylon-azul'}" data-a="bag" aria-label="Ver mi bolsa">
    <span class="l"><span class="bag-plate" id="bagIcon">${bagSVG(level)}${n?`<span class="count num">${n}</span>`:''}</span>
    <span class="txtbox"><strong>${n?'Ver mi bolsa':'Tu bolsa de mandado'}</strong><small>${n? `${n} ${n===1?'producto':'productos'}` : 'Agrega lo de siempre'}</small></span></span>
    <span class="tot num">${money(subtotal())}</span></button>`;
}
function pageHead(title, sub, backTo='inicio'){
  return `<div class="page-head"><button class="back" data-a="go" data-v="${backTo}" aria-label="Regresar">${I.back}</button><div><h1>${title}</h1>${sub?`<p>${sub}</p>`:''}</div></div>`;
}
function roleHero(kick, title, sub){
  return `<header class="role-hero nylon"><div class="wrap"><div class="topbar"><button class="icon-btn menu-btn" data-a="menu" aria-label="Abrir menú">${I.menu}</button><span class="kick"><span class="live"></span>${kick} · EN VIVO</span><span style="width:42px"></span></div>
      <h1>${title}</h1><p>${sub}</p></div></header>`;
}

/* ---------- Vistas ---------- */
const VIEWS = {
  inicio(){
    const z = S.zone;
    const basics = S.products.filter(p=>p.basic);
    const season = S.products.filter(p=>p.season);
    const offer = prod('agu');
    return `<header class="hero nylon"><div class="wrap">
      <div class="topbar">
        <button class="icon-btn menu-btn" data-a="menu" aria-label="Abrir menú">${I.menu}</button>
        <div class="logo"><span class="plate">${bagSVG(.8)}</span>Merc<b>app</b>dito</div>
        <button class="icon-btn" data-a="go" data-v="${S.user?'pedidos':'registro'}" aria-label="Mi cuenta">${I.user}</button>
      </div>
      <h1>${greeting()} ¿Qué llevamos hoy?</h1>
      <div class="hero-row"><button class="zone-pill" data-a="go" data-v="zonas">${I.pin} ${z?`Col. ${esc(z.col)}, ${z.cp}`:'Elige tu colonia'} <span>Cambiar</span></button></div>
      <label class="search">${I.search}<input id="q" type="search" placeholder="Busca jitomate, aguacate, chile…" value="${esc(V.q)}" autocomplete="off"></label>
    </div></header>
    <div class="wrap">
      <div class="section"><div class="cats">${CATS.map(c=>`<button class="cat" data-a="go" data-v="categoria" data-arg="${c.id}"><span class="circ" style="background:${c.bg}">${ILL[c.ill]}</span>${c.name}</button>`).join('')}</div></div>
      ${offer && offer.on ? `<div class="section"><div class="banner"><div class="txt"><span class="kick">OFERTA DEL DÍA</span><h3>${esc(offer.name)} cremosito</h3><p>Listo para tu guacamole · ${money(offer.price)} el kg</p><button class="btn-dark" data-a="add" data-v="${offer.id}">Agregar 1 kg</button></div>${ILL.aguacate}</div></div>`:''}
      <div class="section"><div class="sec-head"><div><h2>Lo de siempre para tu cocina</h2><p>Lo básico de la cocina mexicana</p></div><button class="link" data-a="go" data-v="productos">Ver todo</button></div>
        <div class="grid">${basics.map(cardHTML).join('')}</div></div>
      <div class="section"><div class="sec-head"><div><h2>De temporada</h2><p>Lo más rico de noviembre</p></div><button class="link" data-a="tag" data-v="Temporada">Ver todo</button></div>
        <div class="grid">${season.map(cardHTML).join('')}</div></div>
      <p class="note">Precios de ejemplo para la demostración. En la app real se actualizan todos los días desde el panel de administración.</p>
    </div>`;
  },
  productos(){ return listView('Todos los productos', `${S.products.length} productos del mercado`, S.products); },
  categoria(){ const c = CATS.find(c=>c.id===V.arg); const items = S.products.filter(p=>p.cat===c.id); return listView(c.name, `${items.length} productos`, items, true); },
  etiqueta(){ return listView('#'+V.tag, 'Productos con esta etiqueta', S.products.filter(p=>p.tags.includes(V.tag))); },
  busqueda(){ const q=norm(V.q); const r=S.products.filter(p=>norm(p.name).includes(q)||p.tags.some(t=>norm(t).includes(q))||norm(CATS.find(c=>c.id===p.cat).name).includes(q)); return listView(`“${esc(V.q)}”`, `${r.length} resultados`, r, false, true); },
  checkout(){
    const z = zoneOf(); const f = S.form; const sub = subtotal(); const tot = sub + fee();
    const short = z && sub < z.min;
    return `<div class="wrap" style="max-width:720px">${pageHead('Dirección y entrega','Paso 1 de 2','inicio')}
    <div class="stack">
      <div class="panel nylon-suave"><div class="sec-head" style="margin:0"><div><h2 style="font-size:18px">¿Cuándo lo recibes?</h2><p>Llegamos dentro del turno que elijas</p></div></div>
        <div class="turns" style="margin-top:10px">
          <button class="turn ${S.turno==='manana'?'act':''}" data-a="turno" data-v="manana">${I.sun}<b>Mañana</b><small>9:00 a 13:00 h</small></button>
          <button class="turn ${S.turno==='tarde'?'act':''}" data-a="turno" data-v="tarde">${I.sunset}<b>Tarde</b><small>14:00 a 18:00 h</small></button>
        </div></div>
      <div class="panel stack">
        <div class="field"><label for="f-name">Nombre</label><input id="f-name" data-f="name" value="${esc(f.name)}" placeholder="¿Quién recibe?"></div>
        <div class="field"><label for="f-phone">Celular (WhatsApp)</label><input id="f-phone" data-f="phone" inputmode="tel" value="${esc(f.phone)}" placeholder="777 123 4567"></div>
        <div class="field"><label for="f-street">Calle y número</label><input id="f-street" data-f="street" value="${esc(f.street)}" placeholder="Ej. Av. Río Mayo 1520"></div>
        <div class="field"><label for="f-col">Colonia</label><select id="f-col" data-f="col">${ZONES.flatMap(z=>z.cols).map(([cp,c])=>`<option ${f.col===c?'selected':''} value="${c}">${c} · ${cp}</option>`).join('')}</select></div>
        <div class="field"><label for="f-ref">Referencias</label><input id="f-ref" data-f="ref" value="${esc(f.ref)}" placeholder="Ej. portón verde, frente a la tienda"></div>
        <label class="driver" style="gap:10px;font-weight:700;font-size:14px"><input type="checkbox" id="f-save" data-f="save" ${f.save?'checked':''} style="width:20px;height:20px;accent-color:#E4007C"> Guardar mis datos para la próxima (crea tu cuenta)</label>
      </div>
      <div class="panel stack">
        <div class="line"><span>Subtotal</span><span class="num">${money(sub)}</span></div>
        <div class="line"><span>Envío · ${z?z.name:'—'}</span><span class="num">${fee()?money(fee()):'Gratis'}</span></div>
        <div class="line total"><span>Total</span><span class="num">${money(tot)}</span></div>
      </div>
      ${short?`<div class="info">La ${z.name} tiene pedido mínimo de ${money(z.min)}. Te faltan ${money(z.min-sub)}.</div>`:''}
      <button class="btn nylon" data-a="toPay" ${short||!bagItems().length?'disabled':''}>Elegir forma de pago</button>
    </div></div>`;
  },
  pago(){
    const tot = subtotal()+fee();
    const opt = (k,icon,title,sub,badge) => `<button class="opt ${S.pay===k?'act':''}" data-a="pay" data-v="${k}"><span class="ic">${I[icon]}</span><span class="grow"><b>${title}${badge?`<span class="badge">${badge}</span>`:''}</b><small>${sub}</small></span></button>`;
    return `<div class="wrap" style="max-width:720px">${pageHead('¿Cómo pagas?','Paso 2 de 2','checkout')}
    <div class="stack">
      ${opt('mp','card','Mercado Pago','Tarjeta, saldo o meses sin intereses','Recomendado')}
      ${opt('tr','swap','Transferencia','Te mandamos los datos por WhatsApp')}
      ${opt('pos','pos','Terminal al recibir','El repartidor lleva terminal')}
      ${S.pay==='mp'?`<div class="mp"><span class="demo-flag" style="color:#DFF3FF">Simulación</span><h3>Pago con Mercado Pago</h3><p style="margin:6px 0 0;font-weight:700">En la versión real aquí se abre el checkout seguro de Mercado Pago y el pedido se confirma solo cuando el pago se aprueba.</p></div>`:''}
      <div class="panel"><div class="line total" style="border:0;padding:0"><span>Total</span><span class="num">${money(tot)}</span></div><p class="note" style="margin:4px 0 0">${TURNOS[S.turno]} · Col. ${esc(S.form.col)}</p></div>
      <button class="btn nylon" data-a="confirm">${S.pay==='mp'?`Pagar ${money(tot)}`:'Confirmar pedido'}</button>
    </div></div>`;
  },
  seguimiento(){
    const o = S.orders.find(o=>o.id===V.arg) || [...S.orders].reverse().find(o=>o.mine);
    if (!o) return `<div class="wrap">${pageHead('Seguimiento','')}<div class="empty">Aún no tienes pedidos.</div></div>`;
    const d = S.drivers.find(d=>d.id===o.driver) || {name:'Tu repartidor'};
    const pi = pickInfo(o);
    const titles = ['¡Recibimos tu pedido!','Estamos armando tu bolsa','¡Tu mandado va en camino!','¡Entregado! Buen provecho'];
    const subs = [`${d.name} lo va a recibir en un momento`, `${pi.ok} de ${pi.n} productos listos en la bolsa`, `Llega en tu turno: ${TURNOS[o.turno]}`, 'Gracias por comprar en el mercado'];
    return `<header class="track-hero nylon"><div class="wrap">
      <div class="topbar"><button class="icon-btn" data-a="go" data-v="inicio" aria-label="Ir al inicio">${I.back}</button><span class="zone-pill">Pedido #${o.id} · ${o.pay==='mp'?'Pagado':PAYS[o.pay]}</span></div>
      <h1>${titles[o.status]}</h1><p>${subs[o.status]}</p>
      ${o.status===1?`<div class="prog" style="max-width:320px;background:rgba(255,255,255,.35)"><i style="width:${pi.ok/pi.n*100}%;background:#fff"></i></div>`:''}
      <div class="moto" style="transform:translateX(${o.status*18}%)">${I.moto}</div></div></header>
    <div class="wrap" style="max-width:720px"><div class="stack" style="margin-top:18px">
      <div class="panel steps">${STATUS.map((s,i)=>{ const st = i<o.status||o.status===3?'done':i===o.status?'now':'todo'; const t=o.times?.[i];
        return `<div class="st ${st}"><div class="rail"><span class="dot ${st}">${st==='done'?I.check:''}</span>${i<3?`<span class="bar ${i<o.status?'done':''}"></span>`:''}</div><div style="padding-top:2px"><b>${s}</b><small>${t?t:st==='todo'?'Pendiente':'Ahora'}${i===1&&o.status===1?` · ${pi.ok}/${pi.n} listos`:''}</small></div></div>`;}).join('')}</div>
      ${pi.miss?`<div class="info">${pi.miss} ${pi.miss===1?'producto no estaba disponible':'productos no estaban disponibles'} hoy. No se te cobra.</div>`:''}
      <div class="panel driver"><span class="avatar">${esc(d.name[0])}</span><div style="flex:1;min-width:0"><b style="font-family:var(--font-display);font-size:16px;display:block">${esc(d.name)} te lleva tu mandado</b><small style="color:var(--muted)">Repartidor en moto · asignado automáticamente</small></div></div>
      <div class="panel"><div class="line"><span>${o.items} productos · ${PAYS[o.pay]}</span><span class="num" style="color:var(--fg);font-family:var(--font-display);font-size:18px">${money(o.total)}</span></div></div>
      <div class="info">Para la demostración: abre la app en otra pestaña como <b>&nbsp;Repartidor</b>, recibe el pedido y palomea productos. Esta pantalla se actualiza sola.</div>
      ${!S.user?`<div class="panel nylon-suave stack"><h2 style="font-size:19px">¿Guardamos tus datos?</h2><p style="margin:0;font-weight:700;font-size:13px">La próxima vez repites tu mandado con un toque.</p><button class="btn-solid" style="align-self:flex-start" data-a="go" data-v="registro">Sí, crear mi cuenta</button></div>`:''}
    </div></div>`;
  },
  pedidos(){
    const mine = S.orders.filter(o=>o.mine).sort((a,b)=>b.t-a.t);
    return `<div class="wrap" style="max-width:720px">${pageHead('Mis pedidos', S.user?`Cuenta de ${esc(S.user.name)}`:'Sin cuenta todavía')}
    <div class="stack">${mine.length? mine.map(o=>`<div class="ord"><div class="top"><span class="meta">Pedido #${o.id}</span><span class="st-pill s${o.status}">${STATUS[o.status]}</span></div>
      <h3 class="num">${money(o.total)} · ${o.items} productos</h3><span class="meta">${TURNOS[o.turno]}</span>
      <div class="acts"><button class="btn-soft" data-a="repeat" data-v="${o.id}">Repetir pedido</button><button class="btn-solid" data-a="track" data-v="${o.id}">Ver seguimiento</button></div></div>`).join('')
      : `<div class="empty">${bagSVG(0)}<p>Aquí verás tus pedidos y podrás repetir tu mandado de cada semana.</p><button class="btn-solid" data-a="go" data-v="inicio">Empezar a llenar mi bolsa</button></div>`}</div></div>`;
  },
  registro(){
    const f=S.form;
    return `<div class="wrap" style="max-width:560px">${pageHead('Crear mi cuenta','Solo tu nombre, celular y dirección')}
    <div class="panel stack">
      <div class="field"><label for="r-name">Nombre</label><input id="r-name" data-f="name" value="${esc(f.name)}" placeholder="Tu nombre"></div>
      <div class="field"><label for="r-phone">Celular</label><input id="r-phone" data-f="phone" inputmode="tel" value="${esc(f.phone)}" placeholder="777 123 4567"></div>
      <div class="field"><label for="r-street">Dirección</label><input id="r-street" data-f="street" value="${esc(f.street)}" placeholder="Calle, número y colonia"></div>
      <p class="note" style="margin:0">Entras con tu celular y un código que te llega por WhatsApp. Sin contraseñas.</p>
      <button class="btn nylon" data-a="register">Crear cuenta</button>
    </div></div>`;
  },
  zonas(){
    return `<div class="wrap">${pageHead('Zonas donde trabajamos','Cuernavaca, Morelos · colonias de ejemplo', S.role==='cliente'?'inicio':S.role)}
    <div class="panel stack" style="margin-bottom:14px"><div class="field"><label for="cp">Escribe tu código postal</label><input id="cp" inputmode="numeric" maxlength="5" placeholder="Ej. 62290"></div><div id="cpres" class="note" style="margin:0">Te decimos si ya llegamos a tu colonia y cuánto cuesta el envío.</div></div>
    <div class="zonegrid">${ZONES.map(z=>`<div class="zcard"><h3>${z.name}</h3><p class="note" style="margin:2px 0 0">Envío ${money(z.fee)} · mínimo ${money(z.min)}</p><ul>${z.cols.map(([cp,c])=>`<li><button style="font-weight:700;text-align:left" data-a="pickzone" data-v="${cp}">${c} · <span class="num">${cp}</span></button></li>`).join('')}</ul></div>`).join('')}</div>
    <p class="note">Envío gratis en pedidos desde ${money(FREE_FROM)}. Vamos agregando colonias poco a poco.</p></div>`;
  },
  contacto(){
    return `<div class="wrap" style="max-width:640px">${pageHead('Contacto','Estamos en el mercado de lunes a sábado')}
    <div class="panel stack"><div class="rowline"><b>WhatsApp</b><span class="num" style="user-select:all">777 000 0000 (ejemplo)</span></div><div class="rowline"><b>Horario de pedidos</b><span>Lun a sáb · 7:00 a 17:00 h</span></div><div class="rowline"><b>Dónde estamos</b><span>Mercado de Cuernavaca</span></div><div class="rowline"><b>Entregas</b><span>Mañana y tarde</span></div></div></div>`;
  },
  privacidad(){
    return `<div class="wrap" style="max-width:720px">${pageHead('Aviso de privacidad','Versión resumida de ejemplo')}
    <div class="panel stack" style="font-size:14px"><p style="margin:0">Usamos tu nombre, celular y dirección solo para preparar y entregar tus pedidos y avisarte cómo van.</p><p style="margin:0">No vendemos ni compartimos tus datos con terceros. Los pagos con tarjeta los procesa Mercado Pago; nosotros no guardamos los datos de tu tarjeta.</p><p style="margin:0">Puedes pedir que borremos tu cuenta cuando quieras por WhatsApp.</p><p class="note" style="margin:0">Este texto es un borrador para la demostración y debe revisarlo un abogado antes de publicar la app.</p></div></div>`;
  },
  repartidor(){
    const d = S.drivers.find(x=>x.id===V.driverId) || S.drivers[0];
    const mine = todays().filter(o=>o.driver===d.id && o.turno===V.driverTab);
    const by = s => mine.filter(o=>o.status===s);
    const nuevos = by(0), armando = by(1), camino = by(2), hechos = by(3);
    const payTxt = o => o.pay==='mp'?'Pagado con Mercado Pago':o.pay==='pos'?`Cobrar ${money(o.total)} con terminal`:'Transferencia por confirmar';
    const card = o => { const pi = pickInfo(o); return `<div class="ord ${o.status===0?'new-b':o.status===2?'live-b':''}"><div class="top"><span class="meta">Pedido #${o.id} · ${fmtT(o.t)}</span><span class="st-pill s${o.status}">${DSTATUS[o.status]}</span></div>
        <h3>${esc(o.who)}</h3><span class="meta" style="display:flex;gap:6px;align-items:center">${I.pin}${esc(o.addr)}</span>
        <span class="meta">${o.items} productos · <span class="num">${money(o.total)}</span> · ${payTxt(o)}</span>
        ${o.status===1?`<div><small class="meta">${pi.ok+pi.miss} de ${pi.n} productos palomeados${pi.miss?` · ${pi.miss} sin existencia`:''}</small><div class="prog soft g"><i style="width:${(pi.ok+pi.miss)/pi.n*100}%"></i></div></div>`:''}
        ${o.status===0?`<div class="acts"><button class="btn-soft" data-a="reassign" data-v="${o.id}">Pasar a otro</button><button class="btn-solid" data-a="accept" data-v="${o.id}">Recibir pedido</button></div>`:''}
        ${o.status===1?`<div class="acts one"><button class="btn-solid" data-a="basket" data-v="${o.id}">Abrir canasta</button></div>`:''}
        ${o.status===2?`<div class="acts one"><button class="btn-solid" data-a="deliver" data-v="${o.id}">Marcar entregado</button></div>`:''}</div>`; };
    const sec = (t, arr) => arr.length ? `<div class="sec-title">${t} · ${arr.length}</div>${arr.map(card).join('')}` : '';
    return roleHero('REPARTIDOR', `Hola, ${esc(d.name)}`, nuevos.length ? `Tienes ${nuevos.length} ${nuevos.length===1?'pedido nuevo':'pedidos nuevos'} por recibir` : 'No tienes pedidos nuevos por ahora') +
    `<div class="wrap" style="max-width:760px"><div class="stack" style="margin-top:16px">
      <div class="chips">${S.drivers.map(x=>`<button class="chip ${x.id===d.id?'act':''}" data-a="driver" data-v="${x.id}">${esc(x.name)} · ${openCount(x)} abiertos</button>`).join('')}</div>
      <div class="seg">${Object.entries({manana:'Mañana · 9 a 13 h',tarde:'Tarde · 14 a 18 h'}).map(([k,l])=>`<button class="${V.driverTab===k?'act':''}" data-a="dtab" data-v="${k}">${l}</button>`).join('')}</div>
      <div class="stats"><div class="stat"><b style="color:var(--naranja)">${nuevos.length}</b><small>Por recibir</small></div><div class="stat"><b style="color:#2A7FC0">${armando.length}</b><small>Armando</small></div><div class="stat"><b style="color:var(--rosa)">${camino.length}</b><small>En camino</small></div><div class="stat"><b style="color:var(--verde)">${hechos.length}</b><small>Entregados</small></div></div>
      ${sec('Por recibir', nuevos)}${sec('Armando canasta', armando)}${sec('En camino', camino)}
      ${hechos.length?`<div class="sec-title">Entregados hoy · ${hechos.length}</div><div class="panel">${hechos.map(o=>`<div class="rowline"><span><b>#${o.id}</b> · ${esc(o.who)}</span><span class="num meta" style="color:var(--muted);font-weight:700">${o.times?.[3]||''}</span></div>`).join('')}</div>`:''}
      ${!mine.length?`<div class="empty"><p>Sin pedidos en este turno.</p></div>`:''}
      <div class="info" style="background:rgba(93,173,236,.15)">Cada pedido nuevo se asigna solo al repartidor con menos pedidos abiertos. Al recibirlo se abre su canasta para ir palomeando productos; el administrador y el cliente lo ven en vivo.</div>
    </div></div>`;
  },
  admin(){
    const tabs = [['resumen','Resumen de ventas'],['pedidos','Pedidos'],['precios','Precios del día'],['productos','Productos y fotos'],['equipo','Repartidores']];
    const t = V.adminTab; let body='';
    if (t==='resumen') body = resumenHTML();
    else if (t==='pedidos') body = adminOrdersHTML();
    else if (t==='precios') body = preciosHTML();
    else if (t==='productos') body = productosHTML();
    else body = equipoHTML();
    return roleHero('ADMINISTRADOR', tabs.find(x=>x[0]===t)[1], new Date().toLocaleDateString('es-MX',{weekday:'long',day:'numeric',month:'long'})) +
    `<div class="wrap" style="max-width:980px"><div class="stack" style="margin-top:16px">
      <div class="tabs">${tabs.map(([k,l])=>`<button class="chip ${t===k?'act':''}" data-a="atab" data-v="${k}">${l}</button>`).join('')}</div>
      ${body}</div></div>`;
  }
};
function listView(title, sub, items, isCat, isSearch){
  const tags = [...new Set(S.products.flatMap(p=>p.tags))];
  return `<div class="wrap">${pageHead(title, sub)}
    <label class="search" style="margin:0 0 14px;box-shadow:var(--shadow)">${I.search}<input id="q2" type="search" value="${esc(V.q)}" placeholder="Busca en todos los productos…" autocomplete="off" aria-label="Buscar productos"></label>
    ${isCat?`<div class="cats" style="margin-bottom:10px">${CATS.map(c=>`<button class="chip ${V.arg===c.id?'act':''}" style="flex:none" data-a="go" data-v="categoria" data-arg="${c.id}">${c.name}</button>`).join('')}</div>`:''}
    ${!isCat&&!isSearch?`<div class="chips" style="margin-bottom:14px">${tags.map(t=>tagHTML(t,true)).join('')}</div>`:''}
    ${items.length?`<div class="grid">${items.map(cardHTML).join('')}</div>`:`<div class="empty">${bagSVG(0)}<p>No encontramos productos. Prueba con otra palabra.</p></div>`}</div>`;
}

/* ---------- Admin: secciones ---------- */
function resumenHTML(){
  const t0 = sod(Date.now());
  const range = (a,b) => S.orders.filter(o=>o.t>=a && o.t<b);
  const sum = arr => arr.reduce((s,o)=>s+o.total,0);
  const today = range(t0, t0+DAY), week = range(t0-6*DAY, t0+DAY), prev = range(t0-13*DAY, t0-6*DAY);
  const wk = sum(week), pv = sum(prev); const delta = pv ? (wk-pv)/pv*100 : 0;
  const openNow = S.orders.filter(o=>o.status<3).length;
  const days = [...Array(7)].map((_,i)=>{ const a=t0-(6-i)*DAY; const arr=range(a,a+DAY); return {a, total:sum(arr), n:arr.length}; });
  const max = Math.max(...days.map(d=>d.total), 1); const nice = Math.ceil(max/1000)*1000;
  const dn = a => new Date(a).toLocaleDateString('es-MX',{weekday:'short'}).replace('.','');
  // top productos
  const agg = {};
  week.forEach(o=>o.lines.forEach(([id,q,pr])=>{ if(o.missing?.[id]) return; const p=prod(id); if(!p) return; (agg[id] ||= {p,q:0,v:0}); agg[id].q+=q; agg[id].v+=q*(pr??p.price); }));
  const top = Object.values(agg).sort((a,b)=>b.v-a.v).slice(0,7); const topMax = top[0]?.v||1;
  // repartidores
  const reps = S.drivers.map(d=>{ const done = week.filter(o=>o.driver===d.id && o.status===3); const durs = done.map(o=>o.dur).filter(Boolean);
    return {d, n:done.length, v:sum(done), avg: durs.length? Math.round(durs.reduce((a,b)=>a+b,0)/durs.length) : null, open: openCount(d)}; });
  const turn = k => sum(week.filter(o=>o.turno===k));
  const tm = turn('manana'), tt = turn('tarde');
  return `<div class="kpis">
      <div class="kpi"><small>Ventas de hoy</small><b class="num">${money0(sum(today))}</b><span style="color:var(--muted)">${today.length} pedidos</span></div>
      <div class="kpi"><small>Pedidos abiertos</small><b class="num">${openNow}</b><span style="color:var(--muted)">${S.orders.filter(o=>o.status===0).length} por recibir</span></div>
      <div class="kpi"><small>Últimos 7 días</small><b class="num">${money0(wk)}</b><span class="${delta>=0?'down':'up'}">${delta>=0?'▲':'▼'} ${Math.abs(delta).toFixed(0)}% vs. semana anterior</span></div>
      <div class="kpi"><small>Ticket promedio</small><b class="num">${money0(week.length?wk/week.length:0)}</b><span style="color:var(--muted)">${week.length} pedidos en 7 días</span></div>
    </div>
    <div class="panel"><div class="sec-head" style="margin-bottom:4px"><div><h2 style="font-size:19px">Ventas por día</h2><p>Últimos 7 días · hoy en rosa · escala hasta ${money0(nice)}</p></div></div>
      <div class="chart" role="img" aria-label="Ventas de los últimos 7 días">${days.map((d,i)=>`<div class="col ${i===6?'today':''}" tabindex="0"><span class="val num" style="bottom:${d.total/nice*100}%">${(d.total/1000).toFixed(1).replace('.',',')}k</span><i style="height:${d.total/nice*100}%"></i><span class="tip num">${new Date(d.a).toLocaleDateString('es-MX',{weekday:'long',day:'numeric'})}: ${money0(d.total)} · ${d.n} pedidos</span></div>`).join('')}</div>
      <div class="xlabels">${days.map((d,i)=>`<span class="${i===6?'today':''}">${i===6?'Hoy':dn(d.a)}</span>`).join('')}</div>
    </div>
    <div class="dash2">
      <div class="panel"><h2 style="font-size:19px;margin-bottom:8px">Lo más vendido · 7 días</h2><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Producto</th><th class="r">Cantidad</th><th class="r">Ventas</th><th></th></tr></thead><tbody>
        ${top.map(x=>`<tr><td>${esc(x.p.name)}</td><td class="r">${qtyLabel(x.p, +x.q.toFixed(2))}</td><td class="r">${money0(x.v)}</td><td style="width:22%"><div class="meter"><i style="width:${x.v/topMax*100}%"></i></div></td></tr>`).join('')}
      </tbody></table></div></div>
      <div class="stack">
        <div class="panel"><h2 style="font-size:19px;margin-bottom:8px">Rendimiento de repartidores · 7 días</h2><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Repartidor</th><th class="r">Entregas</th><th class="r">Ventas</th><th class="r">Tiempo prom.</th><th class="r">Abiertos</th></tr></thead><tbody>
          ${reps.map(r=>`<tr><td>${esc(r.d.name)}</td><td class="r">${r.n}</td><td class="r">${money0(r.v)}</td><td class="r">${r.avg?r.avg+' min':'—'}</td><td class="r">${r.open}</td></tr>`).join('')}
        </tbody></table></div></div>
        <div class="panel"><h2 style="font-size:19px;margin-bottom:8px">Ventas por turno · 7 días</h2>
          <div class="rowline"><span>Mañana · 9 a 13 h</span><b class="num">${money0(tm)} · ${(tm/(tm+tt||1)*100).toFixed(0)}%</b></div>
          <div class="rowline"><span>Tarde · 14 a 18 h</span><b class="num">${money0(tt)} · ${(tt/(tm+tt||1)*100).toFixed(0)}%</b></div></div>
      </div>
    </div>
    <p class="note" style="margin:0">Cifras generadas como ejemplo para la demostración, más los pedidos que hagas en la app.</p>`;
}
function adminOrdersHTML(){
  const t0 = sod(Date.now());
  const open = S.orders.filter(o=>o.status<3).sort((a,b)=>a.status-b.status||a.t-b.t);
  const closedToday = S.orders.filter(o=>o.status===3 && o.t>=t0).sort((a,b)=>b.t-a.t);
  const closedWeek = S.orders.filter(o=>o.status===3 && o.t>=t0-6*DAY).sort((a,b)=>b.t-a.t);
  const f = V.orderFilter; const list = f==='abiertos'?open : f==='hoy'?closedToday : closedWeek.slice(0,30);
  const dn = id => S.drivers.find(d=>d.id===id)?.name || '—';
  return `<div class="chips">
      <button class="chip ${f==='abiertos'?'act':''}" data-a="ofilter" data-v="abiertos">Abiertos · ${open.length}</button>
      <button class="chip ${f==='hoy'?'act':''}" data-a="ofilter" data-v="hoy">Cerrados hoy · ${closedToday.length}</button>
      <button class="chip ${f==='semana'?'act':''}" data-a="ofilter" data-v="semana">Cerrados 7 días · ${closedWeek.length}</button>
      <button class="chip" style="border-color:var(--rosa);color:var(--rosa)" data-a="simulate">+ Simular pedido nuevo</button>
    </div>
    <div class="info" style="background:rgba(93,173,236,.15)">Prueba el tiempo real: abre la app en otra pestaña como Repartidor y palomea productos. Aquí se actualiza solo.</div>
    ${list.length ? list.map(o=>{ const pi=pickInfo(o); return `<div class="ord ${o.status===0?'new-b':''}"><div class="top"><span class="meta">Folio #${o.id} · ${new Date(o.t).toLocaleDateString('es-MX',{day:'numeric',month:'short'})} ${fmtT(o.t)}${o.demo?' · ejemplo':''}</span><span class="st-pill s${o.status}">${DSTATUS[o.status]}</span></div>
      <h3>${esc(o.who)}</h3><span class="meta"><span class="num">${money(o.total)}</span> · ${PAYS[o.pay]} · ${TURNOS[o.turno].split(' ·')[0]} · ${dn(o.driver)}</span>
      ${o.status===1?`<div><small class="meta">Surtido ${pi.ok+pi.miss} de ${pi.n}${pi.miss?` · ${pi.miss} sin existencia`:''}</small><div class="prog soft g"><i style="width:${(pi.ok+pi.miss)/pi.n*100}%"></i></div></div>`:''}
      <details data-od="${o.id}" ${V.open[o.id]?'open':''}><summary>Ver productos (${pi.ok}/${pi.n} listos)</summary><ul>${o.lines.map(([id,q])=>{ const p=prod(id); if(!p) return ''; const st=o.missing?.[id]?'miss':o.picked?.[id]?'ok':'wait'; return `<li><span class="${st}">${st==='ok'?'✓':st==='miss'?'✗':'○'} ${esc(p.name)}</span><span class="num">${qtyLabel(p,q)}</span></li>`;}).join('')}</ul></details>
      ${o.status<3?`<div class="field"><label for="as-${o.id}">Repartidor asignado</label><select id="as-${o.id}" data-assign="${o.id}">${S.drivers.map(d=>`<option value="${d.id}" ${o.driver===d.id?'selected':''}>${esc(d.name)} · ${openCount(d)} abiertos</option>`).join('')}</select></div>`:''}
    </div>`;}).join('') : `<div class="empty"><p>No hay pedidos en esta lista.</p></div>`}
    ${f==='semana'&&closedWeek.length>30?`<p class="note" style="margin:0">Mostrando los 30 más recientes.</p>`:''}`;
}
const norm = t => String(t).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
const adminList = () => S.products.filter(p => (V.adminCat==='todas' || p.cat===V.adminCat) && norm(p.name).includes(norm(V.adminQ)));
function adminSearchHTML(withAdd){
  const n = adminList().length;
  return `<div class="panel stack" style="padding:12px">
    <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
      <label class="search" style="margin:0;flex:1;min-width:200px;box-shadow:none;border:1.5px solid var(--line)">${I.search}<input id="aq" type="search" value="${esc(V.adminQ)}" placeholder="Buscar producto en el catálogo…" autocomplete="off" aria-label="Buscar producto"></label>
      ${withAdd?`<button class="btn-solid" data-a="openadd" style="padding:12px 16px">+ Agregar producto</button>`:''}
    </div>
    <div class="tabs">${[['todas','Todas'],...CATS.map(c=>[c.id,c.name])].map(([k,l])=>`<button class="chip ${V.adminCat===k?'act':''}" data-a="acat" data-v="${k}">${l}</button>`).join('')}</div>
    <small style="color:var(--muted);font-weight:700">${n===S.products.length?`${n} productos en el catálogo`:`Mostrando ${n} de ${S.products.length}`}</small>
  </div>`;
}
function noMatchHTML(withAdd){
  const q = V.adminQ.trim();
  return `<div class="empty" style="padding:20px 10px">${bagSVG(0)}<p>${q?`“${esc(q)}” no está en el catálogo${V.adminCat!=='todas'?' de esta categoría':''}.`:'No hay productos en esta categoría.'}</p>${withAdd&&q?`<button class="btn-solid" data-a="addq">+ Agregar “${esc(q)}”</button>`:''}</div>`;
}
function preciosHTML(){
  const dirty = Object.keys(S.draft).length;
  const list = adminList();
  return adminSearchHTML(false) + (list.length?'':noMatchHTML(false)) + `<div class="stack">${list.map(p=>{ const v = S.draft[p.id]?.price ?? p.price; const on = S.draft[p.id]?.on ?? p.on; const diff = v - p.prev;
    return `<div class="prow" style="${on?'':'opacity:.7'}"><span class="th" style="background:${p.bg}">${pic(p)}</span><div class="grow"><b>${esc(p.name)}</b><small class="${!on?'':diff>0?'up':diff<0?'down':'same'}">${!on?'Agotado hoy':`${UNITS[p.unit]} · ayer ${money(p.prev)} ${diff>0?'▲':diff<0?'▼':'· igual'}`}</small></div>
    <label class="pin"><span>$</span><input type="number" inputmode="decimal" min="0" step="0.5" value="${v}" data-price="${p.id}" aria-label="Precio de ${esc(p.name)}"></label>
    <button class="sw ${on?'on':''}" data-a="toggle" data-v="${p.id}" role="switch" aria-checked="${on}" aria-label="Disponible ${esc(p.name)}"></button></div>`;}).join('')}</div>
    <div class="info">Rosa = subió · Verde = bajó respecto a ayer. Al publicar, los clientes ven el precio nuevo al instante.</div>
    <button class="btn nylon" data-a="publish" ${dirty?'':'disabled'}>${dirty?`Publicar ${dirty} ${dirty===1?'cambio':'cambios'}`:'Sin cambios por publicar'}</button>`;
}
function productosHTML(){
  const withPhoto = S.products.filter(p=>p.photo).length;
  const list = adminList();
  return adminSearchHTML(true) + (V.showAdd ? addFormHTML() : '') + (list.length||V.showAdd?'':noMatchHTML(true)) + `<div class="info" style="background:rgba(93,173,236,.15)">Sube una foto por producto (se ajusta sola a la tarjeta). Mientras no tenga foto, se muestra la ilustración. ${withPhoto} de ${S.products.length} productos ya tienen foto.</div>
    <div class="stack">${list.map(p=>`<div class="prow"><span class="th" style="background:${p.bg}">${pic(p)}</span>
      <div class="grow"><b>${esc(p.name)}</b><div class="tags" style="margin-top:4px">${['Fresco','MejorPrecio','Temporada','Local','Nuevo'].map(t=>`<button class="tag t-${t}" style="opacity:${p.tags.includes(t)?1:.3}" data-a="ptag" data-v="${p.id}|${t}" aria-pressed="${p.tags.includes(t)}">#${t}</button>`).join('')}</div></div>
      <label class="btn-soft" for="ph-${p.id}">${p.photo?'Cambiar foto':'Subir foto'}</label><input type="file" accept="image/*" id="ph-${p.id}" data-photo="${p.id}" hidden>
      ${p.photo?`<button class="btn-soft" style="background:var(--surface-2);color:var(--muted)" data-a="rmphoto" data-v="${p.id}">Quitar</button>`:''}</div>`).join('')}</div>`;
}
function addFormHTML(){
  return `<div class="panel stack" id="addform" style="border:2px solid var(--rosa)"><div style="display:flex;justify-content:space-between;align-items:center"><h2 style="font-size:19px">Agregar producto</h2><button class="btn-soft" data-a="closeadd" style="background:var(--surface-2);color:var(--muted)">Cancelar</button></div>
      <div class="field"><label for="np-name">Nombre</label><input id="np-name" placeholder="Ej. Chile poblano" value="${esc(V.prefill||'')}" autocomplete="off"><small id="np-hint" style="font-weight:700;min-height:16px"></small></div>
      <div class="two"><div class="field"><label for="np-cat">Categoría</label><select id="np-cat">${CATS.map(c=>`<option value="${c.id}">${c.name}</option>`).join('')}</select></div>
      <div class="field"><label for="np-unit">Se vende</label><select id="np-unit">${Object.entries(UNITS).map(([k,l])=>`<option value="${k}">${l}</option>`).join('')}</select></div></div>
      <div class="two"><div class="field"><label for="np-price">Precio</label><input id="np-price" type="number" inputmode="decimal" placeholder="0.00"></div>
      <div class="field"><label for="np-eq">Equivalencia (opcional)</label><input id="np-eq" placeholder="Ej. 1 kg ≈ 4 piezas"></div></div>
      <div class="field"><label>Etiquetas</label><div class="chips" id="np-tags">${['Fresco','MejorPrecio','Temporada','Local','Nuevo'].map(t=>`<button class="chip" data-a="nptag" data-v="${t}">#${t}</button>`).join('')}</div></div>
      <label style="display:flex;gap:10px;font-weight:700;font-size:14px;align-items:center"><input type="checkbox" id="np-season" style="width:20px;height:20px;accent-color:#E4007C"> Mostrar en "De temporada"</label>
      <button class="btn nylon" data-a="newprod">Publicar producto</button></div>`;
}
function dupHint(name){
  const q = norm(name); if (q.length<2) return '';
  const same = S.products.find(p=>norm(p.name)===q);
  if (same) return `<span class="up">Ya existe “${esc(same.name)}” en ${esc(CATS.find(c=>c.id===same.cat).name)}.</span>`;
  const like = S.products.filter(p=>norm(p.name).includes(q)).slice(0,3);
  return like.length ? `<span style="color:var(--muted)">Parecidos: ${like.map(p=>esc(p.name)).join(', ')}</span>` : '<span class="down">No existe todavía. Puedes agregarlo.</span>';
}
function equipoHTML(){
  return `<div class="panel">${S.drivers.map(d=>`<div class="rowline"><span class="driver"><span class="avatar" style="width:40px;height:40px;font-size:17px">${esc(d.name[0])}</span><b>${esc(d.name)}</b></span><span style="color:var(--muted);font-weight:700">${openCount(d)} abiertos</span></div>`).join('')}</div>
    <div class="panel stack"><h2 style="font-size:19px">Dar de alta repartidor</h2><div class="field"><label for="nd-name">Nombre</label><input id="nd-name" placeholder="Ej. Pedro"></div><div class="field"><label for="nd-phone">Celular</label><input id="nd-phone" inputmode="tel" placeholder="777 000 0000"></div><button class="btn-solid" data-a="newdriver">Agregar al equipo</button></div>`;
}

/* ---------- Hojas ---------- */
let sheetMode = null;
function openSheet(html){ $('#sheet').innerHTML = `<div class="grab"></div><div class="sheet-in">${html}</div>`; $('#sheet').classList.add('on'); $('#scrim').classList.add('on'); }
function closeAll(){ $('#sheet').classList.remove('on'); $('#drawer').classList.remove('on'); $('#scrim').classList.remove('on'); sheetMode=null; }
function detailHTML(p){
  const q = S.bag[p.id];
  return `<div style="display:flex;justify-content:flex-end"><button class="back" data-a="close" aria-label="Cerrar">${I.close}</button></div>
  <div class="stack" style="margin-top:8px"><div class="detail-ph" style="background:${p.bg}">${pic(p)}</div>
  <div class="tags">${p.on?p.tags.map(t=>tagHTML(t,true)).join(''):tagHTML('Agotado')}</div>
  <h2 style="font-size:28px;font-weight:800">${esc(p.name)}</h2>
  <span class="price num" style="font-size:26px">${money(p.price)} <small style="font-family:var(--font-body);font-size:14px;color:var(--muted);font-weight:700">${UNITS[p.unit]}</small></span>
  <dl class="kv"><dt>Mínimo</dt><dd>${qtyLabel(p,1)}</dd>${p.eq?`<dt>Equivale</dt><dd>${esc(p.eq)}</dd>`:''}<dt>Categoría</dt><dd>${CATS.find(c=>c.id===p.cat).name}</dd><dt>De dónde</dt><dd>${p.cat==='cremeria'?'Local vecino de cremería':'Nuestro local del mercado'}</dd></dl>
  ${q?`<div class="item" style="box-shadow:none;background:var(--rosa-suave)"><div class="grow"><b>En tu bolsa</b><small>${money(p.price*q)}</small></div>${stepHTML(p,q)}</div>`
     :`<button class="btn nylon" data-a="add" data-v="${p.id}" ${p.on?'':'disabled'}>${p.on?`Agregar ${qtyLabel(p,1)} a mi bolsa`:'Agotado por hoy'}</button>`}
  </div>`;
}
const stepHTML = (p,q) => `<div class="step"><button class="m" data-a="dec" data-v="${p.id}" aria-label="Quitar">−</button><span class="num">${qtyLabel(p,q)}</span><button class="p" data-a="inc" data-v="${p.id}" aria-label="Agregar">+</button></div>`;
function bagHTML(){
  const items = bagItems(); const sub = subtotal(); const z = zoneOf();
  const toFree = Math.max(0, FREE_FROM - sub);
  return `<div style="display:flex;justify-content:space-between;align-items:center;gap:10px"><div><h2 style="font-size:24px;font-weight:800">Mi bolsa de mandado</h2><p class="note" style="margin:0">${items.length} ${items.length===1?'producto':'productos'} · Col. ${esc(S.zone?.col||'—')}</p></div><button class="back" data-a="close" aria-label="Cerrar">${I.close}</button></div>
  ${items.length ? `<div class="stack" style="margin-top:14px">
    <div class="bag-hero">${bagSVG(Math.min(1,items.length/8))}<div style="flex:1;min-width:0"><h3>${toFree?'¡Tu bolsa va llenándose!':'¡Bolsa llena, envío gratis!'}</h3><small style="font-weight:700">${toFree?`Te faltan ${money(toFree)} para envío gratis`:'Ya no pagas envío'}</small><div class="prog"><i style="width:${Math.min(100,sub/FREE_FROM*100)}%"></i></div></div></div>
    ${items.map(({p,q})=>`<div class="item"><span class="th" style="background:${p.bg}">${pic(p)}</span><div class="grow"><b>${esc(p.name)}</b><small>${p.eq||UNITS[p.unit]}</small><div class="price num" style="font-size:16px">${money(p.price*q)}</div></div>${stepHTML(p,q)}</div>`).join('')}
    <div class="panel stack"><div class="line"><span>Subtotal</span><span class="num">${money(sub)}</span></div><div class="line"><span>Envío · ${z?z.name:'—'}</span><span class="num">${fee()?money(fee()):'Gratis'}</span></div><div class="line total"><span>Total</span><span class="num">${money(sub+fee())}</span></div></div>
    <div class="info">Pesamos lo más exacto posible. Si sale un poquito más, va por nuestra cuenta.</div>
    <button class="btn nylon" data-a="checkout">Continuar a dirección y pago</button></div>`
  : `<div class="empty">${bagSVG(0)}<p>Tu bolsa está vacía. Empieza con lo de siempre: jitomate, cebolla y chile.</p><button class="btn-solid" data-a="close">Ver productos</button></div>`}`;
}
function basketHTML(o){
  const pi = pickInfo(o);
  return `<div style="display:flex;justify-content:space-between;align-items:center;gap:10px"><div><span class="demo-flag">Canasta del repartidor</span><h2 style="font-size:24px;font-weight:800">Pedido #${o.id}</h2><p class="note" style="margin:0">${esc(o.who)} · ${esc(o.addr)}</p></div><button class="back" data-a="close" aria-label="Cerrar">${I.close}</button></div>
  <div class="stack" style="margin-top:14px">
    <div class="panel"><div class="line" style="color:var(--fg)"><span>${pi.ok+pi.miss} de ${pi.n} palomeados</span><span class="num">${money(o.total)}</span></div><div class="prog soft g"><i style="width:${(pi.ok+pi.miss)/pi.n*100}%"></i></div></div>
    ${o.lines.map(([id,q])=>{ const p=prod(id); if(!p) return ''; const ok=o.picked?.[id], miss=o.missing?.[id];
      return `<div class="pick-row"><button class="pick ${ok?'done':''} ${miss?'missing':''}" data-a="pick" data-v="${o.id}|${id}" aria-pressed="${!!ok}"><span class="chk">${ok?I.check:''}</span><span class="th" style="background:${p.bg}">${pic(p)}</span><span class="grow"><b>${esc(p.name)}</b><small class="num">${qtyLabel(p,q)}${p.eq?` · ${esc(p.eq)}`:''}</small></span></button>
      <button class="nohay ${miss?'act':''}" data-a="miss" data-v="${o.id}|${id}" aria-pressed="${!!miss}">${miss?'Sin existencia':'No hay'}</button></div>`;}).join('')}
    <div class="info">${o.pay==='mp'?'Pedido ya pagado con Mercado Pago.':o.pay==='pos'?`Lleva la terminal: cobrar ${money(o.total)} al entregar.`:'Transferencia: confirma el pago antes de entregar.'}</div>
    <button class="btn nylon" data-a="ready" data-v="${o.id}" ${pi.done?'':'disabled'}>${pi.done?'Bolsa lista · salir a entregar':`Faltan ${pi.n-pi.ok-pi.miss} productos por palomear`}</button>
  </div>`;
}
function refreshSheet(){
  if(!$('#sheet').classList.contains('on') || !sheetMode) return;
  const inner = $('#sheet .sheet-in');
  if (sheetMode==='bag') inner.innerHTML = bagHTML();
  else if (sheetMode.startsWith('o:')){ const o=S.orders.find(o=>o.id===sheetMode.slice(2)); if(o && o.status===1) inner.innerHTML = basketHTML(o); else closeAll(); }
  else { const p=prod(sheetMode); if(p) inner.innerHTML = detailHTML(p); }
}

/* ---------- Acciones ---------- */
function addToBag(id, silent){
  const p = prod(id); if(!p||!p.on) return;
  S.bag[id] = +((S.bag[id]||0) + (S.bag[id]? step(p) : 1)).toFixed(2);
  save(); render(); refreshSheet();
  const ic = $('#bagIcon'); if (ic){ ic.classList.remove('bump'); void ic.offsetWidth; ic.classList.add('bump'); }
  if(!silent) toast(`${p.name} a tu bolsa · ${qtyLabel(p,S.bag[id])}`);
}
function decBag(id){ const p=prod(id); const q=+(S.bag[id]-step(p)).toFixed(2); if(q<1) delete S.bag[id]; else S.bag[id]=q; save(); render(); refreshSheet(); }
function assignDriver(){ return [...S.drivers].sort((a,b)=> openCount(a)-openCount(b) || a.last-b.last)[0]; }
function newOrder(o){ const d = assignDriver(); d.last = Date.now(); o.driver = d.id; o.id = pad(++S.seq); S.orders.push(o); return d; }
function go(view, arg){ if(view!=='busqueda') V.q=''; V.view=view; V.arg=arg??null; closeAll(); render(); window.scrollTo(0,0); }
const orderBy = id => S.orders.find(o=>o.id===id);
function resizeImage(file){ return new Promise((res,rej)=>{ const fr=new FileReader(); fr.onload=()=>{ const img=new Image(); img.onload=()=>{ const max=520; const s=Math.min(1,max/Math.max(img.width,img.height)); const c=document.createElement('canvas'); c.width=Math.round(img.width*s); c.height=Math.round(img.height*s); c.getContext('2d').drawImage(img,0,0,c.width,c.height); res(c.toDataURL('image/jpeg',.8)); }; img.onerror=rej; img.src=fr.result; }; fr.onerror=rej; fr.readAsDataURL(file); }); }

const ACT = {
  add:v=>addToBag(v), inc:v=>addToBag(v,true), dec:v=>decBag(v),
  detail:v=>{ sheetMode=v; openSheet(detailHTML(prod(v))); },
  bag:()=>{ sheetMode='bag'; openSheet(bagHTML()); },
  close:()=>closeAll(),
  menu:()=>{ $('#drawer').innerHTML = navHTML(); $('#drawer').classList.add('on'); $('#scrim').classList.add('on'); },
  go:(v,el)=>go(v, el.dataset.arg),
  tag:v=>{ V.tag=v; go('etiqueta'); },
  role:v=>{ S.role=v; save(); go(v==='cliente'?'inicio':v); },
  bagstyle:v=>{ S.bagStyle=v; save(); render(); if($('#drawer').classList.contains('on')) $('#drawer').innerHTML=navHTML(); },
  checkout:()=>go('checkout'),
  turno:v=>{ S.turno=v; save(); render(); },
  pay:v=>{ S.pay=v; save(); render(); },
  toPay:()=>{ const f=S.form; if(!f.name.trim()||!f.phone.trim()||!f.street.trim()){ toast('Completa nombre, celular y calle'); return; } go('pago'); },
  confirm:()=>{
    const items = bagItems(); const f=S.form; const t=Date.now();
    const o = {who:f.name, addr:`${f.street}, ${f.col}`, items:items.length, total:subtotal()+fee(), pay:S.pay, turno:S.turno, status:0, mine:true, t, times:[fmtT(t)], lines:items.map(({p,q})=>[p.id,q,p.price]), picked:{}, missing:{}};
    const d = newOrder(o); S.bag={};
    if (f.save && !S.user) S.user = {name:f.name, phone:f.phone};
    save(); toast(`Pedido confirmado · se asignó a ${d.name}`); go('seguimiento', o.id);
  },
  track:v=>go('seguimiento',v),
  repeat:v=>{ const o=orderBy(v); (o.lines||[]).forEach(([id,q])=>{ if(prod(id)?.on) S.bag[id]=q; }); save(); render(); sheetMode='bag'; openSheet(bagHTML()); toast('Repetimos tu mandado en la bolsa'); },
  register:()=>{ const f=S.form; if(!f.name.trim()||!f.phone.trim()){ toast('Escribe tu nombre y celular'); return; } S.user={name:f.name,phone:f.phone}; save(); toast('¡Listo! Tu cuenta quedó creada'); go('pedidos'); },
  pickzone:v=>{ const z=ZONES.find(z=>z.cols.some(c=>c[0]===v)); const c=z.cols.find(c=>c[0]===v); S.zone={cp:v,col:c[1],zone:z.id}; S.form.col=c[1]; save(); toast(`Entregamos en ${c[1]} · ${z.name}`); go('inicio'); },
  driver:v=>{ V.driverId=v; render(); },
  dtab:v=>{ V.driverTab=v; render(); },
  accept:v=>{ const o=orderBy(v); o.status=1; o.times[1]=fmtT(Date.now()); o.picked ||= {}; o.missing ||= {}; save(); render(); sheetMode='o:'+v; openSheet(basketHTML(o)); toast(`Recibiste el pedido #${v}`); },
  basket:v=>{ sheetMode='o:'+v; openSheet(basketHTML(orderBy(v))); },
  pick:v=>{ const [oid,pid]=v.split('|'); const o=orderBy(oid); if(o.picked[pid]) delete o.picked[pid]; else { o.picked[pid]=true; delete o.missing[pid]; } save(); render(); refreshSheet(); },
  miss:v=>{ const [oid,pid]=v.split('|'); const o=orderBy(oid); if(o.missing[pid]) delete o.missing[pid]; else { o.missing[pid]=true; delete o.picked[pid]; } save(); render(); refreshSheet(); },
  ready:v=>{ const o=orderBy(v); o.status=2; o.times[2]=fmtT(Date.now()); save(); closeAll(); render(); toast(`#${v} en camino`); },
  deliver:v=>{ const o=orderBy(v); o.status=3; o.doneAt=Date.now(); o.dur=Math.max(1,Math.round((o.doneAt-o.t)/6e4)); o.times[3]=fmtT(o.doneAt); save(); render(); toast(`#${v} entregado`); },
  reassign:v=>{ const o=orderBy(v); const other=S.drivers.filter(d=>d.id!==o.driver).sort((a,b)=>openCount(a)-openCount(b))[0]; if(!other) return; o.driver=other.id; save(); render(); toast(`#${o.id} pasó a ${other.name}`); },
  atab:v=>{ V.adminTab=v; render(); },
  atabnav:v=>{ V.adminTab=v; go('admin'); },
  ofilter:v=>{ V.orderFilter=v; render(); },
  acat:v=>{ V.adminCat=v; render(); },
  openadd:()=>{ V.showAdd=true; V.prefill=''; render(); const n=$('#np-name'); n?.focus(); $('#addform')?.scrollIntoView({block:'center'}); },
  addq:()=>{ V.showAdd=true; V.prefill=V.adminQ.trim().replace(/^./,c=>c.toUpperCase()); render(); const n=$('#np-name'); if(n){ n.focus(); $('#np-hint').innerHTML=dupHint(n.value); } $('#addform')?.scrollIntoView({block:'center'}); },
  closeadd:()=>{ V.showAdd=false; V.prefill=''; render(); },
  simulate:()=>{ const r=rng(Date.now()%1e9); const o=makeOrder(r, Date.now(), {status:0, demo:false, turno:curTurno()}); o.times=[fmtT(o.t)]; const d=newOrder(o); save(); V.orderFilter='abiertos'; render(); toast(`Pedido #${o.id} asignado a ${d.name} (tenía menos pedidos abiertos)`); },
  toggle:v=>{ const p=prod(v); const cur = S.draft[v]?.on ?? p.on; S.draft[v] = {...S.draft[v], on:!cur}; cleanDraft(v); render(); },
  logout:()=>{ logout(); toast('Sesión cerrada'); },
  publish:()=>{ if (API.on) return onlineDo('Precios publicados para todos', async()=>{ for (const [id,d] of Object.entries(S.draft)){ const p=prod(id); if(!p) continue; const body={}; if(d.price!=null && d.price!==p.price){ body.price=d.price; body.prev=p.price; } if(d.on!=null && d.on!==p.on) body.on=d.on; if(Object.keys(body).length) await patchProd(p, body); } S.draft={}; save(); });
    let n=0; for (const [id,d] of Object.entries(S.draft)){ const p=prod(id); if(d.price!=null && d.price!==p.price){ p.price=d.price; n++; } if(d.on!=null && d.on!==p.on){ p.on=d.on; n++; if(!p.on) delete S.bag[id]; } } S.draft={}; save(); render(); toast(`Publicado: ${n} ${n===1?'cambio':'cambios'} en la tienda`); },
  nptag:(v,el)=>el.classList.toggle('act'),
  newprod:()=>{ const name=$('#np-name').value.trim(), price=parseFloat($('#np-price').value); if(!name||!(price>0)){ toast('Escribe nombre y precio'); return; }
    const dup = S.products.find(p=>norm(p.name)===norm(name)); if (dup){ toast(`“${dup.name}” ya existe en el catálogo`); V.adminQ=dup.name; V.adminCat='todas'; render(); return; }
    const cat=$('#np-cat').value; const c=CATS.find(c=>c.id===cat);
    const tags=[...document.querySelectorAll('#np-tags .chip.act')].map(b=>b.dataset.v);
    if (API.on){ const body={slug:'n'+Date.now(), name, cat, unit:$('#np-unit').value, price, prev:price, ill:c.ill, bg:c.bg, tags, basic:false, season:$('#np-season').checked, on:true, eq:$('#np-eq').value.trim(), sort:Math.max(0,...S.products.map(p=>p.sort||0))+1};
      V.showAdd=false; V.prefill=''; V.adminQ=name; V.adminCat='todas'; return onlineDo(`${name} ya está en la tienda`, ()=>api('/collections/products/records',{method:'POST', body})); }
    S.products.push(P('n'+Date.now(),name,cat,$('#np-unit').value,price,price,c.ill,c.bg,tags,{eq:$('#np-eq').value.trim()||undefined,season:$('#np-season').checked}));
    V.showAdd=false; V.prefill=''; V.adminQ=name; V.adminCat='todas'; save(); render(); toast(`${name} ya está en la tienda`); },
  ptag:v=>{ const [id,t]=v.split('|'); const p=prod(id); if (API.on){ const tags = p.tags.includes(t)? p.tags.filter(x=>x!==t) : [...p.tags,t]; const body={tags}; if(t==='Temporada') body.season=tags.includes(t); return onlineDo(null, ()=>patchProd(p, body)); } p.tags = p.tags.includes(t)? p.tags.filter(x=>x!==t) : [...p.tags,t]; if(t==='Temporada') p.season=p.tags.includes(t); save(); render(); },
  rmphoto:v=>{ if (API.on) return onlineDo('Foto quitada', ()=>patchProd(prod(v), {photo:null})); delete prod(v).photo; save(); render(); toast('Foto quitada'); },
  newdriver:()=>{ const n=$('#nd-name').value.trim(); if(!n){ toast('Escribe el nombre'); return; } S.drivers.push({id:'d'+Date.now(),name:n,last:0}); save(); render(); toast(`${n} se unió al equipo`); },
  reset:()=>{ const role=S.role; S=DEFAULT(); if(API.on) S.role=role; save(); go(S.role==='cliente'?'inicio':S.role); toast(API.on?'Pruebas borradas de este celular':'Demostración reiniciada'); loadCatalog(true); }
};
function cleanDraft(id){ const p=prod(id), d=S.draft[id]; if(!d) return; if((d.price==null||d.price===p.price)&&(d.on==null||d.on===p.on)) delete S.draft[id]; save(); }

document.addEventListener('click', e=>{
  const el = e.target.closest('[data-a]'); if(!el) return;
  if (el.disabled) return;
  const fn = ACT[el.dataset.a]; if(fn){ e.preventDefault(); fn(el.dataset.v, el); }
});
document.addEventListener('keydown', e=>{ if(e.key==='Escape') closeAll(); if((e.key==='Enter'||e.key===' ') && e.target.matches('.tagbtn')){ e.preventDefault(); e.target.click(); } });
document.addEventListener('toggle', e=>{ const id=e.target.dataset?.od; if(id) V.open[id]=e.target.open; }, true);
$('#scrim').addEventListener('click', closeAll);
document.addEventListener('change', async e=>{
  const t=e.target; if(!t.dataset.photo || !t.files?.[0]) return;
  const p=prod(t.dataset.photo);
  if (API.on){ try { const url = await resizeImage(t.files[0]); const blob = await (await fetch(url)).blob(); const f = new FormData(); f.append('photo', blob, p.id+'.jpg'); return onlineDo(`Foto de ${p.name} lista`, ()=>api(`/collections/products/records/${p.pb}`,{method:'PATCH', form:f})); } catch(_){ toast('No pudimos leer esa imagen. Prueba con una foto JPG o PNG.'); return; } }
  try { const url = await resizeImage(t.files[0]); const old=p.photo; p.photo=url; if(!save()){ p.photo=old; save(); toast('No cupo la foto en la memoria de esta demostración'); return; } render(); toast(`Foto de ${p.name} lista`); }
  catch(_){ toast('No pudimos leer esa imagen. Prueba con una foto JPG o PNG.'); }
});
document.addEventListener('input', e=>{
  const t=e.target;
  if (t.id==='q'){ V.q=t.value; clearTimeout(t._h); t._h=setTimeout(()=>{ if(V.q.trim()){ const pos=t.selectionStart; V.view='busqueda'; render(); const n=$('#q2'); if(n){ n.focus(); n.setSelectionRange(pos,pos);} } },350); }
  if (t.id==='q2'){ V.q=t.value; clearTimeout(t._h); t._h=setTimeout(()=>{ const pos=t.selectionStart; if(V.q.trim()) V.view='busqueda'; else if(V.view==='busqueda') V.view='productos'; render(); const n=$('#q2'); if(n){ n.focus(); n.setSelectionRange(pos,pos); } },300); }
  if (t.id==='aq'){ V.adminQ=t.value; clearTimeout(t._h); t._h=setTimeout(()=>{ const pos=t.selectionStart; const f=V.showAdd?{name:$('#np-name')?.value}:null; if(f) V.prefill=f.name; render(); const n=$('#aq'); if(n){ n.focus(); n.setSelectionRange(pos,pos); } },250); }
  if (t.id==='np-name'){ V.prefill=t.value; const h=$('#np-hint'); if(h) h.innerHTML=dupHint(t.value); }
  if (t.dataset.f){ S.form[t.dataset.f] = t.type==='checkbox'? t.checked : t.value; if(t.dataset.f==='col'){ const z=ZONES.find(z=>z.cols.some(c=>c[1]===t.value)); const c=z.cols.find(c=>c[1]===t.value); S.zone={cp:c[0],col:c[1],zone:z.id}; render(); } save(); }
  if (t.dataset.price){ const id=t.dataset.price, v=parseFloat(t.value); if(!isNaN(v)){ S.draft[id]={...S.draft[id], price:v}; cleanDraft(id); const btn=document.querySelector('[data-a="publish"]'); const n=Object.keys(S.draft).length; if(btn){ btn.disabled=!n; btn.textContent = n?`Publicar ${n} ${n===1?'cambio':'cambios'}`:'Sin cambios por publicar'; } const p=prod(id); const sm=t.closest('.prow').querySelector('small'); const d=v-p.prev; if((S.draft[id]?.on ?? p.on)){ sm.className=d>0?'up':d<0?'down':'same'; sm.textContent=`${UNITS[p.unit]} · ayer ${money(p.prev)} ${d>0?'▲':d<0?'▼':'· igual'}`; } } }
  if (t.dataset.assign){ const o=orderBy(t.dataset.assign); o.driver=t.value; save(); toast(`#${o.id} asignado a ${S.drivers.find(d=>d.id===t.value).name}`); render(); }
  if (t.id==='cp'){ const v=t.value.trim(); const r=$('#cpres'); if(v.length<5){ r.textContent='Te decimos si ya llegamos a tu colonia y cuánto cuesta el envío.'; return; }
    const z=ZONES.find(z=>z.cols.some(c=>c[0]===v)); if(z){ const c=z.cols.find(c=>c[0]===v); r.innerHTML=`<b style="color:var(--verde)">¡Sí llegamos!</b> ${c[1]} · ${z.name} · envío ${money(z.fee)}. <button class="link" data-a="pickzone" data-v="${v}">Usar esta colonia</button>`; } else r.innerHTML=`<b style="color:var(--rosa)">Aún no llegamos a ese código postal.</b> Escríbenos por WhatsApp y te avisamos en cuanto lleguemos.`; }
});

/* ---------- Tiempo real entre pestañas ---------- */
let pendingLive = false;
const typing = () => { const a=document.activeElement; return a && /INPUT|SELECT|TEXTAREA/.test(a.tagName) && a.type!=='checkbox' && a.type!=='file'; };
window.addEventListener('storage', e=>{
  if (e.key!==KEY || !e.newValue) return;
  try { const role=S.role, prods=S.products; S = JSON.parse(e.newValue); S.role = role; if (API.on) S.products = prods; } catch(_) { return; }
  if (typing()) { pendingLive = true; return; }
  render(); refreshSheet();
});
document.addEventListener('focusout', ()=>{ if(!pendingLive) return; setTimeout(()=>{ if(!typing()){ pendingLive=false; render(); refreshSheet(); } },60); });

/* ---------- Servidor (PocketBase) ---------- */
const API = { on:false, token:null, email:'' };
try { API.token = localStorage.getItem('mpd-token'); API.email = localStorage.getItem('mpd-email')||''; } catch(_) {}
async function api(path, {method='GET', body, form}={}){
  const h = {}; if (API.token) h.Authorization = API.token;
  let b; if (form) b = form; else if (body!==undefined){ h['Content-Type']='application/json'; b = JSON.stringify(body); }
  const r = await fetch('/api'+path, {method, headers:h, body:b, cache:'no-store'});
  if ((r.status===401 || r.status===403) && API.token){ logout(true); throw new Error('auth'); }
  const ct = r.headers.get('content-type')||'';
  if (!ct.includes('json')) throw new Error('offline');
  const d = r.status===204 ? null : await r.json();
  if (!r.ok) throw new Error(d?.message || ('Error '+r.status));
  return d;
}
const fromRec = r => ({id:r.slug, pb:r.id, name:r.name, cat:r.cat, unit:r.unit, price:r.price, prev:r.prev, ill:r.ill||'saco', bg:r.bg||'#F6EDE1', tags:Array.isArray(r.tags)?r.tags:[], basic:!!r.basic, season:!!r.season, on:!!r.on, eq:r.eq||undefined, sort:r.sort||0, photo:r.photo?`/api/files/${r.collectionId}/${r.id}/${r.photo}`:undefined});
async function loadCatalog(force){
  try {
    const d = await api('/collections/products/records?perPage=500&sort=sort,name');
    const next = d.items.map(fromRec);
    const changed = !API.on || JSON.stringify(next)!==JSON.stringify(S.products);
    API.on = true;
    if (!changed && !force) return;
    S.products = next;
    for (const id of Object.keys(S.bag)) if (!prod(id) || !prod(id).on) delete S.bag[id];
    for (const id of Object.keys(S.draft)) if (!prod(id)) delete S.draft[id];
    save();
    if (typing()) { pendingLive = true; return; }
    render(); refreshSheet();
  } catch(e) { if (e.message!=='auth') console.info('Mercappdito sin servidor: modo demostración'); }
}
function logout(expired){
  API.token = null; try { localStorage.removeItem('mpd-token'); } catch(_) {}
  render(); if (expired) toast('Tu sesión terminó. Vuelve a entrar.');
}
const needLogin = () => API.on && !API.token && V.view==='admin';
function loginHTML(){
  return roleHero('ADMINISTRADOR','Entrar al panel','Solo para el equipo del negocio') + `<div class="wrap" style="max-width:460px"><form class="panel stack" style="margin-top:18px" id="loginform">
    <div class="field"><label for="lg-email">Correo</label><input id="lg-email" type="email" autocomplete="username" value="${esc(API.email)}" required></div>
    <div class="field"><label for="lg-pass">Contraseña</label><input id="lg-pass" type="password" autocomplete="current-password" required></div>
    <button class="btn nylon" type="submit">Entrar</button>
    <p class="note" style="margin:0">Es el mismo usuario del panel de la base de datos.</p></form></div>`;
}
document.addEventListener('submit', async e=>{
  if (e.target.id!=='loginform') return; e.preventDefault();
  const email=$('#lg-email').value.trim(), pass=$('#lg-pass').value;
  try {
    const d = await api('/collections/_superusers/auth-with-password',{method:'POST', body:{identity:email, password:pass}});
    API.token = d.token; API.email = email; try { localStorage.setItem('mpd-token', d.token); localStorage.setItem('mpd-email', email); } catch(_) {}
    toast('Bienvenido al panel'); await loadCatalog(true); render();
  } catch(err) { toast('Correo o contraseña incorrectos'); }
});
const patchProd = (p, body) => api(`/collections/products/records/${p.pb}`, {method:'PATCH', body});
async function onlineDo(label, fn){
  try { await fn(); await loadCatalog(true); if (label) toast(label); }
  catch(e) { if (e.message!=='auth') toast('No se pudo guardar: '+e.message); }
}
setInterval(()=>{ if (API.on && !document.hidden && !V.showAdd) loadCatalog(); }, 20000);
document.addEventListener('visibilitychange', ()=>{ if (!document.hidden) loadCatalog(); });

/* ---------- Render ---------- */
function render(){
  if (S.role==='admin' && V.view!=='admin' && V.view!=='zonas') V.view='admin';
  if (S.role==='repartidor' && V.view!=='repartidor' && V.view!=='zonas') V.view='repartidor';
  let html = needLogin() ? loginHTML() : (VIEWS[V.view]||VIEWS.inicio)();
  const foot = API.on ? `Catálogo en línea${API.token?` · ${esc(API.email)} · <button class="link" style="font-size:12px" data-a="logout">Cerrar sesión</button>`:''} · Pedidos de prueba en este celular · <button class="link" style="font-size:12px" data-a="reset">Borrar pruebas</button>` : `Demostración de Mercappdito · <button class="link" style="font-size:12px" data-a="reset">Reiniciar demo</button>`;
  $('#main').innerHTML = html + `<div class="wrap"><p class="note" style="text-align:center;margin-block:26px 10px">${foot}</p></div>`;
  $('#side').innerHTML = navHTML();
  $('#bagbar').innerHTML = bagbarHTML();
  $('#main').style.paddingBottom = $('#bagbar').innerHTML ? '110px' : '24px';
}
if (S.role==='admin') V.view='admin'; else if (S.role==='repartidor') V.view='repartidor';
render();
loadCatalog(true);
