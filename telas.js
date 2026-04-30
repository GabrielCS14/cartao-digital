function esconderTodas() {

  document.getElementById('tela1').classList.add('hidden');
  document.getElementById('sobre').classList.add('hidden');
  document.getElementById('tela2').classList.add('hidden');
}

function irParaSobre() {

  esconderTodas();

  document.getElementById('sobre').classList.remove('hidden');
}

function irParaTela2() {

  esconderTodas();

  document.getElementById('tela2').classList.remove('hidden');
}

function voltarParaHome() {

  esconderTodas();

  document.getElementById('tela1').classList.remove('hidden');
}

function pegarCorRGB() {

  let r = document.getElementById('red').value;
  let g = document.getElementById('green').value;
  let b = document.getElementById('blue').value;

  return `rgb(${r}, ${g}, ${b})`;
}

function mudarCorBotao() {

  let cor = pegarCorRGB();

  document.getElementById('btn1').style.background = cor;
}

function mudarFundoTela() {

  let cor = pegarCorRGB();

  document.getElementById('tela2').style.background = cor;
}