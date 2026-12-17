/* ===== Ajuste aqui ===== */
const CONFIG = {
  loja: "Doce Mania",
  whatsapp: "5521971664340", /* número que recebe os pedidos, com país e DDD, só dígitos */
  ga4: "" /* ID do Google Analytics 4, no formato G-XXXXXXXXXX. Deixe vazio para não medir */
};
const PRODUTOS = [
  { id: "papai-noel", nome: "Torta Papai Noel", destaque: true,
    desc: "Uma delícia natalina, com massa fofinha, recheio irresistível e uma decoração encantadora para adoçar sua celebração!",
    img: "fotos/papainoel.jpg", pos: "50% 52%", recheio: true, camadas: "1 camada de recheio",
    variantes: [
      { id: "16", rotulo: "16 cm", preco: 50, esp: 15 },
      { id: "26", rotulo: "26 cm", preco: 80, esp: 20 }
    ] },
  { id: "naked-cake", nome: "Naked Cake de Natal", destaque: true, paisagem: true,
    desc: "Massa fofinha, camadas generosas de recheio e uma decoração delicada que valoriza a beleza natural do bolo. Uma combinação irresistível para deixar seu Natal ainda mais especial!",
    img: "fotos/nakedcake.jpg", pos: "50% 50%", posVitrine: "8% 50%", recheio: true, camadas: "2 camadas de recheio",
    decoracoes: [
      { id: "frutas-vermelhas", nome: "Frutas vermelhas" },
      { id: "brigadeiros", nome: "Cobertura de brigadeiros", texto: "Brigadeiros (valor adicional)", adicional: true }
    ],
    variantes: [
      { id: "10", rotulo: "10 pedaços", preco: 85, esp: 15, dec: 12 },
      { id: "20", rotulo: "20 pedaços", preco: 130, esp: 20, dec: 24 }
    ] },
  { id: "chocotone", nome: "Chocotone tradicional", desc: "O sabor que abraça, o cheirinho que traz lembranças e aquele gostinho de Natal que aquece o coração. Macio, delicioso e perfeito para compartilhar momentos especiais com quem você ama. ❤️ Porque o Natal também mora nos pequenos sabores!",
    img: "fotos/chocotone.jpg", pos: "50% 50%", posVitrine: "68% 50%",
    variantes: [
      { id: "p", rotulo: "P · 100 g", preco: 10 },
      { id: "m", rotulo: "M · 300 g", preco: 18 },
      { id: "g", rotulo: "G · 500 g", preco: 30 }
    ] },
  { id: "trufar", nome: "Chocotone com chocolate para trufar", desc: "Um delicioso chocotone para compartilhar, acompanhado de uma bisnaga de chocolate na medida certa para você trufar cada fatia na hora de saborear. Mais chocolate, mais cremosidade e uma experiência ainda mais especial neste Natal!",
    img: "fotos/trufado.jpg", pos: "50% 55%",
    nota: "Pesos de referência iguais aos do chocotone. A versão para trufar fica um pouco mais pesada.",
    variantes: [
      { id: "p", rotulo: "P · 100 g", preco: 15 },
      { id: "m", rotulo: "M · 300 g", preco: 30 },
      { id: "g", rotulo: "G · 500 g", preco: 50 }
    ] },
  { id: "limao", nome: "Torta de limão", desc: "Uma combinação irresistível de delicadeza e frescor! Base crocante de massa sablé, mousse de limão cremosa e cobertura suave de chantilly. O equilíbrio perfeito entre o azedinho e o doce para encantar seu paladar!",
    img: "fotos/limao.jpg", pos: "50% 68%",
    variantes: [ { id: "unico", rotulo: "Tamanho único", preco: 80 } ] },
  { id: "carolina", nome: "Carolina tamanho de festa",
    desc: "Carolinas deliciosas com recheio cremoso, no tamanho certo para a mesa de festa! Escolha o recheio de doce de leite ou de chocolate e adoce a sua celebração de Natal.",
    img: "fotos/carolina.jpg", pos: "50% 50%",
    recheio: [ { id: "doce-de-leite", nome: "Doce de leite" }, { id: "chocolate", nome: "Chocolate" } ],
    variantes: [
      { id: "30", rotulo: "30 unidades", preco: 45 },
      { id: "50", rotulo: "50 unidades", preco: 75 },
      { id: "100", rotulo: "100 unidades", preco: 150 }
    ] },
  { id: "verrines", nome: "Verrines", desc: "Pequenas porções de felicidade! Camadas deliciosas, cremosidade e combinações irresistíveis em cada colherada. Escolha seu sabor favorito e deixe seu Natal ainda mais doce!",
    img: "fotos/copinhos.jpg", pos: "50% 64%", nota: "Preço por unidade.",
    variantes: [
      { id: "limao", rotulo: "Limão", preco: 3 },
      { id: "doce-de-leite", rotulo: "Doce de leite", preco: 3 },
      { id: "chocolate", rotulo: "Chocolate", preco: 3 }
    ] }
];
/* Ordem das fotos do carrossel do topo (ids dos produtos acima) */
const VITRINE = ["trufar", "naked-cake", "papai-noel", "limao", "verrines", "chocotone"];
/* Recheios dos bolos. "especial: true" soma o valor "esp" de cada tamanho (veja nos bolos acima). */
const RECHEIOS = [
  { id: "beijinho-de-coco", nome: "Beijinho de coco" },
  { id: "chocolate", nome: "Chocolate" },
  { id: "brigadeiro-de-morango", nome: "Brigadeiro de morango" },
  { id: "ninho", nome: "Ninho" },
  { id: "brigadeiro-de-amendoim", nome: "Brigadeiro de amendoim" },
  { id: "chocolate-com-amendoim", nome: "Chocolate com amendoim" },
  { id: "coco-com-creme-de-ameixa", nome: "Coco com creme de ameixa" },
  { id: "abacaxi-com-coco", nome: "Abacaxi com coco" },
  { id: "ninho-com-nutella", nome: "Ninho com Nutella", especial: true },
  { id: "ninho-com-geleia-de-morango", nome: "Ninho com geleia de morango", especial: true },
  { id: "mousse-de-chocolate", nome: "Mousse de chocolate", especial: true },
  { id: "brigadeiro-de-nozes", nome: "Brigadeiro de nozes", especial: true }
];
/* ======================== */

