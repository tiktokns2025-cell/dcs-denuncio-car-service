const $ = s => document.querySelector(s);
function wa(msg){
  if(!/^\d{10,15}$/.test(DCS.whatsapp)){ alert("Número de WhatsApp ainda não configurado. Edite js/config.js."); return; }
  window.open("https://wa.me/"+DCS.whatsapp+"?text="+encodeURIComponent(msg),"_blank","noopener");
}
document.querySelectorAll("[data-wa]").forEach(a=>a.addEventListener("click",e=>{e.preventDefault();wa("Olá, tudo bem? Gostaria de falar com a DCS Denuncio Car Service.");}));
document.querySelectorAll("[data-ig]").forEach(a=>a.href=DCS.instagram);
document.querySelectorAll("[data-maps]").forEach(a=>a.href=DCS.maps);
$("#ano").textContent=new Date().getFullYear();
$("#menuBtn").onclick=()=>{const o=document.body.classList.toggle("menu-aberto");$("#menuBtn").setAttribute("aria-expanded",o)};
document.querySelectorAll("#menu a").forEach(a=>a.onclick=()=>document.body.classList.remove("menu-aberto"));

// Loja
const grid=$("#produtos"), modal=$("#modal");
function comprar(p){wa(`Olá, tudo bem? Gostaria de encomendar o produto ${p.nome} do valor de ${p.preco}. Vocês ainda têm em estoque?`)}
function foto(p){return `background-image:url('${p.foto}'),linear-gradient(135deg,#2a2c33,#101114)`}
PRODUTOS.forEach(p=>{
  const c=document.createElement("article"); c.className="prod";
  c.innerHTML=`<div class="foto" style="${foto(p)}">${p.demo?'<span class="tag">Demonstrativo</span>':''}${p.estoque?'':'<span class="tag off">Indisponível</span>'}</div>
  <div class="corpo"><small>${p.categoria}</small><h3>${p.nome}</h3><p>${p.resumo}</p><strong class="preco">${p.preco}</strong>
  <div class="acoes"><button class="btn ghost" data-v>Ver produto</button><button class="btn" data-c>Comprar pelo WhatsApp</button></div></div>`;
  c.querySelector("[data-v]").onclick=()=>abrir(p); c.querySelector("[data-c]").onclick=()=>comprar(p);
  grid.append(c);
});
function abrir(p){
  $("#mFoto").style.cssText=foto(p); $("#mCat").textContent=p.categoria; $("#mNome").textContent=p.nome;
  $("#mPreco").textContent=p.preco; $("#mDesc").textContent=p.descricao; $("#mUtil").textContent=p.utilidade;
  $("#mBtn").onclick=()=>comprar(p); modal.showModal();
}
$("#fechar").onclick=()=>modal.close();
modal.addEventListener("click",e=>{if(e.target===modal)modal.close()});

// Agendamento
const data=$("#data"), hora=$("#hora");
const hoje=new Date(); data.min=new Date(hoje-hoje.getTimezoneOffset()*6e4).toISOString().slice(0,10);
(function(){let[h,m]=DCS.horaInicio.split(":").map(Number);const[fh,fm]=DCS.horaFim.split(":").map(Number);
  while(h*60+m<=fh*60+fm){hora.add(new Option(String(h).padStart(2,"0")+":"+String(m).padStart(2,"0")));m+=30;if(m>=60){m-=60;h++}}})();
$("#agendar").addEventListener("submit",e=>{
  e.preventDefault(); const f=new FormData(e.target);
  const [a,m,d]=f.get("data").split("-"); 
  wa(`Olá, tudo bem? Meu nome é ${f.get("nome")}.\n\nGostaria de saber se o horário ${f.get("hora")} do dia ${d}/${m}/${a} está disponível para agendamento.\n\nVeículo: ${f.get("veiculo")}.\n\nServiço desejado: ${f.get("servico")}.\n\nObservações: ${f.get("obs")||"Nenhuma"}.\n\nAguardo a confirmação. Obrigado!`);
});
