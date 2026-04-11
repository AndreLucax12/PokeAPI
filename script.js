const input = document.querySelector("#busca");
const botao = document.querySelector("#botao-buscar");
const imagem = document.querySelector("#pokemon-imagem");
const areat = document.querySelector("#area-tipos");
const nome = document.querySelector("#nome-pokemon");

async function buscarPokemon() {
  if (input.value.trim() === "") {
    document.querySelector("#erro").textContent =
      "Por favor, insira um nome ou número de Pokémon!";
    imagem.src = "";
    imagem.alt = "";
    nome.textContent = "";
    areat.innerHTML = "";
    return;
  }

  try {
    document.querySelector("#erro").textContent = "";
    const resposta = await fetch(
      `https://pokeapi.co/api/v2/pokemon/${input.value.trim().toLowerCase()}`,
    );
    if (!resposta.ok) {
      throw new Error("Pokémon não encontrado, tente novamente!");
    }
    const dados = await resposta.json();
    imagem.src = dados.sprites.front_default;
    imagem.alt = dados.name;
    nome.textContent = dados.name;
    areat.innerHTML = "";
    dados.types.forEach((tipo) => {
      const tipoelemento = document.createElement("p");
      tipoelemento.textContent = tipo.type.name;
      areat.appendChild(tipoelemento);
    });
  } catch (error) {
    document.querySelector("#erro").textContent = error.message;
    imagem.src = "";
    imagem.alt = "";
    nome.textContent = "";
    areat.innerHTML = "";
  }
}
botao.addEventListener("click", () => {
  buscarPokemon();
});
