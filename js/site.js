document.documentElement.classList.add('js');
const WA='5581999927862';
const wa=t=>`https://wa.me/${WA}?text=${encodeURIComponent(t)}`;

// hero crab: pulled into the mud as you scroll, with a springy lag
(()=>{
  const crab=document.querySelector('.crab'),hero=document.querySelector('.hero');
  if(!crab||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  let y=0,v=0,target=0,last=scrollY,idle,raf=0;
  const goal=()=>{const p=Math.min(1,Math.max(0,scrollY/(hero.offsetHeight*.75)));return p*crab.offsetHeight*.62};
  function tick(){
    v+=(target-y)*.08; v*=.78; y+=v;               // spring toward target: overshoots a little, like being tugged
    const s=Math.max(-.12,Math.min(.12,v/60));      // stretch along the pull
    crab.style.transform=`translateY(${y.toFixed(1)}px) rotate(${(-v/14).toFixed(2)}deg) scale(${1-s*.6},${1+s})`;
    if(Math.abs(target-y)>.3||Math.abs(v)>.3)raf=requestAnimationFrame(tick);else raf=0;
  }
  addEventListener('scroll',()=>{
    if(scrollY>hero.offsetHeight*1.2&&!raf)return; // off screen: skip work
    target=goal();
    crab.classList.add('moving');clearTimeout(idle);idle=setTimeout(()=>crab.classList.remove('moving'),260);
    last=scrollY; if(!raf)raf=requestAnimationFrame(tick);
  },{passive:true});
  target=goal();y=target;tick();
})();

// menu
const mb=document.querySelector('.menu-btn'),menu=document.getElementById('menu');
const setMenu=o=>{mb.setAttribute('aria-expanded',o);menu.classList.toggle('open',o)};
mb.addEventListener('click',()=>setMenu(!menu.classList.contains('open')));
menu.addEventListener('click',e=>{if(e.target.closest('a'))setMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.classList.contains('open')){setMenu(false);mb.focus()}});

