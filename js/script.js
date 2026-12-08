/* Lógica do site: preenche os quadros e faz os sorteios. Conteúdo fica em content.js */
(function () {
  const $ = (id) => document.getElementById(id);
  const el = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };

  // localStorage pode falhar (modo privado): sempre protegido
  const lerSalvo = (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const salvar = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };

  const embaralhar = (arr) => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  };

  /* ---------- Quadro 1 ---------- */
  function montarGaleria() {
    $("gal-data-esq").textContent = GALERIA.dataEsquerda;
    $("gal-data-dir").textContent = GALERIA.dataDireita;
    const h1 = $("gal-titulo");
    h1.append(el("span", "linha", GALERIA.tituloInicio));
    h1.append(el("span", "script", GALERIA.tituloScript));
    h1.append(el("span", "linha", GALERIA.tituloFim));
    $("gal-assinatura").textContent = GALERIA.assinatura;

    GALERIA.fotos.forEach((f, i) => {
      const fig = el("figure", "foto" + (i === 1 ? " destaque" : ""));
      const img = el("img"); img.src = f.src; img.alt = f.alt || ""; img.loading = "lazy";
      fig.append(img);
      // legenda = etiqueta ACIMA da foto; legenda2 = etiqueta ABAIXO da foto (ambas fora da imagem)
      if (f.legenda) fig.append(el("figcaption", "tag cima " + (f.lado === "direita" ? "dir" : "esq"), f.legenda));
      if (f.legenda2) fig.append(el("figcaption", "tag baixo " + (f.lado2 === "esquerda" ? "esq" : "dir"), f.legenda2));
      $("gal-fotos").append(fig);
    });
  }

  /* ---------- Quadro 2 ---------- */
  // historico = ordem das mensagens já exibidas; pos = posição atual nele
  let historico = [], pos = 0;

  function sortearIndice(excluir) {
    let opcoes = MENSAGENS.map((_, i) => i);
    if (opcoes.length > 1) opcoes = opcoes.filter((i) => !excluir.includes(i));
    if (!opcoes.length) opcoes = MENSAGENS.map((_, i) => i).filter((i) => i !== historico[pos]);
    return opcoes[Math.floor(Math.random() * opcoes.length)];
  }

  function mostrarMensagem(animar) {
    const m = MENSAGENS[historico[pos]];
    const caixa = $("msg-centro");
    const pintar = () => {
      $("msg-titulo").textContent = m.titulo;
      $("msg-texto").textContent = m.texto;
      $("msg-rodape-centro").textContent = "mensagem " + (historico[pos] + 1) + " de " + MENSAGENS.length;
      $("msg-voltar").disabled = pos === 0;
      $("msg-proxima").disabled = MENSAGENS.length < 2;
      caixa.classList.remove("trocando");
    };
    if (animar) { caixa.classList.add("trocando"); setTimeout(pintar, 250); } else pintar();
  }

  function proxima() {
    if (pos < historico.length - 1) pos++;                 // já voltou antes: avança no histórico
    else {                                                  // senão sorteia uma nova
      // evita repetir as últimas mensagens enquanto houver outras
      const recentes = historico.slice(-(Math.max(1, Math.min(MENSAGENS.length - 1, 3))));
      historico.push(sortearIndice(recentes)); pos = historico.length - 1;
    }
    mostrarMensagem(true);
  }
  function voltar() { if (pos > 0) { pos--; mostrarMensagem(true); } }

  function montarMensagem() {
    const c = MENSAGEM_CONFIG;
    $("msg-canto-esq").textContent = c.cantoEsquerdo;
    $("msg-titulo-topo").textContent = c.tituloTopo;
    $("msg-canto-dir").textContent = c.cantoDireito;
    $("msg-voltar").textContent = c.rodapeEsquerdo;
    $("msg-proxima").textContent = c.rodapeDireito;
    if (!MENSAGENS.length) return;
    // primeira mensagem da visita: nunca igual à da visita anterior
    const ultima = parseInt(lerSalvo("ultimaMensagem"), 10);
    const primeira = sortearIndice(isNaN(ultima) ? [] : [ultima]);
    salvar("ultimaMensagem", String(primeira));
    historico = [primeira]; pos = 0;
    $("msg-voltar").addEventListener("click", voltar);
    $("msg-proxima").addEventListener("click", proxima);
    mostrarMensagem(false);
  }

  /* ---------- Quadro 3 ---------- */
  function sortearMusicas() {
    if (MUSICAS.length <= 3) return MUSICAS.slice();
    const chave = (idxs) => idxs.slice().sort((a, b) => a - b).join(",");
    const ultima = lerSalvo("ultimasMusicas");
    const todos = MUSICAS.map((_, i) => i);
    let sel = embaralhar(todos).slice(0, 3);
    // Com 4+ músicas sempre existe outra combinação possível
    for (let t = 0; t < 30 && chave(sel) === ultima; t++) sel = embaralhar(todos).slice(0, 3);
    salvar("ultimasMusicas", chave(sel));
    return sel.map((i) => MUSICAS[i]);
  }

  /* Extrai o ID de um link do YouTube (watch, youtu.be, shorts, embed) */
  function idYoutube(url) {
    const m = String(url).match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:[^#]*&)?v=|embed\/|shorts\/|live\/))([\w-]{11})/);
    return m ? m[1] : null;
  }

  function pararTudo() {
    document.querySelectorAll(".player").forEach((p) => p.replaceChildren());
    document.querySelectorAll(".ouvir").forEach((b) => { b.textContent = "▶ ouvir aqui"; });
  }

  function montarMusicas() {
    $("mus-titulo").textContent = MUSICAS_CONFIG.titulo;
    sortearMusicas().forEach((m) => {
      const card = el("article", "musica");
      const disco = el("div", "disco");
      const capa = el("img", "capa"); capa.src = m.capa; capa.alt = "Capa de " + m.titulo; capa.loading = "lazy";
      disco.append(capa, el("span", "vinil"));
      const info = el("div", "info");
      info.append(el("h3", null, m.titulo), el("p", "artista", m.artista), el("p", "trecho", "“" + m.trecho + "”"));

      const player = el("div", "player");
      const btn = el("button", "ouvir", "▶ ouvir aqui"); btn.type = "button";
      const id = idYoutube(m.link);
      const outro = el("a", "alt", "abrir no YouTube"); outro.href = m.link; outro.target = "_blank"; outro.rel = "noopener noreferrer";

      btn.addEventListener("click", () => {
        if (player.firstChild) { pararTudo(); return; }       // já tocando: parar
        if (!m.audio && !id) { window.open(m.link, "_blank", "noopener"); return; } // link sem vídeo: abre fora
        pararTudo();
        if (m.audio) {
          const au = el("audio"); au.controls = true; au.src = m.audio; au.preload = "none";
          player.append(au); au.play().catch(() => {});
        } else {
          const f = el("iframe");
          f.src = "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1&playsinline=1&rel=0";
          f.title = "Tocando: " + m.titulo; f.allow = "autoplay; encrypted-media; picture-in-picture"; f.allowFullscreen = true;
          player.append(f);
        }
        btn.textContent = "■ parar";
      });

      info.append(btn, player);
      if (!m.audio) info.append(outro);
      card.append(disco, info);
      $("mus-lista").append(card);
    });
  }

  /* ---------- Entrada suave dos quadros ---------- */
  function revelar() {
    const itens = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      itens.forEach((i) => i.classList.add("visivel")); return;
    }
    const obs = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("visivel"); obs.unobserve(e.target); }
    }), { threshold: 0.12 });
    itens.forEach((i) => obs.observe(i));
  }

  montarGaleria(); montarMensagem(); montarMusicas(); revelar();
})();