const $ = (s) => document.querySelector(s);
const brl = (n) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const qtd = {};
const descs = [];
const recheiosDe = (p) => (Array.isArray(p.recheio) ? p.recheio : RECHEIOS);
const chave = (p, v, r, dc) => p.id + ":" + v.id + (p.recheio ? ":" + (r ? r.id : "-") : "") + (p.decoracoes ? ":" + (dc ? dc.id : "-") : "");
const adicionalRecheio = (v, r) => (r && r.especial ? v.esp : 0);
const adicionalDecoracao = (v, dc) => (dc && dc.adicional ? v.dec : 0);
const precoDe = (v, r, dc) => v.preco + adicionalRecheio(v, r) + adicionalDecoracao(v, dc);

function linhas() {
  const out = [];
  for (const p of PRODUTOS) for (const v of p.variantes) {
    for (const r of (p.recheio ? recheiosDe(p) : [null])) for (const dc of (p.decoracoes || [null])) {
      const key = chave(p, v, r, dc);
      const q = qtd[key] || 0;
      if (q > 0) { const preco = precoDe(v, r, dc); out.push({ key, p, v, r, dc, q, preco, sub: q * preco }); }
    }
  }
  return out;
}
function mudar(key, delta) {
  const antes = qtd[key] || 0;
  qtd[key] = Math.max(0, antes + delta);
  if (qtd[key] !== antes) {
    const it = itemPorChave(key);
    if (it) {
      const preco = precoDe(it.v, it.r, it.dc);
      rastrear(delta > 0 ? "add_to_cart" : "remove_from_cart", {
        currency: "BRL", value: preco,
        items: [{ item_id: it.p.id, item_name: it.p.nome, item_variant: descreverVariante(it.v, it.r, it.dc), price: preco, quantity: 1 }]
      });
    }
  }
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
  const q = el("span", "qty", String(qtd[key] || 0)); q.dataset.qty = key;
  const plus = el("button", "step plus", "+");
  plus.type = "button"; plus.setAttribute("aria-label", "Adicionar " + label);
  minus.addEventListener("click", () => mudar(q.dataset.qty, -1));
  plus.addEventListener("click", () => mudar(q.dataset.qty, 1));
  w.append(minus, q, plus);
  return w;
}
function rechave(w, key) {
  w.querySelector(".qty").dataset.qty = key;
  w.querySelector(".step:not(.plus)").dataset.minus = key;
}

