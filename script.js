// ** Manipulando o título com o DOM
const title = document.getElementsByTagName("h1");
title[0].innerHTML = "Manipulação do DOM";

// ** Adicionando evento de hover na imagem com o DOM
const imagem = document.getElementById("imagem");
imagem.addEventListener("mouseover", mouseHover);
imagem.addEventListener("mouseout", mouseOut);
function mouseHover() {
  imagem.src = "https://ingresso-a.akamaihd.net/b2b/production/uploads/article/image/1210/teen-wolf-o-filme-tudo-o-que-voce-precisa-saber-antes-de-assistir-ao-filme-capa-873a29babdb784.jpg";
}
function mouseOut() {
  imagem.src = "https://ingresso-a.akamaihd.net/b2b/production/uploads/article/image/1210/teen-wolf-o-filme-tudo-o-que-voce-precisa-saber-antes-de-assistir-ao-filme-capa-873a29babdb784.jpg";
}

const elementoX = document.getElementById("elementoX");
elementoX.addEventListener("click", function () {
  elementoX.style.textAlign = "center";
  elementoX.innerHTML = "Teen Wolf <br> Serie de TV <br> 2011 - 2017";
});