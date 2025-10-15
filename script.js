const nomeCapitulo = document.getElementById("capitulo");
const audio = document.getElementById("audio-capitulo");
const botaoPlayPause = document.getElementById("play-pause");
const botaoProximoCapitulo = document.getElementById("proximo");
const botaoCapituloAnterior = document.getElementById("anterior");

// Ajustado para 5 capítulos.
const quantidadeCapitulos = 5; 
let taTocando = false;
let capitulo = 1;

// Lista de Nomes das Músicas - Mantida com seus títulos.
const nomesDasMusicas = [
    "", // Índice [0] - Vazio
    "Timeless", 
    "Stargazing (remix)", 
    "Spark of Tides", 
    "Hold on - Chord Overstreet(Remix)",
    "Energy" 
];

function mudarNomeFaixa() {
    // Apenas atribui o nome do array à caixa de texto
    nomeCapitulo.innerText = nomesDasMusicas[capitulo];
}


function tocarFaixa() {
  audio.play();
  taTocando = true;
  botaoPlayPause.classList.add("tocando");
}

function pausarFaixa() {
  audio.pause();
  taTocando = false;
  botaoPlayPause.classList.remove("tocando");
}

function tocarOuPausarFaixa() {
  if (taTocando === true) {
    pausarFaixa();
  } else {
    tocarFaixa();
  }
}

function capituloAnterior() {
  // Chamamos pausarFaixa() para garantir que o estado do player seja atualizado
  // e o ícone do botão mude corretamente (para 'Pause').
  pausarFaixa(); 
  
  if (capitulo === 1) {
    capitulo = quantidadeCapitulos;
  } else {
    capitulo -= 1;
  }

  audio.src = "/audios/" + capitulo + ".mp3";
  mudarNomeFaixa();
  
  // *** CORREÇÃO: Inicia a reprodução da nova faixa automaticamente ***
  tocarFaixa();
}

function proximoCapitulo() {
  // Chamamos pausarFaixa() para garantir que o estado do player seja atualizado.
  pausarFaixa();

  if (capitulo < quantidadeCapitulos) {
    capitulo += 1;
  } else {
    capitulo = 1;
  }

  audio.src = "audios/" + capitulo + ".mp3";
  mudarNomeFaixa();
  
  // *** CORREÇÃO: Inicia a reprodução da nova faixa automaticamente ***
  tocarFaixa();
}

botaoPlayPause.addEventListener("click", tocarOuPausarFaixa);
botaoCapituloAnterior.addEventListener("click", capituloAnterior);
botaoProximoCapitulo.addEventListener("click", proximoCapitulo);

audio.addEventListener("ended", proximoCapitulo);

// Inicializa o nome da primeira música ao carregar a página.
mudarNomeFaixa();