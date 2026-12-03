/* ===== Ajuste aqui ===== */
const CONFIG = {
  loja: "Doce Mania",
  whatsapp: "5521971664340" /* número que recebe os pedidos, com país e DDD, só dígitos */
};
const PRODUTOS = [
  { id: "papai-noel", nome: "Torta Papai Noel", destaque: true,
    desc: "Uma camada de recheio e decoração de Papai Noel.",
    img: "fotos/papainoel.jpg", pos: "50% 52%",
    variantes: [
      { id: "16", rotulo: "16 cm", preco: 50 },
      { id: "26", rotulo: "26 cm", preco: 80 }
    ] },
  { id: "naked-cake", nome: "Naked cake", destaque: true, inverso: true,
    desc: "Bolo naked decorado com frutas vermelhas e laço de fita.",
    img: "fotos/nakedcake.jpg", pos: "50% 55%",
    variantes: [
      { id: "10", rotulo: "10 pedaços", preco: 85 },
      { id: "20", rotulo: "20 pedaços", preco: 130 }
    ] },
  { id: "chocotone", nome: "Chocotone", desc: "Chocotone com gotas de chocolate, em três tamanhos.",
    img: "fotos/chocotone.jpg", pos: "50% 50%", posVitrine: "68% 50%",
    variantes: [
      { id: "p", rotulo: "P · 100 g", preco: 10 },
      { id: "m", rotulo: "M · 300 g", preco: 18 },
      { id: "g", rotulo: "G · 500 g", preco: 30 }
    ] },
  { id: "trufar", nome: "Chocotone para trufar", desc: "Vai inteiro, com um saco de confeiteiro de recheio à parte para você trufar na hora.",
    img: "fotos/trufado.jpg", pos: "50% 55%",
    nota: "Pesos de referência iguais aos do chocotone. A versão para trufar fica um pouco mais pesada.",
    variantes: [
      { id: "p", rotulo: "P · 100 g", preco: 15 },
      { id: "m", rotulo: "M · 300 g", preco: 30 },
      { id: "g", rotulo: "G · 500 g", preco: 50 }
    ] },
  { id: "limao", nome: "Torta de limão", desc: "Cobertura de chantilly com raspas de limão.",
    img: "fotos/limao.jpg", pos: "50% 68%",
    variantes: [ { id: "unico", rotulo: "Tamanho único", preco: 80 } ] },
  { id: "verrines", nome: "Mini verrines", desc: "Sobremesas individuais em copinho. Preço por unidade.",
    img: "fotos/copinhos.jpg", pos: "50% 64%",
    variantes: [
      { id: "limao", rotulo: "Limão", preco: 3 },
      { id: "doce-de-leite", rotulo: "Doce de leite", preco: 3 },
      { id: "chocolate", rotulo: "Chocolate", preco: 3 }
    ] }
];
/* Ordem das fotos do carrossel do topo (ids dos produtos acima) */
const VITRINE = ["trufar", "naked-cake", "papai-noel", "limao", "verrines", "chocotone"];
/* ======================== */

const $ = (s) => document.querySelector(s);
const brl = (n) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const qtd = {};
const chave = (p, v) => p.id + ":" + v.id;

function linhas() {
  const out = [];
  for (const p of PRODUTOS) for (const v of p.variantes) {
    const q = qtd[chave(p, v)] || 0;
    if (q > 0) out.push({ p, v, q, sub: q * v.preco });
  }
  return out;
}
function mudar(key, delta) {
  qtd[key] = Math.max(0, (qtd[key] || 0) + delta);
  atualizar();
}
function el(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text != null) e.textContent = text;
  return e;
}
function stepper(key, label) {
  const w = el("div", "stepper");
  const minus = el("button", "step", "−");
  minus.type = "button"; minus.dataset.minus = key; minus.setAttribute("aria-label", "Diminuir " + label);
  minus.addEventListener("click", () => mudar(key, -1));
  const q = el("span", "qty", String(qtd[key] || 0)); q.dataset.qty = key;
  const plus = el("button", "step plus", "+");
  plus.type = "button"; plus.setAttribute("aria-label", "Adicionar " + label);
  plus.addEventListener("click", () => mudar(key, 1));
  w.append(minus, q, plus);
  return w;
}