/* Campo de escolha (recheio, decoração) */
function criarSelect(id, rotulo, placeholder, grupos) {
  const campo = el("div", "recheio-campo");
  const lab = el("label", null, rotulo);
  lab.htmlFor = id;
  const sel = el("select");
  sel.id = id;
  const ph = el("option", null, placeholder);
  ph.value = ""; ph.disabled = true; ph.selected = true;
  sel.append(ph);
  for (const g of grupos) {
    let pai = sel;
    if (g.rotulo) { pai = el("optgroup"); pai.label = g.rotulo; sel.append(pai); }
    for (const it of g.itens) { const o = el("option", null, it.texto || it.nome); o.value = it.id; pai.append(o); }
  }
  campo.append(lab, sel);
  return { campo, sel };
}

/* Cartões */
function montarCardapio() {
  const grade = $("#grade");
  for (const p of PRODUTOS) {
    const card = el("article", "card" + (p.destaque ? " featured" : "") + (p.paisagem ? " paisagem" : ""));
    card.id = "produto-" + p.id;
    const foto = el("button", "photo");
    foto.type = "button"; foto.setAttribute("aria-label", "Ampliar foto: " + p.nome);
    const img = el("img"); img.src = p.img; img.alt = p.nome; img.loading = "lazy"; img.addEventListener("error", () => { foto.hidden = true; card.classList.add("sem-foto"); }); img.style.objectPosition = p.pos;
    foto.append(img, el("span", "zoom", "Ampliar"));
    foto.addEventListener("click", () => abrirFoto(p));
    const body = el("div", "card-body");
    const head = el("div");
    const txt = el("p", "desc recolhida", p.desc);
    const mais = el("button", "mais", "Ler mais");
    mais.type = "button"; mais.hidden = true; mais.setAttribute("aria-expanded", "false");
    mais.addEventListener("click", () => {
      const aberto = !txt.classList.toggle("recolhida");
      mais.textContent = aberto ? "Ler menos" : "Ler mais";
      mais.setAttribute("aria-expanded", String(aberto));
    });
    descs.push({ txt, mais });
    head.append(el("h3", null, p.nome));
    if (p.camadas) head.append(el("p", "camadas", p.camadas));
    head.append(txt, mais);
    body.append(head);
    const linhasVar = [];
    let r = null, dc = null;
    const dica = el("p", "dica", "");
    const exige = p.recheio || p.decoracoes;
    const faltando = () => [p.decoracoes && !dc ? "a decoração" : null, p.recheio && !r ? "o recheio" : null].filter(Boolean);
    function aplicar() {
      const falta = faltando();
      for (const lv of linhasVar) {
        lv.preco.textContent = brl(precoDe(lv.v, r, dc));
        rechave(lv.w, chave(p, lv.v, r, dc));
        lv.w.querySelector(".plus").disabled = falta.length > 0;
      }
      dica.textContent = "Escolha " + falta.join(" e ") + " para adicionar ao pedido.";
      dica.hidden = falta.length === 0;
      atualizar();
    }
    if (p.decoracoes) {
      const { campo, sel } = criarSelect("decoracao-" + p.id, "Decoração", "Escolha a decoração", [{ itens: p.decoracoes }]);
      const v0 = p.variantes[0].dec, v1 = p.variantes[p.variantes.length - 1].dec;
      campo.append(el("p", "note", "Cobertura de brigadeiros: +" + brl(v0) + " no tamanho menor e +" + brl(v1) + " no maior."));
      sel.addEventListener("change", () => { dc = p.decoracoes.find((x) => x.id === sel.value) || null; aplicar(); });
      body.append(campo);
    }
    if (p.recheio) {
      const lista = recheiosDe(p);
      const { campo, sel } = criarSelect("recheio-" + p.id, "Recheio", "Escolha o recheio", Array.isArray(p.recheio)
        ? [{ itens: lista }]
        : [
          { rotulo: "Tradicionais", itens: lista.filter((x) => !x.especial) },
          { rotulo: "Especiais (valor adicional)", itens: lista.filter((x) => x.especial) }
        ]);
      if (!Array.isArray(p.recheio)) {
        const menor = p.variantes[0].esp, maior = p.variantes[p.variantes.length - 1].esp;
        campo.append(el("p", "note", "Recheios especiais: +" + brl(menor) + " no tamanho menor e +" + brl(maior) + " no maior."));
      }
      sel.addEventListener("change", () => { r = lista.find((x) => x.id === sel.value) || null; aplicar(); });
      body.append(campo);
    }
    if (exige) { dica.textContent = "Escolha " + faltando().join(" e ") + " para adicionar ao pedido."; body.append(dica); }
    const vars = el("div", "variants");
    for (const v of p.variantes) {
      const row = el("div", "variant");
      const preco = el("span", "price", brl(v.preco));
      const w = stepper(chave(p, v, null, null), p.nome + " " + v.rotulo);
      if (exige) w.querySelector(".plus").disabled = true;
      linhasVar.push({ v, preco, w });
      row.append(el("span", "name", v.rotulo), preco, w);
      vars.append(row);
    }
    body.append(vars);
    if (p.nota) body.append(el("p", "note", p.nota));
    card.append(foto, body);
    grade.append(card);
  }
}

