let listaDeNumerosSorteados = [];
let numeroLimite = 10;
let numeroSecreto = gerarNumeroAleatorio();
let tentativas = 1;


function exibirTextoNaTela(tag, texto) {
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
    responsiveVoice.speak(texto, 'Brazilian Portuguese Female', {rate: 1.2});
}
function exibirMensagemInicial(){
exibirTextoNaTela('h1', 'Jogo do número secreto');
exibirTextoNaTela('p', 'Escolha um número entre 1 e 10');
}

exibirMensagemInicial();
function verificarChute() {
    let chute = document.querySelector('input').value;

    if (chute==numeroSecreto)   {
        exibirTextoNaTela('h1', 'Acertou!');
        let palavraTentativa = tentativas > 1 ? 'tentativas' : 'tentativa';
        let mensagensTentativa = `Você descobriu o número secreto com ${tentativas} ${palavraTentativa}! `;
        exibirTextoNaTela('p', mensagensTentativa);
        
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else  {
        if (chute > numeroSecreto){
            exibirTextoNaTela('p', 'O número que você digitou é maior que o número Secreto');
        } else{
           exibirTextoNaTela('p', 'O número que você digitou é menor que o número Secreto');

        }
        tentativas++;
        limparCampo();
        
    }
        

}

function gerarNumeroAleatorio() {
    let numeroEscolhido = parseInt(Math.random() * numeroLimite() + 1);
    let quantidadesDeElementosNaLista = listaDeNumerosSorteados.length;

    if(quantidadesDeElementosNaLista == numeroLimite()){
        listaDeNumerosSorteados = [];
    }



    if (listaDeNumerosSorteados.includes(numeroEscolhido)){
        return gerarNumeroAleatorio();
    } else{
        listaDeNumerosSorteados.push(numeroEscolhido);
        console.log(listaDeNumerosSorteados)
        return numeroEscolhido;
    }
}

function limparCampo(){
    chute = document.querySelector('input');
    chute.value = '';
}

function reiniciarGame() {
    numeroSecreto = gerarNumeroAleatorio();
    limparCampo();
    tentativas=1;
    exibirMensagemInicial();
    documnet.getElementById('reiniciar').setAttribute('disabled', true);
}






//exibirTextoNaTela('h1', 'Errou!');
 //       exibirTextoNaTela('p', 'Infelizmente você não adivinhou o numero correto');
   // 