/* Cartões */
function montarCardapio() {
  const grade = $("#grade");
  for (const p of PRODUTOS) {
    const card = el("article", "card" + (p.destaque ? " featured" : "") + (p.inverso ? " inverso" : ""));
    card.id = "produto-" + p.id;
    const foto = el("button", "photo");
    foto.type = "button"; foto.setAttribute("aria-label", "Ampliar foto: " + p.nome);
    const img = el("img"); img.src = p.img; img.alt = p.nome; img.loading = "lazy"; img.style.objectPosition = p.pos;
    foto.append(img, el("span", "zoom", "Ampliar"));
    foto.addEventListener("click", () => abrirFoto(p));
    const body = el("div", "card-body");
    const head = el("div");
    head.append(el("h3", null, p.nome), el("p", "desc", p.desc));
    const vars = el("div", "variants");
    for (const v of p.variantes) {
      const row = el("div", "variant");
      row.append(el("span", "name", v.rotulo), el("span", "price", brl(v.preco)), stepper(chave(p, v), p.nome + " " + v.rotulo));
      vars.append(row);
    }
    body.append(head, vars);
    if (p.nota) body.append(el("p", "note", p.nota));
    card.append(foto, body);
    grade.append(card);
  }
}

/* Foto ampliada */
function abrirFoto(p) {
  $("#foto-grande").src = p.img; $("#foto-grande").alt = p.nome;
  $("#lightbox").hidden = false; $("#fechar-foto").focus();
}
function fecharFoto() { $("#lightbox").hidden = true; }
$("#fechar-foto").addEventListener("click", fecharFoto);
$("#lightbox").addEventListener("click", (e) => { if (e.target.id === "lightbox") fecharFoto(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") { fecharFoto(); fecharMenu(); } });

/* Atualização geral */
function atualizar() {
  document.querySelectorAll("[data-qty]").forEach((n) => { n.textContent = String(qtd[n.dataset.qty] || 0); });
  document.querySelectorAll("[data-minus]").forEach((b) => { b.disabled = !(qtd[b.dataset.minus] > 0); });
  const ls = linhas();
  const itens = ls.reduce((s, l) => s + l.q, 0);
  const total = ls.reduce((s, l) => s + l.sub, 0);
  $("#barra-itens").textContent = itens === 0 ? "Nenhum item ainda" : itens + (itens === 1 ? " item" : " itens");
  $("#barra-total").textContent = brl(total);
  $("#ver-pedido").disabled = itens === 0;
  $("#menu-pedido").disabled = itens === 0;
  $("#menu-pedido").textContent = itens === 0 ? "Ver meu pedido" : "Ver meu pedido · " + brl(total);
  atualizarRolagem();
  if (!$("#vista-resumo").hidden) {
    if (itens === 0) mostrarCardapio(); else montarResumo(ls, total);
  }
}

/* Resumo */
function montarResumo(ls, total) {
  const ul = $("#linhas");
  ul.replaceChildren();
  for (const l of ls) {
    const li = el("li", "line");
    const what = el("div", "what");
    what.append(el("b", null, l.p.nome), el("span", null, l.v.rotulo + " · " + brl(l.v.preco) + " cada"));
    li.append(what, el("span", "sub", brl(l.sub)), stepper(chave(l.p, l.v), l.p.nome + " " + l.v.rotulo));
    ul.append(li);
  }
  $("#resumo-total").textContent = brl(total);
  atualizarMensagem();
}
function dataBR(v) {
  if (!v) return "";
  const [a, m, d] = v.split("-");
  return d + "/" + m + "/" + a;
}
function montarMensagem() {
  const ls = linhas();
  const total = ls.reduce((s, l) => s + l.sub, 0);
  const sp = (t) => t.replace(/\u00a0/g, " ");
  const out = [];
  out.push("Olá, " + CONFIG.loja + "! Quero fazer um pedido de Natal.", "", "*Pedido*");
  for (const l of ls) out.push(l.q + "x " + l.p.nome + " (" + l.v.rotulo + ") - " + sp(brl(l.sub)));
  out.push("", "*Total: " + sp(brl(total)) + "*", "");
  const nome = $("#nome").value.trim();
  if (nome) out.push("*Nome:* " + nome);
  out.push("*Recebimento:* Retirada");
  if ($("#data").value) out.push("*Data de retirada:* " + dataBR($("#data").value));
  if ($("#obs").value.trim()) out.push("*Observações:* " + $("#obs").value.trim());
  return out.join("\n");
}
function linkWhats() {
  const num = (CONFIG.whatsapp || "").replace(/\D/g, "");
  return "https://wa.me/" + num + "?text=" + encodeURIComponent(montarMensagem());
}
function atualizarMensagem() {
  $("#previa").value = montarMensagem();
  $("#enviar").href = linkWhats();
}
["nome", "data", "obs"].forEach((id) => {
  $("#" + id).addEventListener("input", atualizarMensagem);
  $("#" + id).addEventListener("change", atualizarMensagem);
});

function validar() {
  const erro = $("#erro");
  if (!$("#nome").value.trim()) { erro.textContent = "Digite seu nome para enviar o pedido."; $("#nome").focus(); return false; }
  erro.textContent = "";
  return true;
}
$("#enviar").addEventListener("click", (e) => {
  if (linhas().length === 0 || !validar()) { e.preventDefault(); return; }
  e.currentTarget.href = linkWhats();
  const s = $("#status");
  s.hidden = false;
  s.textContent = "O WhatsApp abriu com o pedido pronto. Toque em enviar por lá para a " + CONFIG.loja + " receber.";
});
$("#copiar").addEventListener("click", async () => {
  const texto = montarMensagem();
  const s = $("#status");
  s.hidden = false;
  try {
    await navigator.clipboard.writeText(texto);
    s.textContent = "Pedido copiado. Cole na conversa do WhatsApp.";
  } catch (err) {
    $("#detalhes").open = true;
    $("#previa").focus(); $("#previa").select();
    s.textContent = "Não foi possível copiar sozinho. A mensagem está selecionada abaixo, é só copiar.";
  }
});

/* Troca de telas */
function mostrarResumo() {
  $("#vista-cardapio").hidden = true; $("#vista-resumo").hidden = false;
  $("#status").hidden = true; $("#erro").textContent = "";
  const ls = linhas();
  montarResumo(ls, ls.reduce((s, l) => s + l.sub, 0));
  window.scrollTo(0, 0);
  atualizarRolagem();
}
function mostrarCardapio() {
  $("#vista-resumo").hidden = true; $("#vista-cardapio").hidden = false;
  window.scrollTo(0, 0);
  atualizarRolagem();
}
$("#ver-pedido").addEventListener("click", mostrarResumo);
$("#voltar").addEventListener("click", mostrarCardapio);

/* Início */
(function () {
  const h = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  $("#data").min = h.getFullYear() + "-" + pad(h.getMonth() + 1) + "-" + pad(h.getDate());
})();
/* Menu sanduíche */
const gaveta = $("#gaveta");
function abrirMenu() {
  gaveta.hidden = false;
  $("#abrir-menu").setAttribute("aria-expanded", "true");
  $("#fechar-menu").focus();
}
function fecharMenu() {
  if (gaveta.hidden) return;
  gaveta.hidden = true;
  $("#abrir-menu").setAttribute("aria-expanded", "false");
  $("#abrir-menu").focus({ preventScroll: true });
}
function irPara(id) {
  fecharMenu();
  if (!$("#vista-resumo").hidden) mostrarCardapio();
  const alvo = document.getElementById("produto-" + id);
  const reduzido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (alvo) alvo.scrollIntoView({ behavior: reduzido ? "auto" : "smooth", block: "start" });
}
function montarMenu() {
  const lista = $("#gaveta-lista");
  for (const p of PRODUTOS) {
    const li = el("li");
    const b = el("button", "item-menu", p.nome);
    b.type = "button";
    b.addEventListener("click", () => irPara(p.id));
    li.append(b);
    lista.append(li);
  }
  const fi = el("li");
  const fb = el("button", "item-menu", "Comemorações especiais");
  fb.type = "button";
  fb.addEventListener("click", () => {
    fecharMenu();
    if (!$("#vista-resumo").hidden) mostrarCardapio();
    const reduzido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    $("#festa").scrollIntoView({ behavior: reduzido ? "auto" : "smooth", block: "start" });
  });
  fi.append(fb);
  lista.append(fi);
  const num = (CONFIG.whatsapp || "").replace(/\D/g, "");
  $("#menu-whats").href = "https://wa.me/" + num;
  $("#festa-whats").href = "https://wa.me/" + num + "?text=" + encodeURIComponent("Olá, " + CONFIG.loja + "! Quero consultar opções de bolos e doces para uma comemoração.");
}
$("#abrir-menu").addEventListener("click", abrirMenu);
$("#fechar-menu").addEventListener("click", fecharMenu);
$("#gaveta-fundo").addEventListener("click", fecharMenu);
$("#menu-pedido").addEventListener("click", () => { fecharMenu(); mostrarResumo(); });

/* Barra de rolagem lateral: arraste o indicador ou toque na faixa para subir e descer */
const trilha = $("#rolagem");
const polegar = $("#polegar");
let arrastando = false;
let deslocamento = 0;
function medidas() {
  const total = document.documentElement.scrollHeight;
  const vis = window.innerHeight;
  const alt = trilha.clientHeight;
  const pol = Math.max(48, Math.min(alt, alt * vis / total));
  return { total, vis, alt, pol, max: Math.max(1, alt - pol), faixa: Math.max(1, total - vis) };
}
function atualizarRolagem() {
  const total = document.documentElement.scrollHeight;
  const rolavel = total > window.innerHeight + 40;
  trilha.classList.toggle("ativa", rolavel);
  trilha.classList.toggle("sem-barra", $("#vista-cardapio").hidden);
  if (!rolavel) return;
  const m = medidas();
  if (m.alt === 0) return;
  polegar.style.height = m.pol + "px";
  polegar.style.transform = "translateY(" + (window.scrollY / m.faixa) * m.max + "px)";
}
function rolarPara(clientY) {
  const m = medidas();
  const topo = Math.min(m.max, Math.max(0, clientY - trilha.getBoundingClientRect().top - deslocamento));
  window.scrollTo({ top: (topo / m.max) * m.faixa, behavior: "instant" });
}
trilha.addEventListener("pointerdown", (e) => {
  e.preventDefault();
  const r = polegar.getBoundingClientRect();
  deslocamento = e.clientY >= r.top && e.clientY <= r.bottom ? e.clientY - r.top : r.height / 2;
  arrastando = true;
  trilha.classList.add("arrastando");
  trilha.setPointerCapture(e.pointerId);
  rolarPara(e.clientY);
});
trilha.addEventListener("pointermove", (e) => { if (arrastando) rolarPara(e.clientY); });
const soltar = () => { arrastando = false; trilha.classList.remove("arrastando"); };
trilha.addEventListener("pointerup", soltar);
trilha.addEventListener("pointercancel", soltar);
let quadro = 0;
window.addEventListener("scroll", () => {
  if (quadro) return;
  quadro = requestAnimationFrame(() => { quadro = 0; atualizarRolagem(); });
}, { passive: true });
window.addEventListener("resize", atualizarRolagem);
if (window.ResizeObserver) new ResizeObserver(atualizarRolagem).observe(document.body);

/* Carrossel do topo */
function montarVitrine() {
  const pista = $("#vitrine-pista");
  const pontos = $("#vitrine-pontos");
  const itens = VITRINE.map((id) => PRODUTOS.find((p) => p.id === id)).filter(Boolean);
  const reduzido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  itens.forEach((p, i) => {
    const menor = Math.min(...p.variantes.map((v) => v.preco));
    const s = el("button", "slide");
    s.type = "button";
    s.setAttribute("aria-label", p.nome + ", a partir de " + brl(menor) + ". Ir para o item.");
    const img = el("img");
    img.src = p.img; img.alt = ""; img.draggable = false; img.loading = i === 0 ? "eager" : "lazy";
    img.style.objectPosition = p.posVitrine || p.pos;
    const leg = el("span", "leg");
    leg.append(el("b", null, p.nome), el("span", null, "a partir de " + brl(menor) + " · toque para ver"));
    s.append(img, leg);
    s.addEventListener("click", () => irPara(p.id));
    pista.append(s);
    const d = el("button", "ponto");
    d.type = "button";
    d.setAttribute("aria-label", "Ir para " + p.nome);
    d.addEventListener("click", () => { parar(); irSlide(i); });
    pontos.append(d);
  });
  const passo = () => pista.children.length > 1 ? pista.children[1].offsetLeft - pista.children[0].offsetLeft : 1;
  const fim = () => pista.scrollLeft >= pista.scrollWidth - pista.clientWidth - 2;
  function indice() {
    if (fim()) return pista.children.length - 1;
    return Math.round(pista.scrollLeft / passo());
  }
  function marcar() {
    const atual = indice();
    [...pontos.children].forEach((d, i) => d.setAttribute("aria-current", i === atual ? "true" : "false"));
  }
  function irSlide(i) {
    pista.scrollTo({ left: pista.children[i].offsetLeft, behavior: reduzido ? "auto" : "smooth" });
  }
  let tempo = null;
  function parar() { if (tempo) { clearInterval(tempo); tempo = null; } }
  window.parar = parar;
  let q = 0;
  pista.addEventListener("scroll", () => {
    if (q) return;
    q = requestAnimationFrame(() => { q = 0; marcar(); });
  }, { passive: true });
  ["pointerdown", "wheel", "focusin"].forEach((ev) => pista.addEventListener(ev, parar, { passive: true }));
  window.irSlide = irSlide;
  marcar();
  if (!reduzido && itens.length > 1) {
    tempo = setInterval(() => {
      if (document.hidden) return;
      if (fim()) { parar(); return; }
      irSlide(Math.min(indice() + 1, pista.children.length - 1));
    }, 4500);
  }
}

montarCardapio();
montarMenu();
montarVitrine();
atualizar();
