const botoesFiltro = document.querySelectorAll(".filtro");
const itens = document.querySelectorAll(".item");
const botaoTema = document.querySelector(".tema");
const pagina = document.documentElement;

function filtrarRelogios(filtro) {
  itens.forEach((item) => {
    const mostrar = filtro === "todos" || item.dataset.tipo === filtro;
    item.classList.toggle("oculto", !mostrar);
  });
}

function marcarBotaoAtivo(botaoClicado) {
  botoesFiltro.forEach((botao) => botao.classList.remove("ativo"));
  botaoClicado.classList.add("ativo");
}

function alternarTema() {
  const novoTema = pagina.dataset.tema === "escuro" ? "claro" : "escuro";
  pagina.dataset.tema = novoTema;
  botaoTema.textContent = novoTema === "escuro" ? "Tema claro" : "Tema escuro";
}

botoesFiltro.forEach((botao) => {
  botao.addEventListener("click", () => {
    filtrarRelogios(botao.dataset.filtro);
    marcarBotaoAtivo(botao);
  });
});

botaoTema.addEventListener("click", alternarTema);