// services
const S={
 sit1:{t:'Site institucional',d:'Uma página inicial que diz o que você faz, para quem e onde. Serviços, equipe, fotos, mapa e botões de contato que abrem o WhatsApp. Funciona primeiro no celular, que é de onde vem a maioria das visitas.',c:['Domínio próprio','Celular primeiro','Google Maps','Modo claro e escuro'],
  m:`<div class="mk"><div class="mbar"><i></i><i></i><i></i><span>suaempresa.com.br</span></div><div class="pad" style="display:grid;gap:12px"><div class="row"><b>Clínica Sorriso</b><span class="sp"></span><div class="nav"><span>Tratamentos</span><span>Equipe</span><span>Contato</span></div></div><div class="hero-img"></div><div class="row"><div><div class="ttl">Seu dentista perto de casa.</div><div class="muted" style="margin-top:4px">Aberto agora · fecha às 19h</div></div><span class="sp"></span><span class="pill">Agendar</span></div><div class="grid3"><div class="tile"><b>Limpeza</b><br><span class="muted">Adultos e crianças</span></div><div class="tile"><b>Clareamento</b><br><span class="muted">Com avaliação</span></div><div class="tile"><b>Aparelho</b><br><span class="muted">Ortodontia</span></div></div></div></div>`},
 sit2:{t:'Landing page',d:'Uma página só, feita para uma campanha ou um serviço. Quem chega pelo anúncio ou pelo Instagram lê o essencial e pede o orçamento sem se perder em menus.',c:['Campanhas','Instagram e anúncios','Formulário curto','Rápida de carregar'],
  m:`<div class="mk"><div class="mbar"><i></i><i></i><i></i><span>suaempresa.com.br/promo</span></div><div class="pad" style="display:grid;gap:12px;text-align:center;justify-items:center"><span class="tag">Só em dezembro</span><div class="ttl" style="font-size:30px;max-width:16ch">Avaliação de elevador em até um dia útil</div><div class="muted" style="max-width:36ch">Diga o endereço e o tipo de equipamento. A equipe responde com data e valor.</div><div style="display:grid;gap:8px;width:min(100%,300px)"><div class="field">Endereço do prédio</div><div class="field">Seu WhatsApp</div><span class="pill" style="padding:10px">Quero meu orçamento</span></div></div></div>`},
 sit3:{t:'Site com agendamento',d:'O cliente escolhe o serviço, o profissional e um horário livre. Horário ocupado não aparece como opção, e cada pedido recebe um protocolo para consultar ou cancelar.',c:['Consultas','Aulas experimentais','Reservas de mesa','Visitas a imóveis'],
  m:`<div class="mk"><div class="mbar"><i></i><i></i><i></i><span>suaempresa.com.br/agendar</span></div><div class="pad" style="display:grid;gap:14px"><div class="steps"><span>1 Tratamento</span><span>2 Profissional</span><span class="on">3 Horário</span></div><div class="row"><b>Quinta, 10 de dezembro</b><span class="sp"></span><span class="muted">Dra. Beatriz</span></div><div class="slots"><span>08:00</span><span class="off">08:30</span><span>09:00</span><span class="off">09:30</span><span class="off">10:00</span><span class="on">10:30</span><span>11:00</span><span>14:00</span></div><div class="row"><span class="muted">Limpeza · 40 min</span><span class="sp"></span><span class="pill dk">Confirmar 10:30</span></div></div></div>`},
 sit4:{t:'Loja e catálogo online',d:'Seus produtos com foto, preço e oferta. O cliente monta o carrinho e escolhe entrega ou retirada. Dá para começar só com catálogo e pedido pelo WhatsApp e ligar o pagamento depois.',c:['Encarte da semana','Carrinho','Retirada na loja','Pix e cartão'],
  m:`<div class="mk"><div class="mbar"><i></i><i></i><i></i><span>seumercado.com.br</span></div><div class="pad" style="display:grid;gap:12px"><div class="row"><div class="field" style="flex:1">O que está faltando na sua mesa?</div><span class="pill dk">Carrinho (2)</span></div><div class="prod"><div class="card"><div class="img" style="background:#e9d9b8"></div><span class="tag">−24%</span><div style="margin:4px 0 2px">Arroz tipo 1, 5 kg</div><span class="old">R$ 32,90</span><div class="row"><span class="price">R$ 24,90</span><span class="sp"></span><span class="ghost">Adicionar</span></div></div><div class="card"><div class="img" style="background:#cfe3c4"></div><span class="tag">Chegou hoje</span><div style="margin:4px 0 2px">Banana prata, kg</div><span class="old">&nbsp;</span><div class="row"><span class="price">R$ 5,49</span><span class="sp"></span><span class="ghost">Adicionar</span></div></div></div></div></div>`},
 sis1:{t:'Sistema sob medida',d:'Um sistema feito para a rotina que você já tem: cadastro de clientes, cobranças, ordens de serviço, estoque. Cada pessoa da equipe entra com o próprio login e vê só o que precisa.',c:['Cadastros','Cobranças','Login por pessoa','Relatórios'],
  m:`<div class="mk"><div class="mbar"><i></i><i></i><i></i><span>Cobranças de dezembro</span></div><div class="pad"><div class="row" style="margin-bottom:10px"><b>12 em aberto</b><span class="sp"></span><span class="ghost">Filtrar</span><span class="pill">Nova cobrança</span></div><table><thead><tr><th>Cliente</th><th>Vence</th><th>Valor</th><th>Situação</th></tr></thead><tbody><tr><td>Cond. Mirante</td><td>05/12</td><td>R$ 480</td><td><span class="st ok">Pago</span></td></tr><tr><td>Padaria Sol</td><td>08/12</td><td>R$ 150</td><td><span class="st wait">Pendente</span></td></tr><tr><td>Ótica Visão</td><td>28/11</td><td>R$ 220</td><td><span class="st late">Atrasado</span></td></tr></tbody></table></div></div>`},
 sis2:{t:'Painéis em tempo real',d:'Uma tela para a TV da equipe ou para o seu celular. Cada registro novo atualiza os totais, as metas e o ranking na hora, sem ninguém precisar montar planilha no fim do dia.',c:['TV da equipe','Metas do dia','Ranking','Atualização automática'],
  m:`<div class="mk tv"><div class="pad" style="display:grid;gap:12px"><div class="row"><b>Vendas de hoje</b><span class="sp"></span><span class="muted"><span class="dot"></span>ao vivo</span></div><div class="kpis"><div><span class="muted">Móvel</span><strong>48</strong></div><div><span class="muted">Banda larga</span><strong>21</strong></div><div><span class="muted">Meta</span><strong>82%</strong></div></div><div class="bars"><div><span>Carla</span><s><b style="width:92%"></b></s><span>14</span></div><div><span>Diego</span><s><b style="width:74%"></b></s><span>11</span></div><div><span>Renata</span><s><b style="width:60%"></b></s><span>9</span></div><div><span>Paulo</span><s><b style="width:41%"></b></s><span>6</span></div></div></div></div>`},
 sis3:{t:'Integração com WhatsApp',d:'O cliente preenche um formulário curto e o WhatsApp abre com a mensagem pronta: o que ele quer, para quando e o nome. Você recebe o pedido completo em vez de um “oi, quanto custa?”.',c:['Mensagem pronta','Botão em cada serviço','Sem custo mensal','Funciona no celular'],
  m:`<div class="mk"><div class="mbar"><i></i><i></i><i></i><span>WhatsApp · Luk Tattoo</span></div><div class="chat"><div class="bub me">Olá! Quero fazer uma tatuagem.<br><b>Estilo:</b> fine line<br><b>Onde:</b> antebraço<br><b>Tamanho:</b> 5 a 10 cm<br><b>Período:</b> tarde<br><b>Nome:</b> Ana<small>14:02 ✓✓</small></div><div class="bub">Oi, Ana! Tenho horário na quinta às 15h. O valor fica em…<small>14:05</small></div></div></div>`},
 sis4:{t:'Manutenção e publicação',d:'A gente registra o domínio no seu nome, publica e cuida do site depois: troca de telefone, novo serviço, foto nova, renovação do domínio. Você escolhe entre mensalidade com ajustes incluídos ou pagar por alteração.',c:['Domínio .com.br','Publicação','Ajustes mensais','Renovação do domínio'],
  m:`<div class="mk"><div class="mbar"><i></i><i></i><i></i><span>Histórico do seu site</span></div><div class="pad"><div class="row" style="margin-bottom:8px"><b><span class="dot"></span>suaempresa.com.br no ar</b><span class="sp"></span><span class="muted">domínio até 11/2027</span></div><ul class="log"><li><span>02/12</span><span>Novo telefone fixo no rodapé</span><span class="st ok">Feito</span></li><li><span>18/11</span><span>Serviço de ventilação adicionado</span><span class="st ok">Feito</span></li><li><span>04/11</span><span>Fotos novas da equipe</span><span class="st ok">Feito</span></li><li><span>01/11</span><span>Domínio renovado por um ano</span><span class="st ok">Feito</span></li></ul></div></div>`}
};
const tabs=[...document.querySelectorAll('.svc-btn')],panel=document.getElementById('svc-panel');
const $=id=>document.getElementById(id);
const mq=matchMedia('(max-width:860px)');
function show(key,focus){
  const s=S[key];
  tabs.forEach(b=>{const on=b.dataset.svc===key;b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1;if(on){panel.setAttribute('aria-labelledby',b.id);if(focus)b.focus()}});
  $('svc-stage').innerHTML=s.m;$('svc-title').textContent=s.t;$('svc-desc').textContent=s.d;
  $('svc-chips').innerHTML=s.c.map(c=>`<li>${c}</li>`).join('');
  const cta=$('svc-cta');cta.textContent='Pedir orçamento';cta.href=wa(`Olá, MangueX! Quero um orçamento de: ${s.t}.`);
  cta.setAttribute('aria-label',`Pedir orçamento de ${s.t} pelo WhatsApp`);
  panel.classList.remove('swap');void panel.offsetWidth;panel.classList.add('swap');
  place();
}
function place(){
  const cur=tabs.find(b=>b.getAttribute('aria-selected')==='true');
  if(mq.matches){cur.closest('ul').after(panel)}else{document.querySelector('.svc').append(panel)}
}
mq.addEventListener('change',place);
tabs.forEach((b,i)=>{
  b.addEventListener('click',()=>{show(b.dataset.svc);if(mq.matches)panel.scrollIntoView({block:'nearest',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})});
  b.addEventListener('keydown',e=>{
    let j=null;if(e.key==='ArrowDown'||e.key==='ArrowRight')j=(i+1)%tabs.length;
    if(e.key==='ArrowUp'||e.key==='ArrowLeft')j=(i-1+tabs.length)%tabs.length;
    if(e.key==='Home')j=0;if(e.key==='End')j=tabs.length-1;
    if(j!==null){e.preventDefault();show(tabs[j].dataset.svc,true)}
  });
});
show('sit1');panel.classList.remove('swap');

// contact form → WhatsApp link (a plain link works inside sandboxed viewers too)
const f=document.getElementById('pedido'),send=document.getElementById('send'),err=document.getElementById('nome-err');
function compose(){
  const nome=f.nome.value.trim(),tipo=f.tipo.value,ramo=f.ramo.value.trim(),msg=f.msg.value.trim();
  let t=`Olá, MangueX! Meu nome é ${nome}.`;
  t+= tipo==='ajuda para decidir' ? ' Ainda não sei bem o que preciso e queria ajuda para decidir.' : ` Quero ${tipo}.`;
  if(ramo)t+=`\nMeu negócio: ${ramo}.`;
  if(msg)t+=`\n${msg}`;
  send.href=wa(t);
}
f.addEventListener('input',()=>{compose();if(f.nome.value.trim()){err.hidden=true;f.nome.removeAttribute('aria-invalid')}});
f.addEventListener('change',compose);
send.addEventListener('click',e=>{if(!f.nome.value.trim()){e.preventDefault();err.hidden=false;f.nome.setAttribute('aria-invalid','true');f.nome.focus()}});
f.addEventListener('submit',e=>{e.preventDefault();send.click()});
compose();