/* Descrições longas: mostra 3 linhas e o botão só quando o texto passa disso */
function medirDescricoes() {
  for (const { txt, mais } of descs) {
    if (!txt.classList.contains("recolhida")) continue;
    mais.hidden = !(txt.scrollHeight > txt.clientHeight + 1);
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
    const inclui = [];
    if (adicionalDecoracao(l.v, l.dc)) inclui.push(brl(l.v.dec) + " da cobertura de brigadeiros");
    if (adicionalRecheio(l.v, l.r)) inclui.push(brl(l.v.esp) + " do recheio especial");
    const detalhe = l.v.rotulo + (l.dc ? " · decoração " + l.dc.nome : "") + (l.r ? " · recheio " + l.r.nome + (l.r.especial ? " (especial)" : "") : "") + " · " + brl(l.preco) + " cada" + (inclui.length ? " (inclui " + inclui.join(" e ") + ")" : "");
    what.append(el("b", null, l.p.nome), el("span", null, detalhe));
    li.append(what, el("span", "sub", brl(l.sub)), stepper(l.key, l.p.nome + " " + l.v.rotulo));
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
  let totalAdRecheio = 0, totalAdDecoracao = 0;
  for (const l of ls) {
    const adR = adicionalRecheio(l.v, l.r), adD = adicionalDecoracao(l.v, l.dc);
    totalAdRecheio += adR * l.q;
    totalAdDecoracao += adD * l.q;
    let linha = l.q + "x " + l.p.nome + " (" + l.v.rotulo + ")";
    if (l.dc) linha += ", decoração " + l.dc.nome;
    if (l.r) linha += ", recheio " + l.r.nome + (adR ? " (especial)" : "");
    if (adR || adD) {
      const partes = [sp(brl(l.v.preco))];
      if (adD) partes.push(sp(brl(adD)) + " de adicional da cobertura de brigadeiros");
      if (adR) partes.push(sp(brl(adR)) + " de adicional do recheio especial");
      const conta = partes.join(" + ");
      linha += "\n   " + (l.q > 1 ? "(" + conta + ") x " + l.q : conta) + " = " + sp(brl(l.sub));
    } else {
      linha += " - " + sp(brl(l.sub));
    }
    out.push(linha);
  }
  const ad = [];
  if (totalAdDecoracao > 0) ad.push("Adicionais de cobertura de brigadeiros: " + sp(brl(totalAdDecoracao)));
  if (totalAdRecheio > 0) ad.push("Adicionais de recheio especial: " + sp(brl(totalAdRecheio)));
  if (ad.length) out.push("", ...ad);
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
  const lsEnvio = linhas();
  rastrear("purchase", {
    transaction_id: "DM-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
    currency: "BRL", value: lsEnvio.reduce((s, l) => s + l.sub, 0), items: itensGA(lsEnvio), forma: "whatsapp"
  });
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
    const lsCopia = linhas();
    rastrear("pedido_copiado", { currency: "BRL", value: lsCopia.reduce((s, l) => s + l.sub, 0) });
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
  const lsInicio = linhas();
  rastrear("begin_checkout", { currency: "BRL", value: lsInicio.reduce((s, l) => s + l.sub, 0), items: itensGA(lsInicio) });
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
  requestAnimationFrame(medirDescricoes);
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
function irPara(id, origem) {
  fecharMenu();
  const prod = PRODUTOS.find((x) => x.id === id);
  if (prod) rastrear("select_item", { item_list_name: origem || "menu", items: [{ item_id: prod.id, item_name: prod.nome }] });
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
    b.addEventListener("click", () => irPara(p.id, "menu"));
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
    s.addEventListener("click", () => irPara(p.id, "carrossel"));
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

/* Medição de visitas (Google Analytics 4). Só funciona se CONFIG.ga4 estiver preenchido. */
let analiticoAtivo = false;
function iniciarAnalytics() {
  const id = (CONFIG.ga4 || "").trim();
  if (!/^G-[A-Z0-9]+$/i.test(id)) return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  const s = document.createElement("script");
  s.async = true;
  s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(id);
  document.head.append(s);
  window.gtag("js", new Date());
  window.gtag("config", id);
  analiticoAtivo = true;
  $("#aviso-medicao").hidden = false;
}
function rastrear(nome, params) {
  if (!analiticoAtivo) return;
  try { window.gtag("event", nome, params || {}); } catch (e) { /* medir nunca pode travar o pedido */ }
}
const descreverVariante = (v, r, dc) => v.rotulo + (dc ? " · decoração " + dc.nome : "") + (r ? " · recheio " + r.nome : "");
function itensGA(ls) {
  return ls.map((l) => ({ item_id: l.p.id, item_name: l.p.nome, item_variant: descreverVariante(l.v, l.r, l.dc), price: l.preco, quantity: l.q }));
}
function itemPorChave(key) {
  for (const p of PRODUTOS) for (const v of p.variantes) for (const r of (p.recheio ? recheiosDe(p) : [null])) for (const dc of (p.decoracoes || [null])) {
    if (chave(p, v, r, dc) === key) return { p, v, r, dc };
  }
  return null;
}
function observarProdutos() {
  if (!analiticoAtivo || !("IntersectionObserver" in window)) return;
  const vistos = new Set();
  const obs = new IntersectionObserver((entradas) => {
    for (const e of entradas) {
      if (!e.isIntersecting || vistos.has(e.target.id)) continue;
      vistos.add(e.target.id);
      const p = PRODUTOS.find((x) => "produto-" + x.id === e.target.id);
      if (p) rastrear("view_item", { currency: "BRL", value: Math.min(...p.variantes.map((v) => v.preco)), items: [{ item_id: p.id, item_name: p.nome }] });
    }
  }, { threshold: 0.3 });
  document.querySelectorAll(".card").forEach((c) => obs.observe(c));
}

iniciarAnalytics();
montarCardapio();
montarMenu();
montarVitrine();
atualizar();
observarProdutos();
rastrear("view_item_list", { item_list_name: "Cardápio de Natal", items: PRODUTOS.map((p, i) => ({ item_id: p.id, item_name: p.nome, index: i })) });
requestAnimationFrame(medirDescricoes);
if (document.fonts && document.fonts.ready) document.fonts.ready.then(medirDescricoes);
window.addEventListener("resize", medirDescricoes);
